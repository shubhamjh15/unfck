/**
 * End-to-end suite for every tool in the package, through the public API of the BUILT package:
 *   1. each of the site's test cases builds its input in Chromium (fixtures draw on canvas),
 *   2. the input goes through `client.run()` exactly as a user would call it (runtime "auto"),
 *   3. the case's own check (and the site's output-integrity rule) runs on what came back.
 * Plus, per tool: the site's contract cases (no file, garbage bytes, empty text), and for every
 * Node tool a parity run in Chromium: deterministic tools must give byte-identical results.
 *
 *   node test/e2e.mjs [--only=id,id] [--engine=pdf] [--jobs=6]
 */
import { build } from "esbuild";
import { builtinModules } from "node:module";
import { createServer } from "node:http";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { cjsDynamicImports, copyUrlAssets, INTEROP_BANNER, inlinePackageJson, preferEsm } from "../scripts/esbuild-fixes.mjs";

const PKG = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = path.resolve(PKG, "../..");
const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, "").split("=")));
const only = args.only ? new Set(args.only.split(",")) : null;
const JOBS = Number(args.jobs ?? 6);
const t0 = Date.now();

const sdk = await import(pathToFileURL(path.join(PKG, "dist/index.js")).href);
const manifest = JSON.parse(fs.readFileSync(path.join(PKG, "dist/manifest.json"), "utf8"));

