/**
 * In-process runtime: the site's own runner and processors, bundled for Node. Only tools listed in
 * node-tools.json (verified by the SDK's end-to-end suite to give the same output as Chromium)
 * are routed here.
 */
import { runTool } from "@/runtime/run";
import type { ToolOutput } from "@/registry/types";
import type { ToolEntry } from "../manifest";
import type { Prepared } from "../inputs";
import { toDef } from "./shared";
import type { RawResult } from "./result";

export async function runInNode(t: ToolEntry, input: Prepared, values: Record<string, unknown> | undefined, opts: Record<string, unknown>, signal: AbortSignal, onProgress?: (f: number | null, label?: string) => void): Promise<RawResult> {
  const files = input.files?.map((f) => new File([f.data as BlobPart], f.name, { type: f.type }));
  const out: ToolOutput = await runTool(toDef(t), { text: input.text, text2: input.text2, files, values }, opts, { signal, onProgress });
  return {
    text: out.text,
    lang: out.lang,
    html: out.richHtml ?? out.html,
    table: out.table,
    stats: out.stats,
    diff: out.diff,
    notes: out.notes,
    warnings: out.warnings,
    files: await Promise.all((out.files ?? []).map(async (f) => ({ name: f.name, type: f.blob.type || "application/octet-stream", data: new Uint8Array(await f.blob.arrayBuffer()) }))),
  };
}
