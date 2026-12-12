// Quality gate for /how-to pages (Orlume B7, adapted). Run before every build:
//   node --experimental-strip-types scripts/check-howto.mjs [--urls]
// --urls also fetches every source URL and fails on 4xx/5xx.
import { HOWTOS } from "../src/registry/howto.ts";
import fs from "node:fs";

const BANNED = /\b(delve|testament to|in conclusion|in today's (fast-paced|digital)|game-changer|unlock(s|ing)? (the|your)|seamless(ly)?|elevate|ever-evolving|navigat(e|ing) the|it's (important|worth) (to note|noting)|in the realm of|embark|robust|leverage|TODO|lorem ipsum|\[insert|TBD)\b/i;
const words = (s) => (s.match(/\S+/g) ?? []).length;
const toolIds = new Set(
  fs
    .readdirSync("out/tools")
    .filter((f) => f.endsWith(".html"))
    .map((f) => f.replace(/\.html$/, "")),
);

let fail = 0;
const err = (slug, msg) => {
  fail++;
  console.log(`✗ ${slug}: ${msg}`);
};
const slugs = new Set();
for (const h of HOWTOS) {
  const s = h.slug;
  if (slugs.has(s)) err(s, "duplicate slug");
  slugs.add(s);
  const a = words(h.answer);
  if (a < 30 || a > 85) err(s, `answer is ${a} words (30-85)`);
  if (h.metaTitle.length > 60) err(s, `metaTitle ${h.metaTitle.length} chars (max 60)`);
  if (h.description.length < 110 || h.description.length > 160) err(s, `description ${h.description.length} chars (110-160)`);
  if (h.takeaways.length < 3 || h.takeaways.length > 5) err(s, `takeaways ${h.takeaways.length} (3-5)`);
  if (h.methods.length < 2) err(s, "needs at least 2 methods");
  if (h.faq.length < 4 || h.faq.length > 7) err(s, `faq ${h.faq.length} (4-7)`);
  if (h.sources.length < 1 || h.sources.some((x) => !x.url.startsWith("https://"))) err(s, "needs https sources");
  if (h.searched.length < 3) err(s, "needs at least 3 real searches");
  for (const m of h.methods) {
    if (m.steps.length < 2) err(s, `method ${m.id} has fewer than 2 steps`);
    // every non-UNFCK method must cite the vendor page its steps came from
    const isUnfck = m.steps.some((x) => /UNFCK/.test(x));
    if (!isUnfck && !m.src) err(s, `method ${m.id} has no source`);
  }
  for (const id of [h.tool, ...h.related]) if (!toolIds.has(id)) err(s, `unknown tool ${id}`);
  const all = [h.h1, h.answer, ...h.takeaways, ...h.methods.flatMap((m) => [m.h, m.intro ?? "", ...m.steps, m.note ?? ""]), ...(h.extra ?? []).flatMap((e) => [e.h, ...e.body.map((b) => (typeof b === "string" ? b : "list" in b ? b.list.join(" ") : "table" in b ? b.table.rows.flat().join(" ") : ""))]), ...h.faq.flatMap((f) => [f.q, f.a])].join(" ");
  const total = words(all);
  if (total < 450) err(s, `only ${total} words of content (min 450)`);
  const b = all.match(BANNED);
  if (b) err(s, `banned phrase: ${b[0]}`);
  console.log(`  ${s}: ${total} words, answer ${a}, ${h.faq.length} FAQ, ${h.sources.length} sources`);
}
// near-duplicate titles (Jaccard on words)
// word bigrams, so "PDF to Word" and "Word to PDF" (opposite searches) don't count as duplicates
const tok = (t) => {
  const w = t.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter((x) => x && !["how", "the", "and", "free", "with", "a"].includes(x));
  return new Set(w.slice(1).map((x, k) => `${w[k]} ${x}`));
};
for (let i = 0; i < HOWTOS.length; i++)
  for (let j = i + 1; j < HOWTOS.length; j++) {
    const A = tok(HOWTOS[i].h1), B = tok(HOWTOS[j].h1);
    const inter = [...A].filter((x) => B.has(x)).length;
    if (inter / (A.size + B.size - inter) >= 0.75) err(HOWTOS[i].slug, `too close to ${HOWTOS[j].slug}`);
  }
if (process.argv.includes("--urls")) {
  const urls = [...new Set(HOWTOS.flatMap((h) => [...h.sources.map((x) => x.url), ...h.methods.filter((m) => m.src).map((m) => m.src.url)]))];
  for (const u of urls) {
    try {
      const r = await fetch(u, { method: "GET", redirect: "follow", headers: { "user-agent": "Mozilla/5.0 (link check)" } });
      if (r.status >= 400) err("url", `${r.status} ${u}`);
      else console.log(`  ok ${r.status} ${u}`);
    } catch (e) {
      err("url", `${u} ${e.message}`);
    }
  }
}
console.log(fail ? `\n${fail} problem(s)` : `\nAll ${HOWTOS.length} how-to pages pass.`);
process.exit(fail ? 1 : 0);
