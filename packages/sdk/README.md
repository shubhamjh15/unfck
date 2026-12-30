# unfck-tools

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-shubhamjh15-unfck-6e1ccccd/badge.svg)](https://www.tensorblock.co/mcp/servers/github-shubhamjh15-unfck-6e1ccccd)

The 762 tools from [unfck.site](https://unfck.site) for your code, your terminal and your workflows: PDF, image, audio, video, text, data, developer tools, generators and calculators.

Everything runs on your machine. No API key, no account, no upload, no usage limit.

```sh
npx unfck-tools compress-pdf report.pdf -o out/
npx unfck-tools json-formatter data.json --indent 4
cat notes.md | npx unfck-tools markdown-to-html > notes.html
```

```js
import { run } from "unfck-tools";

const { files } = await run("merge-pdf", { files: ["a.pdf", "b.pdf"] });
```

## Install

```sh
npm install unfck-tools
```

The command it installs is `unfck` (with a global install, `npm install -g unfck-tools`, run `unfck <tool>` anywhere; otherwise `npx unfck-tools <tool>`).

Node 20.10 or newer. ES modules only (`import`, or `require()` on Node 22.12+).

532 tools run directly in Node. The other 230 (image, audio, video, most PDF work, QR codes and barcodes) need a browser engine, so they run in a local headless Chrome, Edge or Chromium. The package finds Chrome or Edge if you have one. If you don't:

```sh
npx unfck-tools browser install
```

AAC/M4A audio and H.264 video can only be decoded by Chrome or Edge, not by open-source Chromium. For those formats, have Chrome or Edge installed (or set `UNFCK_BROWSER` to its path).

## Studios as functions

The site's studios are here as plain functions, running the studio's own renderer:

| Tool | Takes | Gives |
| --- | --- | --- |
| `invoice-generator` | the document as JSON (`from`, `to`, `items`, `currency`...) | a vector PDF |
| `code-to-image` | code | a PNG (themes, window, background) |
| `screenshot-studio` | a screenshot | it framed on a background, any social size |
| `photo-editor` | a photo | filter, 16 adjustments, rotate, crop |
| `meme-generator` | 1 to 4 images and text | the meme |
| `pdf-organizer` | PDFs | joined, reordered, rotated, pages removed |
| `pdf-editor` | a PDF and objects as JSON | text, shapes, highlight, whiteout, redaction, form values |
| `audio-editor` | audio | trimmed, faded, normalized, sped up, reversed, WAV or MP3 |
| `online-whiteboard` | a board as JSON | PNG or SVG |
| `image-compare` | two images | a difference map and % changed |
| `signature-maker` | a name | a transparent signature PNG |
| `color-studio` | a colour | formats, harmony, scale, contrast |
| `tone-generator` | frequency, wave, length | WAV or MP3 (tones, sweeps, binaural, noise) |
| `metronome` | tempo, beats, bars | a click track |

```js
const { files } = await run("invoice-generator", {
  text: JSON.stringify({
    number: "INV-0042",
    currency: "EUR",
    from: { name: "Studio Ltd", address: "1 Main St" },
    to: { name: "Client Co", address: "9 Side Rd" },
    items: [{ desc: "Design", qty: 2, price: 400, tax: 21 }],
  }),
  options: { template: "bold" },
});
```

`unfck info <tool>` lists every option.

## Find a tool

Tool ids are the same as the page slugs on unfck.site: `unfck.site/tools/compress-pdf` is `compress-pdf`.

```sh
unfck list pdf                  # search by words
unfck list --category image
unfck info compress-pdf         # what it takes, every option, limitations
unfck compress-pdf --help       # the same
```

## CLI

```
unfck <tool> [files...] [--<option> <value>...] [flags]
```

| Input | How |
| --- | --- |
| Files | as arguments: `unfck merge-pdf a.pdf b.pdf` |
| Text | `--text "..."`, a file argument, or stdin |
| Two texts (diff, compare) | `--text` and `--text2`, or two file arguments |
| Options | one flag each: `--quality 80`, `--sort-keys`, `--no-sort-keys`, or `--options '{"quality":80}'` |

Option flags accept the option id in either form: `--sortKeys` or `--sort-keys`. When a tool has an option named like a CLI flag (for example `--text` on add-text-to-pdf), the tool's option wins.

| Flag | |
| --- | --- |
| `-o, --out <path>` | folder for output files, or a file name when there is one output (default: current folder) |
| `--force` | overwrite existing files (without it, the CLI refuses) |
| `--stdout` | write the single output file's bytes to stdout, for pipes |
| `--json` | print the whole result as JSON (files are still written) |
| `--runtime auto\|node\|browser` | where to run (default `auto`) |
| `--timeout <seconds>` | default 600 |
| `-q, --quiet` | no progress or notes on stderr |

Text results go to stdout. Progress, notes and "wrote file" lines go to stderr, so pipes stay clean.

Exit codes: `0` done, `1` the tool rejected the input (the message says why), `2` usage error (unknown tool, bad option, missing file), `3` no browser available, `4` internal error or timeout.

## Library

```js
import { run, createClient, listTools, getTool, searchTools, UnfckError } from "unfck-tools";

// text in, text out
const { text } = await run("json-formatter", { text: '{"a":1}', options: { indent: "4" } });

// files in, files out: paths, Buffers/Uint8Arrays with a name, or Blob/File
const { files } = await run("image-compressor", {
  files: ["photo.jpg", { name: "scan.png", data: buffer }],
  options: { quality: 75 },
});
for (const f of files) await fs.writeFile(f.name, f.data); // f.data is a Uint8Array

// options only
const { text: password } = await run("password-generator", { options: { length: 24 } });
```

### `run(tool, input?, options?)`

`input`:

| Field | For |
| --- | --- |
| `text` | text tools (a single text file in `files` also works) |
| `text2` | two-text tools (diff, compare) |
| `files` | file tools: paths, `{ name, data }` or `Blob`/`File`, in order |
| `options` | every setting and form field, by id. `getTool(id).options` and `.fields` list them |

`options` (third argument): `runtime` (`"auto"`, `"node"`, `"browser"`), `signal` (an `AbortSignal`), `timeout` (ms, default 10 minutes), `onProgress(fraction, label)`.

It resolves to:

```ts
{
  tool: string; runtime: "node" | "browser"; ms: number;
  text?: string; lang?: string;          // lang is set when text is code, e.g. "json"
  html?: string;                         // HTML the tool built (not sanitized: treat it as untrusted)
  files: { name: string; type: string; data: Uint8Array }[];
  table?: { columns: string[]; rows: (string | number)[][] };
  stats?: { label: string; value: string }[];
  diff?: { type: "add" | "del" | "same"; value: string }[];
  notes?: string[]; warnings?: string[];
}
```

Options are checked before anything runs. Unknown ids, values outside a menu, numbers out of range and missing required fields fail with a message that names the problem and the allowed values. Settings you leave out take the tool's defaults. Form fields work differently. The site pre-fills them with example numbers and dates, so a field you leave out stays empty rather than taking the example. Only menus, switches, sliders and colours keep their defaults there.

### Many jobs: `createClient()`

`run()` shares one client whose browser shuts itself down 3 seconds after the last job, so scripts exit on their own. For a long-running service, make your own client and close it when you're done:

```js
const unfck = createClient({ concurrency: 4 });
try {
  const results = await Promise.all(paths.map((p) => unfck.run("pdf-to-jpg", { files: [p] })));
} finally {
  await unfck.close();
}
```

| Client option | |
| --- | --- |
| `concurrency` | browser pages working in parallel (default: CPU cores, up to 4). Node tools aren't limited |
| `executablePath` | a Chrome, Edge or Chromium binary (or set `UNFCK_BROWSER`) |
| `cacheDir` | where engine downloads are kept (default `~/.cache/unfck`, or `UNFCK_CACHE_DIR`) |

### Errors

Every failure is an `UnfckError` with a `code`:

| Code | Meaning |
| --- | --- |
| `TOOL` | the tool rejected the input; the message says what's wrong and how to fix it |
| `UNKNOWN_TOOL` | no tool has that id (the message suggests close matches) |
| `BAD_OPTION` | an option is unknown, out of range or missing |
| `BAD_INPUT` | wrong kind of input, or a file that can't be read |
| `RUNTIME_UNSUPPORTED` | `runtime: "node"` for a tool that needs a browser |
| `NO_BROWSER` | the tool needs a browser and none was found |
| `TIMEOUT`, `ABORTED` | stopped by `timeout` or `signal` |
| `INTERNAL` | a bug: please [report it](https://github.com/shubhamjh15/unfck/issues) |

## Use it from an AI app (MCP)

`unfck mcp` is a local [Model Context Protocol](https://modelcontextprotocol.io) server. Your AI app starts it on your computer and can then run any of the 762 tools on your files: "merge these three PDFs", "get this photo under 50 KB", "turn this CSV into JSON".

Claude Code:

```sh
claude mcp add unfck -- npx -y unfck-tools mcp
```

Claude Desktop, Cursor and most other apps take this in their MCP settings (VS Code calls the outer key `servers`):

```json
{
  "mcpServers": {
    "unfck": {
      "command": "npx",
      "args": ["-y", "unfck-tools", "mcp"]
    }
  }
}
```

The model sees three tools, not 762, so its context stays free: `search_tools` finds a tool, `describe_tool` lists its options and `run_tool` runs it.

- Output files go next to the first input file, or to the folder the model names. An existing file is never overwritten.
- Add `"--root", "/path/to/folder"` to the arguments to limit the server to one folder, for reading and for writing.
- The tools run on your computer. What the model sees is up to your AI app: text results, file names and paths go back to it, and file contents only when a tool's result is that text.

## Local HTTP API

For workflow tools (n8n, Make, Zapier, cron jobs) and other languages:

```sh
npx unfck-tools serve                         # http://127.0.0.1:8787
npx unfck-tools serve --host 0.0.0.0 --token "$UNFCK_TOKEN" --port 8787
```

| Endpoint | |
| --- | --- |
| `GET /v1/health` | no token needed |
| `GET /v1/tools?q=words&category=pdf` | the catalogue |
| `GET /v1/tools/:id` | one tool, with its options |
| `POST /v1/run/:id` | run a tool |

`POST /v1/run/:id` takes either:

- **multipart/form-data**: file parts (any field name), plus `text`, `text2`, `options` (a JSON string) and/or one field per option; or
- **JSON**: `{ "text", "text2", "options": {}, "files": [{ "name", "data": "<base64>" }] }`.

The response is the result as JSON, with files as base64. Add `?download=1` to get the output file itself; several files come back as one zip. `?timeout=<seconds>` and `?runtime=` work too.

```sh
curl -F file=@report.pdf -F mode=strong "http://127.0.0.1:8787/v1/run/compress-pdf?download=1" -o small.pdf
curl -H "content-type: application/json" -d '{"text":"{\"a\":1}"}' http://127.0.0.1:8787/v1/run/json-formatter
```

Statuses: `200` done, `400` bad option or input, `401` missing or wrong token, `404` unknown tool, `413` body over `--max-body` MB (default 256), `415` unsupported body type, `422` the tool rejected the input, `503` no browser, `504` timeout.

The server binds to `127.0.0.1` by default. To listen on a network address it requires `--token` (or `UNFCK_TOKEN`), sent as `Authorization: Bearer <token>`.

## Privacy and network

Your files never leave the machine. Node tools run in your process. Browser tools run in a local headless browser whose page is served from a loopback port, and that browser may reach only two hosts:

- `cdn.jsdelivr.net`, for the video engine (FFmpeg compiled to WebAssembly, about 31 MB), the first time a video tool runs;
- `huggingface.co`, for the background-removal model (about 26 MB), the first time Remove Background runs.

Both downloads are cached in `cacheDir`, so this happens once per machine. Every other request from the page is blocked.

## Same results as the site

The package is built from the site's own source: the same processors, the same file checks and the same error messages. Before each release, every tool runs through the site's own test cases (1,889 of them) from Node through the public API. Each tool that runs in Node is also run in the browser runtime, and the two outputs must match byte for byte.

Dates, times and number formats follow your machine's locale and time zone in both runtimes.

## What's not in the package

- **Live tools** (20): device tests, recorders, timers, the tuner and the typing and reaction tests need a person at the screen. `interactiveOnly()` lists them; they stay on the site.

## Limits

Everything happens in memory on your machine. Very large PDFs, images over about 16,000 px per side, and long HD videos can run out of memory. Video encoding uses single-threaded WebAssembly, so expect roughly real-time speed or slower. Each tool's own limitations are in `getTool(id).limitations` and `unfck info <tool>`.

## Development

The package is built from the site repository:

```sh
cd packages/sdk
npm run build   # dist/: manifest, Node bundle, browser runtime, types, THIRD_PARTY_NOTICES.md
npm test        # types, API, CLI, HTTP API, then every tool end to end
```

## License

MIT. The package bundles open-source libraries under their own licences, listed in [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md).
