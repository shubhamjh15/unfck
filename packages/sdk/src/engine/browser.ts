/**
 * Browser runtime: runs tools inside a local headless Chromium on the page built from the site's own
 * code (dist/runtime). Input and output bytes move over a loopback HTTP server under a random
 * per-session path; only JSON crosses the DevTools channel.
 *
 * Network: the page may reach the loopback server and the two engine CDNs (jsDelivr for the video
 * engine, Hugging Face for the background-removal model). Those downloads are cached on disk, so
 * they happen once per machine. Every other request is blocked: files never leave the machine.
 */
import { createHash, randomBytes } from "node:crypto";
import { existsSync, mkdirSync } from "node:fs";
import { readFile, rename, writeFile, stat } from "node:fs/promises";
import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import { cpus, homedir } from "node:os";
import { extname, join, normalize, sep } from "node:path";
import { DIST } from "../paths";
import { UnfckError } from "../errors";
import type { Prepared } from "../inputs";
import type { ToolEntry } from "../manifest";
import type { ClientOptions } from "../types";
import type { RawResult } from "./result";
import { toDef } from "./shared";

/* playwright-core is an optional dependency; typed loosely so the package builds without it */
/* eslint-disable @typescript-eslint/no-explicit-any */
type Page = any;
type Browser = any;
type Context = any;

const STATIC_TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".wasm": "application/wasm",
  ".woff2": "font/woff2",
  ".gz": "application/octet-stream",
  ".map": "application/json",
};

/** hosts the page may download engines from (cached on disk) */
const ENGINE_HOSTS = /^(cdn\.jsdelivr\.net|huggingface\.co|[a-z0-9-]+\.huggingface\.co|[a-z0-9-]+\.hf\.co|[a-z0-9.-]+\.xethub\.hf\.co)$/i;

/** Dates, times and number formats follow this machine (as Node's Intl does), so both runtimes agree. */
function hostLocale(): { locale?: string; timezoneId?: string } {
  const r = Intl.DateTimeFormat().resolvedOptions();
  return { ...(r.locale && { locale: r.locale }), ...(r.timeZone && { timezoneId: r.timeZone }) };
}

interface PagePool {
  page: Page;
  uses: number;
  /** set while a job runs on this page: called if the tab crashes */
  crash?: () => void;
}

export class BrowserRuntime {
  private opts: Required<Pick<ClientOptions, "concurrency">> & ClientOptions;
  private root = join(DIST, "runtime");
  private secret = randomBytes(18).toString("hex");
  private server: Server | null = null;
  private base = "";
  private browser: Browser = null;
  private context: Context = null;
  private starting: Promise<void> | null = null;
  private idle: PagePool[] = [];
  private total = 0;
  private waiters: ((p: PagePool | null) => void)[] = [];
  private inputs = new Map<string, { data: Uint8Array; type: string }>();
  private outputs = new Map<string, Uint8Array>();
  private progress = new Map<string, (f: number | null, label?: string) => void>();
  private inflight = new Map<string, Promise<{ status: number; type: string; body: Buffer }>>();
  private active = 0;
  private idleTimer: ReturnType<typeof setTimeout> | null = null;
  private closed = false;

  constructor(opts: ClientOptions & { idleTimeout?: number } = {}) {
    this.opts = { ...opts, concurrency: Math.max(1, Math.floor(opts.concurrency ?? Math.min(4, Math.max(1, cpus().length)))) };
    if (!existsSync(join(this.root, "index.html"))) throw new UnfckError("INTERNAL", `The browser runtime is missing from this install (${this.root}). Reinstall the package.`);
  }

  private get cacheDir() {
    return this.opts.cacheDir ?? process.env.UNFCK_CACHE_DIR ?? join(process.env.XDG_CACHE_HOME ?? join(homedir(), ".cache"), "unfck");
  }

  /* ---------------- loopback server ---------------- */

