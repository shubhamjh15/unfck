# UNFCK V2: full UX audit and fix plan

Started 2026-12-12 after the owner reported broken, confusing studios (PDF Editor eraser, no hover labels).
Rule: no batch is "done" until a person-style pass has been completed in a real browser **under the production headers (CSP)**, every finding is fixed, and the fix has been re-checked.

## Root causes found so far
1. **Hover labels never showed in studios.** They were CSS `::after` labels inside a scrolling toolbar, which clips them. Fixed with one site-wide `TipLayer` (a fixed layer that labels every `data-tip` and icon-only button, with keyboard shortcut chips).
2. **The PDF Editor eraser looked broken.** It only removes things you added, and it said nothing when you rubbed over the PDF's own content. Fixed: a clear message now points to Whiteout (W) and Redact (B). Tool labels say what each one does, and Whiteout has its own icon instead of the rectangle's.
3. **HEIC decoding fails on the live site.** The libheif decoder needs `unsafe-eval`, and the site's CSP forbids it. Local tests missed this because the local server didn't send the CSP. The local server now applies the production headers. **The CSP change needs the owner's decision** (see below).
4. **A test gap.** Automated tests check outputs (file signatures, page counts) but not usability. From now on each batch also gets the scripted hover-and-label pass (`scripts/studioaudit.tmp.mjs`) and a manual walkthrough of its main tasks.

## Per-tool checklist
- Every control has a visible label on hover or focus, and every icon-only button has an accessible name.
- First-run guidance: what to do first is obvious without reading the guide.
- The main task works end to end with a real file. Rerun, undo/redo, export.
- Errors say the problem and the fix. Nothing fails silently (like the eraser did).
- Keyboard: every action is reachable, shortcuts are shown in the labels, Escape cancels.
- Mobile (390px): usable, no clipped controls, targets at least 44px.
- No console errors under the production CSP.

## Batches
| # | Scope | Status |
|---|---|---|
| 1 | 9 studios (PDF Editor, PDF Organizer, Photo Editor, Screenshot, Meme, Code to Image, Invoice, Audio Editor, Whiteboard) | done 2026-12-12: labels on every icon, help sheet, verified tips, eraser guidance; 203/203 e2e under CSP; deployed |
| 2 | 21 custom live tools (device tests, timers, typing, recorder, tuner, colour studio, signature, image compare) | first pass done 2026-12-12: all load clean under CSP; Metronome names, Color Studio contrast fixed; deeper feature review next |
| 3 | PDF file tools (44) | queued |
| 4 | Image tools (76) | queued |
| 5 | Video (27) + audio (33) | queued |
| 6 | Documents, data, files (82) | queued |
| 7 | Text + developer (171) | queued |
| 8 | Calculators, units, math, datetime (192) | queued |
| 9 | Generators, security, web, colour, productivity (126) | queued |

## Open decision for the owner
- **HEIC under CSP.** The options are (a) add `'unsafe-eval'` to `script-src`, which is simple but loosens the policy for every page; (b) serve the HEIC decoder from a separate sandboxed page with its own narrower policy; or (c) find a decoder that doesn't need eval. Until one is chosen, HEIC tools fail on the live site.
