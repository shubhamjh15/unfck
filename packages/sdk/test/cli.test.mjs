/** The CLI as a user runs it (dist/cli.js in a child process). Run: node --test test/cli.test.mjs */
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const CLI = fileURLToPath(new URL("../dist/cli.js", import.meta.url));
const tmp = mkdtempSync(join(tmpdir(), "unfck-cli-"));
process.on("exit", () => rmSync(tmp, { recursive: true, force: true }));
const unfck = (args, opts = {}) => spawnSync(process.execPath, [CLI, ...args], { encoding: opts.binary ? "buffer" : "utf8", cwd: tmp, timeout: 120000, input: opts.input, env: { ...process.env, ...opts.env } });

test("help, version, list, info", () => {
  const h = unfck(["--help"]);
  assert.equal(h.status, 0);
  assert.match(h.stdout, /Usage/);
  assert.match(unfck(["--version"]).stdout.trim(), /^\d+\.\d+\.\d+$/);
  const l = unfck(["list", "pdf", "merge"]);
  assert.equal(l.status, 0);
  assert.match(l.stdout, /^merge-pdf\s/m);
  const j = JSON.parse(unfck(["list", "--category", "pdf", "--json"]).stdout);
  assert.ok(j.length > 20 && j.every((t) => t.category === "pdf"));
  const i = unfck(["info", "image-compressor"]);
  assert.equal(i.status, 0);
  assert.match(i.stdout, /--quality/);
  assert.match(unfck(["json-formatter", "--help"]).stdout, /--indent <2 \| 4 \| tab/);
});

test("text in: --text, file argument, stdin", () => {
  const a = unfck(["json-formatter", "--text", '{"a":1}', "--indent", "4"]);
  assert.equal(a.status, 0, a.stderr);
  assert.equal(a.stdout, '{\n    "a": 1\n}\n');
  writeFileSync(join(tmp, "d.json"), '{"z":[1]}');
  assert.equal(unfck(["json-formatter", "d.json"]).stdout, '{\n  "z": [\n    1\n  ]\n}\n');
  assert.equal(unfck(["uppercase-converter"], { input: "piped text" }).stdout, "PIPED TEXT\n");
  const d = unfck(["diff-checker", "--text", "a\nb", "--text2", "a\nc"]);
  assert.equal(d.status, 0, d.stderr);
  assert.match(d.stdout, /^-b$/m);
  assert.match(d.stdout, /^\+c$/m);
});

test("stats and tables print as readable text; --json gives everything", () => {
  const w = unfck(["word-counter", "--text", "one two three"]);
  assert.match(w.stdout, /Words\s+3/);
  const j = JSON.parse(unfck(["word-counter", "--text", "one two", "--json"]).stdout);
  assert.equal(j.tool, "word-counter");
  assert.equal(j.stats.find((s) => s.label === "Words").value, "2");
});

test("files in, files out: --out folder, --out file, --force, --stdout", () => {
  writeFileSync(join(tmp, "a.txt"), "alpha");
  writeFileSync(join(tmp, "b.txt"), "bravo");
  const z = unfck(["zip-files", "a.txt", "b.txt", "-o", "out"]);
  assert.equal(z.status, 0, z.stderr);
  assert.match(z.stderr, /wrote .*out/);
  assert.equal(readFileSync(z.stderr.match(/wrote (.*\.zip)/)[1]).subarray(0, 2).toString(), "PK");
  const again = unfck(["zip-files", "a.txt", "b.txt", "-o", "out"]);
  assert.equal(again.status, 2, "refuses to overwrite");
  assert.match(again.stderr, /--force/);
  assert.equal(unfck(["zip-files", "a.txt", "b.txt", "-o", "out", "--force"]).status, 0);
  const named = unfck(["zip-files", "a.txt", "-o", "named/archive.zip"]);
  assert.equal(named.status, 0, named.stderr);
  assert.ok(existsSync(join(tmp, "named/archive.zip")));
  const raw = unfck(["gzip-compress", "a.txt", "--stdout"], { binary: true });
  assert.equal(raw.status, 0);
  assert.equal(raw.stdout[0], 0x1f);
  assert.equal(raw.stdout[1], 0x8b);
});

test("browser tools from the CLI", () => {
  const r = unfck(["txt-to-pdf", "--text", "hello", "-o", "pdfs"]);
  assert.equal(r.status, 0, r.stderr);
  const pdfPath = r.stderr.match(/wrote (.*\.pdf)/)[1];
  assert.equal(readFileSync(pdfPath).subarray(0, 5).toString(), "%PDF-");
  const c = unfck(["pdf-page-counter", pdfPath]);
  assert.equal(c.status, 0, c.stderr);
  assert.match(c.stdout, /1/);
});

test("exit codes and messages", () => {
  const unknown = unfck(["jsonn-formatter", "--text", "{}"]);
  assert.equal(unknown.status, 2);
  assert.match(unknown.stderr, /Did you mean .json-formatter/);
  const badOpt = unfck(["json-formatter", "--text", "{}", "--indnt", "2"]);
  assert.equal(badOpt.status, 2);
  assert.match(badOpt.stderr, /--indent/);
  const badVal = unfck(["json-formatter", "--text", "{}", "--indent", "9"]);
  assert.equal(badVal.status, 2);
  const tool = unfck(["json-formatter", "--text", "{nope"]);
  assert.equal(tool.status, 1);
  assert.match(tool.stderr, /^unfck: /);
  const nofile = unfck(["compress-pdf", "missing.pdf"]);
  assert.equal(nofile.status, 2);
  const noBrowser = unfck(["txt-to-pdf", "--text", "x"], { env: { UNFCK_BROWSER: join(tmp, "no-such-browser.exe") } });
  assert.equal(noBrowser.status, 3, noBrowser.stderr);
});

test("checkbox flags: --flag, --flag false, --no-flag", () => {
  const on = unfck(["json-formatter", "--text", '{"b":1,"a":2}', "--sort-keys"]);
  assert.equal(on.stdout, '{\n  "a": 2,\n  "b": 1\n}\n');
  const off = unfck(["json-formatter", "--text", '{"b":1,"a":2}', "--sort-keys", "false"]);
  assert.equal(off.stdout, '{\n  "b": 1,\n  "a": 2\n}\n');
  const no = unfck(["json-formatter", "--text", '{"b":1,"a":2}', "--no-sort-keys"]);
  assert.equal(no.stdout, off.stdout);
});

test("browser install finds Playwright's installer", () => {
  const r = unfck(["browser", "install", "--dry-run"]);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /chromium-headless-shell|Chrome Headless Shell/i);
});
