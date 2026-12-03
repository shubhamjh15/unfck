/**
 * In-browser tool test runner. Runs every published tool's explicit cases plus
 * the generic contract (PRD \u00a710.2) in a real browser, and returns a report.
 */
import { ALL_TOOLS } from "@/registry";
import { ToolError, type ToolDef, type ToolOutput } from "@/registry/types";
import { runTool } from "@/runtime/run";
import { sniff } from "@/runtime/sniff";
import { allCases } from "./index";
import { garbageFile } from "./fixtures";
import type { Case } from "./types";

export interface CaseResult {
  name: string;
  status: "pass" | "fail";
  ms: number;
  detail?: string;
}
export interface ToolResult {
  id: string;
  category: string;
  engine: string;
  published: boolean;
  status: "pass" | "fail" | "missing-tests" | "e2e";
  cases: CaseResult[];
}

const TIMEOUT = (t: ToolDef) => (t.engine === "media" || t.engine === "video" ? 300_000 : ["pdf", "image", "doc", "archive", "data"].includes(t.engine) ? 60_000 : 30_000);

async function withTimeout<T>(p: Promise<T>, ms: number): Promise<T> {
  let h: ReturnType<typeof setTimeout>;
  return Promise.race([p.finally(() => clearTimeout(h)), new Promise<T>((_r, rej) => (h = setTimeout(() => rej(new Error(`timed out after ${ms / 1000}s`)), ms)))]);
}

const EXT_SIG: Record<string, string[]> = { png: ["png"], jpg: ["jpg"], jpeg: ["jpg"], webp: ["webp"], gif: ["gif"], pdf: ["pdf"], zip: ["zip"], docx: ["zip"], xlsx: ["zip"], epub: ["zip"], wav: ["wav"], mp3: ["mp3"], ogg: ["ogg"], flac: ["flac"], mp4: ["mp4", "mov", "m4a"], m4a: ["mp4", "m4a"], webm: ["webm"], ico: ["ico"], bmp: ["bmp"], gz: ["gz"], svg: ["svg", "xml"], tiff: ["tiff"], avif: ["avif"] };

/** Output integrity: every produced file is non-empty and its bytes match its extension. */
async function checkOutputFiles(out: ToolOutput): Promise<string | undefined> {
  for (const f of out.files ?? []) {
    if (!f.blob || f.blob.size === 0) return `output ${f.name} is empty`;
    const ext = f.name.split(".").pop()?.toLowerCase() ?? "";
    const want = EXT_SIG[ext];
    if (want) {
      const s = await sniff(f.blob);
      if (!s || !want.includes(s.ext)) return `output ${f.name} has signature ${s?.ext ?? "unknown"}, expected ${want.join("/")}`;
    }
  }
}

async function runCase(tool: ToolDef, c: Case): Promise<CaseResult> {
  const t0 = performance.now();
  const done = (status: "pass" | "fail", detail?: string): CaseResult => ({ name: c.name, status, ms: Math.round(performance.now() - t0), detail });
  try {
    const input = typeof c.input === "function" ? await c.input() : c.input;
    const testTool = c.params ? { ...tool, params: { ...tool.params, ...c.params } } : tool;
    const out = await withTimeout(runTool(testTool, input, c.opts ?? {}), TIMEOUT(tool));
    if (c.error) return done("fail", "expected a ToolError but the tool succeeded");
    const integrity = await checkOutputFiles(out);
    if (integrity) return done("fail", integrity);
    const r = c.check ? await c.check(out) : undefined;
    return r ? done("fail", r) : done("pass");
  } catch (e) {
    if (c.error && (e instanceof ToolError || (e as Error)?.name === "ToolError")) return done("pass");
    return done("fail", `${(e as Error)?.name}: ${(e as Error)?.message ?? e}`);
  }
}

/** Generic contract cases applied to every tool of a kind (Tests B and C). */
function contractCases(tool: ToolDef): Case[] {
  const cs: Case[] = [];
  if (tool.kind === "file") {
    cs.push({ name: "contract: no file is rejected clearly", input: { files: [] }, error: true });
    if (tool.accept && tool.accept !== "*/*" && !/text\/|\.txt|\.csv|\.json|\.md|\.html|\.xml|\.srt|\.vtt|\.svg|\.rtf|\.tsv/.test(tool.accept)) {
      cs.push({ name: "contract: garbage bytes are rejected clearly", input: () => ({ files: Array.from({ length: tool.minFiles ?? 1 }, () => garbageFile("broken." + (tool.accept!.split(",")[0].replace(/^\.|^.*\//, "") || "bin"))) }), error: true });
    }
  }
  if (tool.kind === "text" || tool.kind === "text2") {
    cs.push({
      name: "contract: empty input never crashes",
      input: { text: "", text2: "" },
      check: () => undefined,
    });
  }
  return cs;
}

export async function runAll(filter?: (t: ToolDef) => boolean, onTool?: (r: ToolResult, k: number, n: number) => void): Promise<ToolResult[]> {
  const suites = await allCases();
  const tools = ALL_TOOLS.filter((t) => (filter ? filter(t) : true));
  const results: ToolResult[] = [];
  let k = 0;
  for (const tool of tools) {
    const explicit = suites[tool.id] ?? [];
    let res: ToolResult;
    // custom (interactive) tools are exercised by the Playwright suite in scripts/e2e
    if (!explicit.length && tool.kind === "custom") res = { id: tool.id, category: tool.category, engine: tool.engine, published: tool.isPublished, status: "e2e", cases: [] };
    else if (!explicit.length) res = { id: tool.id, category: tool.category, engine: tool.engine, published: tool.isPublished, status: "missing-tests", cases: [] };
    else {
      const cases: CaseResult[] = [];
      for (const c of [...explicit, ...contractCases(tool)]) {
        const r = await runCase(tool, c);
        // contract "empty input never crashes": a ToolError is an acceptable, clear outcome
        if (c.name.startsWith("contract: empty") && r.status === "fail" && /^ToolError/.test(r.detail ?? "")) r.status = "pass";
        cases.push(r);
      }
      res = { id: tool.id, category: tool.category, engine: tool.engine, published: tool.isPublished, status: cases.every((c) => c.status === "pass") ? "pass" : "fail", cases };
    }
    results.push(res);
    onTool?.(res, ++k, tools.length);
  }
  return results;
}
