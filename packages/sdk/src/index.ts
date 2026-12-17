/**
 * unfck: the tools of unfck.site as a library. Every tool runs on this machine, either in this
 * Node process or in a local headless Chromium; nothing is uploaded anywhere.
 */
import { UnfckError } from "./errors";
import { entry, getTool, interactiveOnly, listCategories, listTools } from "./manifest";
import { prepareOptions } from "./options";
import { prepareInput } from "./inputs";
import type { BrowserRuntime } from "./engine/browser";
import type { Client, ClientOptions, RunInput, RunOptions, RunResult, Tool } from "./types";

export { UnfckError, getTool, listTools, listCategories, interactiveOnly };
export type { ErrorCode } from "./errors";
export type * from "./types";

const DEFAULT_TIMEOUT = 10 * 60_000;

function mapError(e: unknown, tool: string): UnfckError {
  if (e instanceof UnfckError) return e;
  const err = e as Error;
  if (err?.name === "AbortError") return new UnfckError("ABORTED", "Cancelled.");
  if (err?.name === "ToolError") {
    const m = /^Something went wrong while processing: ([\s\S]*)$/.exec(err.message);
    return m ? new UnfckError("INTERNAL", `${tool} failed unexpectedly: ${m[1]}. Please report it at https://github.com/shubhamjh15/unfck/issues`) : new UnfckError("TOOL", err.message);
  }
  return new UnfckError("INTERNAL", `${tool} failed unexpectedly: ${err?.message ?? String(e)}. Please report it at https://github.com/shubhamjh15/unfck/issues`);
}

class UnfckClient implements Client {
  private browser: BrowserRuntime | null = null;
  private closed = false;
  constructor(private readonly opts: ClientOptions & { idleTimeout?: number } = {}) {}

  private async getBrowser(): Promise<BrowserRuntime> {
    if (!this.browser) {
      const { BrowserRuntime } = await import("./engine/browser");
      this.browser = new BrowserRuntime(this.opts);
    }
    return this.browser;
  }

  async run(toolId: string, input: RunInput = {}, ro: RunOptions = {}): Promise<RunResult> {
    if (this.closed) throw new UnfckError("INTERNAL", "This client was closed. Create a new one with createClient().");
    const t = entry(toolId);
    const want = ro.runtime ?? "auto";
    if (!["auto", "node", "browser"].includes(want)) throw new UnfckError("BAD_OPTION", `runtime must be "auto", "node" or "browser"; got ${JSON.stringify(want)}.`);
    const runtime = want === "auto" ? t.runtime : want;
    if (runtime === "node" && t.runtime !== "node") throw new UnfckError("RUNTIME_UNSUPPORTED", `${t.id} needs a browser engine (canvas, audio, video or PDF rendering), so it can't run in plain Node. Leave runtime on "auto".`);
    const { values, opts } = prepareOptions(t, input.options);
    const prepared = await prepareInput(t, input);
    const signal = ro.signal ?? new AbortController().signal;
    const timeout = ro.timeout ?? DEFAULT_TIMEOUT;
    if (!(timeout > 0)) throw new UnfckError("BAD_OPTION", "timeout must be a positive number of milliseconds.");
    const t0 = performance.now();
    try {
      let raw;
      if (runtime === "node") {
        const { runInNode } = await import("./engine/node");
        let timer: ReturnType<typeof setTimeout> | undefined;
        const ctrl = new AbortController();
        const onAbort = () => ctrl.abort();
        signal.addEventListener("abort", onAbort, { once: true });
        if (signal.aborted) ctrl.abort();
        const stopped = new Promise<never>((_, bad) => {
          timer = setTimeout(() => {
            ctrl.abort();
            bad(new UnfckError("TIMEOUT", `${t.id} took longer than ${Math.round(timeout / 1000)} s and was stopped.`));
          }, timeout);
          ctrl.signal.addEventListener("abort", () => bad(new UnfckError("ABORTED", "Cancelled.")), { once: true });
        });
        stopped.catch(() => {});
        try {
          raw = await Promise.race([runInNode(t, prepared, values, opts, ctrl.signal, ro.onProgress), stopped]);
        } finally {
          clearTimeout(timer);
          signal.removeEventListener("abort", onAbort);
        }
      } else {
        raw = await (await this.getBrowser()).run(t, prepared, values, opts, { signal, onProgress: ro.onProgress, timeout, idleTimeout: this.opts.idleTimeout });
      }
      const result: RunResult = { tool: t.id, runtime, ms: Math.round(performance.now() - t0), files: raw.files };
      for (const k of ["text", "lang", "html", "table", "stats", "diff", "notes", "warnings"] as const) if (raw[k] !== undefined && raw[k] !== null) (result as unknown as Record<string, unknown>)[k] = raw[k];
      return result;
    } catch (e) {
      throw mapError(e, t.id);
    }
  }

  async close(): Promise<void> {
    this.closed = true;
    const b = this.browser;
    this.browser = null;
    await b?.close();
  }
}

/** A client with its own browser runtime. Call close() when done. */
export function createClient(options: ClientOptions = {}): Client {
  return new UnfckClient(options);
}

/* The shared client behind run(): its browser stops by itself 3 s after the last job, so a script
 * that never calls close() still exits. */
let shared: UnfckClient | null = null;

/** Runs one tool. `input` is { text, text2, files, options } as the tool needs. */
export function run(tool: string, input?: RunInput, options?: RunOptions): Promise<RunResult> {
  shared ??= new UnfckClient({ idleTimeout: 3000 });
  return shared.run(tool, input, options);
}

/** Stops the shared client's browser now (optional; it also stops itself when idle). */
export async function close(): Promise<void> {
  const s = shared;
  shared = null;
  await s?.close();
}

/** Tools whose name, id or description matches every word of the query. */
export function searchTools(query: string): Tool[] {
  const words = String(query ?? "").toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return listTools();
  const scored = listTools()
    .map((t) => {
      const name = t.name.toLowerCase();
      const hay = `${t.id} ${name} ${t.description.toLowerCase()} ${t.inputFormats.join(" ").toLowerCase()} ${t.outputFormats.join(" ").toLowerCase()}`;
      if (!words.every((w) => hay.includes(w))) return null;
      return { t, s: words.filter((w) => name.includes(w)).length * 2 + words.filter((w) => t.id.includes(w)).length };
    })
    .filter(Boolean) as { t: Tool; s: number }[];
  return scored.sort((a, b) => b.s - a.s).map((x) => x.t);
}
