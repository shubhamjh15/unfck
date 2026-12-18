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
