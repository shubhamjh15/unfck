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
import { logoSvg } from "./logo-svg.mjs";

const INK = "#0c0a0a",
  BONE = "#f2ebe1",
  RED = "#ff3b47";

// the dot-matrix U on a warm-black tile; coarser grids at small sizes stay legible
const mark = (size, level = "medium", radius = 0.22) => logoSvg({ level, size, bg: INK, pad: level === "small" ? 1.1 : 1.6, radius });
fs.writeFileSync(path.join(pub, "favicon.svg"), mark(64, "small"));
fs.writeFileSync(path.join(pub, "logo.svg"), logoSvg({ level: "full", size: 512, pad: 0.6 }));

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

await png(svgImg(mark(180, "full", 0)), 180, 180, "apple-touch-icon.png");
await png(svgImg(mark(192, "full")), 192, 192, "icon-192.png");
await png(svgImg(mark(512, "full")), 512, 512, "icon-512.png");
await png(svgImg(logoSvg({ level: "full", size: 1024, pad: 0.6 })), 1024, 1024, "logo.png");

// ICO with 16 and 32 px PNG frames
const p16 = await png(svgImg(mark(16, "small", 0.15)), 16, 16);
const p32 = await png(svgImg(mark(32, "small", 0.18)), 32, 32);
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

// Open Graph image: warm black, the big dot-matrix U on the right, headline on the left
const og = `
<style>
@font-face{font-family:Clash;src:url(${font("clash-display.woff2")}) format("woff2");font-weight:200 700}
@font-face{font-family:Satoshi;src:url(${font("satoshi.woff2")}) format("woff2");font-weight:300 900}
@font-face{font-family:Plex;src:url(${font("plex-mono-500.woff2")}) format("woff2");font-weight:500}
.og{position:relative;width:1200px;height:630px;background:radial-gradient(90% 90% at 80% 40%,#26171a 0%,${INK} 62%);overflow:hidden;color:${BONE};font-family:Satoshi}
.grain{position:absolute;inset:0;opacity:.07;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")}
.u{position:absolute;right:48px;top:55px;width:500px;height:520px}
.t{position:absolute;left:72px;top:92px}
.logo{display:flex;align-items:center;gap:14px;font:700 34px Clash;letter-spacing:-.02em}
.logo s{text-decoration:none;position:relative}.logo s::after{content:"";position:absolute;left:-1px;right:-1px;top:52%;height:4px;background:${RED}}
h1{margin:64px 0 0;font:600 88px/0.92 Clash;letter-spacing:-.035em}
h1 em{font-style:normal;color:${RED}}
p{margin:28px 0 0;font:500 28px Satoshi;color:#a89d92;max-width:560px}
.k{position:absolute;left:72px;bottom:56px;display:flex;gap:12px}
.k span{padding:10px 16px;border:1.5px solid #3a3031;border-radius:999px;font:500 18px Plex;letter-spacing:.06em;text-transform:uppercase;color:#d8cfc4}
</style>
<div class="og"><div class="grain"></div><div class="u">${logoSvg({ level: "full", size: 500, pad: 0.4 })}</div>
<div class="t"><div class="logo">${logoSvg({ level: "small", size: 38, pad: 0.4 })}<span>UN<s>F</s>CK</span></div>
<h1>Free tools.<br><em>Zero uploads.</em></h1><p>PDF, image, audio, video and code tools that run in your browser.</p></div>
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
