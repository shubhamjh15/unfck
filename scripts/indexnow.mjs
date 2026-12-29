/**
 * Submit CHANGED pages to IndexNow (Bing, Yandex, Seznam, Naver...). Run after a deploy.
 *
 * IndexNow is for new and changed URLs; resubmitting every unchanged URL on each deploy (what this script
 * used to do: 14,300 submissions in three days for an 845-URL site) is the misuse Bing's guidance warns
 * about. Each page's visible text (inside <main>, scripts and styles stripped, so build hashes don't count)
 * is hashed and compared with the last submitted state in .indexnow-state.json.
 *
 *   node scripts/indexnow.mjs           submit new and changed pages, then save the state
 *   node scripts/indexnow.mjs --seed    record the current build as submitted, without submitting
 *   node scripts/indexnow.mjs --dry     list what would be submitted
 *   node scripts/indexnow.mjs --since=YYYY-MM-DD  send changed URLs marked updated since this date (UTC),
 *     plus new URLs. Other pages keep their previous fingerprints. Use after a shared layout change.
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const STATE = ".indexnow-state.json";
const seed = process.argv.includes("--seed"), dry = process.argv.includes("--dry");
const args = process.argv.slice(2);
const since = args.find((arg) => arg.startsWith("--since="))?.slice(8);
if (args.some((arg) => !["--seed", "--dry"].includes(arg) && !arg.startsWith("--since=")) ||
    (seed && (dry || since !== undefined)) || args.filter(a => a.startsWith("--since=")).length > 1 ||
    (since !== undefined && (!/^\d{4}-\d{2}-\d{2}$/.test(since) ||
      !Number.isFinite(Date.parse(since)) || new Date(since).toISOString().slice(0, 10) !== since))) {
  throw new Error("Expected --seed or [--dry] [--since=YYYY-MM-DD]. No URLs submitted.");
}

const xml = fs.readFileSync("out/sitemap.xml", "utf8");
const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, entry]) => ({
  url: entry.match(/<loc>([^<]+)<\/loc>/)?.[1],
  date: entry.match(/<lastmod>(\d{4}-\d{2}-\d{2})/)?.[1],
}));
if (!entries.length || entries.some(x => !x.url?.startsWith("https://unfck.site/") || (since && !x.date))) {
  throw new Error("Check URLs and update dates in the sitemap. No URLs submitted.");
}

/** the built file for a URL: / -> out/index.html, /tools/x -> out/tools/x.html */
const fileFor = (u) => {
  const p = new URL(u).pathname.replace(/\/$/, "");
  const c = [path.join("out", p === "" ? "index.html" : `${p}.html`), path.join("out", p, "index.html")];
  return c.find((f) => fs.existsSync(f));
};
const fingerprint = (f) => {
  let s = fs.readFileSync(f, "utf8");
  const m = s.match(/<main[\s\S]*<\/main>/);
  s = (m ? m[0] : s).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  // the <title> and description matter to search too
  const head = fs.readFileSync(f, "utf8").match(/<title>[^<]*<\/title>|<meta name="description"[^>]*>/g)?.join("") ?? "";
  return crypto.createHash("sha256").update(head + s).digest("hex").slice(0, 16);
};

const prev = fs.existsSync(STATE) ? JSON.parse(fs.readFileSync(STATE, "utf8")) : {};
const next = {};
const changed = [];
for (const {url: u, date} of entries) {
  if (since && date < since && prev[u]) {
    next[u] = prev[u];
    continue;
  }
  const f = fileFor(u);
  if (!f) continue;
  next[u] = fingerprint(f);
  if (prev[u] !== next[u]) changed.push(u);
}

if (seed) {
  fs.writeFileSync(STATE, JSON.stringify(next, null, 0));
  console.log(`IndexNow: recorded ${Object.keys(next).length} pages as submitted (nothing sent).`);
} else if (!changed.length) {
  console.log("IndexNow: no new or changed pages; nothing to submit.");
} else if (dry) {
  console.log(`IndexNow (dry run): ${changed.length} new or changed pages\n${changed.slice(0, 50).join("\n")}`);
} else {
  if (changed.length > 10000) throw new Error("Exceeds one IndexNow batch. No URLs submitted.");
  const key = fs.readdirSync("public").find((f) => /^[0-9a-f]{32}\.txt$/.test(f))?.slice(0, -4);
  if (!key) throw new Error("Missing public IndexNow key. No URLs submitted.");
  const r = await fetch("https://api.indexnow.org/indexnow", { method: "POST", headers: { "content-type": "application/json; charset=utf-8" }, body: JSON.stringify({ host: "unfck.site", key, keyLocation: `https://unfck.site/${key}.txt`, urlList: changed }) });
  console.log(`IndexNow: ${changed.length} new or changed pages -> ${r.status} ${r.statusText}`);
  if (!r.ok) throw new Error("IndexNow rejected the batch. Previous fingerprints retained.");
  fs.writeFileSync(STATE, JSON.stringify(next));
}
