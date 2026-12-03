# Testing

Every tool is tested in a real browser before it's published. There are two suites.

## 1. Processor harness (`/selftest`)

For tools with a processor (`text`, `text2`, `file`, `form`, `generate` kinds).

- Cases live in `src/testing/cases/<suite>.ts`, keyed by tool id. Helpers in `src/testing/types.ts` (`eq`, `has`, `stat`, `fn`, `err`).
- Fixtures in `src/testing/fixtures.ts` generate real files in the browser: PNG/JPG/WebP/GIF/BMP/TIFF images, PDFs (pdf-lib), WAV audio, a WebM video recorded from a canvas with `MediaRecorder`, ZIP/DOCX/XLSX archives, and garbage bytes.
- Contract cases run automatically for every tool: no file is rejected with a clear error, garbage bytes are rejected (file tools), empty text never crashes (text tools), and every output file must be non-empty and match its extension by magic bytes.
- Custom tools without processor cases report as `e2e` and are covered by suite 2.

Run (dev server on port 3210):

```bash
node scripts/run-tool-tests.mjs --url=http://localhost:3210            # everything
node scripts/run-tool-tests.mjs --url=http://localhost:3210 --engine=pdf,image
node scripts/run-tool-tests.mjs --url=http://localhost:3210 --only=video-compressor
```

Results are written to `TOOL_STATUS.json`.

## 2. Studio / interactive e2e (`scripts/studio-e2e.mjs`)

Playwright drives each studio and custom tool like a person: opens files through the real file chooser, drags on canvases, uses keyboard shortcuts, undo/redo, and downloads exports. Downloads are verified byte-level (PNG/JPEG/WebP/PDF/ZIP/MP3/WAV/MP4/WebM signatures, PNG and JPEG dimensions), PDFs are re-opened with pdf-lib and their text extracted with PDF.js (for example, to prove a redacted secret is really gone), and audio is checked for duration, peak level and channels.

Chromium runs with fake media devices (`--use-fake-device-for-media-stream`), so the microphone test, tuner, webcam test and recorders get a real tone and video stream, and screen capture is auto-accepted.

```bash
node scripts/studio-e2e.mjs                           # all scenarios
node scripts/studio-e2e.mjs --only=pdf-editor --shots # one scenario + screenshots in shots/e2e
```

Scenarios live in `scripts/e2e/*.mjs`; results go to `STUDIO_E2E.json`.

## Static checks

```bash
npx tsc --noEmit -p .
node scripts/escape-unicode.mjs src/processors src/testing src/registry   # keep sources ASCII-safe
```
