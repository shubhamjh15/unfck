import { SITE } from "@/config/site";
import { CATEGORY_MAP, relatedTools } from "@/registry";
import { toolContent } from "@/registry/content";
import type { ToolDef } from "@/registry/types";

const fence = (s: string) => {
  const ticks = /```/.test(s) ? "````" : "```";
  return `${ticks}\n${s}\n${ticks}`;
};
const cell = (v: unknown) => String(v).replace(/\|/g, "\|").replace(/\n/g, " ");

/**
 * Plain Markdown version of a tool page for AI assistants and agents
 * (served at /tools/<id>.md). Same facts as the HTML page, no interface.
 */
export function toolMarkdown(t: ToolDef): string {
  const c = toolContent(t);
  const cat = CATEGORY_MAP[t.category];
  const url = `${SITE.url}/tools/${t.id}`;
  const out: string[] = [
    `# ${t.name}`,
    "",
    `> ${t.description} Free, no sign-up, runs in the browser: ${t.kind === "file" ? "files are" : "input is"} never uploaded.`,
    "",
    `- Use it: ${url}`,
    `- Category: [${cat.name}](${SITE.url}/categories/${cat.id})`,
    `- Price: free (no paid tier, no account, no watermark)`,
    "",
    "## About this tool",
    "",
    ...c.about.flatMap((p) => [p, ""]),
  ];
  if (c.uses.length) out.push("## When you'd use it", "", ...c.uses.map((u) => `- ${u}`), "");
  const ex = c.example;
  if (ex) {
    out.push("## Example", "", "A real run of this tool, recorded when the page was built.", "", "Input:", "");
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
      if (typeof b === "string") out.push(b, "");
      else if ("list" in b) out.push(...b.list.map((x, i) => (b.ordered ? `${i + 1}. ${x}` : `- ${x}`)), "");
      else if ("code" in b) out.push(fence(b.code), "");
      else out.push(`| ${b.table.columns.map(cell).join(" | ")} |`, `| ${b.table.columns.map(() => "---").join(" | ")} |`, ...b.table.rows.map((r) => `| ${r.map(cell).join(" | ")} |`), "");
    }
  }
  out.push("## How to use it", "", ...c.steps.map((s, i) => `${i + 1}. ${s}`), "");
  out.push("## At a glance", "", ...c.facts.map(([k, v]) => `- ${k}: ${v}`), "");
  if (c.limitations.length) out.push("## Limitations", "", ...c.limitations.map((l) => `- ${l}`), "");
  out.push("## Privacy", "", c.privacy, "");
  if (c.faq.length) out.push("## Questions", "", ...c.faq.flatMap((f) => [`### ${f.q}`, "", f.a, ""]));
  const rel = relatedTools(t, 6);
  if (rel.length) out.push("## Related tools", "", ...rel.map((r) => `- [${r.name}](${SITE.url}/tools/${r.id}): ${r.description}`), "");
  out.push("---", "", `Source: ${url} · ${SITE.name}, ${SITE.description}`, "");
  return out.join("\n");
}
