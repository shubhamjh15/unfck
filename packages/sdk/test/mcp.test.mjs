/** `unfck mcp` over real stdio (child process). Run: node --test test/mcp.test.mjs */
import { test, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createInterface } from "node:readline";

const CLI = fileURLToPath(new URL("../dist/cli.js", import.meta.url));
const read = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), "utf8"));
const tmp = mkdtempSync(join(tmpdir(), "unfck-mcp-"));
const open = [];
after(() => {
  for (const s of open) s.proc.kill();
  rmSync(tmp, { recursive: true, force: true });
});

const META = { "io.modelcontextprotocol/protocolVersion": "2026-07-28", "io.modelcontextprotocol/clientCapabilities": {} };

/** Starts a server; every line it prints must be a JSON-RPC message. */
function start(...args) {
  const proc = spawn(process.execPath, [CLI, "mcp", ...args], { stdio: ["pipe", "pipe", "pipe"] });
  const waiting = new Map();
  const s = { proc, notes: [], loose: [], n: 0 };
  createInterface({ input: proc.stdout }).on("line", (l) => {
    const m = JSON.parse(l);
    assert.equal(m.jsonrpc, "2.0");
    if (waiting.has(m.id)) waiting.get(m.id)(m);
    else (m.method ? s.notes : s.loose).push(m);
  });
  s.raw = (line) => proc.stdin.write(line + "\n");
  s.ask = (method, params, id = ++s.n) =>
    new Promise((ok) => {
      waiting.set(id, ok);
      s.raw(JSON.stringify({ jsonrpc: "2.0", id, method, params }));
    });
  s.call = async (name, args2, extra) => {
    const { result } = await s.ask("tools/call", { name, arguments: args2, ...extra });
    return { text: result.content[0].text, isError: result.isError, result };
  };
  open.push(s);
  return s;
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

test("initialize handshake: earlier revisions are echoed, unknown ones get the newest earlier one", async () => {
  const s = start();
  const a = await s.ask("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "t", version: "1" } });
  assert.equal(a.result.protocolVersion, "2025-06-18");
  assert.equal(a.result.serverInfo.version, read("../package.json").version);
  assert.deepEqual(a.result.capabilities, { tools: {} });
  s.raw(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }));
  assert.deepEqual((await s.ask("ping")).result, {});
  const { result } = await s.ask("tools/list", {});
  assert.deepEqual(result.tools.map((t) => t.name), ["search_tools", "describe_tool", "run_tool"]);
  assert.equal(result.resultType, undefined);
  assert.equal((await start().ask("initialize", { protocolVersion: "1999-01-01" })).result.protocolVersion, "2025-11-25");
  assert.equal(s.loose.length + s.notes.length, 0, "a notification gets no reply");
});

test("2026-07-28: discover, per-request metadata and its errors", async () => {
  const s = start();
  const d = await s.ask("server/discover", { _meta: META });
  assert.equal(d.result.resultType, "complete");
  assert.ok(d.result.supportedVersions.includes("2026-07-28"));
  assert.equal(d.result._meta["io.modelcontextprotocol/serverInfo"].name, "unfck");
  const l = await s.ask("tools/list", { _meta: META });
  assert.equal(l.result.resultType, "complete");
  assert.equal(l.result.cacheScope, "public");
  const c = await s.ask("tools/call", { name: "run_tool", arguments: { tool: "uppercase-converter", text: "hi" }, _meta: META });
  assert.equal(c.result.resultType, "complete");
  assert.equal(c.result.content[0].text, "HI");
  const bad = await s.ask("tools/list", { _meta: { ...META, "io.modelcontextprotocol/protocolVersion": "1900-01-01" } });
  assert.equal(bad.error.code, -32022);
  assert.ok(bad.error.data.supported.includes("2026-07-28"));
  assert.equal((await s.ask("tools/list", { _meta: { "io.modelcontextprotocol/protocolVersion": "2026-07-28" } })).error.code, -32602);
});

test("protocol errors: bad JSON, unknown method, unknown tool", async () => {
  const s = start();
  s.raw("{nope");
  assert.equal((await s.ask("resources/list", {})).error.code, -32601);
  assert.equal((await s.ask("tools/call", { name: "nope", arguments: {} })).error.code, -32602);
  assert.equal((await s.ask("tools/call", { name: "run_tool", arguments: [] })).error.code, -32602);
  assert.equal(s.loose[0].error.code, -32700);
  assert.equal(s.loose[0].id, null);
});