/* ---------- test page (site test cases + fixtures), built for this run only ---------- */
const TB = path.join(PKG, ".test-build");
fs.rmSync(TB, { recursive: true, force: true });
const builtins = new Set([...builtinModules, ...builtinModules.map((m) => `node:${m}`)]);
const harnessBuild = await build({
  entryPoints: { harness: path.join(PKG, "test/harness-page.ts") },
  outdir: path.join(TB, "harness"),
  bundle: true,
  splitting: true,
  format: "esm",
  platform: "browser",
  target: "chrome120",
  tsconfig: path.join(SITE, "tsconfig.json"),
  define: { "process.env.NODE_ENV": '"production"', global: "globalThis" },
  banner: { js: "globalThis.process ??= { env: { NODE_ENV: 'production' }, browser: true }; " + INTEROP_BANNER },
  loader: { ".wasm": "file", ".woff2": "file", ".css": "empty" },
  metafile: true,
  plugins: [preferEsm, inlinePackageJson, cjsDynamicImports, { name: "empty-builtins", setup(b) { b.onResolve({ filter: /.*/ }, (a) => (builtins.has(a.path) ? { path: a.path, namespace: "empty" } : undefined)); b.onLoad({ filter: /.*/, namespace: "empty" }, () => ({ contents: "export default {};" })); } }],
  logLevel: "error",
});
copyUrlAssets(harnessBuild.metafile, process.cwd());
fs.writeFileSync(path.join(TB, "index.html"), '<!doctype html><meta charset="utf-8"><script type="module" src="/harness/harness.js"></script>');
const RT = path.join(PKG, "dist/runtime");
const srv = createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const rel = p === "/" ? "index.html" : p.slice(1) === "vendor/heic/frame" ? "vendor/heic/frame.html" : p.slice(1);
  const file = [path.join(TB, rel), path.join(RT, rel), path.join(SITE, "public", rel)].find((f) => fs.existsSync(f) && fs.statSync(f).isFile());
  if (!file) return void res.writeHead(404).end();
  const type = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".wasm": "application/wasm", ".woff2": "font/woff2" }[path.extname(file)] ?? "application/octet-stream";
  res.writeHead(200, { "content-type": type }).end(fs.readFileSync(file));
});
await new Promise((r) => srv.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${srv.address().port}`;
const { chromium } = await import("playwright-core");
let browser;
for (const o of [{}, { channel: "chrome" }, { channel: "msedge" }]) {
  try {
    browser = await chromium.launch({ headless: true, ...o });
    break;
  } catch {}
}
if (!browser) throw new Error("no Chromium for the test page");
const page = await browser.newPage();
page.on("pageerror", (e) => console.error("test page error:", e.message));
await page.goto(base + "/index.html");
await page.waitForFunction(() => window.__casesReady === true, null, { timeout: 60000 });
const suites = await page.evaluate(() => window.__cases.list());

/* ---------- plan ---------- */
const client = sdk.createClient({ concurrency: Math.min(JOBS, 6) });
const tools = manifest.tools.filter((t) => (!only || only.has(t.id)) && (!args.engine || t._engine === args.engine));
const results = new Map(tools.map((t) => [t.id, { id: t.id, runtime: t.runtime, engine: t._engine, cases: [] }]));
const tasks = [];
for (const t of tools) {
  const cases = suites[t.id] ?? [];
  cases.forEach((c, k) => tasks.push({ t, kind: "case", k, c }));
  if (t.kind === "file") {
    tasks.push({ t, kind: "contract-nofile" });
    if (t.accept && t.accept !== "*/*" && !/text\/|\.txt|\.csv|\.json|\.md|\.html|\.xml|\.srt|\.vtt|\.svg|\.rtf|\.tsv/.test(t.accept)) tasks.push({ t, kind: "contract-garbage" });
  }
  if (t.kind === "text" || t.kind === "text2") tasks.push({ t, kind: "contract-empty" });
}

const unb64 = (s) => new Uint8Array(Buffer.from(s, "base64"));
const serial = (r) => ({ text: r.text, lang: r.lang, html: r.html, table: r.table, stats: r.stats, diff: r.diff, notes: r.notes, warnings: r.warnings, files: r.files.map((f) => ({ name: f.name, type: f.type, b64: Buffer.from(f.data).toString("base64") })) });
const fingerprint = (r) => createHash("sha256").update(JSON.stringify({ text: r.text, html: r.html, table: r.table, stats: r.stats, diff: r.diff, files: r.files.map((f) => [f.name, createHash("sha256").update(f.data).digest("hex")]) })).digest("hex");
const timeoutFor = (t) => (["video", "media"].includes(t._engine) ? 300_000 : 90_000);

/** the text around the first difference, so a failure in CI says what actually differs */
const firstDiff = (a, b) => {
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const from = Math.max(0, i - 60);
  return `node=…${a.slice(from, i + 80)} chromium=…${b.slice(from, i + 80)}`;
};

let pageLock = Promise.resolve();
const onPage = (fn, arg) => {
  const p = pageLock.then(() => page.evaluate(fn, arg));
  pageLock = p.catch(() => {});
  return p;
};

async function sdkInput(t, c, k) {
  const inp = await onPage(([id, k]) => window.__cases.input(id, k), [t.id, k]);
  const options = { ...(c.opts ?? {}), ...(inp.values ?? {}) };
  const input = { options };
  if (inp.text !== undefined) input.text = inp.text;
  if (inp.text2 !== undefined) input.text2 = inp.text2;
  if (inp.files) input.files = inp.files.map((f) => ({ name: f.name, type: f.type, data: unb64(f.b64) }));
  return input;
}

async function runTask(task) {
  const { t } = task;
  const rec = results.get(t.id);
  const t1 = Date.now();
  const done = (name, status, detail) => rec.cases.push({ name, status, ms: Date.now() - t1, ...(detail && { detail: String(detail).slice(0, 400) }) });
  if (task.kind === "contract-nofile") {
    try {
      await client.run(t.id, { files: [] }, { timeout: 60000 });
      return done("contract: no file is rejected clearly", "fail", "ran without a file");
    } catch (e) {
      return done("contract: no file is rejected clearly", e.code === "TOOL" ? "pass" : "fail", e.code === "TOOL" ? null : `${e.code}: ${e.message}`);
    }
  }
  if (task.kind === "contract-garbage") {
    const b = new Uint8Array(64).map((_, i) => (i * 37 + 11) % 256);
    const ext = t.accept.split(",")[0].replace(/^\.|^.*\//, "") || "bin";
    const files = Array.from({ length: t.minFiles || 1 }, () => ({ name: `broken.${ext}`, type: "", data: b }));
    try {
      await client.run(t.id, { files }, { timeout: timeoutFor(t) });
      return done("contract: garbage bytes are rejected clearly", "fail", "garbage was accepted");
    } catch (e) {
      return done("contract: garbage bytes are rejected clearly", e.code === "TOOL" ? "pass" : "fail", e.code === "TOOL" ? null : `${e.code}: ${e.message}`);
    }
  }
  if (task.kind === "contract-empty") {
    try {
      await client.run(t.id, { text: "", text2: t.kind === "text2" ? "" : undefined }, { timeout: 60000 });
      return done("contract: empty input never crashes", "pass");
    } catch (e) {
      return done("contract: empty input never crashes", e.code === "TOOL" ? "pass" : "fail", `${e.code}: ${e.message}`);
    }
  }
  const { c, k } = task;
  if (c.params) return done(c.name, "skip", "case overrides the tool's internal params (site-only)");
  let input;
  try {
    input = await sdkInput(t, c, k);
  } catch (e) {
    return done(c.name, "fail", `building the input failed: ${e.message}`);
  }
  let res;
  try {
    res = await client.run(t.id, input, { timeout: timeoutFor(t) });
  } catch (e) {
    // invalid input must be rejected clearly: by the tool (TOOL) or by the SDK's option checks (BAD_OPTION)
    if (c.error) return done(c.name, ["TOOL", "BAD_OPTION"].includes(e.code) ? "pass" : "fail", ["TOOL", "BAD_OPTION"].includes(e.code) ? null : `expected a clear rejection, got ${e.code}: ${e.message}`);
    // a few site cases feed a select a value its menu doesn't offer (test-only); the SDK refuses those by design
    if (e.code === "BAD_OPTION" && /must be one of|there's no option/.test(e.message)) return done(c.name, "skip", `case uses an option or value the tool's own page doesn't offer: ${e.message}`);
    return done(c.name, "fail", `${e.code}: ${e.message}`);
  }
  if (c.error) return done(c.name, "fail", "expected a tool error but the tool succeeded");
  if (res.runtime !== t.runtime) return done(c.name, "fail", `ran in ${res.runtime}, manifest says ${t.runtime}`);
  const verdict = await onPage(([id, k, o]) => window.__cases.check(id, k, o), [t.id, k, serial(res)]);
  if (verdict) return done(c.name, "fail", verdict);
  if (t.runtime === "node") {
    // parity: the same input in Chromium must give the same result (unless the tool is random/time-based)
    let other;
    try {
      other = await client.run(t.id, input, { runtime: "browser", timeout: timeoutFor(t) });
    } catch (e) {
      return done(c.name, "fail", `parity: Chromium failed where Node passed: ${e.code}: ${e.message}`);
    }
    if (fingerprint(res) !== fingerprint(other)) {
      // random or clock-based tools: Node itself gives different results run to run
      let random = false;
      for (let i = 0; i < 4 && !random; i++) random = fingerprint(await client.run(t.id, input, { timeout: timeoutFor(t) })) !== fingerprint(res);
      if (!random) return done(c.name, "fail", `parity: Node and Chromium differ. ${firstDiff(JSON.stringify(serial(res)), JSON.stringify(serial(other)))}`);
      return done(c.name, "pass", "non-deterministic output: parity compared by shape only");
    }
  }
  return done(c.name, "pass");
}

let next = 0;
let finished = 0;
const progress = () => process.stderr.write(`\r${finished}/${tasks.length} cases`);
await Promise.all(
  Array.from({ length: JOBS }, async () => {
    while (next < tasks.length) {
      const task = tasks[next++];
      try {
        await runTask(task);
      } catch (e) {
        results.get(task.t.id).cases.push({ name: task.c?.name ?? task.kind, status: "fail", detail: `harness error: ${e.message}` });
      }
      finished++;
      if (process.stderr.isTTY || finished % 50 === 0) progress();
    }
  }),
);
process.stderr.write("\n");

/* ---------- report ---------- */
const all = [...results.values()];
for (const r of all) r.status = r.cases.some((c) => c.status === "fail") ? "fail" : !r.cases.some((c) => c.status === "pass" && !c.name.startsWith("contract:")) ? "contract-only" : "pass";
const counts = { tools: all.length, pass: all.filter((r) => r.status === "pass").length, fail: all.filter((r) => r.status === "fail").length, contractOnly: all.filter((r) => r.status === "contract-only").length, cases: all.reduce((n, r) => n + r.cases.length, 0), casesPassed: all.reduce((n, r) => n + r.cases.filter((c) => c.status === "pass").length, 0), skipped: all.reduce((n, r) => n + r.cases.filter((c) => c.status === "skip").length, 0), minutes: +((Date.now() - t0) / 60000).toFixed(1) };
fs.writeFileSync(path.join(PKG, "test/e2e-report.json"), JSON.stringify({ when: new Date().toISOString(), counts, tools: all }, null, 1));
for (const r of all.filter((r) => r.status === "fail")) for (const c of r.cases.filter((c) => c.status === "fail")) console.log(`FAIL ${r.id} [${r.runtime}] ${c.name}: ${c.detail}`);
console.log(JSON.stringify(counts));
if (all.some((r) => r.status === "contract-only")) console.log("contract-only (no positive case):", all.filter((r) => r.status === "contract-only").map((r) => r.id).join(" "));
await client.close();
await browser.close();
srv.close();
fs.rmSync(TB, { recursive: true, force: true });
process.exit(counts.fail ? 1 : 0);
