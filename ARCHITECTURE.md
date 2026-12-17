# UNFCK architecture

UNFCK is a static site. Every tool runs in the visitor's browser tab; there is no application server, no database and no upload endpoint. The build output is plain HTML, JS, CSS and a few static assets that any CDN can serve (we use Cloudflare).

## Stack

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | Next.js (App Router) with `output: "export"` | Static HTML for every tool page (SEO), client components only where needed |
| Language | TypeScript (strict) | One registry type drives UI, routing, SEO and tests |
| Styling | Hand-written CSS with design tokens (`src/app/globals.css`) | No runtime CSS-in-JS; small, predictable |
| Fonts | Clash Display, Satoshi, IBM Plex Mono (self-hosted via `next/font/local`); Anton, Plex Mono and Instrument Serif self-hosted under `/fonts` for canvas rendering | No third-party font requests |
| Heavy engines | pdf-lib, PDF.js, FFmpeg (WebAssembly), LAME (MP3), SheetJS, Mammoth, Prism… | Each loaded lazily, only by the tools that need it |

## Directory map

```
src/
  app/                    routes: landing (/), dashboard (/tools), tool pages, categories, selftest
  components/
    shell/                app shell: sidebar, top bar, dashboard widgets (drop zone, sponsors, recent/favorites)
    tool/                 generic tool runners: TextTool, FileTool, FormTool, GenerateTool, Output
    studio/               studio framework + studio-class tools (Screenshot Studio, Photo Editor,
                          PDF Organizer/Editor, Code to Image, Meme, Invoice, Audio Editor)
    tools/                interactive custom tools (ruler, keyboard/mouse/mic/webcam tests, tuner,
                          metronome, recorders, timers…)
  registry/               tool + category definitions (pure data), search index, SEO content
  processors/             engines: one lazily-imported module per engine (`text`, `image`, `pdf`, `media`, `video`…)
  runtime/                run pipeline, file sniffing, FFmpeg loader, local storage helpers
  testing/                in-browser test harness + per-engine cases
scripts/                  test runners, asset copy, commit helper, registration helper
```

## The registry

`src/registry/tools/*.ts` define every tool as a `ToolDef`: id/slug, name, description, category, `kind`, `engine`, `processor`, options, accepted formats, SEO copy (about, how, FAQ, limitations) and related tools. One definition powers:

- the static route `/tools/[slug]` (`generateStaticParams`), metadata and JSON-LD,
- the sidebar, category pages, dashboard and command palette search,
- the generic UI (for `text`, `text2`, `file`, `form`, `generate` kinds) or a custom component (`kind: "custom"`),
- the test harness (every published tool must have cases or e2e coverage).

### Tool kinds

| Kind | UI | Processor contract |
| --- | --- | --- |
| `text`, `text2` | input text area(s) → output, often live | `(input, opts, ctx) => ToolOutput` |
| `file` | drop zone, ordering for multi-file tools, options, results with downloads/previews | same; files are validated by magic bytes first |
| `form` | fields → results (calculators, converters) | same |
| `generate` | options → output | same |
| `custom` | bespoke component (`src/components/tool/custom/registry.ts`) | none; component owns its logic |

`layout: "studio"` makes the tool page render the component full-height inside the shell (rail, canvas, inspector, status bar), with the SEO content below.

## Processing pipeline (`src/runtime/run.ts`)

1. Validate inputs (count, empty files, magic-byte sniffing against the tool's `accept` list).
2. Lazily import the engine module and look up the processor.
3. Run with an `AbortSignal` and a `progress(fraction, label)` callback.
4. Return `ToolOutput` (text, files, previews, table, stats, notes, warnings). Errors meant for people are thrown as `ToolError` with a plain-language message.

## Studios (`src/components/studio`)

- `Studio.tsx`: frame (top bar with title/favorite, undo/redo, zoom, export), tool rail, viewport with zoom/pan, collapsible inspector sections, input controls, export menu (PNG/JPG/WebP/PDF, scale, quality, copy to clipboard), toasts, file opening (picker, drag-drop, paste, Ctrl+O, dashboard hand-off).
- `history.ts`: whole-document undo/redo with key-coalescing so slider drags are one step.
- `annotate.ts` + `AnnoLayer.tsx`: shared vector annotations (arrows, shapes, text, numbered steps, pen, highlight, irreversible pixelation) used by Screenshot Studio and Photo Editor.
- Each studio keeps its document as plain data and renders it with one pure function at preview scale (live) and full scale (export), so the preview matches the file.

## Media

- **Audio** (`studio/audio/engine.ts`): browser decoders (decoding at the file's native sample rate where the header reveals it), immutable PCM edit operations, OfflineAudioContext for filters and resampling, and local WAV/MP3 (LAME) encoders. Powers the Audio Editor, the audio file tools and the recorders' MP3 export.
- **Video** (`runtime/ffmpeg.ts`): FFmpeg 0.12 single-threaded WebAssembly build in a worker. The worker shim is self-hosted (`public/vendor/ffmpeg`); the core (~31 MB) is fetched once from jsDelivr and cached. Inputs are written to FFmpeg's in-memory FS and deleted after each job.

## Privacy model

- No accounts, cookies or analytics that identify people. Favorites, recent tools, the ruler calibration and opt-in drafts/signatures live in `localStorage` and can be cleared.
- Files are read with the File API and never leave the tab. The only network requests a tool may make are for its own code (lazy chunks, the FFmpeg core, the PDF.js worker).
- Microphone, camera and screen are requested only after an explicit click and stopped when the page is left.

## Testing

See `TESTING.md`. In short: a typed in-browser harness runs every processor tool against real fixtures in Chromium (`/selftest`), and a Playwright suite drives every studio and custom tool end to end (`scripts/studio-e2e.mjs`), checking real downloaded files.

## The npm package (`packages/sdk`)

`packages/sdk` publishes the tools as the `unfck-tools` npm package (command: `unfck`): a Node library, a CLI and a local HTTP API (`unfck serve`). It contains no tool code of its own; `scripts/build.mjs` bundles the site's registry, `src/runtime/run.ts` and the processors.

- **Two runtimes.** Tools listed in `packages/sdk/node-tools.json` run in the Node process; all other non-interactive tools run in a local headless Chrome/Edge/Chromium on `dist/runtime` (the same pipeline as a tool page, loaded from a loopback server). Interactive (`kind: "custom"`) tools stay site-only.
- **Changing a processor changes the package.** After editing processors, the registry or `src/runtime`, run `npm run build && npm test` in `packages/sdk`: it runs every tool's cases (`src/testing`) through the built package, and checks that each Node tool gives the same output in the browser runtime. A Node tool that starts using a browser API (DOM, canvas, Web Audio) fails there; move it out of `node-tools.json`.
- **Bundling rules** (`scripts/esbuild-fixes.mjs`): bare dynamic imports in `src/` go through an interop helper (esbuild exposes only `default` for a dynamically imported CommonJS package; webpack also exposes its named exports), libraries that read their own JSON through `createRequire` get it inlined, and `new URL("x.wasm", import.meta.url)` assets are copied next to their chunk.
- **Licences.** The build refuses to bundle GPL/AGPL code and writes `THIRD_PARTY_NOTICES.md`. (ua-parser-js is pinned to 1.x, the last MIT line; 2.x is AGPL.)
- **Release.** `.github/workflows/sdk.yml` tests every change and publishes when a `sdk-v<version>` tag matching `packages/sdk/package.json` is pushed (needs the `NPM_TOKEN` secret).
