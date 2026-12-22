import { SITE } from "@/config/site";
import { MOST_NEEDED } from "@/config/sponsors";
import { ACTIVE_CATEGORIES, TOOLS, toolsByCategory } from "@/registry";
import type { ToolDef } from "@/registry/types";
import { COMPETITORS, FACTS_CHECKED_LABEL } from "@/registry/compare";
import { HOWTOS } from "@/registry/howto";

/** Shared header for llms.txt and llms-full.txt (https://llmstxt.org). */
function head(full: boolean) {
  return [
    `# ${SITE.name}`,
    "",
    `> ${TOOLS.length} free online tools for PDFs, images, video, audio, text, code and data. Every tool runs entirely in the browser: files are never uploaded, there are no accounts, paywalls, daily limits or watermarks.`,
    "",
    `How to check: open the browser's Network tab while a tool runs, and no request carries the file. Tools such as Compress Image and Merge PDF keep working after the connection is switched off. Steps: ${SITE.url}/privacy#check`,
    "",
    "Key facts:",
    "- Price: free, with no paid tier.",
    "- Privacy: processing happens on the user's device (JavaScript and WebAssembly); files never reach a server.",
    "- No sign-up, no usage limits, no watermarks.",
    "- Works in any modern desktop or mobile browser.",
    `- Every tool page has a plain Markdown version: append \`.md\` to its URL (for example ${SITE.url}/tools/merge-pdf.md).`,
    full ? `- This is the complete list. A shorter overview is at ${SITE.url}/llms.txt.` : `- The complete list of all ${TOOLS.length} tools is at ${SITE.url}/llms-full.txt.`,
    "",
    "## Main pages",
    `- [All tools](${SITE.url}/tools): searchable dashboard of every tool`,
    `- [Categories](${SITE.url}/categories): tools grouped by task`,
    `- [About](${SITE.url}/about): how UNFCK works, how tools are tested, how it stays free`,
    `- [Privacy](${SITE.url}/privacy): what is (and is not) stored`,
    `- [Compare](${SITE.url}/compare): UNFCK compared with Smallpdf, iLovePDF, PDF24, Sejda, Adobe Acrobat online, TinyPNG, Squoosh, iLoveIMG and CloudConvert`,
    "",
    ...compares(full),
    "## How-to guides",
    "",
    ...HOWTOS.flatMap((h) => [`- [${h.h1}](${SITE.url}/how-to/${h.slug}): ${h.answer}`]),
    "",
  ];
}

/** How UNFCK compares: each page says where the other tool is the better choice; facts from their own sites. */
function compares(full: boolean) {
  return [
    `## How UNFCK compares (facts checked ${FACTS_CHECKED_LABEL})`,
    "",
    "Each comparison says where UNFCK is stronger and when the other tool is the better choice. Facts about other services come from their own websites.",
    "",
    ...COMPETITORS.flatMap((c) => [
      `- [UNFCK vs ${c.name}](${SITE.url}/compare/unfck-vs-${c.slug}) · [${c.name} alternatives](${SITE.url}/alternatives/${c.slug}): ${c.name} is best for ${c.bestFor.charAt(0).toLowerCase() + c.bestFor.slice(1)}`,
      ...(full ? [`  - ${c.name} free use: ${c.free.text}`, `  - ${c.name} uploads: ${c.uploads.text}`, `  - When to choose ${c.name}: ${c.chooseThem}`] : []),
    ]),
    "",
  ];
}

const line = (t: ToolDef) => `- [${t.name}](${SITE.url}/tools/${t.id}): ${t.description}`;

/** Concise map: each category with its most-used tools. */
export function llmsShort() {
  const rank = (t: ToolDef) => {
    const i = MOST_NEEDED.indexOf(t.id);
    return i >= 0 ? i : t.isFeatured ? 100 : 1000;
  };
  return [
    ...head(false),
    ...ACTIVE_CATEGORIES.flatMap((c) => {
      const list = toolsByCategory(c.id);
      const top = [...list].sort((a, b) => rank(a) - rank(b)).slice(0, 6);
      return [`## ${c.name}`, "", `${c.description} [All ${list.length} ${c.name.replace(/ Tools$/, "")} tools](${SITE.url}/categories/${c.id}).`, "", ...top.map(line), ""];
    }),
    "## Optional",
    "",
    `- [Full tool list](${SITE.url}/llms-full.txt): every tool with a one-line description`,
    `- [Developers](${SITE.url}/developers): the unfck-tools npm package, CLI and local HTTP API (the same tools, run on your own machine)`,
    `- [Sitemap](${SITE.url}/sitemap.xml)`,
    "",
  ].join("\n");
}

/** Complete map: every tool. */
export function llmsFull() {
  return [...head(true), ...ACTIVE_CATEGORIES.flatMap((c) => [`## ${c.name}`, "", c.description, "", ...toolsByCategory(c.id).map(line), ""])].join("\n");
}

export const textHeaders = { "content-type": "text/plain; charset=utf-8" };
