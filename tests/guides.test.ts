import { expect, test } from "vitest";
import { TOOL_MAP } from "@/registry";
import { GUIDES } from "@/registry/guides";

/** Guides must belong to real tools and fit search-result limits. */
test("guides are valid", () => {
  for (const [id, g] of Object.entries(GUIDES)) {
    expect(TOOL_MAP[id], `unknown tool ${id}`).toBeTruthy();
    if (g.title) expect(g.title.length + " · UNFCK".length, `${id} title`).toBeLessThanOrEqual(60);
    if (g.description) expect(g.description.length, `${id} description`).toBeLessThanOrEqual(160);
    expect(g.intro.length, id).toBeGreaterThan(0);
    expect(g.faq.length, id).toBeGreaterThanOrEqual(3);
    const qs = g.faq.map((f) => f.q);
    expect(new Set(qs).size, `${id} duplicate questions`).toBe(qs.length);
  }
});
