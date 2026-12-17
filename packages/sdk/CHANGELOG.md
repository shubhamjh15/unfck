# Changelog

## 0.1.0

First release.

- 747 tools from unfck.site as a Node library (`run`, `createClient`, `listTools`, `getTool`, `searchTools`), a CLI (`unfck`) and a local HTTP API (`unfck serve`).
- 530 tools run in Node; 217 run in a local headless Chrome, Edge or Chromium, on the site's own code.
- Engine downloads (video engine, background-removal model) are cached on disk; every other network request from the browser runtime is blocked.
- Tested end to end: the site's 1,889 test cases through the public API, plus Node/browser parity for every Node tool.
