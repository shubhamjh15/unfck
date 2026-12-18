import type { MetadataRoute } from "next";
import { SITE } from "@/config/site";
import { ACTIVE_CATEGORIES, TOOLS, toolsByCategory } from "@/registry";
import { GUIDES } from "@/registry/guides";
import { COMPETITORS, FACTS_CHECKED } from "@/registry/compare";
import { HOWTOS, HOWTO_UPDATED } from "@/registry/howto";

export const dynamic = "force-static";

/**
 * Real lastmod per URL (Orlume B4): a date that does not track real edits teaches crawlers to
 * ignore every lastmod. A tool page changes when its guide is updated; a category when one of its
 * tools does; the hubs when anything does. Section pages carry the date they were last edited.
 * Bump PAGES_UPDATED by hand only when that page's content changes.
 */
const PAGES_UPDATED: Record<string, string> = {
  "/about": "2026-12-12",
  "/privacy": "2026-12-12",
  "/terms": "2026-12-12",
  "/contact": "2026-12-12",
  "/support": "2026-12-12",
  "/sponsor": "2026-12-12",
  "/developers": "2026-12-17",
};
/** the shared tool page template (workspace, help, search phrasings) last changed on this date */
const TEMPLATE_UPDATED = "2026-12-18"; // hand-written copy for every tool page and shelf (docs/unfck-tool-pages-v2.md)

const day = (d: string) => new Date(`${d}T00:00:00Z`);
const later = (a: string, b: string) => (a > b ? a : b);

export default function sitemap(): MetadataRoute.Sitemap {
  const toolDate = (id: string) => later(GUIDES[id]?.updated ?? TEMPLATE_UPDATED, TEMPLATE_UPDATED);
  const newest = TOOLS.map((t) => toolDate(t.id)).reduce(later, TEMPLATE_UPDATED);
  const entry = (path: string, date: string) => ({ url: `${SITE.url}${path}`, lastModified: day(date) });
  return [
    entry("/", newest),
    entry("/tools", newest),
    entry("/categories", newest),
    ...ACTIVE_CATEGORIES.map((c) => entry(`/categories/${c.id}`, toolsByCategory(c.id).map((t) => toolDate(t.id)).reduce(later, TEMPLATE_UPDATED))),
    ...TOOLS.map((t) => entry(`/tools/${t.id}`, toolDate(t.id))),
    ...Object.entries(PAGES_UPDATED).map(([p, d]) => entry(p, d)),
    // comparisons move with the date their competitor facts were checked
    entry("/how-to", HOWTO_UPDATED),
    ...HOWTOS.map((h) => entry(`/how-to/${h.slug}`, HOWTO_UPDATED)),
    entry("/compare", FACTS_CHECKED),
    ...COMPETITORS.map((c) => entry(`/compare/unfck-vs-${c.slug}`, FACTS_CHECKED)),
    ...COMPETITORS.map((c) => entry(`/alternatives/${c.slug}`, FACTS_CHECKED)),
  ];
}
