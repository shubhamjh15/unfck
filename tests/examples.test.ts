/**
 * Tool pages show a worked example recorded from a real run of the tool
 * (src/registry/examples.json). This test re-runs every example and fails if the
 * committed file no longer matches what the tools produce, so published examples
 * can never drift from the code. Regenerate with: GEN_EXAMPLES=1 npx vitest run tests/examples.test.ts
 */
import { expect, test } from "vitest";
import fs from "node:fs";
import { TOOLS } from "@/registry";
import { runTool } from "@/runtime/run";
import { allCases } from "@/testing";

const FILE = "src/registry/examples.json";
const ENGINES = new Set(["text", "encode", "hash", "dev", "data", "calc", "units", "math", "datetime", "color", "web", "doc"]);
// outputs that depend on today's date or randomness can't be recorded as a fixed example
// anything relative to "now" (3 years ago, next run times) would be wrong tomorrow
const NOW_RELATIVE = /^(relative|from today|run \d+|time until|time since|weeks pregnant|current)/i;
const scrubText = (t?: string) =>
  t
    ?.split("\n")
    .filter((l) => !NOW_RELATIVE.test(l.trim()))
    .join("\n");
const SKIP = new Set(["bcrypt-generator", "argon2-generator", "pbkdf2-generator", "age-calculator", "days-until-calculator", "random-line-picker", "shuffle-lines", "word-shuffler"]);

test("recorded tool examples match real output", async () => {
  const suites = await allCases();
  const out: Record<string, unknown> = {};
  for (const t of TOOLS) {
    if (SKIP.has(t.id) || !ENGINES.has(t.engine) || !["text", "text2", "form"].includes(t.kind)) continue;
    for (const c of suites[t.id] ?? []) {
      if (c.error || typeof c.input === "function" || c.params || /empty|unicode|invalid|edge/i.test(c.name)) continue;
      const inp = c.input;
      if (!(inp.text?.trim() || (inp.values && Object.keys(inp.values).length))) continue;
      try {
        const o = await runTool(t, inp, c.opts ?? {});
        if (c.check && (await c.check(o))) continue;
        if (!o.text && !o.stats?.length && !o.table) continue;
        out[t.id] = {
          input: inp,
          opts: c.opts,
          text: scrubText(o.text)?.slice(0, 700),
          stats: o.stats?.filter((x) => !NOW_RELATIVE.test(x.label)).slice(0, 6),
          table: o.table ? { columns: o.table.columns.slice(0, 6), rows: o.table.rows.slice(0, 6).map((r) => r.slice(0, 6)) } : undefined,
        };
        break;
      } catch {
        /* engines needing a DOM (DOMParser, canvas) are skipped in node */
      }
    }
  }
  const json = JSON.parse(JSON.stringify(out));
  if (process.env.GEN_EXAMPLES) fs.writeFileSync(FILE, JSON.stringify(json, null, 1) + "\n");
  else expect(JSON.parse(fs.readFileSync(FILE, "utf8"))).toEqual(json);
}, 120_000);