test("search and describe", async () => {
  const s = start();
  const r = await s.call("search_tools", { query: "merge pdf" });
  assert.match(r.text, /^merge-pdf: /);
  assert.equal((await s.call("search_tools", { query: "pdf", limit: 3 })).text.split("\n\n")[0].split("\n").length, 3);
  assert.match((await s.call("search_tools", { query: "zzzzqq" })).text, /No tool matches/);
  assert.equal((await s.call("search_tools", {})).isError, true);
  assert.equal((await s.call("search_tools", { query: "pdf", category: "nope" })).isError, true);
  const d = await s.call("describe_tool", { tool: "json-formatter" });
  assert.match(d.text, /- indent \("2" \| "4"/);
  assert.match(d.text, /https:\/\/unfck\.site\/tools\/json-formatter/);
  const none = await s.call("describe_tool", { tool: "nope-tool" });
  assert.equal(none.isError, true);
  assert.match(none.text, /search_tools/);
});

test("run: text, options, forms, and errors the model can act on", async () => {
  const s = start();
  assert.equal((await s.call("run_tool", { tool: "json-formatter", text: '{"a":1}', options: { indent: "4" } })).text, '{\n    "a": 1\n}');
  const opt = await s.call("run_tool", { tool: "json-formatter", text: "{}", options: { nope: 1 } });
  assert.equal(opt.isError, true);
  assert.match(opt.text, /describe_tool/);
  assert.equal((await s.call("run_tool", { tool: "json-formatter" })).isError, true, "missing text");
  assert.equal((await s.call("run_tool", { tool: "json-formatter", text: "{oops" })).isError, true, "bad JSON");
  assert.equal((await s.call("run_tool", { tool: "merge-pdf", files: ["relative.pdf"] })).isError, true, "relative path");
  assert.equal((await s.call("run_tool", { tool: "merge-pdf", files: "a.pdf" })).isError, true, "files must be a list");
});

test("run: long text goes to a file", async () => {
  const s = start();
  const out = join(tmp, "long");
  const r = await s.call("run_tool", { tool: "uppercase-converter", text: "abcde ".repeat(10000), output_dir: out });
  assert.ok(r.text.length < 3000);
  const [f] = readdirSync(out);
  assert.equal(readFileSync(join(out, f), "utf8"), "ABCDE ".repeat(10000));
});

test("run: files are saved beside the input and nothing is overwritten", async () => {
  const s = start();
  const dir = join(tmp, "files");
  mkdirSync(dir);
  const src = join(dir, "a.txt");
  writeFileSync(src, "hello ".repeat(50));
  const paths = [];
  for (let i = 0; i < 2; i++) {
    const r = await s.call("run_tool", { tool: "create-zip", files: [src] });
    assert.equal(r.isError, false, r.text);
    paths.push(/Saved (.+) \(/.exec(r.text)[1]);
  }
  assert.notEqual(paths[0], paths[1]);
  for (const p of paths) {
    assert.equal(dirname(p), dir);
    assert.equal(readFileSync(p).subarray(0, 2).toString(), "PK");
  }
  assert.equal(readFileSync(src, "utf8"), "hello ".repeat(50), "the input is untouched");
});

test("--root keeps every path inside one folder", async () => {
  const root = join(tmp, "root");
  mkdirSync(root);
  writeFileSync(join(root, "in.txt"), "x");
  writeFileSync(join(tmp, "secret.txt"), "x");
  const s = start("--root", root);
  assert.equal((await s.call("run_tool", { tool: "create-zip", files: [join(root, "in.txt")] })).isError, false);
  for (const files of [[join(tmp, "secret.txt")], [join(root, "..", "secret.txt")]]) assert.match((await s.call("run_tool", { tool: "create-zip", files })).text, /outside/);
  assert.match((await s.call("run_tool", { tool: "create-zip", files: [join(root, "in.txt")], output_dir: join(tmp, "elsewhere") })).text, /outside/);
  assert.equal(existsSync(join(tmp, "elsewhere")), false);
});

test("browser tools: a QR code, with progress only when asked for", async () => {
  const s = start();
  const out = join(tmp, "qr");
  const r = await s.call("run_tool", { tool: "qr-code-generator", ...(await qrInput(s)), output_dir: out }, { _meta: { progressToken: "p" } });
  assert.equal(r.isError, false, r.text);
  assert.ok(readdirSync(out).length >= 1);
  let last = -1;
  for (const n of s.notes) {
    assert.equal(n.method, "notifications/progress");
    assert.ok(n.params.progress > last);
    last = n.params.progress;
  }
});
/** the tool's own field for the content, whatever its id */
async function qrInput(s) {
  const d = (await s.call("describe_tool", { tool: "qr-code-generator" })).text;
  return /Input: text/.test(d) ? { text: "https://unfck.site" } : { options: { [/^- (\w+) \((?:textarea|text)/m.exec(d)[1]]: "https://unfck.site" } };
}

test("a cancelled request gets no answer, and closing stdin ends the server", async () => {
  const s = start();
  await s.ask("ping");
  s.raw(JSON.stringify({ jsonrpc: "2.0", id: 900, method: "tools/call", params: { name: "run_tool", arguments: { tool: "qr-code-generator", ...(await qrInput(s)), output_dir: join(tmp, "c") } } }));
  s.raw(JSON.stringify({ jsonrpc: "2.0", method: "notifications/cancelled", params: { requestId: 900 } }));
  await s.ask("ping");
  await wait(1500);
  assert.equal(s.loose.some((m) => m.id === 900), false);
  const gone = new Promise((r) => s.proc.on("exit", r));
  s.proc.stdin.end();
  assert.equal(await Promise.race([gone, wait(8000).then(() => "still running")]), 0);
});

// Windows has no SIGTERM to catch: kill() ends the process there and then
test("a stop signal ends the server after a browser tool has run", { skip: process.platform === "win32" }, async () => {
  const s = start();
  const r = await s.call("run_tool", { tool: "qr-code-generator", ...(await qrInput(s)), output_dir: join(tmp, "stop") });
  assert.equal(r.isError, false, r.text);
  const gone = new Promise((ok) => s.proc.on("exit", ok));
  s.proc.kill("SIGTERM");
  assert.equal(await Promise.race([gone, wait(8000).then(() => "still running")]), 0);
});

test("server.json matches the package", () => {
  const pj = read("../package.json");
  const sj = read("../server.json");
  assert.equal(sj.name, pj.mcpName);
  assert.equal(sj.version, pj.version);
  assert.equal(sj.packages[0].version, pj.version);
  assert.equal(sj.packages[0].identifier, pj.name);
  assert.ok(sj.description.length <= 100);
  assert.ok(sj.description.startsWith(`${read("../dist/manifest.json").tools?.length ?? 762} `));
});
