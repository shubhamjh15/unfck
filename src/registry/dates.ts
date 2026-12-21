import { GUIDES } from "@/registry/guides";

/**
 * The one "last updated" date for a tool page, used by the page byline, its structured data and the sitemap,
 * so the three never disagree. A tool page changes when its guide does or when the shared template does.
 * Bump TEMPLATE_UPDATED only when every tool page's content really changes.
 */
export const TEMPLATE_UPDATED = "2026-12-22"; // keyword lists and stock FAQs removed; two-way related links; studio guides inside <main>

const later = (a: string, b: string) => (a > b ? a : b);
export const toolUpdated = (id: string): string => later(GUIDES[id]?.updated ?? TEMPLATE_UPDATED, TEMPLATE_UPDATED);
