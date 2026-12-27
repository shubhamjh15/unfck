import { SAMPLE_EXERCISES } from "./sample-exercises";
import { CATEGORY_MAP } from "./categories";
import { COPY } from "./copy";
import { copyV2 } from "./copy-v2";
import { GUIDES, type Guide } from "./guides";
import EXAMPLES from "./examples.json";
import type { OptionSpec, ToolDef } from "./types";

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
  const exercise = SAMPLE_EXERCISES[t.id];
  const sections = guide?.sections ?? [];
  const withExercise = exercise ? [{h:exercise[0], body:[exercise[1]]}, ...sections] : sections;
  if (guide) about.push(...guide.intro);
  else about.push(t.about ?? copy?.intro ?? `${t.name}: ${t.description.charAt(0).toLowerCase()}${t.description.slice(1)}`);
  if (!guide && t.about && copy?.intro) about.push(copy.intro);
  // Keep the actual instructions. A blanket engine description can be wrong
  // for a particular tool (e.g. different audio codecs, mixed numeric types).
  const optLabels = (t.options ?? []).map((o) => o.label.replace(/\s*\(.*\)$/, "").toLowerCase());
  const v2 = copyV2(t.id);
  if (v2?.about) about.splice(0, about.length, v2.about);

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
  if (t.kind === "file") facts.push(["Files per run", (t.minFiles ?? 1) > 1 ? "At least " + t.minFiles : t.multiple ? "One or more" : "One"]);
  if (t.kind === "text" || t.kind === "text2") facts.push(["Run", t.live ? "As you type, or manually for large inputs" : "Run button or Ctrl + Enter"]);
  if (t.kind === "form" && !t.component) facts.push(["Result", t.live === false ? "Press Calculate" : "Updates as you type"]);
  facts.push(["Price", "Free without an account"]);

  const privacy = t.kind === "file"
    ? "The browser reads your files on this device. If you download the result, that copy stays in your downloads after you close this tab."
    : "Processing runs in this browser. The tool link points to a blank workspace or its default example and does not include the values you enter.";

  // hand-written questions only, near-duplicates dropped
  const own = [...(v2?.faq ?? []), ...(guide?.faq ?? []), ...(t.faq ?? [])];
  const norm = (q: string) => q.toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/\b(or|and|the|a|an)\b/g, " ").replace(/\s+/g, " ").trim();
  const faq: { q: string; a: string }[] = [];
  for (const f of own) {
    if (/^is (?:it|this(?: tool)?) free\??$/i.test(f.q)) continue;
    const n = norm(f.q);
    // drop near-duplicates (one question that only extends another, e.g. "...without spaces, or count words?")
    if (faq.some((x) => { const m = norm(x.q); return m === n || n.startsWith(m) || m.startsWith(n); })) continue;
    faq.push(f);
  }
  // no stock "Is it free?" / "Are my files uploaded?" questions: the facts table and the privacy section already
  // say both on every page, and the same two questions on 780 pages read as template, not help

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
  return { about, uses: v2?.uses.length ? v2.uses : copy?.uses ?? [], tips, sections: withExercise, example, exampleInputs, steps, facts, limitations, privacy, faq };
}
