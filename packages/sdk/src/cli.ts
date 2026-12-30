/**
 * unfck CLI. Exit codes: 0 done, 1 the tool rejected the input, 2 usage error,
 * 3 no browser available, 4 internal error or timeout.
 */
import { existsSync, readFileSync, statSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { basename, dirname, extname, join, resolve } from "node:path";
import { DIST } from "./paths";
import { createClient, getTool, listCategories, searchTools, UnfckError } from "./index";
import type { RunInput, RunResult, Tool, ToolOption } from "./types";

const VERSION = (() => {
  try {
    return JSON.parse(readFileSync(join(DIST, "..", "package.json"), "utf8")).version as string;
  } catch {
    return "0.0.0";
  }
})();

const EXIT: Record<string, number> = { TOOL: 1, UNKNOWN_TOOL: 2, BAD_OPTION: 2, BAD_INPUT: 2, RUNTIME_UNSUPPORTED: 2, NO_BROWSER: 3, TIMEOUT: 4, ABORTED: 4, INTERNAL: 4 };

const HELP = `unfck ${VERSION}: the tools of unfck.site on your machine. Nothing is uploaded.

Usage
  unfck <tool> [files...] [--<option> <value>...] [flags]
  unfck list [words...] [--category <id>] [--json]
  unfck info <tool> [--json]
  unfck serve [--port 8787] [--host 127.0.0.1] [--token <secret>]
  unfck mcp [--root <folder>]          connect Claude, Cursor and other AI apps
  unfck browser install

Run a tool
  unfck compress-pdf report.pdf -o out/
  unfck json-formatter data.json --indent 4
  cat notes.md | unfck markdown-to-html > notes.html
  unfck password-generator --length 24 --json
  unfck text-diff --text "old" --text2 "new"

Flags
  -o, --out <path>     folder (or file name, for one output) to write files to; default: current folder
      --force          overwrite existing files
      --stdout         write the single output file's bytes to stdout
      --text <text>    input text (text tools; otherwise a file argument or stdin)
      --text2 <text>   second input text (compare/diff tools)
      --options <json> options as a JSON object
      --json           print the whole result as JSON (files are still written to disk)
      --runtime <r>    auto (default), node or browser
      --timeout <s>    seconds before a run is stopped (default 600)
  -q, --quiet          no progress or notes on stderr
  -h, --help           this help (or the tool's options, after a tool id)
  -v, --version

Every tool's page lists what it does: https://unfck.site/tools/<tool>`;

/* ---------------- argument parsing ---------------- */

interface Parsed {
  positional: string[];
  flags: Record<string, string | boolean>;
  options: Record<string, unknown>;
}

const camel = (s: string) => s.replace(/-([a-z0-9])/g, (_, c: string) => c.toUpperCase());
const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const FLAGS_WITH_VALUE = new Set(["out", "o", "text", "text2", "options", "runtime", "timeout", "category", "port", "host", "token", "concurrency", "max-body", "cors", "root"]);
const BOOL_FLAGS = new Set(["force", "stdout", "json", "quiet", "q", "help", "h", "version", "v"]);

function parse(argv: string[], tool: Tool | null): Parsed {
  const specs = new Map<string, ToolOption>();
  for (const s of [...(tool?.options ?? []), ...(tool?.fields ?? [])]) specs.set(s.id.toLowerCase(), s);
  const find = (name: string) => specs.get(name.toLowerCase()) ?? specs.get(camel(name).toLowerCase());
  const p: Parsed = { positional: [], flags: {}, options: {} };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--") {
      p.positional.push(...argv.slice(i + 1));
      break;
    }
    if (!a.startsWith("-") || a === "-") {
      p.positional.push(a);
      continue;
    }
    let name = a.replace(/^--?/, "");
    let value: string | undefined;
    const eq = name.indexOf("=");
    if (eq > 0) [name, value] = [name.slice(0, eq), name.slice(eq + 1)];
    const spec = find(name);
    if (spec) {
      if (spec.type === "checkbox" && value === undefined && (argv[i + 1] === undefined || !/^(true|false|1|0|yes|no|on|off)$/i.test(argv[i + 1]))) value = "true";
      if (value === undefined) {
        if (argv[i + 1] === undefined) throw new UnfckError("BAD_OPTION", `--${name} needs a value.`);
        value = argv[++i];
      }
      p.options[spec.id] = value;
      continue;
    }
    if (name.startsWith("no-")) {
      const neg = find(name.slice(3));
      if (neg?.type === "checkbox") {
        p.options[neg.id] = false;
        continue;
      }
    }
    if (FLAGS_WITH_VALUE.has(name)) {
      if (value === undefined) {
        if (argv[i + 1] === undefined) throw new UnfckError("BAD_OPTION", `--${name} needs a value.`);
        value = argv[++i];
      }
      p.flags[name === "o" ? "out" : name] = value;
      continue;
    }
    if (BOOL_FLAGS.has(name)) {
      p.flags[{ q: "quiet", h: "help", v: "version" }[name] ?? name] = true;
      continue;
    }
    if (tool) {
      const ids = [...specs.values()].map((s) => `--${kebab(s.id)}`);
      throw new UnfckError("BAD_OPTION", ids.length ? `${tool.id} has no option --${name}. Its options: ${ids.join(", ")}. See: unfck ${tool.id} --help` : `${tool.id} takes no options; got --${name}.`);
    }
    throw new UnfckError("BAD_OPTION", `Unknown flag --${name}. See: unfck --help`);
  }
  return p;
}

