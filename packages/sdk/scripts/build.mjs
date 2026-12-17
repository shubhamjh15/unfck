/**
 * Builds the `unfck-tools` package from the site's source.
 *   dist/manifest.json   tool list (from src/registry, light data only)
 *   dist/*.js            library + CLI for Node (in-process engines for Node tools)
 *   dist/runtime/        the page the browser runtime loads in headless Chromium (every engine)
 *   dist/*.d.ts          public types
 *   THIRD_PARTY_NOTICES.md  licences of everything bundled
 */
import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import { builtinModules } from "node:module";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";
import { cjsDynamicImports, copyUrlAssets, INTEROP_BANNER, inlinePackageJson, preferEsm } from "./esbuild-fixes.mjs";

const PKG = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = path.resolve(PKG, "../..");
const DIST = path.join(PKG, "dist");
const TMP = path.join(PKG, ".build");
const TSCONFIG = path.join(SITE, "tsconfig.json");
const t0 = Date.now();

fs.rmSync(DIST, { recursive: true, force: true });
fs.rmSync(TMP, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });
fs.mkdirSync(TMP, { recursive: true });

const define = { "process.env.NODE_ENV": '"production"' };

/* Packages kept out of the SDK because their licence doesn't fit an MIT package. The site's tools that
 * use them are left out of the SDK too (scripts/manifest-entry.ts, EXCLUDED). */
