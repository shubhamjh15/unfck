// Minimal static server for the exported site (out/), mirroring Cloudflare Pages
// routing: /path -> /path.html, /path/ -> /path/index.html, 404.html fallback.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const root = path.resolve(process.argv[2] ?? "out");
const port = Number(process.env.PORT ?? 4310);
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon", ".woff2": "font/woff2", ".wasm": "application/wasm", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".webmanifest": "application/manifest+json", ".jpg": "image/jpeg", ".webp": "image/webp" };

function resolve(urlPath) {
  const p = decodeURIComponent(urlPath.split("?")[0]);
  const candidates = [p, p + ".html", path.join(p, "index.html")];
  for (const c of candidates) {
    const f = path.join(root, c);
    if (f.startsWith(root) && fs.existsSync(f) && fs.statSync(f).isFile()) return f;
  }
  return null;
}

http
  .createServer((req, res) => {
    const f = resolve(req.url ?? "/");
    const file = f ?? path.join(root, "404.html");
    const type = TYPES[path.extname(file)] ?? "application/octet-stream";
    // compress text like Cloudflare does, so local Lighthouse runs are comparable
    const br = /text|javascript|json|xml|svg|manifest/.test(type) && /\bbr\b/.test(req.headers["accept-encoding"] ?? "");
    res.writeHead(f ? 200 : 404, { "content-type": type, "cache-control": "no-store", ...(br ? { "content-encoding": "br" } : {}) });
    const s = fs.createReadStream(file);
    (br ? s.pipe(zlib.createBrotliCompress({ params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 } })) : s).pipe(res);
  })
  .listen(port, () => console.log(`serving ${root} on http://localhost:${port}`));