  private async serve(req: IncomingMessage, res: ServerResponse) {
    try {
      const url = new URL(req.url ?? "/", "http://x");
      const path = decodeURIComponent(url.pathname);
      const priv = `/__s/${this.secret}/`;
      if (path.startsWith(priv)) {
        const [kind, key] = path.slice(priv.length).split("/");
        if (kind === "in" && req.method === "GET") {
          const f = this.inputs.get(key);
          if (!f) return void res.writeHead(404).end();
          res.writeHead(200, { "content-type": f.type || "application/octet-stream", "content-length": f.data.byteLength, "cache-control": "no-store" });
          return void res.end(f.data);
        }
        if (kind === "out" && req.method === "POST") {
          const chunks: Buffer[] = [];
          for await (const c of req) chunks.push(c as Buffer);
          const b = Buffer.concat(chunks);
          this.outputs.set(key, new Uint8Array(b.buffer, b.byteOffset, b.byteLength));
          return void res.writeHead(204).end();
        }
        return void res.writeHead(404).end();
      }
      if (req.method !== "GET" && req.method !== "HEAD") return void res.writeHead(405).end();
      let rel = path === "/" ? "index.html" : path.slice(1);
      if (rel === "vendor/heic/frame") rel = "vendor/heic/frame.html";
      const file = normalize(join(this.root, rel));
      if (!file.startsWith(normalize(this.root + sep)) && file !== normalize(this.root)) return void res.writeHead(403).end();
      let body: Buffer;
      try {
        body = await readFile(file);
      } catch {
        return void res.writeHead(404).end();
      }
      res.writeHead(200, { "content-type": STATIC_TYPES[extname(file)] ?? "application/octet-stream", "content-length": body.byteLength, "cache-control": "no-cache" });
      res.end(req.method === "HEAD" ? undefined : body);
    } catch (e) {
      if (!res.headersSent) res.writeHead(500);
      res.end(String((e as Error)?.message ?? e));
    }
  }

  /* ---------------- engine download cache ---------------- */

  private async cached(url: string): Promise<{ status: number; type: string; body: Buffer }> {
    const dir = join(this.cacheDir, "http");
    const key = createHash("sha256").update(url).digest("hex");
    const bodyPath = join(dir, key);
    const metaPath = bodyPath + ".json";
    try {
      const meta = JSON.parse(await readFile(metaPath, "utf8")) as { type: string; size: number };
      const s = await stat(bodyPath);
      if (s.size === meta.size) return { status: 200, type: meta.type, body: await readFile(bodyPath) };
    } catch {
      /* not cached yet */
    }
    let p = this.inflight.get(url);
    if (!p) {
      p = (async () => {
        const res = await fetch(url, { redirect: "follow" });
        const body = Buffer.from(await res.arrayBuffer());
        const type = res.headers.get("content-type") ?? "application/octet-stream";
        if (res.ok) {
          mkdirSync(dir, { recursive: true });
          const tmp = `${bodyPath}.${process.pid}.${randomBytes(4).toString("hex")}.tmp`;
          await writeFile(tmp, body);
          await rename(tmp, bodyPath);
          await writeFile(metaPath, JSON.stringify({ url, type, size: body.byteLength }));
        }
        return { status: res.status, type, body };
      })().finally(() => this.inflight.delete(url));
      this.inflight.set(url, p);
    }
    return p;
  }

  /* ---------------- browser ---------------- */

