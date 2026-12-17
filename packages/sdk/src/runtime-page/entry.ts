/**
 * The page the browser runtime loads in headless Chromium. It runs the site's own pipeline
 * (src/runtime/run.ts: file checks, lazy engines, error wording), so a tool behaves exactly as it
 * does on unfck.site. Input bytes are fetched from, and output bytes posted to, the SDK's local
 * server under a per-session secret path; only JSON crosses the DevTools channel.
 */
import { runTool } from "@/runtime/run";
import type { ToolDef, ToolInput, ToolOutput } from "@/registry/types";

interface FileRef {
  name: string;
  type: string;
  url: string;
}
interface Job {
  id: string;
  tool: ToolDef;
  text?: string;
  text2?: string;
  files?: FileRef[];
  values?: Record<string, unknown>;
  opts: Record<string, unknown>;
  outUrl: string;
}
interface OutRef {
  name: string;
  type: string;
  size: number;
  key: string;
}

declare global {
  interface Window {
    __unfck: { ready: true; run(job: Job): Promise<unknown>; cancel(id: string): void };
    __unfckProgress?: (id: string, fraction: number | null, label?: string) => void;
  }
}

const running = new Map<string, AbortController>();

async function upload(outUrl: string, blob: Blob, key: string): Promise<void> {
  const res = await fetch(`${outUrl}/${key}`, { method: "POST", body: blob });
  if (!res.ok) throw new Error(`couldn't hand the result back to the SDK (HTTP ${res.status})`);
}

window.__unfck = {
  ready: true,
  async run(job) {
    const ctrl = new AbortController();
    running.set(job.id, ctrl);
    try {
      const input: ToolInput = { text: job.text, text2: job.text2, values: job.values };
      if (job.files) {
        input.files = await Promise.all(
          job.files.map(async (f) => {
            const res = await fetch(f.url);
            if (!res.ok) throw new Error(`couldn't read input ${f.name} (HTTP ${res.status})`);
            return new File([await res.blob()], f.name, { type: f.type });
          }),
        );
      }
      const out: ToolOutput = await runTool(job.tool, input, job.opts, {
        signal: ctrl.signal,
        onProgress: (f, label) => window.__unfckProgress?.(job.id, f, label),
      });
      const files: OutRef[] = [];
      let n = 0;
      for (const f of out.files ?? []) {
        const key = `${job.id}-${n++}`;
        await upload(job.outUrl, f.blob, key);
        files.push({ name: f.name, type: f.blob.type || "application/octet-stream", size: f.blob.size, key });
      }
      return { ok: true, out: { text: out.text, lang: out.lang, html: out.richHtml ?? out.html, table: out.table, stats: out.stats, diff: out.diff, notes: out.notes, warnings: out.warnings, files } };
    } catch (e) {
      const err = e as Error;
      return { ok: false, name: err?.name ?? "Error", message: err?.message ?? String(e) };
    } finally {
      running.delete(job.id);
    }
  },
  cancel(id) {
    running.get(id)?.abort();
  },
};
