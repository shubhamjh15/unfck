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
| 3 | PDF file tools (44) | scripted pass done 2026-12-13 (toolaudit: axe, labels, names, targets, overflow, console under CSP at 1440 + 390): clean |
| 4 | Image tools (76) | scripted pass done 2026-12-13: clean |
| 5 | Video (27) + audio (33) | scripted pass done 2026-12-13: clean (recorder button contrast fixed) |
| 6 | Documents, data, files (82) | scripted pass done 2026-12-13: clean |
| 7 | Text + developer (171) | scripted pass done 2026-12-13: clean (reading/speaking-time unit contrast fixed) |
| 8 | Calculators, units, math, datetime (192) | scripted pass done 2026-12-13: clean |
| 9 | Generators, security, web, colour, productivity (126) | scripted pass done 2026-12-13: clean (Pomodoro, Metronome labels fixed) |

## Resolved
- **HEIC under CSP (2026-12-12).** The decoder runs in the same-origin helper `/vendor/heic/` with its own narrow CSP; every page keeps the strict policy. Verified on the live site against a real HEIC photo.
- **Layout.** The owner chose the V1 app layout (sidebar, dashboard, home hero), so it was restored with the V2 fixes kept.

- **Third-party badge requests (2026-12-13).** The "Listed on" strip loaded badge images from five outside domains on every page; one host hung, stalling page loads and sending each visitor's IP to it. The badges are now self-hosted in `public/listed/` and lazy-loaded; links still point to each listing.
- **Unnamed file inputs (2026-12-13).** The hidden file inputs behind drop zones had no accessible name; they now say "Choose a file" / "Choose files" / "Open a text file".
- **Empty table headers (2026-12-13).** About 28 guide tables had a blank first header cell; the renderer now gives it a screen-reader label.

- **Studio settings sheet invisible on phones (2026-12-13).** Below 860px the inspector becomes a bottom sheet, but as an absolutely positioned grid item it stayed boxed in its zero-width grid column, so the settings panel never appeared on phones in any studio. Fixed (`grid-column: auto`), and the closed sheet is now `visibility: hidden` so it leaves the tab order. Verified in all 9 studios at 390px.
- **Blank "Tools" button on phones (2026-12-13).** Its only content was a label hidden below 720px; it now shows the four-square mark at every size.
- **Keyboard-unreachable lists (2026-12-13).** Meme text layers and PDF Organizer file rows were clickable `<li>`s; they are now buttons.
- **Custom-tool findings (2026-12-13).** Studio status-bar contrast, invoice logo placeholder, Code to Image "Unfck Night" red (4.02 to 4.82:1), colour swatches and range sliders now 24px targets, Keyboard Tester board focusable, unnamed Meme "Add image" on phones.

- **Root UI pass on the shared tool templates (2026-12-16).** Fixes that apply to every standard tool:
  - Empty text tools offer "Try an example" from the tool's recorded test input.
  - Empty results explain what will appear instead of leaving a dead box.
  - Prose tools use the reading font; code-font numbers are gone (the text font's tabular figures widened decimal points: "56 . 7").
  - Unit converters' reverse line shows 6 significant figures.
  - Generators list each result with its own copy button.
  - Stats only become the headline when they are the answer; otherwise they're a footnote under the file, text or table.
  - Duplicate stats are removed: the before/after size block and figures repeating the main result.
  - One primary button after a run.
  - Calculator inputs are consistent; no "Required" noise.
  - Panes start compact and grow with content.
  - Colour tools show a swatch; the diff checker doesn't echo the raw diff; "1 words" is now "1 word"; a 99.7% saving no longer shows as "-100%".
  - On phones, inputs come before results and pane headers no longer break apart.
- **Growth plan applied (2026-12-16).** See docs/seo-plan-review.md.

## Search demand (from Search Console)
- About 75% of impressions come from "prime number checker" (average position about 11.6). That page's title, meta, schema and guide are sound; the next lever is tool depth and links to that page.
- Real query phrasings are now on the pages ("Also searched as"). Full per-tool keyword work is waiting on Search Console being connected to OpenSEO (free first-party data); only 173 OpenSEO credits are left.
