import { MOST_NEEDED } from "@/config/sponsors";
import { ACTIVE_CATEGORIES, TOOLS, TOOL_MAP, toolsByCategory } from "@/registry";

/** Server-side numbers and lists shared by every concept (never hand-typed). */
export function landingData() {
  const cats = ACTIVE_CATEGORIES.map((c) => ({ id: c.id, name: c.nav, full: c.name, desc: c.description, count: toolsByCategory(c.id).length, examples: toolsByCategory(c.id).slice(0, 4).map((t) => ({ id: t.id, name: t.name })) })).sort((a, b) => b.count - a.count);
  const most = MOST_NEEDED.map((id) => TOOL_MAP[id]).filter(Boolean).map((t) => ({ id: t.id, name: t.name, category: t.category }));
  return { total: TOOLS.length, cats, most, has: (id: string) => Boolean(TOOL_MAP[id]) };
}
export type LandingData = ReturnType<typeof landingData>;
