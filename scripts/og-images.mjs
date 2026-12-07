/**
 * Per-category Open Graph images (1200x630) in the brand's own type:
 * public/og/<category>.png. Tool pages use their category's image.
 *   node scripts/og-images.mjs
 */
import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { logoSvg } from "./logo-svg.mjs";

const root = path.resolve(".");
// fonts as data URIs (a setContent page cannot load file:// URLs)
const font = (f) => `data:font/woff2;base64,${fs.readFileSync(path.join(root, "src/fonts", f)).toString("base64")}`;
const catalog = JSON.parse(fs.readFileSync("out/catalog.json", "utf8"));
const items = Array.isArray(catalog) ? catalog : (catalog.items ?? catalog.tools);
const src = fs.readFileSync("src/registry/categories.ts", "utf8");
const cats = [...src.matchAll(/id: "([a-z]+)",\s*nav: "([^"]+)",\s*name: "([^"]+)"/g)].map((m) => ({ id: m[1], nav: m[2], name: m[3] }));
const outDir = path.join(root, "public/og");
fs.mkdirSync(outDir, { recursive: true });

const html = (c, n, examples) => `<!doctype html><html><head><style>
@font-face{font-family:Clash;src:url(${font("clash-display.woff2")});font-weight:200 700}
@font-face{font-family:Satoshi;src:url(${font("satoshi.woff2")});font-weight:300 900}
@font-face{font-family:Plex;src:url(${font("plex-mono-500.woff2")})}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:radial-gradient(110% 80% at 15% 0%,#241718 0%,#0c0a0a 60%);color:#f2ebe1;font-family:Satoshi;position:relative;overflow:hidden}
.dots{position:absolute;inset:0;background-image:radial-gradient(circle at 1.5px 1.5px,rgba(242,235,225,.08) 1.6px,transparent 0);background-size:22px 22px}
.brand{position:absolute;left:72px;top:60px;display:flex;align-items:center;gap:12px;font:600 34px Clash;letter-spacing:-.02em}.brand b{color:#e11d2a}
.u{position:absolute;right:-60px;bottom:-90px;width:520px;height:520px;opacity:.22}
.kick{position:absolute;left:72px;top:190px;font:500 22px Plex;letter-spacing:.16em;color:#ff3b47}
.h{position:absolute;left:72px;top:232px;font:600 ${c.name.length > 18 ? 96 : 118}px/0.92 Clash;letter-spacing:-.045em;max-width:1060px}
.plate{position:absolute;left:79px;top:239px;font:600 ${c.name.length > 18 ? 96 : 118}px/0.92 Clash;letter-spacing:-.045em;color:transparent;-webkit-text-stroke:2px rgba(242,235,225,.35);max-width:1060px}
.ex{position:absolute;left:72px;bottom:120px;font:500 26px Satoshi;color:#a89d92;max-width:1000px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.foot{position:absolute;left:72px;right:72px;bottom:56px;display:flex;justify-content:space-between;font:500 20px Plex;letter-spacing:.14em;color:#a89d92}
.foot span:last-child{color:#f2ebe1}
.slab{position:absolute;right:72px;top:56px;padding:12px 22px;background:#efe6d8;color:#140d0e;font:600 24px Clash;clip-path:polygon(1% 7%,99% 2%,100% 95%,0% 98%)}
</style></head><body><div class="dots"></div>
<div class="u">${logoSvg({ level: "full", size: 520, pad: 0 })}</div>
<div class="brand">${logoSvg({ level: "small", size: 36, pad: 0.4 })}<span>UN<b>F</b>CK</span></div><div class="slab">${n} free tools</div>
<div class="kick">FREE · NO UPLOAD · NO ACCOUNT</div>
<div class="plate">${c.name}</div><div class="h">${c.name}</div>
<div class="ex">${examples}</div>
<div class="foot"><span>RUNS IN YOUR BROWSER</span><span>unfck.site</span></div>
</body></html>`;

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
for (const c of cats) {
  const list = items.filter((t) => t.category === c.id);
  if (!list.length) continue;
  const ex = list.slice(0, 5).map((t) => t.name).join(" · ");
  await p.setContent(html(c, list.length, ex), { waitUntil: "load" });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(outDir, `${c.id}.png`) });
  console.log(`og/${c.id}.png`);
}
await b.close();
