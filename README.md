<div align="center">

<img src="docs/readme/hero.svg" alt="UNFCK. Free online tools. 782 of them. They run in your browser." width="100%">

<br>

[![Open unfck.site](https://img.shields.io/badge/open-unfck.site-ff4632?style=for-the-badge&labelColor=0e0d0c)](https://unfck.site)
[![npm](https://img.shields.io/npm/v/unfck-tools?style=for-the-badge&label=unfck-tools&color=efe6d8&labelColor=0e0d0c)](https://www.npmjs.com/package/unfck-tools)
[![MIT SDK](https://img.shields.io/badge/sdk-MIT-efe6d8?style=for-the-badge&labelColor=0e0d0c)](packages/sdk/LICENSE)

**[Use it online](https://unfck.site)** &nbsp;·&nbsp; **[Developers](https://unfck.site/developers)** &nbsp;·&nbsp; **[SDK](#use-it-from-code)** &nbsp;·&nbsp; **[Run it locally](#run-it-locally)** &nbsp;·&nbsp; **[Support](#keep-it-free)**

</div>

<br>

## What this is

[unfck.site](https://unfck.site) is a pile of free tools for the small jobs that eat your afternoon: merge a PDF, squeeze an image under 20 KB, format JSON, trim a video, work out an EMI.

- **It runs in your browser tab.** Your files are not uploaded anywhere. There is no application server, no database and no upload endpoint.
- **No account, no paywall, no watermark.**
- **782 tools** across 19 shelves, each with a plain-English page on how it works and what it can't do.
- **Public source and an MIT-licensed SDK.** This repository contains the website. The [SDK](packages/sdk/LICENSE) is available on npm as [`unfck-tools`](#use-it-from-code). See the [licence details](#licence) before reusing other files.

<br>

## Check a conversion before using your own files

[Four reproducible file checks](docs/file-conversion-checks.md) cover lost leading zeros, duplicate spreadsheet rows, mixed PDF sizes and a ZIP larger than its inputs. The sample files, expected results and a small Python verification script are included.

## Test WCAG contrast rounding

For a design-system regression test, try [two colours that both display 4.50:1](https://unfck.site/research/contrast-rounding) but give different WCAG results. The [Node.js scan](public/research/contrast/scan.mjs) and [independent Python check](public/research/contrast/verify.py) reproduce 100,719 threshold cases without dependencies.

### A four-case test for light and dark backgrounds

Increase the blue channel from 119 to 120. Both displayed ratios stay the same to two decimals, and both decisions change. The two columns test different WCAG criteria.

| Text colour | White background · AA large text, 3:1 | Black background · AAA normal text, 7:1 |
| --- | --- | --- |
| `#769f77` | 3.001738 · pass | 6.995947 · fail |
| `#769f78` | 2.999666 · fail | 7.000778 · pass |

Run the [four checks](docs/contrast-neighbours.mjs) with Node.js 20 or later. Add `--scan` to try every single-channel step across 8-bit sRGB. The [Python 3.10+ cross-check](docs/contrast-neighbours.py) uses the published CSV instead. Neither script needs dependencies or network access.

```sh
node docs/contrast-neighbours.mjs
node docs/contrast-neighbours.mjs --scan
python docs/contrast-neighbours.py
```

Of 50,135,040 distinct steps, 28,849 cross a 3, 4.5 or 7 threshold on white or black without changing the corresponding two-decimal readout. Of those, 4,274 do so on both backgrounds. Each step changes one channel by one and is counted once regardless of direction. These counts describe opaque colours on two solid backgrounds. AI assisted with the analysis and code.

## The shelves

<div align="center">
<img src="docs/readme/shelves.svg" alt="782 tools across 19 shelves. Text tools are the biggest shelf with 88." width="760">
</div>

<sub>Click a shelf to open it.</sub>

<details>
<summary><b>Text Tools</b> &nbsp;<sub>88 tools</sub></summary>

Count, clean, convert case, sort, dedupe, extract and transform text.

Start with: [word-counter](https://unfck.site/tools/word-counter) · [character-counter](https://unfck.site/tools/character-counter) · [case-converter](https://unfck.site/tools/case-converter) · [font-generator](https://unfck.site/tools/font-generator) · [remove-duplicate-lines](https://unfck.site/tools/remove-duplicate-lines) · [find-and-replace](https://unfck.site/tools/find-and-replace)

→ [All text tools on unfck.site](https://unfck.site/categories/text)

</details>

<details>
<summary><b>Developer Tools</b> &nbsp;<sub>84 tools</sub></summary>

Format, validate, minify and convert JSON, YAML, XML, SQL, CSS, JS, JWTs and more.

Start with: [json-formatter](https://unfck.site/tools/json-formatter) · [base64-encoder](https://unfck.site/tools/base64-encoder) · [jwt-decoder](https://unfck.site/tools/jwt-decoder) · [regex-tester](https://unfck.site/tools/regex-tester) · [url-encoder](https://unfck.site/tools/url-encoder) · [uuid-generator](https://unfck.site/tools/uuid-generator)

→ [All developer tools on unfck.site](https://unfck.site/categories/developer)

</details>

<details>
<summary><b>Image Tools</b> &nbsp;<sub>81 tools</sub></summary>

Convert, compress, resize, crop and edit JPG, PNG, WebP, AVIF, GIF and more.

Start with: [image-compressor](https://unfck.site/tools/image-compressor) · [image-resizer](https://unfck.site/tools/image-resizer) · [compress-image-to-20kb](https://unfck.site/tools/compress-image-to-20kb) · [remove-background](https://unfck.site/tools/remove-background) · [passport-photo-maker](https://unfck.site/tools/passport-photo-maker) · [heic-to-jpg](https://unfck.site/tools/heic-to-jpg)

→ [All image tools on unfck.site](https://unfck.site/categories/image)

</details>

<details>
<summary><b>Unit Converters</b> &nbsp;<sub>66 tools</sub></summary>

Length, weight, temperature, area, volume, speed, data, time and cooking units.

Start with: [length-converter](https://unfck.site/tools/length-converter) · [cm-to-inches](https://unfck.site/tools/cm-to-inches) · [kg-to-lbs](https://unfck.site/tools/kg-to-lbs) · [celsius-to-fahrenheit](https://unfck.site/tools/celsius-to-fahrenheit) · [sqm-to-sqft](https://unfck.site/tools/sqm-to-sqft) · [feet-to-meters](https://unfck.site/tools/feet-to-meters)

→ [All unit converters on unfck.site](https://unfck.site/categories/units)

</details>

<details>
<summary><b>Math & Education</b> &nbsp;<sub>63 tools</sub></summary>

Statistics, fractions, primes, matrices, geometry, number bases and more.

Start with: [scientific-calculator](https://unfck.site/tools/scientific-calculator) · [fraction-calculator](https://unfck.site/tools/fraction-calculator) · [statistics-calculator](https://unfck.site/tools/statistics-calculator) · [gpa-calculator](https://unfck.site/tools/gpa-calculator) · [prime-checker](https://unfck.site/tools/prime-checker) · [quadratic-equation-solver](https://unfck.site/tools/quadratic-equation-solver)

→ [All math & education on unfck.site](https://unfck.site/categories/math)

</details>

<details>
<summary><b>Calculators</b> &nbsp;<sub>49 tools</sub></summary>

Percentages, discounts, GST/VAT, loans, EMI, interest, salary, ROI, BMI and more.

Start with: [percentage-calculator](https://unfck.site/tools/percentage-calculator) · [emi-calculator](https://unfck.site/tools/emi-calculator) · [gst-calculator](https://unfck.site/tools/gst-calculator) · [sip-calculator](https://unfck.site/tools/sip-calculator) · [bmi-calculator](https://unfck.site/tools/bmi-calculator) · [discount-calculator](https://unfck.site/tools/discount-calculator)

→ [All calculators on unfck.site](https://unfck.site/categories/calculators)

</details>

<details>
<summary><b>Data & Spreadsheets</b> &nbsp;<sub>47 tools</sub></summary>

CSV, TSV, JSON and Excel: convert, view, merge, split, filter, sort and clean.

Start with: [csv-to-json](https://unfck.site/tools/csv-to-json) · [json-to-csv](https://unfck.site/tools/json-to-csv) · [excel-to-csv](https://unfck.site/tools/excel-to-csv) · [csv-viewer](https://unfck.site/tools/csv-viewer) · [csv-merger](https://unfck.site/tools/csv-merger) · [csv-splitter](https://unfck.site/tools/csv-splitter)

→ [All data & spreadsheets on unfck.site](https://unfck.site/categories/data)

</details>

<details>
<summary><b>PDF Tools</b> &nbsp;<sub>44 tools</sub></summary>

Merge, split, compress, rotate, convert and edit PDFs in your browser.

Start with: [merge-pdf](https://unfck.site/tools/merge-pdf) · [compress-pdf](https://unfck.site/tools/compress-pdf) · [jpg-to-pdf](https://unfck.site/tools/jpg-to-pdf) · [pdf-to-jpg](https://unfck.site/tools/pdf-to-jpg) · [split-pdf](https://unfck.site/tools/split-pdf) · [pdf-to-word](https://unfck.site/tools/pdf-to-word)

→ [All pdf tools on unfck.site](https://unfck.site/categories/pdf)

</details>

<details>
<summary><b>Security & Encoding</b> &nbsp;<sub>42 tools</sub></summary>

Hashes, HMAC, bcrypt, Base64, ciphers, password strength and checksums.

Start with: [sha256-hash-generator](https://unfck.site/tools/sha256-hash-generator) · [md5-hash-generator](https://unfck.site/tools/md5-hash-generator) · [hash-generator](https://unfck.site/tools/hash-generator) · [file-hash-generator](https://unfck.site/tools/file-hash-generator) · [checksum-verifier](https://unfck.site/tools/checksum-verifier) · [bcrypt-generator](https://unfck.site/tools/bcrypt-generator)

→ [All security & encoding on unfck.site](https://unfck.site/categories/security)

</details>

<details>
<summary><b>Audio Tools</b> &nbsp;<sub>34 tools</sub></summary>

Convert, trim, merge, normalise and change MP3, WAV, OGG, FLAC, M4A and more.

Start with: [mp4-to-mp3](https://unfck.site/tools/mp4-to-mp3) · [mp3-cutter](https://unfck.site/tools/mp3-cutter) · [audio-converter](https://unfck.site/tools/audio-converter) · [audio-joiner](https://unfck.site/tools/audio-joiner) · [volume-booster](https://unfck.site/tools/volume-booster) · [wav-to-mp3](https://unfck.site/tools/wav-to-mp3)

→ [All audio tools on unfck.site](https://unfck.site/categories/audio)

</details>

<details>
<summary><b>Generators</b> &nbsp;<sub>30 tools</sub></summary>

QR codes, barcodes, passwords, UUIDs, sample data, config files and boilerplate.

Start with: [qr-code-generator](https://unfck.site/tools/qr-code-generator) · [password-generator](https://unfck.site/tools/password-generator) · [barcode-generator](https://unfck.site/tools/barcode-generator) · [wifi-qr-code-generator](https://unfck.site/tools/wifi-qr-code-generator) · [random-number-generator](https://unfck.site/tools/random-number-generator) · [business-plan-template](https://unfck.site/tools/business-plan-template)

→ [All generators on unfck.site](https://unfck.site/categories/generators)

</details>

<details>
<summary><b>Video Tools</b> &nbsp;<sub>27 tools</sub></summary>

Convert, trim, compress, mute and turn videos into GIFs, frames and audio.

Start with: [video-compressor](https://unfck.site/tools/video-compressor) · [mov-to-mp4](https://unfck.site/tools/mov-to-mp4) · [video-trimmer](https://unfck.site/tools/video-trimmer) · [video-to-gif](https://unfck.site/tools/video-to-gif) · [screen-recorder](https://unfck.site/tools/screen-recorder) · [video-to-mp3](https://unfck.site/tools/video-to-mp3)

→ [All video tools on unfck.site](https://unfck.site/categories/video)

</details>

<details>
<summary><b>Web & SEO</b> &nbsp;<sub>26 tools</sub></summary>

Meta tags, Open Graph, robots.txt, sitemaps, schema, UTM links and slugs.

Start with: [seo-analyzer](https://unfck.site/tools/seo-analyzer) · [meta-tag-generator](https://unfck.site/tools/meta-tag-generator) · [robots-txt-generator](https://unfck.site/tools/robots-txt-generator) · [sitemap-xml-generator](https://unfck.site/tools/sitemap-xml-generator) · [schema-markup-generator](https://unfck.site/tools/schema-markup-generator) · [utm-builder](https://unfck.site/tools/utm-builder)

→ [All web & seo on unfck.site](https://unfck.site/categories/web)

</details>

<details>
<summary><b>Color & Design</b> &nbsp;<sub>25 tools</sub></summary>

Convert colours, check contrast, build gradients, shadows and CSS snippets.

Start with: [color-studio](https://unfck.site/tools/color-studio) · [hex-to-rgb](https://unfck.site/tools/hex-to-rgb) · [color-contrast-checker](https://unfck.site/tools/color-contrast-checker) · [color-palette-generator](https://unfck.site/tools/color-palette-generator) · [css-gradient-generator](https://unfck.site/tools/css-gradient-generator) · [color-converter](https://unfck.site/tools/color-converter)

→ [All color & design on unfck.site](https://unfck.site/categories/color)

</details>

<details>
<summary><b>Document Tools</b> &nbsp;<sub>19 tools</sub></summary>

Convert DOCX, Markdown, HTML, RTF, EPUB, XML and plain text.

Start with: [docx-to-pdf](https://unfck.site/tools/docx-to-pdf) · [markdown-to-html](https://unfck.site/tools/markdown-to-html) · [markdown-to-docx](https://unfck.site/tools/markdown-to-docx) · [html-to-markdown](https://unfck.site/tools/html-to-markdown) · [docx-to-markdown](https://unfck.site/tools/docx-to-markdown) · [markdown-to-pdf](https://unfck.site/tools/markdown-to-pdf)

→ [All document tools on unfck.site](https://unfck.site/categories/document)

</details>

<details>
<summary><b>Date & Time</b> &nbsp;<sub>19 tools</sub></summary>

Timestamps, date differences, time zones, calendars, timers and stopwatches.

Start with: [date-calculator](https://unfck.site/tools/date-calculator) · [date-difference-calculator](https://unfck.site/tools/date-difference-calculator) · [age-calculator](https://unfck.site/tools/age-calculator) · [timezone-converter](https://unfck.site/tools/timezone-converter) · [unix-timestamp-converter](https://unfck.site/tools/unix-timestamp-converter) · [military-time-converter](https://unfck.site/tools/military-time-converter)

→ [All date & time on unfck.site](https://unfck.site/categories/datetime)

</details>

<details>
<summary><b>Files & Archives</b> &nbsp;<sub>17 tools</sub></summary>

ZIP, GZIP, checksums, file types, hex viewer, Base64 and batch renaming.

Start with: [zip-files](https://unfck.site/tools/zip-files) · [unzip-files](https://unfck.site/tools/unzip-files) · [file-compressor](https://unfck.site/tools/file-compressor) · [tar-extract](https://unfck.site/tools/tar-extract) · [gzip-compress](https://unfck.site/tools/gzip-compress) · [file-type-identifier](https://unfck.site/tools/file-type-identifier)

→ [All files & archives on unfck.site](https://unfck.site/categories/files)

</details>

<details>
<summary><b>Device & Hardware Tests</b> &nbsp;<sub>11 tools</sub></summary>

Device Tests: Keyboard, Mouse, Mic, Webcam and Screen

Start with: [mic-test](https://unfck.site/tools/mic-test) · [webcam-test](https://unfck.site/tools/webcam-test) · [keyboard-tester](https://unfck.site/tools/keyboard-tester) · [mouse-tester](https://unfck.site/tools/mouse-tester) · [typing-test](https://unfck.site/tools/typing-test) · [dead-pixel-test](https://unfck.site/tools/dead-pixel-test)

→ [All device & hardware tests on unfck.site](https://unfck.site/categories/device)

</details>

<details>
<summary><b>Productivity</b> &nbsp;<sub>10 tools</sub></summary>

Invoices, a private whiteboard, Pomodoro and countdown timers, a stopwatch and everyday helpers, all in your browser.

Start with: [invoice-generator](https://unfck.site/tools/invoice-generator) · [budget-template](https://unfck.site/tools/budget-template) · [pomodoro-timer](https://unfck.site/tools/pomodoro-timer) · [stopwatch](https://unfck.site/tools/stopwatch) · [countdown-timer](https://unfck.site/tools/countdown-timer) · [online-whiteboard](https://unfck.site/tools/online-whiteboard)

→ [All productivity on unfck.site](https://unfck.site/categories/productivity)

</details>

<br>

## Use it from code

The same engine is on npm as **[unfck-tools](https://www.npmjs.com/package/unfck-tools)**: 762 of the tools as functions, a CLI and a small local HTTP server. It runs on your machine, so there is no API key, no signup and no per-call bill.

<div align="center">
<img src="docs/readme/terminal.svg" alt="Terminal: npm install unfck-tools, then unfck merge-pdf and unfck json-formatter, with their real output." width="760">
</div>

```js
import { run } from "unfck-tools";

const { files } = await run("merge-pdf", { files: ["a.pdf", "b.pdf"] });
```

```sh
npx unfck-tools image-compressor photo.jpg --quality 70 -o out/
npx unfck-tools list pdf          # find a tool by words
npx unfck-tools info merge-pdf    # every option for one tool
```

532 tools run directly in Node. The other 230 (image, audio, video, most PDF work, QR codes) need a browser engine and use a local headless Chrome, Edge or Chromium. Full docs: **[unfck.site/developers](https://unfck.site/developers)** and [`packages/sdk/README.md`](packages/sdk/README.md).

<br>

## Run it locally

```sh
git clone https://github.com/shubhamjh15/unfck.git
cd unfck
npm install
npm run dev          # http://localhost:3210
```

| Command | What it does |
| --- | --- |
| `npm run build` | Static export to `out/`, then checks every how-to page |
| `npm run serve` | Serves the built `out/` folder |
| `npm test` | Unit tests: registry, copy, SEO, counting |
| `npm run test:tools` | Runs every tool against sample input in a real browser |
| `npm run test:e2e` | End-to-end checks for the studios |
| `npm run typecheck` | `tsc --noEmit` |

<details>
<summary><b>How the repo is laid out</b></summary>

```
src/
  app/          routes: home, tool pages, shelves, developers, sponsor
  components/   shell, generic tool runners, studios, custom interactive tools
  registry/     every tool as data: one definition drives the page, search, SEO and tests
  processors/   the engines: one lazily-loaded module per engine (pdf, image, media, text...)
  runtime/      the run pipeline, file sniffing, FFmpeg loader
  testing/      in-browser test harness and per-engine cases
packages/sdk/   the unfck-tools npm package (MIT)
scripts/        test runners, asset copy, build helpers
tests/          unit tests
docs/           copy source and audits
```

Next.js (App Router, `output: "export"`), TypeScript, hand-written CSS, and engines that load only when a tool needs them: pdf-lib, PDF.js, FFmpeg (WebAssembly), LAME and more. It is served as plain static files from Cloudflare. More in [ARCHITECTURE.md](ARCHITECTURE.md), [TESTING.md](TESTING.md), [PRIVACY.md](PRIVACY.md) and [LIMITATIONS.md](LIMITATIONS.md).

</details>

<details>
<summary><b>Add a tool</b></summary>

Tools are data. A definition in `src/registry/tools/` (id, name, category, options, accepted formats) powers the page, the sidebar, search, structured data and the tests. Point it at a processor in `src/processors/`, write the page copy, then run `npm test` and `npm run test:tools`. See [ARCHITECTURE.md](ARCHITECTURE.md) for the full walkthrough.

</details>

<details>
<summary><b>Is it really private?</b></summary>

Tools process files inside your browser tab. Nothing in the tool pipeline sends your files to a server, and there is no upload endpoint to send them to. The details, including the few things that do touch the network (the site's own code, and the video engine downloaded from a CDN the first time you use a video tool), are in [PRIVACY.md](PRIVACY.md), and the limits of each tool are in [LIMITATIONS.md](LIMITATIONS.md).

</details>

<br>

## Keep it free

UNFCK has no paywall, and the few labelled ads can be turned off. If it saved you an afternoon, a coffee helps the new tools keep coming.

<div align="center">

<a href="https://buymeacoffee.com/shubham115"><img src="docs/readme/coffee.svg" alt="Buy me a coffee" width="330"></a>

</div>

Want your name on the site? There are sponsor slots: **[unfck.site/sponsor](https://unfck.site/sponsor)**.

<br>

## Licence

The SDK in [`packages/sdk`](packages/sdk) is MIT. The rest of this repository has no licence file, so unless a file says otherwise, all rights are reserved. Read it, learn from it, open issues and pull requests. Ask before reusing it.

<br>

<div align="center">

Built by **[Shubham](https://www.linkedin.com/in/shubham175/)** &nbsp;·&nbsp; [X](https://x.com/shubhamzez) &nbsp;·&nbsp; [unfck.site](https://unfck.site) &nbsp;·&nbsp; hello@unfck.site

</div>
