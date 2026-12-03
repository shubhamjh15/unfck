import { MOST_NEEDED } from "@/config/sponsors";
import { ACTIVE_CATEGORIES, TOOLS, TOOL_MAP, toolsByCategory } from "@/registry";

export interface NavCat {
  id: string;
  name: string;
  count: number;
  top: { id: string; name: string }[];
}

/** Small, server-computed navigation data for the sidebar (no full catalog). */
export function navData(): { cats: NavCat[]; total: number } {
  const featured = new Set(MOST_NEEDED);
  const cats = ACTIVE_CATEGORIES.map((c) => {
    const list = toolsByCategory(c.id);
    const top = [...list.filter((t) => featured.has(t.id) || t.isFeatured), ...list].filter((t, k, a) => a.indexOf(t) === k).slice(0, 5);
    return { id: c.id, name: c.nav, count: list.length, top: top.map((t) => ({ id: t.id, name: t.name })) };
  });
  return { cats, total: TOOLS.length };
}
export const toolName = (id: string) => TOOL_MAP[id]?.name;
