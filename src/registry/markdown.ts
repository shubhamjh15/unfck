import { SITE } from "@/config/site";
import { CATEGORY_MAP, relatedTools } from "@/registry";
import { toolContent } from "@/registry/content";
import { methodSources } from "@/registry/method-sources";
import { toolUpdated } from "@/registry/dates";
import { copyV2 } from "@/registry/copy-v2";
import { GUIDES } from "@/registry/guides";
import { mentionedTools, splitLinks } from "@/registry/linker";
import type { ToolDef } from "@/registry/types";

const fence = (s: string) => {
  const ticks = /```/.test(s) ? "````" : "```";
  return `${ticks}\n${s}\n${ticks}`;
};
const cell = (v: unknown) => String(v).replace(/\|/g, "\\|").replace(/\n/g, " ");

/**
 * Plain Markdown version of a tool page for AI assistants and agents
 * (served at /tools/<id>.md). Same facts as the HTML page, no interface.
 */
export function toolMarkdown(t: ToolDef): string {
  const c = toolContent(t);
  const cat = CATEGORY_MAP[t.category];
  const url = `${SITE.url}/tools/${t.id}`;
  const seen = new Set<string>();
  /** same first-mention linking as the HTML page */
  const L = (s: string) => splitLinks(s, t.id, seen).map((p) => (typeof p === "string" ? p : "code" in p ? `\`${p.code}\`` : `[${p.text}](${SITE.url}/tools/${p.id})`)).join("");
  const out: string[] = [
    `# ${t.name}`,
    "",
    `> ${copyV2(t.id)?.lead ?? t.description}`,
    "",
    `- Use it: ${url}`,
    `- Category: [${cat.name}](${SITE.url}/categories/${cat.id})`,
    `- Price: free (no paid tier, no account, no watermark)`,
    "",
    `${SITE.name} · Updated ${toolUpdated(t.id)}`, "",
    "## About this tool",
    "",
    ...c.about.flatMap((p) => [L(p), ""]),
  ];
  if (c.uses.length) out.push("## When you'd use it", "", ...c.uses.map((u) => `- ${L(u)}`), "");
  const ex = c.example;
  if (ex) {
    out.push("## Example", "", "Sample input and output checked against the tool. Long results are shortened.", "", "Input:", "");
    if (ex.input.text !== undefined) out.push(fence(ex.input.text), "");
    if (ex.input.text2 !== undefined) out.push(fence(ex.input.text2), "");
    if (c.exampleInputs.length) out.push(...c.exampleInputs.map(([k, v]) => `- ${k}: ${v}`), "");
    out.push("Result:", "");
    if (ex.text) out.push(fence(ex.text), "");
    if (ex.stats?.length) out.push(...ex.stats.map((s) => `- ${s.label}: ${s.value}`), "");
    if (ex.table) {
      out.push(`| ${ex.table.columns.map(cell).join(" | ")} |`, `| ${ex.table.columns.map(() => "---").join(" | ")} |`, ...ex.table.rows.map((r) => `| ${r.map(cell).join(" | ")} |`), "");
    }
  }
  for (const sec of c.sections) {
    out.push(`## ${sec.h}`, "");
    for (const b of sec.body) {
      if (typeof b === "string") out.push(L(b), "");
      else if ("list" in b) out.push(...b.list.map((x, i) => (b.ordered ? `${i + 1}. ${L(x)}` : `- ${L(x)}`)), "");
      else if ("code" in b) out.push(fence(b.code), "");
      else out.push(`| ${b.table.columns.map(cell).join(" | ")} |`, `| ${b.table.columns.map(() => "---").join(" | ")} |`, ...b.table.rows.map((r) => `| ${r.map((v) => (typeof v === "string" ? L(cell(v)) : cell(v))).join(" | ")} |`), "");
    }
  }
  out.push("## How to use it", "", ...c.steps.map((s, i) => `${i + 1}. ${L(s)}`), "");
  if (c.tips.length) out.push("## Tips and common mistakes", "", ...c.tips.map((t) => "- " + L(t)), "");
  out.push("## At a glance", "", ...c.facts.map(([k, v]) => `- ${k}: ${v}`), "");
  if (c.limitations.length) out.push("## Limitations", "", ...c.limitations.map((l) => `- ${L(l)}`), "");
  const sources = methodSources(t.id);
  if (sources.length) out.push("## Sources", "", ...sources.map(s=>`- [${s.name}](${s.url})`), "");
  out.push("## Privacy", "", c.privacy, "");
  if (c.faq.length) out.push("## Questions", "", ...c.faq.flatMap((f) => [`### ${f.q}`, "", L(f.a), ""]));
  const g = GUIDES[t.id];
  const rel = relatedTools(t, 6, g ? mentionedTools(g, t.id) : []);
  if (rel.length) out.push("## Related tools", "", ...rel.map((r) => `- [${r.name}](${SITE.url}/tools/${r.id}): ${r.description}`), "");
  out.push("---", "", `Source: ${url} · ${SITE.name}, ${SITE.description}`, "");
  return out.join("\n");
}
