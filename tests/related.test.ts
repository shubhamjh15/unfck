import { expect, test } from "vitest";
import { ALL_TOOLS, TOOLS } from "@/registry";

/** Related lists feed the "Related tools" cluster links; a dead id silently drops a link. */
test("related ids point at real tools", () => {
  const ids = new Set(TOOLS.map((t) => t.id));
  const dead = TOOLS.flatMap((t) => t.related.filter((r) => !ids.has(r)).map((r) => `${t.id} -> ${r}`));
  expect(dead).toEqual([]);
});
