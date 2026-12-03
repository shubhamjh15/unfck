/** Summarise TOOL_STATUS.json and STUDIO_E2E.json into a short health report. */
import fs from "node:fs";
const read = (f) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : null);
const t = read("TOOL_STATUS.json");
const e = read("STUDIO_E2E.json");
if (t) {
  const list = t.results ?? t.tools ?? t;
  const arr = Array.isArray(list) ? list : Object.values(list);
  const by = arr.reduce((m, r) => ((m[r.status] = (m[r.status] ?? 0) + 1), m), {});
  console.log(`Processor harness: ${arr.length} tools`, by);
  for (const r of arr.filter((x) => x.status === "fail")) console.log(`  FAIL ${r.id}: ${r.cases?.find((c) => c.status === "fail")?.detail ?? ""}`);
} else console.log("No TOOL_STATUS.json (run node scripts/run-tool-tests.mjs)");
if (e) {
  console.log(`E2E: ${e.total - e.failed}/${e.total} checks passed (${e.at})`);
  for (const r of e.results.filter((x) => !x.ok)) console.log(`  FAIL ${r.id} > ${r.name}: ${r.detail}`);
} else console.log("No STUDIO_E2E.json (run node scripts/studio-e2e.mjs)");
