import { expect, test } from "vitest";
import { ACTIVE_CATEGORIES, CATEGORIES, TOOLS, TOOL_MAP, toolsByCategory } from "@/registry";
import { toolContent } from "@/registry/content";
import V2 from "@/registry/copy-v2.json";

const D = V2 as unknown as { tools: Record<string, { title: string; description: string; next: string[]; related: string[] }>; hubs: Record<string, { groups: { tools: string[] }[]; relatedShelves: string[]; start: string[] }> };

test("every tool has hand-written copy, and every copy entry is a real tool", () => {
  expect(TOOLS.filter((t) => !D.tools[t.id]).map((t) => t.id)).toEqual([]);
  expect(Object.keys(D.tools).filter((id) => !TOOL_MAP[id])).toEqual([]);
});

test("titles and descriptions fit search results", () => {
  for (const [id, c] of Object.entries(D.tools)) {
    expect(c.title.length, id).toBeLessThanOrEqual(64);
    expect(c.description.length, id).toBeLessThanOrEqual(170);
  }
});

test("hubs cover every tool on their shelf, and related shelves exist", () => {
  for (const c of ACTIVE_CATEGORIES) {
    const h = D.hubs[c.id];
    expect(h, c.id).toBeTruthy();
    const listed = new Set(h.groups.flatMap((g) => g.tools));
    expect(toolsByCategory(c.id).filter((t) => !listed.has(t.id)).map((t) => t.id), c.id).toEqual([]);
    for (const n of h.relatedShelves) expect(CATEGORIES.some((x) => x.name === n), `${c.id}: ${n}`).toBe(true);
  }
});

test("no page asks the privacy or free question twice", () => {
  for (const t of TOOLS) {
    const qs = toolContent(t).faq.map((f) => f.q);
    expect(qs.filter((q) => /uploaded|sent anywhere/i.test(q)).length, t.id).toBeLessThanOrEqual(1);
    expect(qs.filter((q) => /^is\b.*\bfree( and [a-z]+)?\?$/i.test(q)).length, t.id).toBeLessThanOrEqual(1);
  }
});
