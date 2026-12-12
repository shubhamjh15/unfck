import { CATEGORIES, CATEGORY_MAP } from "./categories";
import type { CategoryId, ToolDef } from "./types";
import { textTools } from "./tools/text";
import { securityTools } from "./tools/security";
import { developerTools } from "./tools/developer";
import { extraTools } from "./tools/extra";
import { SEARCHED_AS } from "./searched-as";

/** Every registered tool (published or not). Order = display order inside a category. */
export const ALL_TOOLS: ToolDef[] = [...textTools, ...securityTools, ...developerTools, ...extraTools];

/** Live catalogue: only tools whose processor + tests exist and pass are published. */
/** Real search phrasings (searched-as.ts) lead each tool's aliases: they feed site search, the page's
 * "Also searched as" line and the alternateName in its structured data. */
const withSearched = (t: ToolDef): ToolDef => {
  const real = SEARCHED_AS[t.id];
  if (!real?.length) return t;
  const seen = new Set<string>([t.name.toLowerCase()]);
  const aliases = [...real, ...t.aliases].filter((a) => {
    const k = a.toLowerCase().trim();
    if (!k || seen.has(k)) return false;
    seen.add(k);
    return true;
  });
  return { ...t, aliases };
};
export const TOOLS: ToolDef[] = ALL_TOOLS.filter((t) => t.isPublished).map(withSearched);

export const TOOL_MAP: Record<string, ToolDef> = Object.fromEntries(TOOLS.map((t) => [t.id, t]));

export const toolsByCategory = (c: CategoryId) => TOOLS.filter((t) => t.category === c);

/** Categories that have at least one live tool (PRD 3.3: only publish meaningful categories). */
export const ACTIVE_CATEGORIES = CATEGORIES.filter((c) => TOOLS.some((t) => t.category === c.id));

export const categoryCount = (c: CategoryId) => TOOLS.filter((t) => t.category === c).length;

/** Hand-picked related ids first, then tools the page's guide names, then same-category fill. */
export const relatedTools = (t: ToolDef, n = 6, mentioned: string[] = []): ToolDef[] => {
  const picked = [...new Set([...t.related, ...mentioned])].filter((id) => id !== t.id).map((id) => TOOL_MAP[id]).filter(Boolean);
  if (picked.length < n) {
    for (const x of TOOLS) {
      if (picked.length >= n) break;
      if (x.category === t.category && x.id !== t.id && !picked.includes(x)) picked.push(x);
    }
  }
  return picked.slice(0, n);
};

/**
 * "Continue with" (DESIGN-PLAN §3b): tools that take this tool's output as their input, so the
 * result can carry straight on. Curated related tools first, then same-category matches.
 */
export const continueWith = (t: ToolDef, n = 4): ToolDef[] => {
  const outs = t.outputFormats.filter((f) => f !== "info");
  const takes = (x: ToolDef) => x.id !== t.id && x.kind === t.kind && (t.kind !== "file" || x.inputFormats.some((f) => outs.includes(f)));
  const picked: ToolDef[] = [];
  const push = (x?: ToolDef) => x && takes(x) && !picked.includes(x) && picked.length < n && picked.push(x);
  t.related.forEach((id) => push(TOOL_MAP[id]));
  TOOLS.filter((x) => x.category === t.category && x.isFeatured).forEach(push);
  TOOLS.filter((x) => x.category === t.category).forEach(push);
  if (t.kind === "file") TOOLS.filter((x) => x.isFeatured).forEach(push);
  return picked;
};

export { CATEGORIES, CATEGORY_MAP };
