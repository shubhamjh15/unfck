/**
 * Test-only page code (never shipped): exposes the site's own test cases so the SDK e2e suite can
 * build each case's input in a real browser (fixtures draw on canvas), run it through the SDK from
 * Node, and run the case's own check on what the SDK returned.
 */
import { allCases } from "@/testing";
import { STUDIO_SUITE } from "@/testing/cases/studio";
import type { Case } from "@/testing/types";
import type { ToolInput, ToolOutput } from "@/registry/types";
import { sniff } from "@/runtime/sniff";

// same output-integrity rule as the site harness: a file's bytes must match its extension
const EXT_SIG: Record<string, string[]> = { png: ["png"], jpg: ["jpg"], jpeg: ["jpg"], webp: ["webp"], gif: ["gif"], pdf: ["pdf"], zip: ["zip"], docx: ["zip"], xlsx: ["zip"], epub: ["zip"], wav: ["wav"], mp3: ["mp3"], ogg: ["ogg"], flac: ["flac"], mp4: ["mp4", "mov", "m4a"], m4a: ["mp4", "m4a"], webm: ["webm"], ico: ["ico"], bmp: ["bmp"], gz: ["gz"], svg: ["svg", "xml"], tiff: ["tiff"], avif: ["avif"] };

let suites: Record<string, Case[]> | null = null;
const get = async () => (suites ??= { ...(await allCases()), ...STUDIO_SUITE });

const b64 = (u8: Uint8Array) => {
  let s = "";
  for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode(...u8.subarray(i, i + 0x8000));
  return btoa(s);
};
const unb64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

interface SerialOut {
  text?: string;
  lang?: string;
  html?: string;
  table?: ToolOutput["table"];
  stats?: ToolOutput["stats"];
  diff?: ToolOutput["diff"];
  notes?: string[];
  warnings?: string[];
  files: { name: string; type: string; b64: string }[];
}

(window as unknown as { __cases: unknown }).__cases = {
  async list() {
    const s = await get();
    return Object.fromEntries(Object.entries(s).map(([id, cs]) => [id, cs.map((c) => ({ name: c.name, error: !!c.error, params: !!c.params, opts: c.opts ?? {} }))]));
  },
  async input(id: string, k: number) {
    const c = (await get())[id][k];
    const inp: ToolInput = typeof c.input === "function" ? await c.input() : c.input;
    return {
      text: inp.text,
      text2: inp.text2,
      values: inp.values,
      files: inp.files ? await Promise.all(inp.files.map(async (f) => ({ name: f.name, type: f.type, b64: b64(new Uint8Array(await f.arrayBuffer())) }))) : undefined,
    };
  },
  async check(id: string, k: number, o: SerialOut) {
    const c = (await get())[id][k];
    const out: ToolOutput = { ...o, richHtml: o.html, files: o.files.map((f) => ({ name: f.name, blob: new Blob([unb64(f.b64)], { type: f.type }) })) };
    for (const f of out.files ?? []) {
      if (!f.blob.size) return `output ${f.name} is empty`;
      const want = EXT_SIG[f.name.split(".").pop()?.toLowerCase() ?? ""];
      if (want) {
        const s = await sniff(f.blob);
        if (!s || !want.includes(s.ext)) return `output ${f.name} has signature ${s?.ext ?? "unknown"}, expected ${want.join("/")}`;
      }
    }
    if (!c.check) return null;
    try {
      return (await c.check(out)) ?? null;
    } catch (e) {
      return `check threw: ${(e as Error)?.message ?? e}`;
    }
  },
};
(window as unknown as { __casesReady: boolean }).__casesReady = true;
