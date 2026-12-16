/**
 * V2 Open Graph images (1200x630), drawn from the design system (DESIGN-PLAN §8.4):
 *   public/og/t/<tool>.jpg   one per tool
 *   public/og/<category>.png one per category
 *   public/og.png            site default
 * Usage: node scripts/og-images.mjs [--url=http://localhost:3210] [--only=a,b]
 * Reads the tool list from the running site's /catalog.json.
 */
import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const arg = (k, d) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3) ?? d;
const base = arg("url", "http://localhost:3210");
const only = arg("only", "")?.split(",").filter(Boolean);
const root = path.resolve(".");
const font = (f) => `data:font/woff2;base64,${fs.readFileSync(path.join(root, "src/fonts", f)).toString("base64")}`;
const catalog = await (await fetch(`${base}/catalog.json`)).json();
const items = Array.isArray(catalog) ? catalog : (catalog.items ?? catalog.tools);
const src = fs.readFileSync("src/registry/categories.ts", "utf8");
const cats = [...src.matchAll(/id: "([a-z]+)",\s*nav: "([^"]+)",\s*name: "([^"]+)"/g)].map((m) => ({ id: m[1], nav: m[2], name: m[3] }));
fs.mkdirSync(path.join(root, "public/og/t"), { recursive: true });

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const page = ({ kicker, title, sub, foot }) => {
  const size = title.length > 26 ? 92 : title.length > 18 ? 112 : 132;
  return `<!doctype html><html><head><style>
@font-face{font-family:B;src:url(${font("bricolage.woff2")});font-weight:200 800}
@font-face{font-family:S;src:url(${font("schibsted.woff2")});font-weight:400 900}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#0e0d0c;color:#f3efea;font-family:S;position:relative;overflow:hidden}
.grid{position:absolute;inset:0;background-image:linear-gradient(#2a2724 1px,transparent 1px),linear-gradient(90deg,#2a2724 1px,transparent 1px);background-size:96px 96px;background-position:-1px -1px;opacity:.55;-webkit-mask-image:radial-gradient(ellipse 90% 80% at 30% 40%,#000 20%,transparent 85%)}
.frame{position:absolute;left:56px;top:56px;right:56px;bottom:56px}
.mk{position:absolute;width:22px;height:22px;border:0 solid #857e76}
.tl{left:0;top:0;border-top-width:2px;border-left-width:2px}.tr{right:0;top:0;border-top-width:2px;border-right-width:2px}
.bl{left:0;bottom:0;border-bottom-width:2px;border-left-width:2px}.br{right:0;bottom:0;border-bottom-width:2px;border-right-width:2px}
.wm{position:absolute;left:96px;top:92px;font:800 40px B;letter-spacing:-.04em}
.wm i{position:relative;font-style:normal}.wm i:after{content:"";position:absolute;left:-.02em;right:-.06em;top:.44em;height:.15em;background:#ff4632}
.meter{position:absolute;right:96px;top:104px;font:650 17px S;letter-spacing:.09em;text-transform:uppercase;color:#aba49c;display:flex;align-items:center;gap:10px}
.meter b{color:#f3efea;font-weight:650}.meter:before{content:"";width:11px;height:11px;border-radius:50%;background:#ff4632}
.kick{position:absolute;left:96px;top:226px;font:650 19px S;letter-spacing:.1em;text-transform:uppercase;color:#857e76}
.h{position:absolute;left:92px;top:262px;right:96px;font:800 ${size}px/.9 B;letter-spacing:-.05em}
.sub{position:absolute;left:96px;right:220px;bottom:150px;font:500 27px/1.35 S;color:#aba49c;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.foot{position:absolute;left:96px;right:96px;bottom:96px;display:flex;justify-content:space-between;font:650 18px S;letter-spacing:.09em;text-transform:uppercase;color:#857e76}
.foot span:last-child{color:#f3efea}
</style></head><body><div class="grid"></div>
<div class="frame"><i class="mk tl"></i><i class="mk tr"></i><i class="mk bl"></i><i class="mk br"></i></div>
<div class="wm">UN<i>F</i>CK</div><div class="meter">Local · <b>0 B</b> uploaded</div>
<div class="kick">${esc(kicker)}</div><div class="h">${esc(title)}</div>
<div class="sub">${esc(sub)}</div>
<div class="foot"><span>${esc(foot)}</span><span>unfck.site</span></div>
</body></html>`;
};

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
const shot = async (data, file, type) => {
  await p.setContent(page(data), { waitUntil: "load" });
  await p.evaluate(() => document.fonts.ready);
  // long names wrap to two lines: shrink the title until it clears the description (and stays on two lines at most)
  await p.evaluate(() => {
    const h = document.querySelector(".h"), sub = document.querySelector(".sub");
    let size = parseFloat(getComputedStyle(h).fontSize);
    const lh = () => parseFloat(getComputedStyle(h).lineHeight) || size * 0.9;
    while (size > 48 && (h.getBoundingClientRect().bottom > sub.getBoundingClientRect().top - 22 || h.getBoundingClientRect().height > lh() * 2.05)) {
      size -= 4;
      h.style.fontSize = size + "px";
    }
  });
  await p.screenshot({ path: file, type, ...(type === "jpeg" ? { quality: 84 } : {}) });
};

let n = 0;
for (const t of items) {
  if (only.length && !only.includes(t.id)) continue;
  const fmts = (t.formats ?? []).slice(0, 4).map((x) => x.toUpperCase()).join(" · ");
  await shot({ kicker: t.categoryName, title: t.name, sub: t.description, foot: fmts ? `${fmts} · runs in your browser` : "Free · runs in your browser" }, path.join(root, "public/og/t", `${t.id}.jpg`), "jpeg");
  if (++n % 50 === 0) console.log(`${n} tools`);
}
if (!only.length) {
  for (const c of cats) {
    const list = items.filter((t) => t.category === c.id);
    if (!list.length) continue;
    await shot({ kicker: `${list.length} free tools`, title: c.name, sub: list.slice(0, 5).map((t) => t.name).join(" · "), foot: "No upload · No account" }, path.join(root, "public/og", `${c.id}.png`), "png");
  }
  await shot({ kicker: `${items.length} free tools`, title: "Every tool. Zero uploads.", sub: "PDFs, images, video, audio, text and code. Everything runs in your browser tab.", foot: "No upload · No account" }, path.join(root, "public/og.png"), "png");
}
console.log(`done: ${n} tool images`);
await b.close();