/* ---------------- output ---------------- */

const out = (s: string) => process.stdout.write(s);
const err = (s: string) => process.stderr.write(s);
const human = (n: number) => (n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(1)} KB` : `${(n / 1048576).toFixed(1)} MB`);

function table(columns: string[], rows: (string | number)[][]): string {
  const all = [columns, ...rows.map((r) => r.map(String))];
  const w = columns.map((_, i) => Math.min(60, Math.max(...all.map((r) => String(r[i] ?? "").length))));
  return all.map((r, k) => r.map((c, i) => String(c ?? "").padEnd(w[i])).join("  ").trimEnd() + (k === 0 ? "\n" + w.map((n) => "-".repeat(n)).join("  ") : "")).join("\n") + "\n";
}

function optionHelp(t: Tool): string {
  const lines = [`${t.name} (${t.id})`, t.description, "", `Input: ${t.kind === "file" ? `${t.multiple ? `${t.minFiles}+ files` : "1 file"}${t.accept ? ` (${t.accept})` : ""}` : t.kind === "text" ? "text (--text, a file argument, or stdin)" : t.kind === "text2" ? "two texts (--text and --text2, or two file arguments)" : "options only"}`, `Runs in: ${t.runtime === "node" ? "Node (in-process)" : "headless Chromium"}`];
  const specs = [...t.fields, ...t.options];
  if (specs.length) {
    lines.push("", "Options");
    for (const s of specs) {
      const kind = s.type === "select" ? (s.choices ?? []).map((c) => c.value).join(" | ") : s.type === "checkbox" ? "true | false" : s.type === "number" || s.type === "range" ? `number${s.min !== undefined && s.max !== undefined ? ` ${s.min}..${s.max}` : s.min !== undefined ? ` \u2265${s.min}` : s.max !== undefined ? ` \u2264${s.max}` : ""}${s.unit ? ` ${s.unit}` : ""}` : "text";
      const def = s.default !== undefined && s.default !== "" ? ` (default ${JSON.stringify(s.default)})` : "";
      lines.push(`  --${kebab(s.id)} <${kind}>${def}${s.required ? " required" : ""}`, `      ${s.label}${s.help ? `: ${s.help}` : ""}`);
    }
  }
  if (t.limitations.length) lines.push("", "Limitations", ...t.limitations.map((l) => `  - ${l}`));
  lines.push("", t.url);
  return lines.join("\n") + "\n";
}

async function readStdin(): Promise<string | undefined> {
  if (process.stdin.isTTY) return undefined;
  const chunks: Buffer[] = [];
  for await (const c of process.stdin) chunks.push(c as Buffer);
  return chunks.length ? Buffer.concat(chunks).toString("utf8") : undefined;
}

async function writeOutputs(res: RunResult, flags: Parsed["flags"], quiet: boolean): Promise<{ name: string; path: string; size: number }[]> {
  const written: { name: string; path: string; size: number }[] = [];
  if (!res.files.length) return written;
  const target = typeof flags.out === "string" ? resolve(flags.out) : process.cwd();
  const asFile = res.files.length === 1 && typeof flags.out === "string" && !(existsSync(target) && statSync(target).isDirectory()) && extname(target) !== "" && !flags.out.endsWith("/") && !flags.out.endsWith("\\");
  for (const f of res.files) {
    const path = asFile ? target : join(target, basename(f.name));
    if (existsSync(path) && !flags.force) throw new UnfckError("BAD_INPUT", `${path} already exists. Pass --force to overwrite, or choose another --out.`);
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, f.data);
    written.push({ name: f.name, path, size: f.data.byteLength });
    if (!quiet) err(`wrote ${path} (${human(f.data.byteLength)})\n`);
  }
  return written;
}

/* ---------------- commands ---------------- */

async function cmdList(argv: string[]) {
  const p = parse(argv, null);
  let tools = searchTools(p.positional.join(" "));
  if (typeof p.flags.category === "string") {
    const c = p.flags.category.toLowerCase();
    if (!listCategories().some((x) => x.id === c)) throw new UnfckError("BAD_OPTION", `No category “${c}”. Categories: ${listCategories().map((x) => x.id).join(", ")}.`);
    tools = tools.filter((t) => t.category === c);
  }
  if (p.flags.json) return out(JSON.stringify(tools, null, 2) + "\n");
  if (!tools.length) return err("No tools match. Try fewer words.\n");
  const w = Math.max(...tools.map((t) => t.id.length));
  for (const t of tools) out(`${t.id.padEnd(w)}  ${t.description}\n`);
  if (process.stdout.isTTY) err(`\n${tools.length} tools. Details: unfck info <tool>\n`);
}

async function cmdInfo(argv: string[]) {
  const p = parse(argv, null);
  if (!p.positional[0]) throw new UnfckError("BAD_INPUT", "Which tool? unfck info <tool>");
  const t = getTool(p.positional[0]);
  out(p.flags.json ? JSON.stringify(t, null, 2) + "\n" : optionHelp(t));
}

async function cmdBrowser(argv: string[]) {
  if (argv[0] !== "install") throw new UnfckError("BAD_INPUT", "Usage: unfck browser install");
  const { spawnSync } = await import("node:child_process");
  const { createRequire } = await import("node:module");
  let cli: string;
  try {
    // playwright-core exports only package.json, so find its CLI through the "bin" field
    const pj = createRequire(import.meta.url).resolve("playwright-core/package.json");
    const bin = JSON.parse(readFileSync(pj, "utf8")).bin as string | Record<string, string>;
    cli = join(dirname(pj), typeof bin === "string" ? bin : (bin["playwright-core"] ?? Object.values(bin)[0]));
  } catch {
    throw new UnfckError("NO_BROWSER", "playwright-core isn't installed. Run: npm install playwright-core");
  }
  const r = spawnSync(process.execPath, [cli, "install", ...argv.slice(1), "chromium-headless-shell"], { stdio: "inherit" });
  process.exitCode = r.status ?? 1;
}

async function cmdRun(id: string, argv: string[]) {
  const tool = getTool(id);
  const p = parse(argv, tool);
  if (p.flags.help) return out(optionHelp(tool));
  const quiet = !!p.flags.quiet;
  let options: Record<string, unknown> = {};
  if (typeof p.flags.options === "string") {
    try {
      options = JSON.parse(p.flags.options);
    } catch {
      throw new UnfckError("BAD_OPTION", "--options must be a JSON object, like '{\"quality\": 80}'.");
    }
  }
  Object.assign(options, p.options);
  const input: RunInput = { options };
  if (tool.kind === "file") {
    if (!p.positional.length) throw new UnfckError("BAD_INPUT", `${tool.id} needs ${tool.multiple ? "files" : "a file"}: unfck ${tool.id} <file${tool.multiple ? "s..." : ""}>`);
    input.files = p.positional;
  } else if (tool.kind === "text" || tool.kind === "text2") {
    const texts: string[] = [];
    if (typeof p.flags.text === "string") texts.push(p.flags.text);
    for (const f of p.positional) {
      if (!existsSync(f)) throw new UnfckError("BAD_INPUT", `Can't read “${f}”: no such file. To pass text directly, use --text "..."`);
      texts.push(readFileSync(f, "utf8"));
    }
    if (typeof p.flags.text2 === "string") texts.push(p.flags.text2);
    if (!texts.length || (tool.kind === "text2" && texts.length < 2)) {
      const piped = await readStdin();
      if (piped !== undefined) texts.unshift(piped);
    }
    if (texts.length > (tool.kind === "text2" ? 2 : 1)) throw new UnfckError("BAD_INPUT", `${tool.id} takes ${tool.kind === "text2" ? "two texts" : "one text"}; got ${texts.length}.`);
    [input.text, input.text2] = texts;
    if (tool.kind === "text2") input.text2 ??= "";
  } else if (p.positional.length) {
    throw new UnfckError("BAD_INPUT", `${tool.id} takes only options, no files or text. See: unfck ${tool.id} --help`);
  }
  const runtime = typeof p.flags.runtime === "string" ? p.flags.runtime : "auto";
  const timeout = typeof p.flags.timeout === "string" ? Number(p.flags.timeout) * 1000 : undefined;
  if (timeout !== undefined && !(timeout > 0)) throw new UnfckError("BAD_OPTION", "--timeout must be a number of seconds.");
  const client = createClient();
  const ctrl = new AbortController();
  const onSig = () => ctrl.abort();
  process.once("SIGINT", onSig);
  let lastLabel = "";
  try {
    const res = await client.run(tool.id, input, {
      runtime: runtime as "auto",
      timeout,
      signal: ctrl.signal,
      onProgress: quiet || !process.stderr.isTTY ? undefined : (f, label) => {
        const l = `${label ?? "Working"}${f !== null ? ` ${Math.round(f * 100)}%` : ""}`;
        if (l !== lastLabel) err(`\r\x1b[2K${(lastLabel = l)}`);
      },
    });
    if (lastLabel) err("\r\x1b[2K");
    if (p.flags.stdout) {
      if (res.files.length !== 1) throw new UnfckError("BAD_INPUT", `--stdout needs exactly one output file; ${tool.id} made ${res.files.length}.`);
      process.stdout.write(res.files[0].data);
      return;
    }
    const written = await writeOutputs(res, p.flags, quiet);
    if (p.flags.json) {
      const { files, ...rest } = res;
      void files;
      return out(JSON.stringify({ ...rest, files: written }, null, 2) + "\n");
    }
    if (res.text !== undefined) out(res.text.endsWith("\n") ? res.text : res.text + "\n");
    else if (res.diff) out(res.diff.map((d) => d.value.replace(/\n$/, "").split("\n").map((l) => `${d.type === "add" ? "+" : d.type === "del" ? "-" : " "} ${l}`).join("\n")).join("\n") + "\n");
    if (res.stats?.length && res.text === undefined) out(table(["", ""], res.stats.map((s) => [s.label, s.value])).split("\n").slice(2).join("\n"));
    if (res.table && res.text === undefined) out(table(res.table.columns, res.table.rows));
    if (res.html !== undefined && res.text === undefined && !res.files.length) out(res.html + "\n");
    if (!quiet) for (const n of [...(res.warnings ?? []).map((w) => `warning: ${w}`), ...(res.notes ?? [])]) err(`${n}\n`);
  } finally {
    process.off("SIGINT", onSig);
    if (lastLabel) err("\r\x1b[2K");
    await client.close();
  }
}

