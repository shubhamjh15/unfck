// Compiled against dist/index.d.ts by test/run.mjs: the public types must describe real usage.
import { run, createClient, getTool, listTools, searchTools, UnfckError, type RunResult, type Tool, type ErrorCode } from "unfck-tools";

async function main(): Promise<void> {
  const r: RunResult = await run("json-formatter", { text: "{}", options: { indent: "2" } });
  const text: string | undefined = r.text;
  const bytes: Uint8Array | undefined = r.files[0]?.data;
  const c = createClient({ concurrency: 2, cacheDir: "/tmp/x" });
  await c.run("compress-pdf", { files: ["a.pdf", { name: "b.pdf", data: new Uint8Array() }, new Blob([])] }, { runtime: "browser", timeout: 1000, signal: new AbortController().signal, onProgress: (f, l) => void [f, l] });
  await c.close();
  const t: Tool = getTool("merge-pdf");
  const n: number = listTools().length + searchTools("pdf").length + t.options.length;
  try {
    await run("x");
  } catch (e) {
    if (e instanceof UnfckError) {
      const code: ErrorCode = e.code;
      void code;
    }
  }
  void [text, bytes, n];
}
void main;
