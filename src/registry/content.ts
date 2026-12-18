import { CATEGORY_MAP } from "./categories";
import { COPY } from "./copy";
import { copyV2 } from "./copy-v2";
import { GUIDES, type Guide } from "./guides";
import EXAMPLES from "./examples.json";
import type { EngineId, OptionSpec, ToolDef } from "./types";

/** A real run of this tool, recorded from its test suite by scripts/examples (never hand-typed). */
export interface ToolExample {
  input: { text?: string; text2?: string; values?: Record<string, unknown> };
  opts?: Record<string, unknown>;
  text?: string;
  stats?: { label: string; value: string }[];
  table?: { columns: string[]; rows: (string | number)[][] };
}
const EX = EXAMPLES as unknown as Record<string, ToolExample>;

/**
 * Builds the read-mode content for a tool page from its real definition.
 * Every sentence is derived from what this specific tool does: its engine,
 * formats, options and limitations (PRD \u00a712.2: no generic copy across pages).
 */

const ENGINE_HOW: Record<EngineId, string> = {
  text: "It runs as a few lines of JavaScript in this tab. What you type or paste is processed in memory and never sent to a server.",
  encode: "Encoding and decoding happen in this tab with the browser's built-in TextEncoder and TextDecoder, so Unicode is handled byte-exactly.",
  hash: "Hashing uses the Web Crypto API or audited WebAssembly builds (hash-wasm) running in this tab. Your input never leaves the page.",
  dev: "Parsing and formatting use well-tested libraries (Prettier, js-yaml, fast-xml-parser, Terser and others) loaded into this tab only when you use the tool. Nothing you paste is executed.",
  data: "Tables are parsed with Papa Parse and spreadsheets with SheetJS, both running in this tab. Your data stays on your device.",
  calc: "Calculations run instantly in your browser as you type, and the formula is shown with the result so you can check it.",
  units: "Conversions use exact international definitions and run in your browser as you type.",
  math: "Calculations run in your browser. Whole-number work uses arbitrary-precision BigInt so large results stay exact.",
  datetime: "Dates and times are calculated with your browser's built-in Intl and time-zone database.",
  generate: "Generated values are created in this tab. Anything security-related uses the cryptographically secure Web Crypto random source.",
  color: "Colour maths runs in your browser using the CSS Color 4 definitions.",
  web: "Everything is generated or analysed from what you paste. Nothing is fetched from the internet and nothing is sent anywhere.",
  image: "Your image is decoded by your browser, processed on a canvas in this tab and encoded again. Output size and dimensions are measured from the real file.",
  pdf: "PDFs are read and written with pdf-lib and rendered with Mozilla's PDF.js, both running in this tab. Your document is never uploaded.",
  doc: "Documents are parsed locally (Mammoth for Word files, plus small dedicated parsers) inside this tab. Nothing is uploaded.",
  archive: "Archives are read and written with fflate in memory, with limits that stop zip bombs. Files are listed and offered as downloads, never opened or run.",
  media: "Audio is decoded by your browser's own decoders, edited in memory and encoded with a WAV writer or the LAME MP3 encoder, all inside this tab. Nothing is uploaded.",
  video: "Video runs through FFmpeg compiled to WebAssembly in a background worker in this tab. The engine (about 31 MB) is downloaded once from a public CDN and cached; your video itself never leaves your device.",
  studio: "It runs the studio's own renderer in this tab: canvas, Web Audio and pdf-lib on your device. Nothing is uploaded.",
};

export interface ToolContent {
  about: string[];
  uses: string[];
  /** hand-written explainer sections (only for tools with a guide) */
  sections: Guide["sections"];
  example?: ToolExample;
  /** human labels for example input values and options */
  exampleInputs: [string, string][];
  steps: string[];
  /** tips and common mistakes (hand-written copy) */
  tips: string[];
  facts: [string, string][];
  limitations: string[];
  privacy: string;
  faq: { q: string; a: string }[];
}

