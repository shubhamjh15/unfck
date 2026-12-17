# Changelog

## 2026-12-17: unfck npm package

- New `packages/sdk`: the `unfck-tools` npm package runs 748 tools from Node, the terminal (`npx unfck`) or a local HTTP API (`unfck serve`), on the user's machine. 531 run in Node; the rest run in a local headless browser on the site's own code. Tested with every tool's cases through the built package.
- New page: /developers.
- User Agent Parser uses ua-parser-js 1.x (MIT) instead of 2.x (AGPL-3.0); same results.
- QR code generators read the qrcode module's default export, so they work under any bundler.

## Unreleased (2026-12-03)

### App shell & dashboard
- New app shell: collapsible sidebar with categories that expand to their top tools, Home / Recent / Favorites, top bar with keyboard hints, command palette and a LOCAL badge.
- Dashboard home: universal "drop anything" zone that identifies a file locally and hands it to the chosen tool, quick actions, recently used, favorites, most needed, studios, sponsors and buy-me-a-coffee.

### Studios (full editors with undo/redo and export)
- Screenshot Studio: backgrounds (mesh, gradient, solid, blur, image), window frames (macOS, Windows, browser, glass, border, phone), shadows, true 3D perspective, annotations with permanent redaction, exact social sizes.
- Photo Editor: light/colour/effects adjustments, 14 filters, auto-enhance, histogram, crop/rotate/flip/straighten, annotations, full-resolution export.
- PDF Organizer: thumbnails, drag reorder, multi-select, rotate, duplicate, blank pages, merge, split, extract, pages to images.
- PDF Editor: text, signatures (draw/type/upload), images, shapes, ink, highlight, whiteout, true redaction (pages flattened), form filling.
- Code to Image, Meme Generator, Invoice Generator (invoices, quotes, receipts, POs, proformas as vector PDFs), Audio Editor.

### New tools
- Device tests: online ruler & protractor, keyboard tester, mouse tester, dead-pixel test, display info, refresh-rate test, mic test, webcam test, speaker test.
- Audio: tone generator, metronome, tuner, BPM tapper, voice recorder, 26 audio converters and editors.
- Video (FFmpeg WebAssembly): compressor (incl. target size), converters, trimmer, video to GIF, mute, resize, rotate, speed, frames, add audio, merge, crop, reverse, info; screen and webcam recorders.
- Productivity: stopwatch, countdown timer, Pomodoro timer; reaction time and typing tests.

### Quality
- Playwright end-to-end suite for every studio and interactive tool, verifying real downloaded files.
