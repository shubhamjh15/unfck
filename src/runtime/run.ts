import { movingDefault } from "./moving";
import { loadProcessor } from "@/processors";
import { ToolError, type ToolDef, type ToolInput, type ToolOutput } from "@/registry/types";
import { signatureAllowed, sniff } from "./sniff";
import { track } from "./analytics";

export function defaultOptions(tool: ToolDef): Record<string, unknown> {
  const o: Record<string, unknown> = {};
  for (const s of tool.options ?? []) if (s.default !== undefined) o[s.id] = s.default;
  for (const s of tool.fields ?? []) if (s.default !== undefined) o[s.id] = s.default;
  return o;
}

/** The same defaults with the calendar ones ("today") worked out now rather than when the page was built. */
export function freshDefaults(tool: ToolDef, now = new Date()): Record<string, unknown> {
  const o = defaultOptions(tool);
  for (const s of [...(tool.options ?? []), ...(tool.fields ?? [])]) if (s.now) o[s.id] = movingDefault(s.now, now);
  return o;
}

/** Soft ceilings: above these we warn about device memory but still allow the run. */
export const LARGE_FILE_WARN = 1024 * 1024 * 1024; // 1 GB

export async function validateFiles(tool: ToolDef, files: File[]): Promise<void> {
  const min = tool.minFiles ?? 1;
  if (tool.maxFiles !== undefined && files.length > tool.maxFiles)
    throw new ToolError(min === tool.maxFiles ? `Choose exactly ${min} files. Remove the extras and try again.` : `Choose up to ${tool.maxFiles} files.`);
  if (files.length < min) throw new ToolError(min === 1 ? "Choose a file first." : `Choose at least ${min} files.`);
  if (!tool.multiple && files.length > 1) throw new ToolError("This tool takes one file at a time.");
  for (const f of files) {
    if (f.size === 0) throw new ToolError(`\u201c${f.name}\u201d is empty (0 bytes).`);
    const s = await sniff(f);
    const r = signatureAllowed(tool.accept, s, f.name);
    if (!r.ok) throw new ToolError(`\u201c${f.name}\u201d: ${r.reason}`);
  }
}

export interface RunOptions {
  signal?: AbortSignal;
  onProgress?: (fraction: number | null, label?: string) => void;
}

export async function runTool(tool: ToolDef, input: ToolInput, opts: Record<string, unknown>, run: RunOptions = {}): Promise<ToolOutput> {
  const signal = run.signal ?? new AbortController().signal;
  const merged = { ...defaultOptions(tool), ...opts };
  if (tool.kind === "file") await validateFiles(tool, input.files ?? []);
  const processor = await loadProcessor(tool);
  if (signal.aborted) throw new DOMException("Cancelled", "AbortError");
  track("processing_started", { tool: tool.id });
  const t0 = performance.now();
  try {
    const out = await processor(input, merged, {
      signal,
      progress: (f, l) => run.onProgress?.(f, l),
      params: tool.params ?? {},
    });
    track("processing_completed", { tool: tool.id, ms: Math.round(performance.now() - t0) });
    return out;
  } catch (e) {
    if ((e as Error)?.name === "AbortError") {
      track("processing_cancelled", { tool: tool.id });
      throw e;
    }
    track("processing_failed", { tool: tool.id, kind: e instanceof ToolError ? "user" : "internal" });
    if (e instanceof ToolError) throw e;
    // unexpected engine error: surface an honest message, keep details for debugging
    console.error(`[${tool.id}]`, e);
    const msg = (e as Error)?.message ?? String(e);
    if (/memory|allocation|Array buffer allocation failed|out of memory/i.test(msg)) throw new ToolError("Your device ran out of memory for this file. Try a smaller file, close other tabs, or use a desktop browser.");
    if (/Loading (CSS )?chunk|dynamically imported module|Importing a module script failed|Failed to fetch/i.test(msg)) throw new ToolError(navigator.onLine === false ? "You're offline and this tool still has to load one part of itself. Connect for a moment, then try again." : "Part of this tool didn't load. Check your connection, reload the page and try again.");
    throw new ToolError(`Something went wrong while processing: ${msg}`);
  }
}

export function isToolError(e: unknown): e is ToolError {
  return e instanceof ToolError || (e as Error)?.name === "ToolError";
}