const list = (a: string[]) => (a.length <= 1 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`);
const sameText = (x: string) => x.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const fmt = (f: string) => (f.length <= 5 ? f.toUpperCase() : f);

export function toolContent(t: ToolDef): ToolContent {
  const cat = CATEGORY_MAP[t.category];
  const about: string[] = [];
  const copy = COPY[t.id];
  const guide = GUIDES[t.id];
  if (guide) about.push(...guide.intro);
  else about.push(t.about ?? copy?.intro ?? `${t.name}: ${t.description.charAt(0).toLowerCase()}${t.description.slice(1)}`);
  if (!guide && t.about && copy?.intro) about.push(copy.intro);
  about.push(ENGINE_HOW[t.engine]);
  const optLabels = (t.options ?? []).map((o) => o.label.replace(/\s*\(.*\)$/, "").toLowerCase());
  const v2 = copyV2(t.id);
  // the hand-written About replaces the old opening paragraphs; the engine line stays
  if (v2?.about) about.splice(0, about.length - 1, v2.about);
  if (optLabels.length) about.push(`You can adjust ${list(optLabels.slice(0, 5))}${optLabels.length > 5 ? " and more" : ""} before you run it; the defaults suit most cases.`);

  const steps: string[] = [];
  if (v2?.steps.length) steps.push(...v2.steps);
  else if (guide?.steps) steps.push(...guide.steps);
  else if (t.kind === "file") {
    steps.push(t.multiple ? `Drop your ${t.inputFormats.filter((f) => f !== "any").map(fmt).join(" or ") || ""} files onto the box, or choose them (you can also paste with Ctrl + V).`.replace("your  files", "your files") : `Drop your ${t.inputFormats.filter((f) => f !== "any").map(fmt).join(" or ") || ""} file onto the box, or choose it.`.replace("your  file", "your file"));
    if (t.multiple && /merge|join|combine|sequence|collage|to-pdf/.test(t.id)) steps.push("Put them in the order you want with the up and down arrows.");
    if (t.options?.length) steps.push(`Set the options (${list(optLabels.slice(0, 3))}).`);
    steps.push("Press the button. Progress shows while your device does the work.");
    steps.push("Download the result. With several outputs you can save them all as one ZIP.");
  } else if (t.kind === "form") {
    steps.push(`Fill in ${list((t.fields ?? []).filter((f) => f.type !== "select").slice(0, 3).map((f) => f.label.toLowerCase()))}.`);
    steps.push("The result updates as you type, with the formula and any assumptions underneath.");
    steps.push("Copy the numbers you need, or press Reset to start over.");
  } else if (t.kind === "generate") {
    if (t.options?.length) steps.push(`Choose ${list(optLabels.slice(0, 3))}.`);
    steps.push("A result is generated straight away; press Generate again for a fresh one.");
    steps.push("Copy it or download it as a file.");
  } else if (t.kind === "text2") {
    steps.push(`Paste the first input into \u201c${t.inputLabel ?? "Text A"}\u201d and the second into \u201c${t.input2Label ?? "Text B"}\u201d.`);
    steps.push(t.live ? "The result updates as you type." : "Press Run (or Ctrl + Enter).");
    steps.push("Copy or download the result.");
  } else if (t.kind === "text") {
    steps.push(`Paste or type your ${t.inputLabel?.toLowerCase() ?? "text"}, or open a file from your device.`);
    if (t.options?.length) steps.push(`Adjust ${list(optLabels.slice(0, 3))} if you need to.`);
    steps.push(t.live ? "The result appears instantly as you type." : "Press Run (or Ctrl + Enter).");
    steps.push("Copy the result, download it, or press Reuse to keep working on it.");
  } else {
    steps.push("Use the controls above; everything happens on this page.");
  }

  const facts: [string, string][] = [];
  const ins = t.inputFormats.filter((f) => !["values"].includes(f));
  if (ins.length) facts.push(["Input", ins.includes("any") ? "Any file" : ins.map(fmt).join(", ")]);
  if (t.outputFormats.length) facts.push(["Output", t.outputFormats.map(fmt).join(", ")]);
  facts.push(["Category", cat.name]);
  facts.push(["Runs", t.engine === "media" ? "In your browser (FFmpeg WebAssembly)" : "In your browser"]);
  facts.push(["Account", "Not needed"]);
  facts.push(["Price", "Free, no limits"]);

  const privacy =
    t.kind === "file"
      ? `Your ${ins.includes("any") ? "file" : ins.slice(0, 2).map(fmt).join("/") + " file"} is opened by your browser and processed in this tab. It is not uploaded to UNFCK or anyone else, it isn't stored, and it disappears when you close the page.`
      : "What you enter stays in this tab. Nothing is sent to a server, logged or stored, and it's gone when you close the page.";

  // hand-written questions first; the standard free and privacy answers only when the page doesn't already ask them
  const own = [...(v2?.faq ?? []), ...(guide?.faq ?? []), ...(t.faq ?? [])];
  const norm = (q: string) => q.toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/\b(or|and|the|a|an)\b/g, " ").replace(/\s+/g, " ").trim();
  const faq: { q: string; a: string }[] = [];
  for (const f of own) {
    const n = norm(f.q);
    // drop near-duplicates (one question that only extends another, e.g. "...without spaces, or count words?")
    if (faq.some((x) => { const m = norm(x.q); return m === n || n.startsWith(m) || m.startsWith(n); })) continue;
    faq.push(f);
  }
  const asksFree = faq.some((f) => /^is\b.*\bfree( and [a-z]+)?\?$/i.test(f.q));
  const asksPrivacy = faq.some((f) => /\b(uploaded|upload|sent anywhere|sent to a server|stored|saved|private|safe to (paste|type)|leave (my|the) (device|browser))\b/i.test(f.q));
  if (!asksFree) faq.push({ q: `Is ${t.name} free?`, a: "Yes. No account, no trial, no daily limit and no watermark. UNFCK is kept running by voluntary support and clearly marked sponsors." });
  if (!asksPrivacy) faq.push(t.kind === "file" ? { q: "Are my files uploaded?", a: `No. ${ENGINE_HOW[t.engine]}` } : { q: "Is my input sent anywhere?", a: `No. ${ENGINE_HOW[t.engine]}` });
  if (t.engine !== "media" && !guide && !faq.some((f) => /offline/i.test(f.q))) faq.push({ q: "Does it work offline?", a: "Once this page has loaded, yes for most tools: the processing happens on your device. Heavier tools download their engine the first time you use them." });

  const example = EX[t.id];
  const exampleInputs: [string, string][] = [];
  if (example) {
    const label = (specs: OptionSpec[] | undefined, id: string, v: unknown): [string, string] | null => {
      const s = specs?.find((o) => o.id === id);
      if (v === "" || v === undefined || v === null) return null;
      const shown = s?.options?.find((o) => o.value === String(v))?.label ?? (typeof v === "boolean" ? (v ? "Yes" : "No") : String(v));
      return [s?.label ?? id, `${shown}${s?.unit && !s.options ? ` ${s.unit}` : ""}`];
    };
    for (const [k, v] of Object.entries(example.input.values ?? {})) {
      const r = label(t.fields ?? t.options, k, v);
      if (r) exampleInputs.push(r);
    }
    for (const [k, v] of Object.entries(example.opts ?? {})) {
      const r = label(t.options, k, v);
      if (r) exampleInputs.push(r);
    }
  }

  // a tip or use the page's own guide sections already state is not repeated
  const guideText = sameText(JSON.stringify(guide?.sections ?? []));
  const stepText = steps.map(sameText);
  const tips = (v2?.tips ?? []).filter((x) => !guideText.includes(sameText(x)) && !stepText.includes(sameText(x)));
  // never say the same thing twice: a limitation the written tips already make is dropped
  const said = new Set([...tips, ...(v2?.uses ?? [])].map(sameText));
  const limitations = t.limitations.filter((l) => !said.has(sameText(l)));
  return { about, uses: v2?.uses.length ? v2.uses : copy?.uses ?? [], tips, sections: guide?.sections ?? [], example, exampleInputs, steps, facts, limitations, privacy, faq };
}
