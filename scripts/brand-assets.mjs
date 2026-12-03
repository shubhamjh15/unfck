/**
 * Renders the brand assets into /public with Playwright:
 * favicon.svg, favicon.ico (16+32), apple-touch-icon.png (180), icon-192/512.png,
 * og.png (1200x630), manifest.webmanifest. Run: node scripts/brand-assets.mjs
 */
import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const pub = path.resolve("public");
const font = (f) => `data:font/woff2;base64,${fs.readFileSync(path.resolve("src/fonts", f)).toString("base64")}`;
const INK = "#0b0b0c",
  BONE = "#f1eee6",
  MINT = "#7cffc4";

// 2x2 mark: bone, mint, slate, bone (matches the sidebar logo)
const mark = (size, r = 0.22) => {
  const g = size * 0.1,
    c = (size - g * 3) / 2,
    rr = c * r;
  const sq = (x, y, fill) => `<rect x="${x}" y="${y}" width="${c}" height="${c}" rx="${rr}" fill="${fill}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${size * 0.22}" fill="${INK}"/>${sq(g, g, BONE)}${sq(g * 2 + c, g, MINT)}${sq(g, g * 2 + c, "#3a3d3c")}${sq(g * 2 + c, g * 2 + c, BONE)}</svg>`;
};
fs.writeFileSync(path.join(pub, "favicon.svg"), mark(64));

const b = await chromium.launch();
const p = await b.newPage();
async function png(html, w, h, file) {
  await p.setViewportSize({ width: w, height: h });
  await p.setContent(`<!doctype html><html><head><style>html,body{margin:0;width:${w}px;height:${h}px;overflow:hidden;background:transparent}</style></head><body>${html}</body></html>`);
  await p.evaluate(() => document.fonts.ready);
  const buf = await p.screenshot({ type: "png", omitBackground: true, clip: { x: 0, y: 0, width: w, height: h } });
  if (file) fs.writeFileSync(path.join(pub, file), buf);
  return buf;
}
const svgImg = (s) => `<img src="data:image/svg+xml;base64,${Buffer.from(s).toString("base64")}" width="100%" height="100%" style="display:block">`;

await png(svgImg(mark(180, 0.2).replace(`rx="${180 * 0.22}"`, 'rx="0"')), 180, 180, "apple-touch-icon.png");
await png(svgImg(mark(192)), 192, 192, "icon-192.png");
await png(svgImg(mark(512)), 512, 512, "icon-512.png");

// ICO with 16 and 32 px PNG frames
const p16 = await png(svgImg(mark(16, 0.15)), 16, 16);
const p32 = await png(svgImg(mark(32, 0.18)), 32, 32);
const frames = [
  [16, p16],
  [32, p32],
];
const head = Buffer.alloc(6 + 16 * frames.length);
head.writeUInt16LE(0, 0);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(frames.length, 4);
let off = head.length;
frames.forEach(([s, d], i) => {
  const o = 6 + i * 16;
  head.writeUInt8(s, o);
  head.writeUInt8(s, o + 1);
  head.writeUInt8(0, o + 2);
  head.writeUInt8(0, o + 3);
  head.writeUInt16LE(1, o + 4);
  head.writeUInt16LE(32, o + 6);
  head.writeUInt32LE(d.length, o + 8);
  head.writeUInt32LE(off, o + 12);
  off += d.length;
});
fs.writeFileSync(path.join(pub, "favicon.ico"), Buffer.concat([head, ...frames.map((f) => f[1])]));

// Open Graph image: matte black, grain, dot-matrix field, big headline
const dots = [];
for (let y = 18; y < 630; y += 24)
  for (let x = 18; x < 1200; x += 24) {
    const d = Math.hypot(x - 960, y - 320);
    const o = Math.max(0.05, 0.55 - d / 900);
    dots.push(`<circle cx="${x}" cy="${y}" r="2.2" fill="${d < 200 ? MINT : BONE}" opacity="${(d < 200 ? 0.9 : o).toFixed(2)}"/>`);
  }
const og = `
<style>
@font-face{font-family:Clash;src:url(${font("clash-display.woff2")}) format("woff2");font-weight:200 700}
@font-face{font-family:Satoshi;src:url(${font("satoshi.woff2")}) format("woff2");font-weight:300 900}
@font-face{font-family:Plex;src:url(${font("plex-mono-500.woff2")}) format("woff2");font-weight:500}
.og{position:relative;width:1200px;height:630px;background:${INK};overflow:hidden;color:${BONE};font-family:Satoshi}
.og svg.f{position:absolute;inset:0}
.grain{position:absolute;inset:0;opacity:.08;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")}
.t{position:absolute;left:72px;top:150px}
.logo{display:flex;align-items:center;gap:14px;font:700 34px Clash;letter-spacing:-.02em}
.logo i{display:grid;grid-template-columns:14px 14px;gap:5px}.logo i b{width:14px;height:14px;border-radius:3px;background:${BONE}}.logo i b:nth-child(2){background:${MINT}}.logo i b:nth-child(3){background:#3a3d3c}
.logo s{text-decoration:none;position:relative}.logo s::after{content:"";position:absolute;left:-1px;right:-1px;top:52%;height:4px;background:${MINT}}
h1{margin:46px 0 0;font:600 104px/0.92 Clash;letter-spacing:-.035em}
h1 em{font-style:normal;color:${MINT}}
p{margin:30px 0 0;font:500 30px Satoshi;color:#a7a398}
.k{position:absolute;left:72px;bottom:56px;display:flex;gap:12px}
.k span{padding:10px 16px;border:1.5px solid #3a3a35;border-radius:999px;font:500 19px Plex;letter-spacing:.06em;text-transform:uppercase;color:#d8d4ca}
</style>
<div class="og"><svg class="f" width="1200" height="630">${dots.join("")}</svg><div class="grain"></div>
<div class="t"><div class="logo"><i><b></b><b></b><b></b><b></b></i><span>UN<s>F</s>CK</span></div>
<h1>The internet,<br><em>unfcked.</em></h1><p>Stop paying for basic tools.</p></div>
<div class="k"><span>No accounts</span><span>No paywalls</span><span>No uploads</span></div></div>`;
await png(og, 1200, 630, "og.png");

fs.writeFileSync(
  path.join(pub, "manifest.webmanifest"),
  JSON.stringify(
    {
      name: "UNFCK: the internet, unfcked",
      short_name: "UNFCK",
      description: "Free tools that run in your browser. No accounts, no paywalls, no uploads.",
      start_url: "/tools",
      scope: "/",
      display: "standalone",
      background_color: INK,
      theme_color: INK,
      icons: [
        { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
        { src: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
      ],
    },
    null,
    2,
  ),
);
await b.close();
console.log("brand assets written");
