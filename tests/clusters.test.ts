import { expect, test } from "vitest";
import { GUIDES } from "@/registry/guides";
import { mentionedTools } from "@/registry/linker";

/** Topic clusters: every hand-written guide must link out to its siblings in the body text. */
test("guides link sibling tools in context", () => {
  for (const [id, g] of Object.entries(GUIDES)) {
    const m = mentionedTools(g, id);
    if (process.env.SHOW_LINKS) console.log(`${id}: ${m.join(", ")}`);
    if (!process.env.SHOW_LINKS) expect(m.length, `${id} names fewer than 2 sibling tools`).toBeGreaterThanOrEqual(2);
  }
});
