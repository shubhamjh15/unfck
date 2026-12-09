import { SITE } from "@/config/site";

export const dynamic = "force-static";

/**
 * Nothing is disallowed. Pages that must stay out of search (/selftest,
 * /tools/recent, /tools/favorites) carry <meta name="robots" content="noindex">.
 * Blocking them here would hide that tag from Google, which then indexes the
 * bare URL anyway ("Indexed, though blocked by robots.txt").
 *
 * Content-Signal (https://contentsignals.org) states how the content may be
 * used once fetched: search indexing, AI answers that cite it (ai-input) and
 * model training. All three are allowed: the goal is to be found and cited.
 * A route handler (not robots.ts) because MetadataRoute.Robots cannot emit it.
 */
const BOTS = [
  "Googlebot", "Google-Extended", "GoogleOther", "Bingbot", "DuckDuckBot", "YandexBot", "Baiduspider", "Applebot", "Applebot-Extended",
  "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "anthropic-ai",
  "PerplexityBot", "Perplexity-User", "Meta-ExternalAgent", "Meta-ExternalFetcher", "FacebookBot", "Amazonbot",
  "DuckAssistBot", "MistralAI-User", "cohere-ai", "CCBot", "Bytespider", "YouBot", "Diffbot", "PetalBot",
];

export function GET() {
  const body = [
    "# UNFCK: free browser tools. Crawling and citing are welcome.",
    "# A map for AI assistants and agents: " + `${SITE.url}/llms.txt`,
    "",
    "# Search engines, AI search, AI assistants and training crawlers are all",
    "# allowed. They are named so no parser has to fall back to the * group.",
    ...BOTS.map((b) => `User-agent: ${b}`),
    "User-agent: *",
    "Content-Signal: search=yes, ai-input=yes, ai-train=yes",
    "Allow: /",
    "",
    `Sitemap: ${SITE.url}/sitemap.xml`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
