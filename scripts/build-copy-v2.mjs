// Parses docs/unfck-tool-pages-v2.md (hand-written page copy, Dec 2026) into src/registry/copy-v2.json.
// Run: node scripts/build-copy-v2.mjs
import fs from "node:fs";
const md = fs.readFileSync("docs/unfck-tool-pages-v2.md", "utf8").replace(/\r/g, "");
const lines = md.split("\n");
const slugOf = (s) => [...s.matchAll(/\]\(https:\/\/unfck\.site\/tools\/([a-z0-9-]+)\)/g)].map((m) => m[1]);
const tools = {}, hubs = {}, names = {};
let part = "", cur = null, list = null;
for (const l of lines) {
  if (l.startsWith("# ")) { part = l.slice(2).trim(); cur = null; list = null; continue; }
  let m;
  if ((m = l.match(/^## (.+) \(\/tools\/([a-z0-9-]+)\)$/))) {
    cur = tools[m[2]] = { name: m[1], uses: [], steps: [], tips: [], faq: [] }; names[m[1]] = m[2]; list = null; continue;
  }
  if ((m = l.match(/^## (.+) \(https:\/\/unfck\.site\/categories\/([a-z]+)\)$/))) {
    cur = hubs[m[2]] = { name: m[1], groups: [], faq: [], start: [] }; list = null; continue;
  }
  if (l.startsWith("## ") || !cur || part === "Homepage" || part.startsWith("Site-wide") || part.startsWith("Live")) { if (l.startsWith("## ")) cur = null; continue; }
  const f = (k) => { const r = l.match(new RegExp(`^- \\*\\*${k}:\\*\\* (.+)$`)); return r && r[1].trim(); };
  let v;
  if ((v = f("Title"))) cur.title = v;
  else if ((v = f("Meta description"))) cur.description = v;
  else if ((v = f("Opening line"))) cur.lead = v;
  else if ((v = f("Target keyword"))) cur.keyword = v;
  else if ((v = f("Why the title or meta changed"))) cur.why = v;
  else if ((m = l.match(/^\*\*About \(replace the current one\):\*\* (.+)$/))) cur.about = m[1];
  else if ((m = l.match(/^\*\*Intro:\*\* (.+)$/))) cur.intro = m[1];
  else if ((m = l.match(/^\*\*Start here:\*\* (.+)$/))) cur.start = slugOf(m[1]);
  else if ((m = l.match(/^\*\*Continue with:\*\* (.+)$/))) cur.next = slugOf(m[1]);
  else if ((m = l.match(/^\*\*Related tools:\*\* (.+)$/))) cur.related = slugOf(m[1]);
  else if ((m = l.match(/^\*\*Related shelves:\*\* (.+)$/))) cur.relatedShelves = m[1].split(",").map((s) => s.trim());
  else if (/^\*\*When you'd use it:\*\*/.test(l)) list = cur.uses;
  else if (/^\*\*How to use it \(replace\):\*\*/.test(l)) list = cur.steps;
  else if (/^\*\*Tips and common mistakes:\*\*/.test(l)) list = cur.tips;
  else if (/^\*\*New FAQs:\*\*/.test(l)) list = cur.faq;
  else if (/^\*\*Groups:\*\*/.test(l)) list = cur.groups;
  else if (list && (m = l.match(/^- \*\*(.+?)\*\* (.+)$/)) && list === cur.faq) list.push({ q: m[1], a: m[2] });
  else if (list && (m = l.match(/^- \*\*(.+?):\*\* (.+)$/)) && list === cur.groups) list.push({ h: m[1], raw: m[2] });
  else if (list && (m = l.match(/^(?:- |\d+\. )(.+)$/))) list.push(m[1]);
  else if (l.trim() && !l.startsWith("- **")) list = null;
}
// group items are tool names joined by ", " (names may contain commas): match greedily against known names
const known = Object.keys(names).sort((a, b) => b.length - a.length);
for (const h of Object.values(hubs)) for (const g of h.groups) {
  let s = g.raw, out = [];
  while (s.length) {
    const n = known.find((k) => s === k || s.startsWith(k + ", "));
    if (!n) throw new Error(`unknown tool name in group "${g.h}": ${s.slice(0, 60)}`);
    out.push(names[n]); s = s.slice(n.length).replace(/^, /, "");
  }
  g.tools = out; delete g.raw;
}
fs.writeFileSync("src/registry/copy-v2.json", JSON.stringify({ tools, hubs }, null, 1));
console.log(Object.keys(tools).length, "tools,", Object.keys(hubs).length, "hubs");
