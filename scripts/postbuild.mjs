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
/**
 * Segment prefetch files: the static export writes them nested
 * (dir/__next.tools/$d$slug/__PAGE__.txt) but the client router requests the
 * flat dotted name (dir/__next.tools.$d$slug.__PAGE__.txt). Publish a flat
 * copy of each so prefetches resolve instead of 404ing on any static host.
 */
let flattened = 0;
(function flat(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const p = path.join(d, e.name);
    if (e.name.startsWith("__next.")) {
      (function copy(sub, prefix) {
        for (const x of fs.readdirSync(sub, { withFileTypes: true })) {
          const q = path.join(sub, x.name);
          if (x.isDirectory()) copy(q, `${prefix}.${x.name}`);
          else {
            fs.copyFileSync(q, path.join(d, `${prefix}.${x.name}`));
            flattened++;
          }
        }
      })(p, e.name);
    } else flat(p);
  }
})(out);
console.log(`postbuild: flattened ${flattened} segment prefetch files`);

/**
 * Markdown twins: src/app/md/[slug]/route.ts exports to out/md/<id>
 * (no extension); publish them at out/tools/<id>.md, next to each page.
 */
let md = 0;
const mdDir = path.join(out, "md");
if (fs.existsSync(mdDir)) {
  for (const e of fs.readdirSync(mdDir, { withFileTypes: true })) {
    if (!e.isFile()) continue;
    fs.renameSync(path.join(mdDir, e.name), path.join(out, "tools", `${e.name.replace(/\.(md|body)$/, "")}.md`));
    md++;
  }
  fs.rmSync(mdDir, { recursive: true, force: true });
}
console.log(`postbuild: published ${md} markdown tool pages`);

const has = (p) => fs.existsSync(path.join(out, p)) || fs.existsSync(path.join(out, `${p}.html`)) || fs.existsSync(path.join(out, p, "index.html"));
const catalog = JSON.parse(fs.readFileSync(path.join(out, "catalog.json"), "utf8"));
const items = Array.isArray(catalog) ? catalog : (catalog.items ?? catalog.tools ?? []);
const missing = [];
for (const t of items) {
  if (!has(`tools/${t.id}`)) missing.push(`tools/${t.id}`);
  if (!fs.existsSync(path.join(out, "tools", `${t.id}.md`))) missing.push(`tools/${t.id}.md`);
}
// Markdown twin of the homepage for agents that send Accept: text/markdown
// (a Cloudflare URL Rewrite rule maps "/" to /index.md). llms.txt is already
// Markdown, so it doubles as the homepage's Markdown version.
if (fs.existsSync(path.join(out, "llms.txt"))) fs.copyFileSync(path.join(out, "llms.txt"), path.join(out, "index.md"));
for (const f of ["index.html", "index.md", "404.html", "sitemap.xml", "robots.txt", "llms.txt", "llms-full.txt", ".well-known/security.txt", "manifest.webmanifest", "og.png", "favicon.svg", "_headers", "vendor/pdf.worker.min.mjs", "vendor/ffmpeg/index.js"]) if (!fs.existsSync(path.join(out, f))) missing.push(f);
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