async function main(argv: string[]) {
  const [cmd, ...rest] = argv;
  if (!cmd || cmd === "-h" || cmd === "--help" || cmd === "help") return out(HELP + "\n");
  if (cmd === "-v" || cmd === "--version") return out(VERSION + "\n");
  if (cmd === "list" || cmd === "ls") return cmdList(rest);
  if (cmd === "info") return cmdInfo(rest);
  if (cmd === "browser") return cmdBrowser(rest);
  if (cmd === "serve") {
    const { serve } = await import("./serve");
    const p = parse(rest, null);
    return serve({ port: p.flags.port ? Number(p.flags.port) : undefined, host: p.flags.host as string | undefined, token: p.flags.token as string | undefined, concurrency: p.flags.concurrency ? Number(p.flags.concurrency) : undefined, maxBodyMB: p.flags["max-body"] ? Number(p.flags["max-body"]) : undefined, cors: p.flags.cors as string | undefined, quiet: !!p.flags.quiet, version: VERSION });
  }
  if (cmd === "mcp") {
    const { mcp } = await import("./mcp");
    const p = parse(rest, null);
    return mcp({ version: VERSION, root: p.flags.root as string | undefined });
  }
  return cmdRun(cmd, rest);
}

main(process.argv.slice(2)).catch((e: unknown) => {
  const u = e instanceof UnfckError ? e : new UnfckError("INTERNAL", String((e as Error)?.stack ?? e));
  err(`unfck: ${u.message}\n`);
  process.exitCode = EXIT[u.code] ?? 4;
});
