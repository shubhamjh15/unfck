# Review of the Dec 2026 growth plan's per-tool copy

Source: `unfck-seo/unfck-tool-seo-changes.json` (762 tools, written 15 Dec 2026). Applied on 16 Dec 2026 through `src/registry/seo.json`, built by `tests/seo-build.test.ts` (run with `BUILD_SEO=1`).

Titles and H1s were taken as written, except where a claim was checked against the tool and found false. Descriptions and opening lines were rebuilt where the plan's templates didn't match the tool.

## Template errors fixed for every affected tool

- **Wrong tool type (81 tools).** The plan picked its "paste your text" / "drop your file" / "enter your values" wording by category, not by how the tool works. File checksum tools got "paste your text", CSV tools got "drop your file", colour and UTM form tools got "paste your text", and so on. The wording now comes from each tool's real kind.
- **"With a worked example below" on every calculator.** Only tools with a recorded example show one. The phrase now appears only where it's true.
- **"Results appear as you type" on tools that need Run.** Live tools say "as you type"; the rest say "Press Run".
- **Short or long descriptions.** The tail is chosen to keep each description within 100 to 158 characters; short clauses borrow the tool's own verified one-line description instead of filler.

## Claims corrected

| Tool | Plan said | Fact checked | Now |
| --- | --- | --- | --- |
| gst-calculator | GST (5% to 28%); 5%, 12%, 18% or 28% | The tool uses India's slabs since the Sep 2025 reform: 5%, 18% and 40% | GST Calculator: Add or Remove GST (5%, 18%, 40%) |
| depreciation-calculator | Straight Line & WDV | Offers straight-line, double-declining and sum-of-years, not a fixed-rate WDV | Straight Line & Declining |
| pregnancy-due-date-calculator | from the last period or conception date | Last period only | Description says last period |
| body-surface-area-calculator | Mosteller and other formulas | Mosteller and Du Bois | Names both |
| audio-speed-changer | with or without changing pitch | Pitch changes with speed (tape-style) | Says so |
| qr-code-reader | from an image or your camera | Images only | Title and copy say image |
| markdown-table-generator, html-table-generator | build a table in a grid | Generates an empty table with set rows and columns | Describes that |
| stopwatch | Full Screen, no ads | No full-screen mode; the site has sponsor slots | Laps, splits, CSV export |
| mp4-to-mp3 | No Limit | Browser memory caps files at about 2 GB | No Sign-up |
| mpg-to-l100km | US & UK MPG | The pair tool converts US mpg | (US MPG) |
| decimal-to-binary, binary-to-decimal | (With Steps) | No steps are shown | Any Size Number (BigInt) |
| tablespoons-to-ml | 1 tbsp = 15 ml | The tool converts US tablespoons, 14.79 ml | 1 US tbsp = 14.79 ml |

All "(1 a = N b)" titles on unit pairs were checked against the conversion engine; the worked numbers in the hand-written opening lines (20 knots = 37 km/h, 150 hp = 111.9 kW, 2,000 kcal = 8,368 kJ and the rest) were checked by hand.

## Plan items not applied, and why

- **www/http fix:** already live. Every www and http URL 301s to https://unfck.site (at most two hops); Search Console still lists old www URLs until Google recrawls.
- **Compress image to 50 KB and 100 KB pages:** not built. compress-image-to-size already targets those searches with a full guide; near-identical pages would compete with it (the doorway pattern the plan warns against). The plan's own decision was three pages: 20 KB, a signature resizer and a passport photo maker, all built.
- **Salary to hourly and annual income pages:** not built as new pages. salary-calculator already converts between hourly, daily, weekly, monthly and yearly pay; the searches are now targeted there through its keywords.
- **Merging look-alike unit pairs:** not done. cm-to-inches and inches-to-cm answer different searches and both rank; merging risks losing what they have.
- **Background remover:** IMG.LY's library is AGPL-3.0. Shipping it would require releasing UNFCK's source under the AGPL or buying IMG.LY's commercial licence. Owner's decision.
- **Rollout in batches:** the plan suggested shipping the 62 do-first pages first. All pages were changed together, at the owner's request to apply everything; compare the do-first pages' clicks in Search Console after 2 to 3 weeks.
