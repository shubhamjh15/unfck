/** `unfck serve` over real HTTP (child process). Run: node --test test/serve.test.mjs */
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { unzipSync } from "fflate";

const CLI = fileURLToPath(new URL("../dist/cli.js", import.meta.url));
const TOKEN = "test-token-123";
let proc;
let base;

function start(args) {
  return new Promise((resolve, reject) => {
    const p = spawn(process.execPath, [CLI, "serve", "--port", "0", ...args], { stdio: ["ignore", "ignore", "pipe"] });
    let err = "";
    p.stderr.on("data", (d) => {
      err += d;
      const m = /API on (http:\/\/[^\s]+)/.exec(err);
      if (m) resolve({ p, url: m[1] });
    });
    p.on("exit", (code) => reject(new Error(`serve exited ${code}: ${err}`)));
  });
}

before(async () => {
  ({ p: proc, url: base } = await start(["--token", TOKEN, "--max-body", "1"]));
});
after(() => proc?.kill("SIGTERM"));

const auth = { authorization: `Bearer ${TOKEN}` };
const json = (path, body, headers = {}) => fetch(base + path, { method: "POST", headers: { "content-type": "application/json", ...auth, ...headers }, body: JSON.stringify(body) });

test("health is open; everything else needs the token", async () => {
  const h = await fetch(base + "/v1/health");
  assert.equal(h.status, 200);
  assert.equal((await h.json()).ok, true);
  const no = await fetch(base + "/v1/tools");
  assert.equal(no.status, 401);
  assert.equal((await no.json()).error.code, "UNAUTHORIZED");
  const wrong = await fetch(base + "/v1/tools", { headers: { authorization: "Bearer nope" } });
  assert.equal(wrong.status, 401);
});

test("catalogue endpoints", async () => {
  const all = await (await fetch(base + "/v1/tools?q=merge%20pdf", { headers: auth })).json();
  assert.equal(all.tools[0].id, "merge-pdf");
  const one = await (await fetch(base + "/v1/tools/json-formatter", { headers: auth })).json();
  assert.equal(one.kind, "text");
  const missing = await fetch(base + "/v1/tools/nope-tool", { headers: auth });
  assert.equal(missing.status, 404);
});

test("JSON run: text tool and file tool, base64 files back", async () => {
  const r = await (await json("/v1/run/json-formatter", { text: '{"a":1}', options: { indent: "4" } })).json();
  assert.equal(r.text, '{\n    "a": 1\n}');
  const z = await json("/v1/run/zip-files", { files: [{ name: "a.txt", data: Buffer.from("alpha").toString("base64") }] });
  assert.equal(z.status, 200);
  const zr = await z.json();
  assert.equal(zr.files.length, 1);
  const files = unzipSync(new Uint8Array(Buffer.from(zr.files[0].data, "base64")));
  assert.equal(Buffer.from(files["a.txt"]).toString(), "alpha");
});

test("multipart run with ?download=1 returns the file itself; several files come as a zip", async () => {
  const pdf = await (await json("/v1/run/txt-to-pdf", { text: "page one" })).json();
  const fd = new FormData();
  fd.append("file", new Blob([Buffer.from(pdf.files[0].data, "base64")], { type: "application/pdf" }), "doc.pdf");
  fd.append("dpi", "72");
  const one = await fetch(base + "/v1/run/pdf-to-jpg?download=1", { method: "POST", headers: auth, body: fd });
  assert.equal(one.status, 200, await one.clone().text());
  assert.equal(one.headers.get("content-type"), "image/jpeg");
  assert.match(one.headers.get("content-disposition"), /attachment; filename=".*\.jpg"/);
  const jpg = new Uint8Array(await one.arrayBuffer());
  assert.deepEqual([...jpg.subarray(0, 2)], [0xff, 0xd8]);
  const zip = await (await json("/v1/run/zip-files", { files: [{ name: "a.txt", data: Buffer.from("alpha").toString("base64") }, { name: "b.txt", data: Buffer.from("bravo").toString("base64") }] })).json();
  const fd2 = new FormData();
  fd2.append("files", new Blob([Buffer.from(zip.files[0].data, "base64")]), "in.zip");
  const both = await fetch(base + "/v1/run/unzip-files?download=1", { method: "POST", headers: auth, body: fd2 });
  assert.equal(both.status, 200);
  assert.equal(both.headers.get("content-type"), "application/zip");
  const entries = unzipSync(new Uint8Array(await both.arrayBuffer()));
  assert.deepEqual(Object.keys(entries).sort(), ["a.txt", "b.txt"]);
  assert.equal(Buffer.from(entries["b.txt"]).toString(), "bravo");
});

test("errors map to statuses", async () => {
  const tool = await json("/v1/run/json-formatter", { text: "{nope" });
  assert.equal(tool.status, 422);
  assert.equal((await tool.json()).error.code, "TOOL");
  const opt = await json("/v1/run/json-formatter", { text: "{}", options: { indent: "9" } });
  assert.equal(opt.status, 400);
  assert.equal((await opt.json()).error.code, "BAD_OPTION");
  const unknown = await json("/v1/run/not-a-tool", { text: "x" });
  assert.equal(unknown.status, 404);
  const badJson = await fetch(base + "/v1/run/json-formatter", { method: "POST", headers: { "content-type": "application/json", ...auth }, body: "{oops" });
  assert.equal(badJson.status, 400);
  const type = await fetch(base + "/v1/run/json-formatter", { method: "POST", headers: { "content-type": "text/plain", ...auth }, body: "hi" });
  assert.equal(type.status, 415);
  const big = await fetch(base + "/v1/run/gzip-compress", { method: "POST", headers: { "content-type": "application/json", ...auth }, body: JSON.stringify({ files: [{ name: "big.bin", data: Buffer.alloc(2 * 1048576).toString("base64") }] }) });
  assert.equal(big.status, 413);
  // the same without a Content-Length header (streamed): stopped mid-stream, still 413
  const chunked = await fetch(base + "/v1/run/gzip-compress", { method: "POST", duplex: "half", headers: { "content-type": "application/json", ...auth }, body: new Blob([JSON.stringify({ files: [{ name: "big.bin", data: Buffer.alloc(2 * 1048576).toString("base64") }] })]).stream() });
  assert.equal(chunked.status, 413);
  const noDl = await json("/v1/run/json-formatter?download=1", { text: "{}" });
  assert.equal(noDl.status, 422);
  const get = await fetch(base + "/v1/run/json-formatter", { headers: auth });
  assert.equal(get.status, 405);
});

test("refuses to listen on the network without a token", async () => {
  await assert.rejects(start(["--host", "0.0.0.0"]), /token/);
});
