/**
 * `unfck serve`: a local HTTP API over the same engines, for workflow tools (n8n, Make, Zapier
 * self-hosted, cron jobs, other languages). It runs on your machine; nothing is sent elsewhere.
 *
 *   GET  /v1/health
 *   GET  /v1/tools[?q=words&category=id]
 *   GET  /v1/tools/:id
 *   POST /v1/run/:id     JSON { text, text2, options, files: [{ name, data(base64), type? }] }
 *                        or multipart/form-data: file parts + fields text, text2, options (JSON)
 *                        and/or one field per option.
 *                        ?download=1 returns the output file itself (several files: a .zip).
 */
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { Readable, Transform } from "node:stream";
import { timingSafeEqual } from "node:crypto";
import { zipSync } from "fflate";
import { createClient, getTool, listCategories, searchTools, UnfckError } from "./index";
import type { RunInput } from "./types";

export interface ServeOptions {
  port?: number;
  host?: string;
  token?: string;
  concurrency?: number;
  maxBodyMB?: number;
  cors?: string;
  quiet?: boolean;
  version: string;
}

const STATUS: Record<string, number> = { TOOL: 422, UNKNOWN_TOOL: 404, BAD_OPTION: 400, BAD_INPUT: 400, RUNTIME_UNSUPPORTED: 400, NO_BROWSER: 503, TIMEOUT: 504, ABORTED: 499, INTERNAL: 500 };
const LOOPBACK = new Set(["127.0.0.1", "::1", "localhost"]);

class HttpError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

function send(res: ServerResponse, status: number, body: unknown, headers: Record<string, string> = {}) {
  const json = JSON.stringify(body);
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", "content-length": Buffer.byteLength(json), "cache-control": "no-store", ...headers });
  res.end(json);
}

/** Answers a request whose body is still arriving. Closing the socket on unread data makes the system reset
 * the connection, and the caller sees "connection reset" instead of the answer. So: answer now, throw the
 * rest of the upload away, and close once it has stopped (or after a few seconds of it not stopping). */
function sendEarly(req: IncomingMessage, res: ServerResponse, status: number, body: unknown) {
  const json = JSON.stringify(body);
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", "content-length": Buffer.byteLength(json), "cache-control": "no-store", connection: "close" });
  res.write(json);
  const end = () => {
    clearTimeout(timer);
    if (!res.writableEnded) res.end();
  };
  const timer = setTimeout(end, 5000);
  req.once("end", end).once("close", end).once("error", end);
  if (req.readableEnded || req.destroyed) end();
  else req.resume();
}

