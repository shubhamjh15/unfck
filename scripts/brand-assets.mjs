/**
 * V2 brand assets into /public with Playwright: the monogram is the wordmark's F, struck through
 * by the red censor bar, in Bricolage 800 on ink. favicon.svg, favicon.ico (16+32),
 * apple-touch-icon.png, icon-192/512.png, logo.png, manifest. (og.png comes from og-images.mjs.)
 * Run: node scripts/brand-assets.mjs
 */
import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const pub = path.resolve("public");
const font = (f) => `data:font/woff2;base64,${fs.readFileSync(path.resolve("src/fonts", f)).toString("base64")}`;
const INK = "#0e0d0c",
  TEXT = "#f3efea",
  RED = "#ff4632";

/** the monogram at any size; `radius` rounds the tile (0 for apple-touch, which iOS masks itself) */
const mono = (size, radius = 0.2, bg = INK) => `<style>@font-face{font-family:B;src:url(${font("bricolage.woff2")});font-weight:200 800}</style>
<div style="width:${size}px;height:${size}px;background:${bg};border-radius:${radius * size}px;display:grid;place-items:center;position:relative;overflow:hidden">
<span style="position:relative;font:800 ${size * 0.78}px/1 B;color:${TEXT};letter-spacing:0;transform:translateY(-${size * 0.02}px)">F<i style="position:absolute;left:-${size * 0.1}px;right:-${size * 0.08}px;top:${size * 0.36}px;height:${Math.max(2, size * 0.12)}px;background:${RED}"></i></span></div>`;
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

await png(mono(180, 0), 180, 180, "apple-touch-icon.png");
await png(mono(192), 192, 192, "icon-192.png");
await png(mono(512), 512, 512, "icon-512.png");
await png(mono(1024, 0.2), 1024, 1024, "logo.png");
const fav = await png(mono(64), 64, 64);
fs.writeFileSync(path.join(pub, "favicon.svg"), `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><image href="data:image/png;base64,${fav.toString("base64")}" width="64" height="64"/></svg>`);

// ICO with 16 and 32 px PNG frames
const p16 = await png(mono(16, 0.15), 16, 16);
const p32 = await png(mono(32, 0.18), 32, 32);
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
