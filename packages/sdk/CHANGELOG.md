# Changelog

## 0.4.0

- New: `unfck mcp` runs the tools as a local MCP server, so Claude, Cursor, VS Code and other AI apps can use them on your files. Three tools (`search_tools`, `describe_tool`, `run_tool`) instead of 762, to keep the model's context free. Output never overwrites a file, and `--root <folder>` limits it to one folder.

## 0.3.0

Results that were wrong or silently changed your data:

- JSON tools keep every digit of long numbers (`12345678901234567890` used to come back rounded) and warn about repeated keys. The same goes for JSON that passes through the YAML, TOML, XML, JSONPath, diff, JWT and query-string tools.
- CSV converters keep cells beyond the header row, repeated column names and codes with leading zeros such as `00501`. `csv-to-sql` picks TEXT, BIGINT or exact numeric types to match, and escapes backslashes for MySQL.
- `xml-to-json` keeps `00501` and `+49…` as text. New option `parseValues: false` keeps every value as text.
- "Compress to N KB" targets count 1 KB as 1,000 bytes, so results also pass strict upload forms. `image-compressor` never returns a file bigger than the one you gave it.
- Calculators accept `1,5`, `1,234.5` and `½`.
- `unfck serve` always answers an oversized upload with a clear 413. Streamed uploads could end in "connection reset" instead.
- `unlock-pdf` recognises encrypted files it used to miss.
- `morse-code-translator` handles accents and typographic punctuation, and says which characters it skipped.
- `timezone-converter` gives the same abbreviations on every machine (`IST`, `CEST`, `AEDT`).

Changed:

- Unit converters return a short headline figure, with the full precision in "More decimals", plus mixed units such as feet and inches.
- Date fields no longer list the day the package was built as their default. They were always required, so calls work as before.

## 0.2.0

- 14 more tools as functions, running each studio's own renderer: invoice-generator, code-to-image, screenshot-studio, photo-editor, meme-generator, pdf-organizer, pdf-editor, audio-editor, online-whiteboard, image-compare, signature-maker, color-studio, tone-generator and metronome. 762 tools in all; only the 20 that need a person at the screen (device tests, recorders, timers) stay on the site.

## 0.1.0

First release.

- 748 tools from unfck.site as a Node library (`run`, `createClient`, `listTools`, `getTool`, `searchTools`), a CLI (`unfck`) and a local HTTP API (`unfck serve`).
- 531 tools run in Node; 217 run in a local headless Chrome, Edge or Chromium, on the site's own code.
- Engine downloads (video engine, background-removal model) are cached on disk; every other network request from the browser runtime is blocked.
- Tested end to end: the site's 1,889 test cases through the public API, plus Node/browser parity for every Node tool.
