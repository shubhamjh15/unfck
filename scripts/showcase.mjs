/**
 * Turns real studio captures from `node scripts/studio-e2e.mjs --shots` into
 * the landing page's imagery (public/showcase/*.webp). Every image is a real
 * screenshot of a working tool; nothing is mocked.
 * usage: node scripts/studio-e2e.mjs --shots && node scripts/showcase.mjs
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SRC = path.resolve("shots/e2e");
const OUT = path.resolve("public/showcase");
fs.mkdirSync(OUT, { recursive: true });

// capture is 1440x900: app rail 68px wide, top bar 58px. "app" = whole studio
// (no global chrome), "doc" = just the canvas viewport.
const APP = { left: 68, top: 58, width: 1372, height: 842 };
const JOBS = [
  ["screenshot-studio-04-final", "screenshot", APP],
  ["screenshot-studio-04-final", "screenshot-doc", { left: 124, top: 112, width: 1016, height: 756 }],
  ["pdf-editor-01-page1", "pdf-editor", APP],
  ["meme-generator-01", "meme", APP],
  ["invoice-generator-01", "invoice", APP],
  ["audio-editor-01", "audio", APP],
  ["code-to-image-01", "code", APP],
  ["photo-editor-02-final", "photo", APP],
  ["pdf-organizer-02-edited", "pdf-organizer", APP],
  ["online-whiteboard-01", "whiteboard", APP],
  ["color-studio-01", "color", APP],
];

for (const [file, name, crop] of JOBS) {
  const src = path.join(SRC, `${file}.png`);
  if (!fs.existsSync(src)) {
    console.warn(`skip ${name}: missing ${file}.png`);
    continue;
  }
  const out = path.join(OUT, `${name}.webp`);
  const info = await sharp(src).extract(crop).resize({ width: Math.min(crop.width, 1280) }).webp({ quality: 80, effort: 6 }).toFile(out);
  console.log(`${name}.webp ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)} KB`);
}
