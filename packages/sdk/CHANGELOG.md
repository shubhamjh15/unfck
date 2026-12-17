# Changelog

## 0.2.0

- 14 more tools as functions, running each studio's own renderer: invoice-generator, code-to-image, screenshot-studio, photo-editor, meme-generator, pdf-organizer, pdf-editor, audio-editor, online-whiteboard, image-compare, signature-maker, color-studio, tone-generator and metronome. 762 tools in all; only the 20 that need a person at the screen (device tests, recorders, timers) stay on the site.

## 0.1.0

First release.

- 748 tools from unfck.site as a Node library (`run`, `createClient`, `listTools`, `getTool`, `searchTools`), a CLI (`unfck`) and a local HTTP API (`unfck serve`).
- 531 tools run in Node; 217 run in a local headless Chrome, Edge or Chromium, on the site's own code.
- Engine downloads (video engine, background-removal model) are cached on disk; every other network request from the browser runtime is blocked.
- Tested end to end: the site's 1,889 test cases through the public API, plus Node/browser parity for every Node tool.
