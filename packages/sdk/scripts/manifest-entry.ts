/**
 * Build step: turns the site's tool registry into the SDK manifest (light data only: no guides or
 * page copy). Bundled by build.mjs with the site's "@/" alias, then run with Node.
 *   node manifest.mjs <node-tools.json> <out.json>
 */
import { readFileSync, writeFileSync } from "node:fs";
import { TOOLS } from "@/registry";
import { CATEGORIES } from "@/registry/categories";
import type { OptionSpec, ToolDef } from "@/registry/types";

const [nodeListPath, outPath] = process.argv.slice(2);
const nodeTools = new Set<string>(JSON.parse(readFileSync(nodeListPath, "utf8")).tools);

const opt = (o: OptionSpec) => ({
  id: o.id,
  label: o.label,
  type: o.type,
  ...(o.default !== undefined && { default: o.default }),
  ...(o.options && { choices: o.options }),
  ...(o.min !== undefined && { min: o.min }),
  ...(o.max !== undefined && { max: o.max }),
  ...(o.step !== undefined && { step: o.step }),
  ...(o.unit && { unit: o.unit }),
  ...(o.help && { help: o.help }),
  ...(o.required && { required: true }),
  ...(o.showIf && { showIf: o.showIf }),
});

/** The SDK covers every tool whose work is a function of its inputs. Interactive tools (studios,
 * device tests, recorders, timers) are pages, not functions, and stay on the site. */
/** Site tools the SDK leaves out, with the reason (shown by getTool). */
const EXCLUDED: Record<string, string> = {
  "user-agent-parser": "it uses ua-parser-js, whose AGPL-3.0 licence can't be shipped inside an MIT package",
};
const sdkTools = TOOLS.filter((t) => t.kind !== "custom" && !EXCLUDED[t.id]);
const unknown = [...nodeTools].filter((id) => !sdkTools.some((t) => t.id === id));
if (unknown.length) throw new Error(`node-tools.json lists tools that aren't SDK tools: ${unknown.join(", ")}`);

const tools = sdkTools.map((t: ToolDef) => ({
  id: t.id,
  name: t.name,
  description: t.description,
  category: t.category,
  kind: t.kind,
  runtime: nodeTools.has(t.id) ? "node" : "browser",
  options: (t.options ?? []).map(opt),
  fields: (t.fields ?? []).map(opt),
  ...(t.accept && { accept: t.accept }),
  multiple: !!t.multiple,
  minFiles: t.kind === "file" ? (t.minFiles ?? 1) : 0,
  inputFormats: t.inputFormats,
  outputFormats: t.outputFormats,
  ...(t.inputLabel && { inputLabel: t.inputLabel }),
  ...(t.input2Label && { input2Label: t.input2Label }),
  limitations: t.limitations,
  url: `https://unfck.site/tools/${t.id}`,
  // internal: what the engines need to run the tool exactly as the site does
  _engine: t.engine,
  ...(t.processor && { _processor: t.processor }),
  ...(t.params && { _params: t.params }),
}));

const categories = CATEGORIES.filter((c) => tools.some((t) => t.category === c.id)).map((c) => ({ id: c.id, name: c.name, description: c.description, count: tools.filter((t) => t.category === c.id).length }));
const skipped = TOOLS.filter((t) => t.kind === "custom").map((t) => ({ id: t.id, name: t.name }));
const excluded = Object.entries(EXCLUDED).map(([id, why]) => ({ id, name: TOOLS.find((t) => t.id === id)?.name ?? id, why }));

writeFileSync(outPath, JSON.stringify({ generated: new Date().toISOString().slice(0, 10), tools, categories, interactiveOnly: skipped, excluded }));
console.log(`manifest: ${tools.length} tools (${tools.filter((t) => t.runtime === "node").length} in Node, ${tools.filter((t) => t.runtime === "browser").length} in Chromium); ${skipped.length} interactive tools stay on the site`);
