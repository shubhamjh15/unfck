/** Public API behaviour of the built package (dist/). Run: node --test test/api.test.mjs */
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import * as sdk from "../dist/index.js";

const tmp = mkdtempSync(join(tmpdir(), "unfck-api-"));
process.on("exit", () => rmSync(tmp, { recursive: true, force: true }));
const code = async (p) => {
  try {
    await p;
    return "ok";
  } catch (e) {
    assert.ok(e instanceof sdk.UnfckError, `not an UnfckError: ${e}`);
    return e.code;
  }
};

test("catalogue", () => {
  const tools = sdk.listTools();
  assert.ok(tools.length > 700);
  assert.equal(new Set(tools.map((t) => t.id)).size, tools.length);
  for (const t of tools) {
    assert.ok(["node", "browser"].includes(t.runtime), t.id);
    assert.ok(!("_engine" in t), "internal fields leak");
    assert.match(t.url, /^https:\/\/unfck\.site\/tools\//);
  }
  assert.equal(sdk.getTool("JSON Formatter").id, "json-formatter");
  assert.equal(sdk.getTool("json_formatter").id, "json-formatter");
  assert.equal(sdk.searchTools("compress pdf")[0].id, "compress-pdf");
  assert.ok(sdk.listCategories().length > 10);
  assert.ok(sdk.interactiveOnly().length > 0);
  // returned objects are copies
  sdk.getTool("json-formatter").name = "x";
  assert.equal(sdk.getTool("json-formatter").name, "JSON Formatter");
});

test("errors carry codes and helpful messages", async () => {
  await assert.rejects(sdk.run("json-formater", { text: "{}" }), (e) => e.code === "UNKNOWN_TOOL" && /json-formatter/.test(e.message));
  await assert.rejects(sdk.run("json-formatter", { text: "{}", options: { indnt: 2 } }), (e) => e.code === "BAD_OPTION" && /indent/.test(e.message));
  await assert.rejects(sdk.run("json-formatter", { files: ["x.json"] }), (e) => e.code === "BAD_INPUT");
  await assert.rejects(sdk.run("json-formatter", { text: "{nope" }), (e) => e.code === "TOOL");
  await assert.rejects(sdk.run("compress-pdf", { files: [join(tmp, "missing.pdf")] }), (e) => e.code === "BAD_INPUT" && /no such file/.test(e.message));
  await assert.rejects(sdk.run("compress-pdf", { files: [] }, { runtime: "node" }), (e) => e.code === "RUNTIME_UNSUPPORTED");
  await assert.rejects(sdk.run("json-formatter", { text: "{}" }, { runtime: "gpu" }), (e) => e.code === "BAD_OPTION");
  await assert.rejects(sdk.run("password-generator", { text: "x" }), (e) => e.code === "BAD_INPUT");
  const interactive = sdk.interactiveOnly()[0];
  await assert.rejects(sdk.run(interactive.id), (e) => e.code === "UNKNOWN_TOOL" && /only on the site/.test(e.message));
  assert.match((await sdk.run("user-agent-parser", { text: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36" })).table.rows[0][1], /^Chrome 120/);
});

test("options are checked and coerced", async () => {
  const t = sdk.getTool("password-generator");
  const len = t.options.find((o) => o.id === "length");
  assert.ok(len, "password-generator has a length option");
  const r = await sdk.run("password-generator", { options: { length: "20" } });
  assert.equal(r.runtime, "node");
  assert.ok(r.text.split("\n")[0].length === 20 || /.{20}/.test(r.text), r.text);
  if (len.max !== undefined) assert.equal(await code(sdk.run("password-generator", { options: { length: len.max + 1 } })), "BAD_OPTION");
  assert.equal(await code(sdk.run("password-generator", { options: { length: "abc" } })), "BAD_OPTION");
  const sel = sdk.listTools().find((x) => x.runtime === "node" && x.options.some((o) => o.type === "select"));
  const so = sel.options.find((o) => o.type === "select");
  assert.equal(await code(sdk.run(sel.id, { options: { [so.id]: "__nope__" } })), "BAD_OPTION");
});

test("text, files by path, bytes and Blob", async () => {
  const j = await sdk.run("json-formatter", { text: '{"b":1,"a":[1]}', options: { indent: "4" } });
  assert.equal(j.text, '{\n    "b": 1,\n    "a": [\n        1\n    ]\n}');
  assert.equal(j.lang, "json");
  const p = join(tmp, "notes.txt");
  writeFileSync(p, "hello zip");
  const z = await sdk.run("zip-files", { files: [p, { name: "b.txt", data: new TextEncoder().encode("bee") }, new File(["see"], "c.txt", { type: "text/plain" })] });
  assert.equal(z.files.length, 1);
  assert.match(z.files[0].name, /\.zip$/);
  assert.equal(z.files[0].data[0], 0x50); // "PK"
  const back = await sdk.run("unzip-files", { files: [{ name: "x.zip", data: z.files[0].data }] });
  assert.deepEqual(back.files.map((f) => f.name).sort(), ["b.txt", "c.txt", "notes.txt"]);
  assert.equal(new TextDecoder().decode(back.files.find((f) => f.name === "notes.txt").data), "hello zip");
});

test("form tools take fields as options, with defaults", async () => {
  const pct = sdk.listTools().find((t) => t.id === "percentage-calculator");
  assert.equal(pct.kind, "form");
  const r = await sdk.run("percentage-calculator", { options: Object.fromEntries(pct.fields.filter((f) => f.type === "number").slice(0, 2).map((f, i) => [f.id, i ? 200 : 15])) });
  assert.ok(r.stats?.length || r.text || r.table, "form tool returned a result");
});

test("browser runtime: same engine as the site, files round-trip", async () => {
  const c = sdk.createClient({ concurrency: 2 });
  try {
    const d = await c.run("html-entity-decoder", { text: "&notin;&hearts;" });
    assert.equal(d.runtime, "browser");
    assert.equal(d.text, "∉♥");
    const pdf = await c.run("txt-to-pdf", { text: "one\ntwo" }, { runtime: "browser" });
    const pages = await c.run("pdf-page-counter", { files: [{ name: "a.pdf", data: pdf.files[0].data }] });
    assert.ok(pages.stats.some((s) => /page/i.test(s.label) && s.value === "1"), JSON.stringify(pages.stats));
    // parallel jobs on the pool
    const many = await Promise.all(Array.from({ length: 6 }, (_, i) => c.run("html-entity-decoder", { text: `&#${65 + i};` })));
    assert.deepEqual(many.map((m) => m.text), ["A", "B", "C", "D", "E", "F"]);
    // a forced browser run of a Node tool gives the same result
    const a = await c.run("json-formatter", { text: '{"x":[1,2]}' });
    const b = await c.run("json-formatter", { text: '{"x":[1,2]}' }, { runtime: "browser" });
    assert.equal(a.text, b.text);
    assert.equal(b.runtime, "browser");
  } finally {
    await c.close();
  }
  await assert.rejects(c.run("html-entity-decoder", { text: "&amp;" }), (e) => e.code === "INTERNAL" && /closed/.test(e.message));
});

test("abort and timeout", async () => {
  const c = sdk.createClient();
  try {
    const ctrl = new AbortController();
    ctrl.abort();
    assert.equal(await code(c.run("html-entity-decoder", { text: "&amp;" }, { signal: ctrl.signal })), "ABORTED");
    assert.equal(await code(c.run("html-entity-decoder", { text: "&amp;" }, { timeout: 1 })), "TIMEOUT");
    // the client still works after a timed-out job
    assert.equal((await c.run("html-entity-decoder", { text: "&amp;" })).text, "&");
    assert.equal(await code(c.run("json-formatter", { text: "{}" }, { timeout: -5 })), "BAD_OPTION");
  } finally {
    await c.close();
  }
});

test("progress callbacks arrive", async () => {
  const seen = [];
  const pdf = await sdk.run("txt-to-pdf", { text: "x" });
  const r = await sdk.run("pdf-to-jpg", { files: [{ name: "a.pdf", data: pdf.files[0].data }] }, { onProgress: (f, l) => seen.push([f, l]) });
  assert.equal(r.files.length, 1);
  assert.ok(seen.some(([f, l]) => /Rendering page 1 of 1/.test(l ?? "") && f >= 0 && f <= 1), JSON.stringify(seen));
});

test("a script that never calls close() still exits", () => {
  const r = spawnSync(process.execPath, ["--input-type=module", "-e", `import { run } from ${JSON.stringify(new URL("../dist/index.js", import.meta.url).href)}; const r = await run("html-entity-decoder", { text: "&amp;" }); console.log(r.text);`], { encoding: "utf8", timeout: 60000 });
  assert.equal(r.status, 0, r.stderr);
  assert.equal(r.stdout.trim(), "&");
});

test("number options read the way people type them", async () => {
  const pct = sdk.getTool("percentage-calculator").fields.filter((f) => f.type === "number").slice(0, 2).map((f) => f.id);
  const run = (a, b) => sdk.run("percentage-calculator", { options: { [pct[0]]: a, [pct[1]]: b } });
  assert.deepEqual((await run("12,5", "1,234.5")).stats, (await run(12.5, 1234.5)).stats);
  await assert.rejects(run("twelve", 1), (e) => e.code === "BAD_OPTION");
});
