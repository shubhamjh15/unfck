import { SITE } from "@/config/site";
import { ACTIVE_CATEGORIES, TOOLS, toolsByCategory } from "@/registry";

export const dynamic = "force-static";

/**
 * llms.txt (https://llmstxt.org): a plain map of the site for AI assistants
 * and agents. Generated from the registry so it never goes stale.
 */
export function GET() {
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${TOOLS.length} free online tools for PDFs, images, video, audio, text, code and data. Every tool runs entirely in the browser: files are never uploaded, there are no accounts, paywalls, daily limits or watermarks.`,
    "",
    "Key facts:",
    "- Price: free, with no paid tier.",
    "- Privacy: processing happens on the user's device; files never reach a server.",
    "- No sign-up, no usage limits, no watermarks.",
    "- Works in any modern desktop or mobile browser.",
    "",
    "## Main pages",
    `- [All tools](${SITE.url}/tools): searchable dashboard of every tool`,
    `- [Categories](${SITE.url}/categories): tools grouped by task`,
    `- [About](${SITE.url}/about): how UNFCK works and stays free`,
    `- [Privacy](${SITE.url}/privacy): what is (and is not) stored`,
    "",
    ...ACTIVE_CATEGORIES.flatMap((c) => [
      `## ${c.name}`,
      "",
      `${c.description}`,
      "",
      ...toolsByCategory(c.id).map((t) => `- [${t.name}](${SITE.url}/tools/${t.id}): ${t.description}`),
      "",
    ]),
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
