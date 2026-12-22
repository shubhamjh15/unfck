// Renders the Chrome Web Store screenshots (1280x800) and the small promo tile (440x280)
// into packages/extension/store/out. Run after build.mjs: node packages/extension/shots.mjs
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const here = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(here, "dist");
const outDir = path.join(here, "store/out");
fs.mkdirSync(path.join(dist, "store"), { recursive: true });
fs.copyFileSync(path.join(here, "store/shot.html"), path.join(dist, "store/shot.html"));
fs.mkdirSync(outDir, { recursive: true });

const T = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".woff2": "font/woff2" };
const server = http
  .createServer((req, res) => {
    const p = path.join(dist, decodeURIComponent(new URL(req.url, "http://x").pathname));
    if (!p.startsWith(dist) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) return res.writeHead(404).end();
    res.writeHead(200, { "content-type": T[path.extname(p)] ?? "application/octet-stream" });
    fs.createReadStream(p).pipe(res);
  })
  .listen(0);
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch();
try {
  for (const [v, w, h] of [["search", 1280, 800], ["private", 1280, 800], ["omni", 1280, 800], ["tile", 440, 280]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    await page.goto(`${base}/store/shot.html?v=${v}`);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(outDir, `${v}-${w}x${h}.png`) });
    await page.close();
    console.log(`store/out/${v}-${w}x${h}.png`);
  }
} finally {
  await browser.close();
  server.close();
  fs.rmSync(path.join(dist, "store"), { recursive: true, force: true });
}
