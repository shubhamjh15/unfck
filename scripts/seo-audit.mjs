/**
 * SEO audit of the static export (out/). Parses every HTML page and checks
 * the things search engines and AI answer engines read.
 *   node scripts/seo-audit.mjs [--verbose]
 * Exit code 1 if any ERROR-level issue is found.
 */
import fs from "node:fs";
import path from "node:path";
import { parse } from "node-html-parser";

const OUT = path.resolve("out");
const ORIGIN = "https://unfck.site";
const VERBOSE = process.argv.includes("--verbose");

const pages = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) {
      if (!e.name.startsWith("__next") && e.name !== "_next" && e.name !== "vendor") walk(p);
    } else if (e.name.endsWith(".html")) pages.push(p);
  }
})(OUT);

const urlOf = (file) => {
  let r = path.relative(OUT, file).replace(/\\/g, "/").replace(/\.html$/, "");
  if (r === "index") return "/";
  if (r.endsWith("/index")) r = r.slice(0, -6);
  return "/" + r;
};
const exists = (u) => {
  const p = decodeURIComponent(u.split(/[?#]/)[0]);
  if (p === "/") return true;
  return [p, p + ".html", path.join(p, "index.html")].some((c) => fs.existsSync(path.join(OUT, c)) && fs.statSync(path.join(OUT, c)).isFile());
};

const issues = []; // [level, url, msg]
const add = (lvl, url, msg) => issues.push([lvl, url, msg]);
const titles = new Map();
const descs = new Map();
const indexable = new Set();
const schemaTypes = new Map();
let words = 0;

for (const file of pages) {
  const url = urlOf(file);
  const html = fs.readFileSync(file, "utf8");
  const doc = parse(html);
  const meta = (sel) => doc.querySelector(sel)?.getAttribute("content")?.trim() ?? "";
  const robots = meta('meta[name="robots"]').toLowerCase();
  const noindex = robots.includes("noindex");
  const is404 = url === "/404" || url === "/_not-found";
  if (!noindex && !is404) indexable.add(url);

  if (!doc.querySelector("html")?.getAttribute("lang")) add("ERROR", url, "missing <html lang>");
  const title = doc.querySelector("title")?.text.trim() ?? "";
  if (!title) add("ERROR", url, "missing <title>");
  else {
    if (title.length > 60) add("WARN", url, `title ${title.length} chars (>60): "${title}"`);
    if (title.length < 20) add("WARN", url, `title short (${title.length}): "${title}"`);
    if (!noindex && !is404) titles.set(title, [...(titles.get(title) ?? []), url]);
  }
  const desc = meta('meta[name="description"]');
  if (!desc) add("ERROR", url, "missing meta description");
  else {
    if (desc.length > 160) add("WARN", url, `description ${desc.length} chars (>160)`);
    if (desc.length < 70) add("WARN", url, `description short (${desc.length})`);
    if (!noindex && !is404) descs.set(desc, [...(descs.get(desc) ?? []), url]);
  }
  const canon = doc.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? "";
  if (!noindex && !is404) {
    if (!canon) add("ERROR", url, "missing canonical");
    else if (canon !== ORIGIN + (url === "/" ? "" : url) && canon !== ORIGIN + url) add("ERROR", url, `canonical mismatch: ${canon}`);
  }
  const h1s = doc.querySelectorAll("h1");
  if (h1s.length !== 1) add(h1s.length ? "WARN" : "ERROR", url, `${h1s.length} <h1>`);
  for (const p of ["og:title", "og:description", "og:url", "og:image", "og:type"]) if (!meta(`meta[property="${p}"]`)) add("WARN", url, `missing ${p}`);
  if (!meta('meta[name="twitter:card"]')) add("WARN", url, "missing twitter:card");
  const ogu = meta('meta[property="og:url"]');
  if (ogu && canon && ogu !== canon) add("WARN", url, `og:url (${ogu}) != canonical`);

  for (const s of doc.querySelectorAll('script[type="application/ld+json"]')) {
    try {
      const j = JSON.parse(s.text);
      for (const node of [j, ...(j["@graph"] ?? [])].flat()) {
        const t = [node["@type"]].flat().filter(Boolean);
        for (const x of t) schemaTypes.set(x, (schemaTypes.get(x) ?? 0) + 1);
      }
    } catch {
      add("ERROR", url, "invalid JSON-LD");
    }
  }
  for (const img of doc.querySelectorAll("img")) if (img.getAttribute("alt") == null) add("WARN", url, `img without alt: ${img.getAttribute("src")}`);
  for (const a of doc.querySelectorAll("a[href]")) {
    const h = a.getAttribute("href");
    if (h.startsWith("/") && !h.startsWith("//") && !h.startsWith("/_next") && !exists(h)) add("ERROR", url, `broken internal link: ${h}`);
  }
  const main = doc.querySelector("main") ?? doc.querySelector("body");
  const text = (main?.text ?? "").replace(/\s+/g, " ").trim();
  const wc = text ? text.split(" ").length : 0;
  words += wc;
  if (!noindex && !is404 && wc < 150) add("WARN", url, `thin content: ${wc} words in <main>`);
}

for (const [t, us] of titles) if (us.length > 1) add("ERROR", us.join(", "), `duplicate title "${t}"`);
for (const [d, us] of descs) if (us.length > 1) add("WARN", us.slice(0, 4).join(", ") + (us.length > 4 ? ` (+${us.length - 4})` : ""), `duplicate description "${d.slice(0, 60)}…"`);

// sitemap ↔ pages
const sm = fs.readFileSync(path.join(OUT, "sitemap.xml"), "utf8");
const inSm = new Set([...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(ORIGIN, "") || "/"));
for (const u of indexable) if (!inSm.has(u)) add("WARN", u, "indexable page missing from sitemap");
for (const u of inSm) if (!indexable.has(u)) add("ERROR", u, "sitemap lists a non-indexable or missing page");

for (const f of ["robots.txt", "sitemap.xml", "llms.txt", "manifest.webmanifest", "favicon.ico", "og.png"]) if (!fs.existsSync(path.join(OUT, f))) add(f === "llms.txt" ? "WARN" : "ERROR", "/" + f, "missing");

const by = (l) => issues.filter((i) => i[0] === l);
const group = (list) => {
  const m = new Map();
  for (const [, u, msg] of list) {
    const k = msg.replace(/\d+/g, "#").replace(/"[^"]*"/g, '"…"').replace(/: .*$/, "");
    m.set(k, [...(m.get(k) ?? []), `${u} — ${msg}`]);
  }
  return m;
};
console.log(`\nSEO audit: ${pages.length} HTML pages, ${indexable.size} indexable, ${inSm.size} in sitemap, ~${Math.round(words / pages.length)} words/page`);
console.log("schema types:", [...schemaTypes].map(([k, v]) => `${k}×${v}`).join(", ") || "none");
for (const lvl of ["ERROR", "WARN"]) {
  const g = group(by(lvl));
  console.log(`\n${lvl}S: ${by(lvl).length}`);
  for (const [k, list] of g) {
    console.log(`  [${list.length}] ${k}`);
    for (const x of list.slice(0, VERBOSE ? 50 : 3)) console.log(`      ${x}`);
  }
}
process.exit(by("ERROR").length ? 1 : 0);