  private async launch(): Promise<void> {
    let pw: any;
    try {
      pw = await import("playwright-core");
    } catch {
      throw new UnfckError("NO_BROWSER", "This tool runs in a headless browser and playwright-core isn't installed. Run: npm install playwright-core");
    }
    const chromium = pw.chromium ?? pw.default?.chromium;
    const args = ["--disable-dev-shm-usage", "--no-first-run", "--disable-extensions", "--mute-audio"];
    const tries: { label: string; opts: Record<string, unknown> }[] = [];
    const explicit = this.opts.executablePath ?? process.env.UNFCK_BROWSER;
    if (explicit) tries.push({ label: explicit, opts: { executablePath: explicit } });
    else {
      // Chrome and Edge first: they decode AAC/M4A and H.264 like the browsers the site's visitors use;
      // open-source Chromium builds can't, so they come last.
      tries.push({ label: "Google Chrome", opts: { channel: "chrome" } }, { label: "Microsoft Edge", opts: { channel: "msedge" } });
      try {
        const p = chromium.executablePath();
        if (p && existsSync(p)) tries.push({ label: "Playwright's Chromium", opts: {} });
      } catch {
        /* no managed browser */
      }
      tries.push({ label: "Chromium", opts: { channel: "chromium" } });
    }
    const errs: string[] = [];
    for (const t of tries) {
      try {
        this.browser = await chromium.launch({ headless: true, args, ...t.opts });
        break;
      } catch (e) {
        errs.push(`${t.label}: ${String((e as Error)?.message ?? e).split("\n")[0]}`);
      }
    }
    if (!this.browser) {
      throw new UnfckError("NO_BROWSER", explicit ? `Couldn't start the browser at ${explicit}. ${errs[0] ?? ""}` : "This tool runs in a headless browser and none was found. Install one with: npx playwright-core install chromium (or install Google Chrome), or set UNFCK_BROWSER to a Chromium-based browser's path.");
    }
    this.context = await this.browser.newContext({ serviceWorkers: "block", acceptDownloads: false, viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1, ...hostLocale() });
    await this.context.exposeFunction("__unfckProgress", (id: string, f: number | null, label?: string) => this.progress.get(id)?.(f, label));
    const origin = this.base;
    await this.context.route("**/*", async (route: any) => {
      const req = route.request();
      const url: string = req.url();
      if (url.startsWith(origin + "/") || url === origin || url.startsWith("data:") || url.startsWith("blob:")) return route.continue();
      let host = "";
      try {
        host = new URL(url).hostname;
      } catch {
        return route.abort("blockedbyclient");
      }
      if (!ENGINE_HOSTS.test(host)) return route.abort("blockedbyclient");
      if (req.method() !== "GET") return route.continue();
      try {
        const r = await this.cached(url);
        await route.fulfill({ status: r.status, body: r.body, headers: { "content-type": r.type, "access-control-allow-origin": "*", "cache-control": "no-store" } });
      } catch {
        await route.abort("internetdisconnected");
      }
    });
    this.browser.on("disconnected", () => {
      if (!this.closed) this.reset();
    });
  }

  private reset() {
    this.browser = null;
    this.context = null;
    this.starting = null;
    this.idle = [];
    this.total = 0;
    for (const w of this.waiters.splice(0)) w(null);
  }

  private start(): Promise<void> {
    if (this.closed) return Promise.reject(new UnfckError("INTERNAL", "This client was closed. Create a new one."));
    this.starting ??= (async () => {
      if (!this.server) {
        const srv = createServer((q, s) => void this.serve(q, s));
        await new Promise<void>((ok, bad) => srv.once("error", bad).listen(0, "127.0.0.1", () => ok()));
        srv.unref();
        this.server = srv;
        const addr = srv.address();
        this.base = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
      }
      await this.launch();
    })().catch((e) => {
      this.starting = null;
      throw e;
    });
    return this.starting;
  }

  private async newPage(): Promise<PagePool> {
    const page = await this.context.newPage();
    const pool: PagePool = { page, uses: 0 };
    page.on("dialog", (d: any) => void d.dismiss().catch(() => {}));
    page.on("crash", () => pool.crash?.());
    await page.goto(`${this.base}/index.html`, { waitUntil: "load" });
    await page.waitForFunction(() => (window as any).__unfck?.ready === true, null, { timeout: 30_000 });
    return pool;
  }

  private async acquire(): Promise<PagePool> {
    for (;;) {
      await this.start();
      const p = this.idle.pop();
      if (p && !p.page.isClosed()) return p;
      if (p) {
        this.total = Math.max(0, this.total - 1);
        continue;
      }
      if (this.total < this.opts.concurrency) {
        this.total++;
        try {
          return await this.newPage();
        } catch (e) {
          this.total--;
          throw new UnfckError("INTERNAL", `The browser runtime didn't start: ${(e as Error)?.message ?? e}`);
        }
      }
      const got = await new Promise<PagePool | null>((r) => this.waiters.push(r));
      if (got) return got;
    }
  }

  private release(p: PagePool, healthy: boolean) {
    p.uses++;
    if (!healthy || p.uses >= 100 || p.page.isClosed()) {
      this.total = Math.max(0, this.total - 1); // the count may already have been reset by a browser restart
      void p.page.close().catch(() => {});
      const w = this.waiters.shift();
      if (w) w(null);
      return;
    }
    const w = this.waiters.shift();
    if (w) w(p);
    else this.idle.push(p);
  }

  /* ---------------- jobs ---------------- */

