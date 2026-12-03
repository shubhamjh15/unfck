// Runs every registered tool's tests in real Chromium via the /selftest harness.
// Usage: node scripts/run-tool-tests.mjs [--only=a,b] [--engine=pdf,image] [--skip=media] [--url=http://localhost:4310]
// Writes TOOL_STATUS.json (merged with previous results for tools not in this run).
import { chromium } from "@playwright/test";
import { spawn } from "node:child_process";
import fs from "node:fs";

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, "").split("=")));
const base = args.url ?? "http://localhost:4310";
const qs = new URLSearchParams();
for (const k of ["only", "engine", "skip"]) if (args[k]) qs.set(k, args[k]);

let server;
async function up() {
  try {
    await fetch(base);
    return;
  } catch {}
  if (!fs.existsSync("out")) throw new Error("No out/ folder. Run `npm run build` first.");
  server = spawn(process.execPath, ["scripts/serve.mjs", "out"], { stdio: "ignore", env: { ...process.env, PORT: new URL(base).port } });
  for (let i = 0; i < 50; i++) {
    try {
      await fetch(base);
      return;
    } catch {
      await new Promise((r) => setTimeout(r, 100));
    }
  }
  throw new Error("server did not start");
}

await up();
const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
const page = await browser.newPage();
const consoleErrors = [];
page.on("pageerror", (e) => consoleErrors.push(String(e)));
page.on("console", (m) => {
  const t = m.text();
  if (t.startsWith("[selftest]") && (args.verbose || !/ pass /.test(t))) console.log(t);
});
const t0 = Date.now();
await page.goto(`${base}/selftest?${qs}`);
await page.waitForFunction(() => window.__UNFCK_DONE__ === true, null, { timeout: 0, polling: 1000 });
const results = await page.evaluate(() => window.__UNFCK_RESULTS__);
await browser.close();
server?.kill();

const prev = fs.existsSync("TOOL_STATUS.json") ? JSON.parse(fs.readFileSync("TOOL_STATUS.json", "utf8")) : { tools: [] };
const byId = new Map(prev.tools.map((t) => [t.id, t]));
const ranAt = new Date().toISOString();
for (const r of results) byId.set(r.id, { ...r, ranAt, browser: "chromium" });
const out = { generatedAt: ranAt, tools: [...byId.values()].sort((a, b) => a.id.localeCompare(b.id)) };
fs.writeFileSync("TOOL_STATUS.json", JSON.stringify(out, null, 2));

const fail = results.filter((r) => r.status === "fail");
const missing = results.filter((r) => r.status === "missing-tests");
console.log(`\nRan ${results.length} tools in ${Math.round((Date.now() - t0) / 1000)}s: ${results.length - fail.length - missing.length} pass, ${fail.length} fail, ${missing.length} missing tests`);
for (const r of fail) for (const c of r.cases.filter((c) => c.status === "fail")) console.log(`  ✗ ${r.id} › ${c.name}: ${c.detail}`);
for (const r of missing) console.log(`  ? ${r.id}: no test cases`);
if (consoleErrors.length) console.log("page errors:", consoleErrors.slice(0, 10));
process.exitCode = fail.length || missing.length ? 1 : 0;
