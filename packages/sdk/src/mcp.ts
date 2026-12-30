/**
 * `unfck mcp`: the tools as a Model Context Protocol server over stdio, for Claude, Cursor, VS Code
 * and other AI apps. The app starts it on the user's machine; files are read and written there and
 * nothing is uploaded.
 *
 * 762 tool definitions would fill a model's context, so it offers three: search_tools finds a tool,
 * describe_tool gives its inputs and options, run_tool runs it.
 *
 * Speaks the current stateless revision (2026-07-28) and the earlier ones that open with
 * `initialize`. https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning
 */
import { existsSync, realpathSync } from "node:fs";
import { mkdir, mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { basename, dirname, extname, isAbsolute, join, relative, resolve } from "node:path";
import { createInterface } from "node:readline";
import { createClient, getTool, listCategories, listTools, searchTools, UnfckError } from "./index";
import type { RunInput, RunResult, Tool, ToolOption } from "./types";

const MODERN = "2026-07-28";
const LEGACY = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
const META = "io.modelcontextprotocol/";
/** longer text goes to a file, so one result can't fill the model's context */
const MAX_TEXT = 40_000;

type Json = Record<string, unknown>;
type Id = string | number;

class RpcError extends Error {
  constructor(
    readonly code: number,
    message: string,
    readonly data?: unknown,
  ) {
    super(message);
  }
}

const isObject = (v: unknown): v is Json => typeof v === "object" && v !== null && !Array.isArray(v);

const TOOLS = [
  {
    name: "search_tools",
    title: "Find a tool",
    description: `Search ${listTools().length} local file, text, data and calculator tools by what you want to do, such as "merge pdf", "heic to jpg" or "json to csv". Returns tool ids for describe_tool and run_tool.`,
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Words that describe the job. Two or three work best." },
        category: { type: "string", enum: listCategories().map((c) => c.id), description: "Only this category." },
        limit: { type: "integer", minimum: 1, maximum: 100, description: "Most results to return. Default 15." },
      },
      required: ["query"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "describe_tool",
    title: "Show a tool's options",
    description: "Get what one tool takes (text, files or fields), its options with their defaults and allowed values, and its limits. Call this before run_tool when a tool has options.",
    inputSchema: {
      type: "object",
      properties: { tool: { type: "string", description: "A tool id from search_tools, such as compress-pdf." } },
      required: ["tool"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "run_tool",
    title: "Run a tool",
    description: "Run one tool on this computer. Give text or file paths as describe_tool says. Files it makes are saved to disk and their paths returned; existing files are never overwritten.",
    inputSchema: {
      type: "object",
      properties: {
        tool: { type: "string", description: "A tool id, such as merge-pdf." },
        text: { type: "string", description: "Input text, for text tools." },
        text2: { type: "string", description: "Second text, for tools that compare two." },
        files: { type: "array", items: { type: "string" }, description: "Absolute paths of the input files, in order." },
        options: { type: "object", description: "Option and field values by id. Left out, each uses its default." },
        output_dir: { type: "string", description: "Absolute path of the folder for the output. Default: the first input file's folder, or a new temporary folder." },
      },
      required: ["tool"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false },
  },
];

const INSTRUCTIONS = "UNFCK runs everyday file, text, data and calculator tools on this computer; nothing is uploaded. Find a tool with search_tools, check its options with describe_tool, then use run_tool with absolute file paths.";

/* ---------------- arguments ---------------- */

function str(a: Json, key: string, required = false): string | undefined {
  const v = a[key];
  if (v === undefined && !required) return undefined;
  if (typeof v !== "string") throw new UnfckError("BAD_INPUT", v === undefined ? `“${key}” is required.` : `“${key}” must be a string.`);
  return v;
}

/** The nearest existing folder's real path plus the rest, so a link can't lead out of the root. */
function real(path: string): string {
  let head = resolve(path);
  const tail: string[] = [];
  while (!existsSync(head) && dirname(head) !== head) {
    tail.unshift(basename(head));
    head = dirname(head);
  }
  return join(existsSync(head) ? realpathSync(head) : head, ...tail);
}

function checkPath(path: string, root: string | undefined): string {
  if (!isAbsolute(path)) throw new UnfckError("BAD_INPUT", `“${path}” must be an absolute path.`);
  if (!root) return resolve(path);
  const full = real(path);
  const rel = relative(root, full);
  if (rel === ".." || rel.startsWith("../") || rel.startsWith("..\\") || isAbsolute(rel)) throw new UnfckError("BAD_INPUT", `“${path}” is outside ${root}, the only folder this server may use.`);
  return full;
}

/* ---------------- the three tools ---------------- */

const short = (t: Tool) => `${t.id}: ${t.description}`;

function search(a: Json): string {
  const query = str(a, "query", true)!;
  const category = str(a, "category");
  const limit = a.limit ?? 15;
  if (!Number.isInteger(limit) || (limit as number) < 1 || (limit as number) > 100) throw new UnfckError("BAD_INPUT", "“limit” must be a whole number from 1 to 100.");
  if (category && !listCategories().some((c) => c.id === category)) throw new UnfckError("BAD_INPUT", `No category “${category}”. Categories: ${listCategories().map((c) => c.id).join(", ")}.`);
  const found = searchTools(query).filter((t) => !category || t.category === category);
  if (!found.length) return `No tool matches “${query}”. Try fewer or simpler words, such as the file type.`;
  const shown = found.slice(0, limit as number);
  return shown.map(short).join("\n") + (found.length > shown.length ? `\n\n${found.length - shown.length} more match. Add a word to narrow it down.` : "");
}

function option(o: ToolOption): string {
  const kind = o.type === "select" ? (o.choices ?? []).map((c) => JSON.stringify(c.value)).join(" | ") : o.type === "checkbox" ? "true | false" : o.type === "number" || o.type === "range" ? `number${o.min !== undefined ? `, min ${o.min}` : ""}${o.max !== undefined ? `, max ${o.max}` : ""}${o.unit ? `, in ${o.unit}` : ""}` : o.type;
  const parts = [kind];
  if (o.default !== undefined && o.default !== "") parts.push(`default ${JSON.stringify(o.default)}`);
  if (o.required) parts.push("required");
  if (o.showIf) parts.push(`only when ${o.showIf.id} is ${[o.showIf.is].flat().join(" or ")}`);
  return `- ${o.id} (${parts.join("; ")}): ${o.label}${o.help ? `. ${o.help}` : ""}`;
}

function describe(a: Json): string {
  const t = getTool(str(a, "tool", true)!);
  const takes = t.kind === "file" ? `files: ${t.multiple ? `${t.minFiles} or more` : "one"}${t.accept ? ` (${t.accept})` : ""}` : t.kind === "text" ? `text${t.inputLabel ? ` (${t.inputLabel})` : ""}, or one text file in files` : t.kind === "text2" ? "text and text2" : "options only";
  const specs = [...t.fields, ...t.options];
  const lines = [`${t.name} (${t.id})`, t.description, "", `Input: ${takes}`];
  if (specs.length) lines.push("", "Options:", ...specs.map(option));
  if (t.limitations.length) lines.push("", "Limits:", ...t.limitations.map((l) => `- ${l}`));
  lines.push("", t.url);
  return lines.join("\n");
}

/** A name that isn't taken: "report.pdf", then "report (2).pdf". `wx` makes the check and the write one step. */
async function save(dir: string, name: string, data: Uint8Array | string): Promise<string> {
  const clean = basename(name.replace(/\\/g, "/")) || "output";
  const ext = extname(clean);
  const stem = clean.slice(0, clean.length - ext.length);
  for (let n = 1; ; n++) {
    const path = join(dir, n === 1 ? clean : `${stem} (${n})${ext}`);
    try {
      await writeFile(path, data, { flag: "wx" });
      return path;
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code !== "EEXIST" || n >= 1000) throw e;
    }
  }
}

const size = (n: number) => (n < 1000 ? `${n} bytes` : n < 1e6 ? `${(n / 1000).toFixed(1)} KB` : `${(n / 1e6).toFixed(1)} MB`);

async function report(res: RunResult, folder: () => Promise<string>): Promise<string> {
  const out: string[] = [];
  const body = res.text ?? (res.diff ? res.diff.map((d) => d.value.replace(/\n$/, "").split("\n").map((l) => `${d.type === "add" ? "+" : d.type === "del" ? "-" : " "} ${l}`).join("\n")).join("\n") : !res.files.length ? res.html : undefined);
  if (body !== undefined) {
    if (body.length <= MAX_TEXT) out.push(body);
    else {
      const path = await save(await folder(), `${res.tool}.${res.html !== undefined && res.text === undefined ? "html" : res.lang === "json" ? "json" : "txt"}`, body);
      out.push(`${body.slice(0, 2000)}\n[…] The full result is ${body.length.toLocaleString("en-US")} characters, saved to ${path}`);
    }
  }
  if (res.stats?.length) out.push(res.stats.map((s) => `${s.label}: ${s.value}`).join("\n"));
  if (res.table && res.text === undefined) {
    const rows = res.table.rows.slice(0, 200);
    out.push([res.table.columns, ...rows].map((r) => r.join("\t")).join("\n") + (res.table.rows.length > rows.length ? `\n[…] ${res.table.rows.length - rows.length} more rows` : ""));
  }
  if (res.files.length) {
    const dir = await folder();
    for (const f of res.files) out.push(`Saved ${await save(dir, f.name, f.data)} (${size(f.data.byteLength)})`);
  }
  for (const w of res.warnings ?? []) out.push(`Warning: ${w}`);
  for (const n of res.notes ?? []) out.push(n);
  return out.join("\n\n") || "Done. The tool gave no output.";
}

/* ---------------- server ---------------- */

export async function mcp({ version, root }: { version: string; root?: string }): Promise<void> {
  if (root !== undefined) {
    if (!existsSync(root)) throw new UnfckError("BAD_INPUT", `--root: “${root}” doesn't exist.`);
    root = realpathSync(resolve(root));
  }
  // stdout carries protocol messages only, so anything a library prints goes to stderr
  console.log = console.info = console.debug = console.warn = (...a: unknown[]) => console.error(...a);

  const client = createClient();
  const running = new Map<Id, AbortController>();
  const send = (m: Json) => process.stdout.write(JSON.stringify({ jsonrpc: "2.0", ...m }) + "\n");
  const serverInfo = { name: "unfck", title: "UNFCK", version, websiteUrl: "https://unfck.site/developers" };

  const run = async (a: Json, signal: AbortSignal, onProgress: (f: number | null, label?: string) => void): Promise<string> => {
    const tool = getTool(str(a, "tool", true)!);
    if (a.files !== undefined && !(Array.isArray(a.files) && a.files.every((f) => typeof f === "string"))) throw new UnfckError("BAD_INPUT", "“files” must be a list of file paths.");
    if (a.options !== undefined && !isObject(a.options)) throw new UnfckError("BAD_INPUT", "“options” must be an object of option values by id.");
    const files = (a.files as string[] | undefined)?.map((f) => checkPath(f, root));
    const given = str(a, "output_dir");
    const target = given === undefined ? undefined : checkPath(given, root);
    const input: RunInput = { options: a.options as Json | undefined };
    if (files?.length) input.files = files;
    if (a.text !== undefined) input.text = str(a, "text");
    if (a.text2 !== undefined) input.text2 = str(a, "text2");
    if ((tool.kind === "text" || tool.kind === "text2") && input.text === undefined && !files?.length) throw new UnfckError("BAD_INPUT", `${tool.id} needs “text”.`);
    const res = await client.run(tool.id, input, { signal, onProgress });
    let dir: Promise<string> | undefined;
    const folder = () =>
      (dir ??= (async () => {
        const d = target ?? (files?.length ? dirname(files[0]) : root ?? (await mkdtemp(join(tmpdir(), "unfck-"))));
        await mkdir(d, { recursive: true });
        return d;
      })());
    return report(res, folder);
  };

  const call = async (id: Id, params: Json): Promise<Json> => {
    const args = params.arguments ?? {};
    if (!isObject(args)) throw new RpcError(-32602, "arguments must be an object.");
    const text = (t: string, isError = false) => ({ content: [{ type: "text", text: t }], isError });
    const token = isObject(params._meta) ? params._meta.progressToken : undefined;
    let last = -1;
    const onProgress = (f: number | null, message?: string) => {
      // progress has to rise with every notification
      if ((typeof token !== "string" && typeof token !== "number") || f === null || f <= last || !running.has(id)) return;
      last = f;
      send({ method: "notifications/progress", params: { progressToken: token, progress: f, total: 1, ...(message ? { message } : {}) } });
    };
    try {
      if (params.name === "search_tools") return text(search(args));
      if (params.name === "describe_tool") return text(describe(args));
      if (params.name === "run_tool") return text(await run(args, running.get(id)!.signal, onProgress));
    } catch (e) {
      // the model can read these and correct itself
      const hint = e instanceof UnfckError && e.code === "UNKNOWN_TOOL" ? " Find the right id with search_tools." : e instanceof UnfckError && e.code === "BAD_OPTION" ? " See describe_tool for this tool's options." : "";
      return text(`${(e as Error)?.message ?? String(e)}${hint}`, true);
    }
    throw new RpcError(-32602, `Unknown tool: ${String(params.name)}`);
  };

  const handle = async (method: string, id: Id, params: Json): Promise<Json> => {
    const capabilities = { tools: {} };
    if (method === "initialize") {
      const wanted = String(params.protocolVersion);
      return { protocolVersion: LEGACY.includes(wanted) ? wanted : LEGACY[0], capabilities, serverInfo, instructions: INSTRUCTIONS };
    }
    const meta = isObject(params._meta) ? params._meta : {};
    const wanted = meta[`${META}protocolVersion`];
    const modern = wanted !== undefined || method === "server/discover";
    if (modern) {
      if (typeof wanted !== "string") throw new RpcError(-32602, `_meta["${META}protocolVersion"] is required.`);
      if (wanted !== MODERN) throw new RpcError(-32022, "Unsupported protocol version", { supported: [MODERN, ...LEGACY], requested: wanted });
      if (!isObject(meta[`${META}clientCapabilities`])) throw new RpcError(-32602, `_meta["${META}clientCapabilities"] is required.`);
    }
    const reply = (r: Json, cache = false): Json => (modern ? { resultType: "complete", ...r, ...(cache ? { ttlMs: 3_600_000, cacheScope: "public" } : {}), _meta: { [`${META}serverInfo`]: serverInfo } } : r);
    if (method === "server/discover") return reply({ supportedVersions: [MODERN, ...LEGACY], capabilities, instructions: INSTRUCTIONS }, true);
    if (method === "tools/list") return reply({ tools: TOOLS }, true);
    if (method === "tools/call") return reply(await call(id, params));
    if (method === "ping" && !modern) return {};
    throw new RpcError(-32601, `Method not found: ${method}`);
  };

  const receive = async (m: unknown): Promise<void> => {
    if (!isObject(m) || m.jsonrpc !== "2.0" || (typeof m.method !== "string" && !("result" in m) && !("error" in m))) {
      send({ id: null, error: { code: -32600, message: "Invalid request" } });
      return;
    }
    if (typeof m.method !== "string") return; // a response; this server sends no requests
    const params = isObject(m.params) ? m.params : {};
    if (!("id" in m)) {
      if (m.method === "notifications/cancelled") running.get(params.requestId as Id)?.abort();
      return;
    }
    const id = m.id as Id;
    if (typeof id !== "string" && typeof id !== "number") {
      send({ id: null, error: { code: -32600, message: "The request id must be a string or a number" } });
      return;
    }
    const ctrl = new AbortController();
    running.set(id, ctrl);
    let answer: Json;
    try {
      answer = { result: await handle(m.method, id, params) };
    } catch (e) {
      answer = { error: e instanceof RpcError ? { code: e.code, message: e.message, ...(e.data ? { data: e.data } : {}) } : { code: -32603, message: String((e as Error)?.message ?? e) } };
    }
    running.delete(id);
    if (!ctrl.signal.aborted) send({ id, ...answer }); // nothing is sent for a cancelled request
  };

  // Once a browser tool has run, Playwright's own SIGTERM and SIGHUP handlers close the browser but
  // leave this process running, so stopping has to be done here.
  const stop = () => {
    for (const c of running.values()) c.abort();
    setTimeout(() => process.exit(0), 3000).unref();
    void client.close().finally(() => process.exit(0));
  };
  for (const sig of ["SIGINT", "SIGTERM", "SIGHUP"] as const) process.once(sig, stop);

  if (process.stdin.isTTY) process.stderr.write("unfck mcp is waiting for an AI app on stdin. Setup: https://unfck.site/developers#mcp\n");
  for await (const line of createInterface({ input: process.stdin, crlfDelay: Infinity })) {
    if (!line.trim()) continue;
    let m: unknown;
    try {
      m = JSON.parse(line);
    } catch {
      send({ id: null, error: { code: -32700, message: "Parse error" } });
      continue;
    }
    // the 2025-03-26 revision allows batches; each request in one is answered on its own line
    for (const one of Array.isArray(m) ? m : [m]) void receive(one);
  }
  // the app closed the connection: stop what is running and leave
  for (const c of running.values()) c.abort();
  await client.close();
}
