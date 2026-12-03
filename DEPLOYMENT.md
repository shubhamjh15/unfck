# Deployment

UNFCK builds to a fully static site (`out/`) and runs on any static host. We deploy to Cloudflare Pages.

## Build

```bash
npm ci
npm run build        # copies vendor assets, runs `next build` (output: "export") and the post-build step
```

`prebuild` runs `scripts/copy-assets.mjs`, which copies runtime assets that must be served as files:

- `public/vendor/pdf.worker.min.mjs` (PDF.js worker)
- `public/vendor/ffmpeg/{worker,const,errors}.js` (FFmpeg worker shim; the wasm core comes from jsDelivr at runtime)
- `public/fonts/*.woff2` (fonts drawn onto canvas by studios)

## Cloudflare Pages

- Build command: `npm run build`
- Output directory: `out`
- Node: 20+

Headers (`public/_headers`) set long-lived caching for hashed assets and a security policy. If you tighten `Content-Security-Policy`, keep these allowances:

- `script-src 'self' 'wasm-unsafe-eval' blob: https://cdn.jsdelivr.net` (FFmpeg core is loaded as a blob URL)
- `worker-src 'self' blob:`
- `connect-src 'self' https://cdn.jsdelivr.net` (fetching the FFmpeg core)
- `media-src 'self' blob:` and `img-src 'self' data: blob:` (previews of local files)

## Local preview of the static build

```bash
npm run build && npm run serve   # serves out/ on http://localhost:4310 with Cloudflare-like routing
```

Then run the test suites against it (see `TESTING.md`) with `--url=http://localhost:4310`.