const NOT_BUNDLED = {};
const notBundled = {
  name: "unfck-not-bundled",
  setup(b) {
    if (!Object.keys(NOT_BUNDLED).length) return;
    const filter = new RegExp(`^(${Object.keys(NOT_BUNDLED).map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})(/|$)`);
    b.onResolve({ filter }, (a) => ({ path: a.path, namespace: "not-bundled" }));
    b.onLoad({ filter: /.*/, namespace: "not-bundled" }, (a) => ({ contents: `throw new Error(${JSON.stringify(`${a.path} (${NOT_BUNDLED[a.path.split("/")[0]]}) isn't part of the unfck package`)});`, loader: "js" }));
  },
};
const metas = [];



/* ---------- 1. manifest ---------- */
await build({ entryPoints: [path.join(PKG, "scripts/manifest-entry.ts")], outfile: path.join(TMP, "manifest.mjs"), bundle: true, platform: "node", format: "esm", target: "node20", tsconfig: TSCONFIG, define, logLevel: "warning", banner: { js: 'import { createRequire as __cr } from "node:module"; const require = __cr(import.meta.url);' } });
execFileSync(process.execPath, [path.join(TMP, "manifest.mjs"), path.join(PKG, "node-tools.json"), path.join(DIST, "manifest.json")], { stdio: "inherit" });

/* ---------- 2. Node library + CLI ---------- */
const nodeAlias = {
  name: "unfck-node-engines",
  setup(b) {
    // the site's lazy engine index -> the Node-only one (keeps browser engines out of the Node bundle's entry)
    b.onResolve({ filter: /^@\/processors$/ }, () => ({ path: path.join(PKG, "src/engine/node-loaders.ts") }));
  },
};
// Browser-only engines and libraries, reachable from Node tools' modules only through lazy imports
// used by tools that run in Chromium (file-compressor -> image/pdf, QR reader -> image). Keeping them
// out of the Node bundle; if a Node tool ever reached one, the e2e suite fails on it.
const BROWSER_ONLY_SRC = /[\\/]src[\\/](processors[\\/](image|pdf|pdf-office|bgremove|video|media|media2026)|runtime[\\/](ffmpeg|heic)|components[\\/]studio)([\\/.]|$)/;
const BROWSER_ONLY_PKG = /^(@huggingface\/transformers|onnxruntime-web|@ffmpeg\/|pdfjs-dist|@jsquash\/|heic2any|gifuct-js|upng-js|utif|ag-psd|jsqr)(\/|$)/;
const browserOnly = {
  name: "unfck-browser-only",
  setup(b) {
    b.onResolve({ filter: BROWSER_ONLY_PKG }, (a) => ({ path: a.path, namespace: "browser-only" }));
    b.onResolve({ filter: /^\.\.?\/|^@\// }, async (a) => {
      if (a.pluginData === "browser-only-checked") return undefined;
      const r = await b.resolve(a.path, { kind: a.kind, importer: a.importer, resolveDir: a.resolveDir, pluginData: "browser-only-checked" });
      return !r.errors.length && BROWSER_ONLY_SRC.test(r.path) && !/node-loaders/.test(r.path) ? { path: r.path, namespace: "browser-only" } : undefined;
    });
    b.onLoad({ filter: /.*/, namespace: "browser-only" }, (a) => ({ contents: `throw new Error(${JSON.stringify(`${path.basename(a.path)} runs only in the browser runtime`)});`, loader: "js" }));
  },
};
const nodeResult = await build({
  entryPoints: { index: path.join(PKG, "src/index.ts"), cli: path.join(PKG, "src/cli.ts") },
  outdir: DIST,
  bundle: true,
  splitting: true,
  platform: "node",
  format: "esm",
  target: "node20",
  tsconfig: TSCONFIG,
  external: ["playwright-core"],
  mainFields: ["module", "main"],
  plugins: [nodeAlias, browserOnly, notBundled, inlinePackageJson, cjsDynamicImports],
  define,
  chunkNames: "chunks/[name]-[hash]",
  banner: { js: 'import { createRequire as __unfckRequire } from "node:module"; const require = __unfckRequire(import.meta.url); ' + INTEROP_BANNER },
  metafile: true,
  minifySyntax: true,
  legalComments: "none",
  logLevel: "warning",
});
metas.push(nodeResult.metafile);
// the CLI entry needs a shebang (esbuild puts the banner first, so add it here)
const cliPath = path.join(DIST, "cli.js");
fs.writeFileSync(cliPath, "#!/usr/bin/env node\n" + fs.readFileSync(cliPath, "utf8"));

/* ---------- 3. browser runtime ---------- */
const RT = path.join(DIST, "runtime");
const builtins = new Set([...builtinModules, ...builtinModules.map((m) => `node:${m}`)]);
const browserShims = {
  name: "unfck-browser-shims",
  setup(b) {
    // libraries that optionally require Node built-ins (guarded at runtime): give the browser an empty module, as Next does
    b.onResolve({ filter: /.*/ }, (a) => (builtins.has(a.path) ? { path: a.path, namespace: "empty" } : undefined));
    b.onLoad({ filter: /.*/, namespace: "empty" }, () => ({ contents: "export default {};", loader: "js" }));
  },
};
const rtResult = await build({
  entryPoints: { entry: path.join(PKG, "src/runtime-page/entry.ts") },
  outdir: path.join(RT, "app"),
  bundle: true,
  splitting: true,
  platform: "browser",
  format: "esm",
  target: "chrome120",
  tsconfig: TSCONFIG,
  plugins: [notBundled, preferEsm, inlinePackageJson, cjsDynamicImports, browserShims],
  define: { ...define, global: "globalThis" },
  banner: { js: "globalThis.process ??= { env: { NODE_ENV: 'production' }, browser: true }; " + INTEROP_BANNER },
  loader: { ".wasm": "file", ".woff2": "file", ".css": "empty" },
  assetNames: "assets/[name]-[hash]",
  chunkNames: "chunks/[name]-[hash]",
  minify: true,
  legalComments: "none",
  metafile: true,
  logLevel: "warning",
});
metas.push(rtResult.metafile);
const urlAssets = copyUrlAssets(rtResult.metafile, process.cwd());
fs.writeFileSync(path.join(RT, "index.html"), `<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><title>unfck runtime</title></head><body><script type="module" src="/app/entry.js"></script></body></html>\n`);

// static files the engines fetch by absolute path, exactly as on unfck.site
const copyDir = (from, to) => fs.cpSync(from, to, { recursive: true });
copyDir(path.join(SITE, "public/vendor"), path.join(RT, "vendor"));
copyDir(path.join(SITE, "public/fonts"), path.join(RT, "fonts"));
// background removal: onnxruntime-web's wasm, gzipped under the versioned path bgremove.ts fetches
const ortVer = JSON.parse(fs.readFileSync(path.join(SITE, "node_modules/onnxruntime-web/package.json"), "utf8")).version;
const ortRel = `ort/${ortVer}/ort-wasm-simd-threaded.asyncify.wasm.gz`;
if (!fs.readFileSync(path.join(SITE, "src/processors/bgremove.ts"), "utf8").includes(`/${ortRel}`)) throw new Error(`bgremove.ts doesn't point at /${ortRel}`);
fs.mkdirSync(path.join(RT, path.dirname(ortRel)), { recursive: true });
fs.writeFileSync(path.join(RT, ortRel), zlib.gzipSync(fs.readFileSync(path.join(SITE, "node_modules/onnxruntime-web/dist/ort-wasm-simd-threaded.asyncify.wasm")), { level: 9 }));

/* ---------- 4. types ---------- */
const tsc = path.join(SITE, "node_modules/typescript/bin/tsc");
execFileSync(process.execPath, [tsc, "--ignoreConfig", "--declaration", "--emitDeclarationOnly", "--skipLibCheck", "--target", "ES2022", "--module", "ESNext", "--moduleResolution", "bundler", "--lib", "ES2022,DOM", "--outDir", DIST, path.join(PKG, "src/types.ts"), path.join(PKG, "src/errors.ts")], { stdio: "inherit" });
fs.copyFileSync(path.join(PKG, "src/api.d.ts"), path.join(DIST, "index.d.ts"));

/* ---------- 5. third-party notices ---------- */
const pkgs = new Map();
for (const m of metas) {
  for (const input of Object.keys(m.inputs)) {
    const at = input.replace(/\\/g, "/").lastIndexOf("node_modules/");
    if (at < 0) continue;
    const rest = input.replace(/\\/g, "/").slice(at + 13).split("/");
    const name = rest[0].startsWith("@") ? `${rest[0]}/${rest[1]}` : rest[0];
    const dir = path.join(SITE, "node_modules", name);
    if (pkgs.has(name) || !fs.existsSync(path.join(dir, "package.json"))) continue;
    const pj = JSON.parse(fs.readFileSync(path.join(dir, "package.json"), "utf8"));
    const lic = fs.readdirSync(dir).find((f) => /^(licen[cs]e|copying)(\.|$)/i.test(f));
    pkgs.set(name, { name, version: pj.version, license: typeof pj.license === "string" ? pj.license : (pj.license?.type ?? "see text"), repo: typeof pj.repository === "string" ? pj.repository : pj.repository?.url, text: lic ? fs.readFileSync(path.join(dir, lic), "utf8").trim() : "" });
  }
}
const sorted = [...pkgs.values()].sort((a, b) => a.name.localeCompare(b.name));
// strong copyleft is refused unless the package also offers a permissive licence ("MIT OR GPL-3.0": we take MIT)
const permissive = /\b(MIT|ISC|BSD|Apache|0BSD|Unlicense|Zlib|BlueOak|CC0|Python)\b/i;
const copyleft = sorted.filter((p) => /\b(A?GPL|SSPL|EUPL)/i.test(p.license.replace(/LGPL/gi, "")) && !(/\bOR\b/i.test(p.license) && permissive.test(p.license)));
if (copyleft.length) throw new Error(`GPL code would be bundled: ${copyleft.map((p) => p.name).join(", ")}`);
let notices = `# Third-party notices\n\nThe \`unfck-tools\` package bundles the open-source packages below. Their licences follow.\n\nThe video engine (FFmpeg compiled to WebAssembly, \`@ffmpeg/core\`) and the background-removal model (\`Xenova/modnet\`) are not bundled: the browser runtime downloads them from their public CDNs the first time a tool needs them.\n\n| Package | Version | Licence |\n| --- | --- | --- |\n`;
notices += sorted.map((p) => `| ${p.name} | ${p.version} | ${p.license} |`).join("\n") + "\n";
for (const p of sorted) notices += `\n## ${p.name} ${p.version}\n\nLicence: ${p.license}${p.repo ? `  \nSource: ${p.repo.replace(/^git\+/, "")}` : ""}\n\n${p.text ? "```\n" + p.text + "\n```" : "(No licence file in the package; see its licence field above.)"}\n`;
fs.writeFileSync(path.join(PKG, "THIRD_PARTY_NOTICES.md"), notices);

fs.rmSync(TMP, { recursive: true, force: true });
const size = (d) => fs.readdirSync(d, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).reduce((n, e) => n + fs.statSync(path.join(e.parentPath ?? e.path, e.name)).size, 0);
console.log(`built in ${((Date.now() - t0) / 1000).toFixed(1)} s: dist ${(size(DIST) / 1048576).toFixed(1)} MB (runtime ${(size(RT) / 1048576).toFixed(1)} MB), ${sorted.length} bundled packages, ${urlAssets} engine asset files`);