const safeName = (n: string) => n.replace(/["\\\r\n]/g, "_");

export async function serve(o: ServeOptions): Promise<void> {
  const host = o.host ?? "127.0.0.1";
  const port = o.port ?? 8787;
  const token = o.token ?? process.env.UNFCK_TOKEN;
  const maxBody = Math.max(1, o.maxBodyMB ?? 256) * 1048576;
  if (!Number.isInteger(port) || port < 0 || port > 65535) throw new UnfckError("BAD_OPTION", "--port must be a whole number from 0 to 65535.");
  if (!LOOPBACK.has(host) && !token) throw new UnfckError("BAD_OPTION", `Binding to ${host} exposes the API to your network. Set a token (--token or UNFCK_TOKEN) so only your workflows can use it.`);
  const client = createClient({ concurrency: o.concurrency });
  const log = (s: string) => o.quiet || process.stderr.write(s + "\n");

  const authorized = (req: IncomingMessage) => {
    if (!token) return true;
    const got = Buffer.from(String(req.headers.authorization ?? "").replace(/^Bearer\s+/i, ""));
    const want = Buffer.from(token);
    return got.length === want.length && timingSafeEqual(got, want);
  };

  /** the request body as a web stream, stopped at the size limit */
  const limited = (req: IncomingMessage) => {
    const declared = Number(req.headers["content-length"] ?? 0);
    if (declared > maxBody) throw new HttpError(413, "TOO_LARGE", `The request is larger than ${o.maxBodyMB ?? 256} MB. Start the server with a bigger --max-body.`);
    let n = 0;
    const counter = new Transform({
      transform(chunk, _e, cb) {
        n += chunk.length;
        if (n > maxBody) cb(new HttpError(413, "TOO_LARGE", `The request is larger than ${o.maxBodyMB ?? 256} MB. Start the server with a bigger --max-body.`));
        else cb(null, chunk);
      },
    });
    req.on("error", (e) => counter.destroy(e));
    return Readable.toWeb(req.pipe(counter)) as unknown as ReadableStream<Uint8Array>;
  };

  async function readInput(req: IncomingMessage, toolId: string): Promise<RunInput> {
    const type = String(req.headers["content-type"] ?? "");
    const request = new Request("http://local/", { method: "POST", headers: { "content-type": type }, body: limited(req), duplex: "half" } as RequestInit);
    if (/^application\/json/i.test(type)) {
      let body: Record<string, unknown>;
      try {
        body = (await request.json()) as Record<string, unknown>;
      } catch (e) {
        if (e instanceof HttpError) throw e;
        if ((e as Error)?.cause instanceof HttpError) throw (e as Error).cause; // over the size limit mid-stream
        throw new HttpError(400, "BAD_INPUT", "The body isn't valid JSON.");
      }
      if (!body || typeof body !== "object" || Array.isArray(body)) throw new HttpError(400, "BAD_INPUT", "The body must be a JSON object: { text, text2, options, files }.");
      const files = body.files;
      if (files !== undefined && !Array.isArray(files)) throw new HttpError(400, "BAD_INPUT", "files must be an array of { name, data (base64) }.");
      return {
        text: body.text as string | undefined,
        text2: body.text2 as string | undefined,
        options: (body.options ?? {}) as Record<string, unknown>,
        files: (files as { name?: string; data?: string; type?: string }[] | undefined)?.map((f, i) => {
          if (!f || typeof f.data !== "string") throw new HttpError(400, "BAD_INPUT", `files[${i}].data must be a base64 string.`);
          return { name: String(f.name ?? `file-${i + 1}`), data: new Uint8Array(Buffer.from(f.data, "base64")), type: f.type };
        }),
      };
    }
    if (/^multipart\/form-data/i.test(type)) {
      let form: FormData;
      try {
        form = await request.formData();
      } catch (e) {
        if (e instanceof HttpError || (e as Error)?.cause instanceof HttpError) throw e instanceof HttpError ? e : (e as Error).cause;
        throw new HttpError(400, "BAD_INPUT", "The multipart body couldn't be read.");
      }
      const input: RunInput = { options: {} };
      const files: File[] = [];
      for (const [k, v] of form.entries()) {
        if (typeof v !== "string") files.push(v as File);
        else if (k === "text") input.text = v;
        else if (k === "text2") input.text2 = v;
        else if (k === "options") {
          try {
            Object.assign(input.options!, JSON.parse(v));
          } catch {
            throw new HttpError(400, "BAD_OPTION", "The options field must be a JSON object.");
          }
        } else input.options![k] = v;
      }
      if (files.length) input.files = files;
      return input;
    }
    if (!type && Number(req.headers["content-length"] ?? 0) === 0) return {};
    throw new HttpError(415, "BAD_INPUT", `Send JSON (application/json) or multipart/form-data to /v1/run/${toolId}.`);
  }

  const server = createServer(async (req, res) => {
    const t0 = Date.now();
    const url = new URL(req.url ?? "/", "http://local");
    const cors: Record<string, string> = o.cors ? { "access-control-allow-origin": o.cors, "access-control-allow-headers": "authorization, content-type", "access-control-allow-methods": "GET, POST, OPTIONS", vary: "origin" } : {};
    for (const [k, v] of Object.entries(cors)) res.setHeader(k, v);
    try {
      if (req.method === "OPTIONS") return void res.writeHead(204).end();
      if (url.pathname === "/v1/health") return send(res, 200, { ok: true, version: o.version });
      if (!authorized(req)) return send(res, 401, { error: { code: "UNAUTHORIZED", message: "Send the token as Authorization: Bearer <token>." } }, { "www-authenticate": "Bearer" });
      const parts = url.pathname.split("/").filter(Boolean);
      if (parts[0] !== "v1") throw new HttpError(404, "NOT_FOUND", "Endpoints: GET /v1/tools, GET /v1/tools/:id, POST /v1/run/:id.");
      if (parts[1] === "tools" && req.method === "GET") {
        if (parts[2]) return send(res, 200, getTool(decodeURIComponent(parts[2])));
        let tools = searchTools(url.searchParams.get("q") ?? "");
        const c = url.searchParams.get("category");
        if (c) tools = tools.filter((t) => t.category === c);
        return send(res, 200, { tools, categories: listCategories() });
      }
      if (parts[1] === "run" && parts[2] && req.method === "POST") {
        const id = decodeURIComponent(parts[2]);
        getTool(id); // 404 before reading the body
        const input = await readInput(req, id);
        const ctrl = new AbortController();
        res.on("close", () => {
          if (!res.writableFinished) ctrl.abort();
        });
        const timeout = url.searchParams.has("timeout") ? Number(url.searchParams.get("timeout")) * 1000 : undefined;
        const runtime = (url.searchParams.get("runtime") ?? "auto") as "auto";
        const result = await client.run(id, input, { signal: ctrl.signal, timeout, runtime });
        log(`${req.method} ${url.pathname} 200 ${Date.now() - t0} ms (${result.runtime})`);
        if (url.searchParams.get("download") === "1") {
          if (!result.files.length) throw new HttpError(422, "NO_FILE", `${id} produced no file; call without ?download=1 to get its result as JSON.`);
          const single = result.files.length === 1;
          const body = single ? result.files[0].data : zipSync(Object.fromEntries(dedupe(result.files.map((f) => f.name)).map((n, i) => [n, result.files[i].data])), { level: 0 });
          const name = single ? result.files[0].name : `${id}.zip`;
          res.writeHead(200, { "content-type": single ? result.files[0].type || "application/octet-stream" : "application/zip", "content-length": body.byteLength, "content-disposition": `attachment; filename="${safeName(name)}"; filename*=UTF-8''${encodeURIComponent(name)}`, "cache-control": "no-store" });
          return void res.end(body);
        }
        return send(res, 200, { ...result, files: result.files.map((f) => ({ name: f.name, type: f.type, size: f.data.byteLength, data: Buffer.from(f.data).toString("base64") })) });
      }
      throw new HttpError(405, "METHOD", `Use GET /v1/tools[/:id] or POST /v1/run/:id.`);
    } catch (e) {
      const status = e instanceof HttpError ? e.status : e instanceof UnfckError ? (STATUS[e.code] ?? 500) : 500;
      const code = e instanceof HttpError || e instanceof UnfckError ? e.code : "INTERNAL";
      const message = (e as Error)?.message ?? String(e);
      log(`${req.method} ${url.pathname} ${status} ${code}: ${message.slice(0, 160)}`);
      if (res.headersSent) return void res.destroy();
      if (status === 413) return sendEarly(req, res, status, { error: { code, message } });
      send(res, status, { error: { code, message } });
    }
  });
  server.requestTimeout = 0; // long video jobs; each run has its own timeout
  server.headersTimeout = 60_000;
  await new Promise<void>((ok, bad) => server.once("error", bad).listen(port, host, () => ok()));
  const addr = server.address();
  const shown = `http://${host.includes(":") ? `[${host}]` : host}:${typeof addr === "object" && addr ? addr.port : port}`;
  log(`unfck ${o.version} API on ${shown}${token ? " (token required)" : ""}\n  GET  ${shown}/v1/tools\n  POST ${shown}/v1/run/<tool>\nCtrl+C to stop.`);
  const stop = async () => {
    log("stopping…");
    server.close();
    server.closeAllConnections?.();
    await client.close();
    process.exit(0);
  };
  process.once("SIGINT", stop);
  process.once("SIGTERM", stop);
}

function dedupe(names: string[]): string[] {
  const seen = new Map<string, number>();
  return names.map((n) => {
    const k = seen.get(n) ?? 0;
    seen.set(n, k + 1);
    if (!k) return n;
    const dot = n.lastIndexOf(".");
    return dot > 0 ? `${n.slice(0, dot)} (${k + 1})${n.slice(dot)}` : `${n} (${k + 1})`;
  });
}
