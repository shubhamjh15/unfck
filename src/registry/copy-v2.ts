import V2 from "./copy-v2.json";

/**
 * Hand-written page copy (Dec 2026), checked against each live tool. Parsed from docs/unfck-tool-pages-v2.md by
 * scripts/build-copy-v2.mjs; edit the markdown and re-run the script, never the JSON.
 */
export interface ToolCopyV2 {
  name: string;
  title: string;
  description: string;
  lead: string;
  about?: string;
  uses: string[];
  steps: string[];
  tips: string[];
  faq: { q: string; a: string }[];
  next: string[];
  related: string[];
}
export interface HubCopyV2 {
  name: string;
  keyword: string;
  title: string;
  description: string;
  intro: string;
  start: string[];
  groups: { h: string; tools: string[] }[];
  faq: { q: string; a: string }[];
  relatedShelves: string[];
}
const D = V2 as unknown as { tools: Record<string, ToolCopyV2>; hubs: Record<string, HubCopyV2> };
export const copyV2 = (id: string): ToolCopyV2 | undefined => D.tools[id];
export const hubV2 = (id: string): HubCopyV2 | undefined => D.hubs[id];

/**
 * The reverse of the hand-picked "next" and "related" lists: which tools point to this one. A tool page links
 * back to them, so every link between two tools goes both ways and no tool depends on its shelf page alone.
 * Tools with the fewest inbound links come first, so the link goes where it helps most.
 */
const INBOUND: Record<string, string[]> = {};
for (const [id, t] of Object.entries(D.tools)) {
  for (const to of new Set([...t.next, ...t.related])) {
    if (to !== id) (INBOUND[to] ??= []).push(id);
  }
}
export const linkedFrom = (id: string): string[] =>
  [...(INBOUND[id] ?? [])].sort((a, b) => (INBOUND[a]?.length ?? 0) - (INBOUND[b]?.length ?? 0) || a.localeCompare(b));
