/**
 * Post-build checks on the static export (out/):
 * every published tool and category has an HTML page, metadata files exist,
 * and the biggest assets are reported.
 */
import fs from "node:fs";
import path from "node:path";

const out = path.resolve("out");
if (!fs.existsSync(out)) {
  console.error("postbuild: out/ not found (is output: 'export' set?)");
  process.exit(1);
}
const has = (p) => fs.existsSync(path.join(out, p)) || fs.existsSync(path.join(out, `${p}.html`)) || fs.existsSync(path.join(out, p, "index.html"));
const catalog = JSON.parse(fs.readFileSync(path.join(out, "catalog.json"), "utf8"));
const items = Array.isArray(catalog) ? catalog : (catalog.items ?? catalog.tools ?? []);
const missing = [];
for (const t of items) if (!has(`tools/${t.id}`)) missing.push(`tools/${t.id}`);
for (const f of ["index.html", "404.html", "sitemap.xml", "robots.txt", "manifest.webmanifest", "og.png", "favicon.svg", "_headers", "vendor/pdf.worker.min.mjs", "vendor/ffmpeg/index.js"]) if (!fs.existsSync(path.join(out, f))) missing.push(f);
for (const p of ["tools", "about", "privacy", "terms", "contact", "support"]) if (!has(p)) missing.push(p);

let files = 0,
  bytes = 0;
const big = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else {
      const s = fs.statSync(p).size;
      files++;
      bytes += s;
      if (s > 24 * 1048576) big.push(`${path.relative(out, p)} (${(s / 1048576).toFixed(1)} MB)`);
    }
  }
})(out);

console.log(`postbuild: ${items.length} tools, ${files} files, ${(bytes / 1048576).toFixed(1)} MB total`);
if (big.length) console.warn(`postbuild: files over Cloudflare Pages' 25 MB limit:\n  ${big.join("\n  ")}`);
if (missing.length) {
  console.error(`postbuild: missing ${missing.length} expected output(s):\n  ${missing.slice(0, 30).join("\n  ")}`);
  process.exit(1);
}
if (big.length) process.exit(1);
console.log("postbuild: OK");
