/** esbuild fixes shared by the package build and the e2e test page. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SITE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");

/* Bundling fixes shared by the Node build, the browser runtime and the test page. */
// libraries that read their own package.json at runtime through createRequire (csso, css-tree): inline it
export const inlinePackageJson = {
  name: "unfck-inline-package-json",
  setup(b) {
    b.onLoad({ filter: /[\\/]node_modules[\\/].*\.m?js$/ }, (a) => {
      const src = fs.readFileSync(a.path, "utf8");
      if (!src.includes("createRequire(import.meta.url)")) return undefined;
      const out = src.replace(/\brequire\((['"])(\.{1,2}\/[^'"]*\.json)\1\)/g, (_m, _q, rel) => JSON.stringify(JSON.parse(fs.readFileSync(path.resolve(path.dirname(a.path), rel), "utf8"))));
      return out === src ? undefined : { contents: out, loader: "js" };
    });
  },
};
// gifenc's "browser" field points at a CommonJS build; use its ES module build, as its "module" field does
export const preferEsm = {
  name: "unfck-prefer-esm",
  setup(b) {
    b.onResolve({ filter: /^gifenc$/ }, () => ({ path: path.join(SITE, "node_modules/gifenc/dist/gifenc.esm.js") }));
  },
};
/** Files referenced as new URL("file", import.meta.url) (wasm codecs): copy next to the chunk that ends up using them. */
export function copyUrlAssets(metafile, outBase) {
  let n = 0;
  for (const [out, info] of Object.entries(metafile.outputs)) {
    for (const input of Object.keys(info.inputs)) {
      if (!/node_modules/.test(input) || !/\.m?js$/.test(input)) continue;
      const abs = path.resolve(outBase, input);
      const src = fs.readFileSync(fs.existsSync(abs) ? abs : path.resolve(input), "utf8");
      for (const m of src.matchAll(/new URL\(\s*(['"])([^'"]+)\1\s*,\s*import\.meta\.url\s*\)/g)) {
        const from = path.resolve(path.dirname(fs.existsSync(abs) ? abs : path.resolve(input)), m[2]);
        if (!fs.existsSync(from) || !fs.statSync(from).isFile()) continue;
        // not needed: onnxruntime's wasm loads from the gzipped copy (bgremove.ts); threaded codecs need
        // cross-origin isolation, which the runtime page doesn't have, so the single-threaded ones run
        if (/^ort-wasm|_mt[._]/.test(path.basename(m[2]))) continue;
        const to = path.join(path.dirname(path.resolve(outBase, out)), m[2]);
        if (!fs.existsSync(to)) {
          fs.mkdirSync(path.dirname(to), { recursive: true });
          fs.copyFileSync(from, to);
          n++;
        }
      }
    }
  }
  return n;
}

/**
 * With code splitting, esbuild compiles a dynamically imported CommonJS package to a chunk whose only
 * export is `default` (module.exports), while webpack (the site) also exposes its named exports. The
 * site's code does `const { parseGIF } = await import("gifuct-js")`, so every bare dynamic import in
 * the site's source goes through INTEROP_BANNER's helper, which merges module.exports into the
 * namespace. ES modules come out unchanged (plus nothing they didn't have).
 */
export const INTEROP_BANNER = "globalThis.__unfckInterop ??= (m) => { const d = m && m.default; if (!d || (typeof d !== 'object' && typeof d !== 'function') || Object.keys(m).some((k) => k !== 'default')) return m; const o = Object.assign(Object.create(null), d); o.default = d; return o; };";
export const cjsDynamicImports = {
  name: "unfck-cjs-dynamic-imports",
  setup(b) {
    const srcDir = path.join(SITE, "src") + path.sep;
    b.onLoad({ filter: /\.(ts|tsx)$/ }, (a) => {
      if (!a.path.startsWith(srcDir)) return undefined;
      const src = fs.readFileSync(a.path, "utf8");
      const out = src.replace(/(?<![\w$.])import\(\s*(?:\/\*[^*]*\*\/\s*)*(["'])([^"'./][^"']*)\1\s*\)/g, (m, q, spec, at, all) => {
        // leave type positions alone: typeof import("x"), import("x").SomeType
        if (/\btypeof\s*$/.test(all.slice(Math.max(0, at - 12), at))) return m;
        if (/^\s*\.(?!then\b|catch\b|finally\b)/.test(all.slice(at + m.length, at + m.length + 12))) return m;
        return `import(${q}${spec}${q}).then(globalThis.__unfckInterop)`;
      });
      return out === src ? undefined : { contents: out, loader: a.path.endsWith("x") ? "tsx" : "ts" };
    });
  },
};