  async run(t: ToolEntry, input: Prepared, values: Record<string, unknown> | undefined, opts: Record<string, unknown>, o: { signal: AbortSignal; onProgress?: (f: number | null, label?: string) => void; timeout: number; idleTimeout?: number }): Promise<RawResult> {
    if (o.signal.aborted) throw new UnfckError("ABORTED", "Cancelled.");
    this.active++;
    if (this.idleTimer) clearTimeout(this.idleTimer);
    const id = randomBytes(9).toString("hex");
    const inKeys: string[] = [];
    let pool: PagePool | null = null;
    let healthy = true;
    try {
      pool = await this.acquire();
      const files = (input.files ?? []).map((f, i) => {
        const key = `${id}-${i}`;
        inKeys.push(key);
        this.inputs.set(key, { data: f.data, type: f.type });
        return { name: f.name, type: f.type, url: `${this.base}/__s/${this.secret}/in/${key}` };
      });
      if (o.onProgress) this.progress.set(id, o.onProgress);
      const job = { id, tool: toDef(t), text: input.text, text2: input.text2, values, opts, files: input.files ? files : undefined, outUrl: `${this.base}/__s/${this.secret}/out` };
      const page = pool.page;
      let stop: (e: UnfckError) => void = () => {};
      const stopped = new Promise<never>((_, bad) => (stop = bad));
      const onAbort = () => stop(new UnfckError("ABORTED", "Cancelled."));
      o.signal.addEventListener("abort", onAbort, { once: true });
      const timer = setTimeout(() => stop(new UnfckError("TIMEOUT", `${t.id} took longer than ${Math.round(o.timeout / 1000)} s and was stopped. Raise the timeout for big files.`)), o.timeout);
      const crashed = new Promise<never>((_, bad) => (pool!.crash = () => bad(new UnfckError("INTERNAL", `The browser tab crashed while running ${t.id} (often: out of memory on a very large file).`))));
      // the race below observes these; the catches keep a late rejection from being "unhandled"
      stopped.catch(() => {});
      crashed.catch(() => {});
      let res: any;
      try {
        res = await Promise.race([page.evaluate((j: any) => (window as any).__unfck.run(j), job), stopped, crashed]);
      } catch (e) {
        healthy = false;
        void page.evaluate((jid: string) => (window as any).__unfck.cancel(jid), id).catch(() => {});
        if (e instanceof UnfckError) throw e;
        throw new UnfckError("INTERNAL", `The browser runtime failed while running ${t.id}: ${String((e as Error)?.message ?? e).split("\n")[0]}`);
      } finally {
        clearTimeout(timer);
        o.signal.removeEventListener("abort", onAbort);
        pool.crash = undefined;
      }
      if (!res.ok) {
        if (res.name === "AbortError") throw new UnfckError("ABORTED", "Cancelled.");
        const err = new Error(res.message);
        err.name = res.name;
        throw err;
      }
      const out = res.out;
      const files2 = out.files.map((f: { name: string; type: string; size: number; key: string }) => {
        const data = this.outputs.get(f.key);
        this.outputs.delete(f.key);
        if (!data || data.byteLength !== f.size) throw new UnfckError("INTERNAL", `Output ${f.name} didn't arrive intact from the browser runtime.`);
        return { name: f.name, type: f.type, data };
      });
      return { text: out.text, lang: out.lang, html: out.html, table: out.table, stats: out.stats, diff: out.diff, notes: out.notes, warnings: out.warnings, files: files2 };
    } finally {
      for (const k of inKeys) this.inputs.delete(k);
      for (const k of [...this.outputs.keys()]) if (k.startsWith(id + "-")) this.outputs.delete(k);
      this.progress.delete(id);
      if (pool) this.release(pool, healthy);
      this.active--;
      if (this.active === 0 && o.idleTimeout && o.idleTimeout > 0) {
        this.idleTimer = setTimeout(() => void this.shutdown(), o.idleTimeout);
        this.idleTimer.unref?.();
      }
    }
  }

  /** stop the browser but keep the client usable (it restarts on the next run) */
  private async shutdown() {
    if (this.active > 0) return;
    const b = this.browser;
    this.reset();
    await b?.close().catch(() => {});
  }

  async close(): Promise<void> {
    this.closed = true;
    if (this.idleTimer) clearTimeout(this.idleTimer);
    const b = this.browser;
    this.reset();
    await b?.close().catch(() => {});
    await new Promise<void>((r) => (this.server ? this.server.close(() => r()) : r()));
    this.server = null;
  }
}
