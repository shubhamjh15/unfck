import SEO from "./seo.json";

/**
 * Per-tool search copy (title, H1, meta description, opening line, target keywords), from the Dec 2026
 * growth plan, checked claim by claim against each tool. Built by tests/seo-build.test.ts; never hand-edit
 * seo.json without re-running it.
 */
export interface ToolSeo {
  title: string;
  h1: string;
  description: string;
  lead: string;
  keyword: string;
  also: string[];
}
const MAP = SEO as Record<string, ToolSeo>;
export const seoFor = (id: string): ToolSeo | undefined => MAP[id];
