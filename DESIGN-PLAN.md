# UNFCK V2 — Design Plan

Status: plan gate for the V2 rebuild (2026-12-12). No V2 UI code is written before this file. Deviations during the build are logged in §15 with a reason.

---

## 1. Business, audience, register, surface modes, the one action

**Business.** unfck.site: 762 free tools (PDF, image, video, audio, text, developer, data, calculators, converters, generators, studios). Every tool runs in the visitor's browser tab; files are never uploaded. There are no accounts, paywalls or daily limits. It is funded by sponsors (none signed yet) and tips.

**Audience.**
- (a) **The task visitor (≈90% of traffic).** They arrive from Google or an AI answer on one tool URL, usually on a phone or a work laptop, with a file or some text in hand and 30 seconds of patience. They want the job done and to leave.
- (b) **The returning power user.** Developers, designers, students and office workers who bookmark the site and want speed: keyboard, recent tools, batch work.
- (c) **The evaluator.** Someone checking whether it's safe: privacy-minded people, IT, journalists, and AI crawlers deciding whether to recommend it.

**Emotional register (3 words):** *capable, fast, trustworthy.* Secondary: a little defiant (the brand name is UNFCK), never cute.

**Surface modes.**
| Page | Mode | Ambition |
|---|---|---|
| Home `/` | Persuade | Full: type, one signature interaction, live proof |
| Tool pages `/tools/[slug]` (762) | **Operate** (workspace) then **Read** (guide) | Chrome recedes; the workspace is the hero; zero choreography to wait through |
| Catalogue `/tools`, categories | Operate (index) | Instant filter, keyboard |
| Compare pages `/compare/*` (new) | Read | Editorial, sourced, dated |
| About / Privacy / Support / Sponsor | Read | Calm |

**The ONE action.** On a tool page: *drop a file or type input → get the result.* On home: *start a tool* (search or drop). Everything else is secondary.

**Success criteria.** A first-time visitor finishes the task without scrolling on desktop (workspace above the fold at 1440×900 and 390×844). The red is never decoration. Lighthouse mobile performance ≥ 90 on tool pages. All 762 tool tests pass in Chromium. Zero empty placeholder content (sponsor slots, blank thumbnails). Someone who saw one page can recognise the brand from any other.

---

## 2. Reference research (techniques only)

| Reference | What it does and why it works | Take | Refuse |
|---|---|---|---|
| **PreFilm** (owner's reference) | Ultra-heavy, ultra-tight grotesk headlines; one red; a hairline grid; a "REC · timecode" status motif that makes the product feel live; input-first hero with a single red CTA | Heavy display at tight tracking, single red, hairline grid, a *live status* motif, input-first hero | Their red-pink gradient band; centring everything; YouTube-specific iconography |
| **Squoosh** (Google) | The tool is the page: a full-bleed before/after slider with live settings, and the size delta in large numerals | Before/after compare as the image-tool default; big delta readout | Its toy-like control styling |
| **Linear / Raycast** | Density without clutter; ⌘K everything; 1px lines instead of boxes; motion that is felt, not watched | Command palette as primary navigation; hairlines over cards; ≤200 ms UI motion | Purple gradients and glass |
| **regex101 / devtools** | Live split panes, a status bar with counts, the output updates as you type | Split-pane text workspace, status bar, live mode | Cramped 12px everywhere |
| **Teenage Engineering** (OP-1 / field site) | Instrument-panel discipline: every control labelled in small caps, numeric readouts, one orange accent, exact grid | Controls as an *instrument panel*: segmented switches, sliders with live numeric readouts, small-caps labels | Toy/retro skeuomorphism |
| **Stripe docs** | Long-form guides that stay readable: measured column, sticky contents, code that looks like code | Read-mode guide column with sticky contents | Gradient hero art |
| **Index-first archetype** (reference-lib: strict column grid, tabular figures, instant filter; "works for many items of equal weight") | Our catalogue *is* an index of 762 equal-weight items | Typographic index catalogue with instant filter and keyboard | Hover-only previews with no touch equivalent |

**What the category over-uses (refuse):** coloured icon tiles per tool (smallpdf, ilovepdf, tinywow), tinted-square icons, cartoon illustrations, ad-stuffed pages, "PRO" upsells, countdown queues, and the generic SaaS dashboard of sidebar, cards and pills. That generic dashboard is exactly what V1 drifted into.

---

## 3. Story spine and scripts

**Spine.** *Setup:* every tool you need, here. *Tension:* other tool sites make you upload your files, wait in queues and pay. *Reveal:* the work happens on your device; the live meter shows 0 B uploaded while you watch. *Resolution:* pick a tool and do it now.

### 3a. Home `/` (Persuade): 5 chapters

1. **Hero: "Do it here."**
   - Purpose: the immediate start.
   - Headline (2 lines, heavy): **Every tool.** / **Zero uploads.**
   - Subline: "762 tools for PDFs, images, video, audio, text and code. They run in this tab, so your files never leave your device."
   - Focal element: one giant command field, "What do you need to do?", which takes typing (instant results, ⌘K style) or a dropped file, whose type is detected to suggest tools.
   - The **LOCAL meter** sits above the headline: `● LOCAL · 0 B UPLOADED`. It's live and real (§8).
   - Transition: the hairline grid continues into chapter 2.
2. **Proof: "Watch the meter."**
   - Purpose: show, don't claim. A real in-page demo: a sample photo (or the visitor's own) is compressed live, inside framed registration marks.
   - Readout: `4.2 MB → 612 KB · −85% · 0 B uploaded`. The meter keeps reading 0 B.
   - Copy: one line. "Open your browser's network tab. Nothing goes out."
   - Signature moment: the registration marks snap to the file and the numerals count to the result.
   - Transition: ground stays dark; the section edge is a full-width hairline.
3. **The index: "Everything, one keystroke away."**
   - Purpose: breadth without clutter. A typographic index of the 19 categories with live counts (tabular numerals), in two columns.
   - Hovering a category, or tapping on mobile, opens an inline list of its top 8 tools with a small live preview of that category's workspace (an SVG thumbnail rendered from real UI, not stock).
   - Ends with "Browse all 762 →".
4. **Why it's free: "No catch, written down."**
   - Purpose: answer the evaluator honestly.
   - Three plain statements, not cards: no accounts, no uploads, funded by sponsors and tips. A link to /privacy.
   - Copy: short paragraphs set in a narrow measure, editorial.
   - Ground inverts to **paper** (`#F3EFEA`), the one light chapter. It reads as a printed statement.
5. **Footer: final beat.** The wordmark at modest size, the main links in one row, "Sponsor UNFCK" and "Buy me a coffee" as plain links, the LOCAL meter again, and the © line. No giant wordmark, no 3-column link farm.

### 3b. Tool page (Operate → Read)
- **Workspace (first viewport).** Breadcrumb, H1 tool name (display, sized for UI at 40–56px, not hero size), a one-line description, then the workspace in a registration-mark frame. There is no sidebar.
- **Result.** It appears in place: metrics in big tabular numerals, preview, and Download as the single red action.
- **Next actions.** A "Continue with" row of 3–4 related tools that accept the output (e.g. after Compress PDF: Merge, Split, PDF to JPG). The file carries over where the input type matches.
- **Guide (Read).** The existing hand-written guide in an editorial column (68ch) with sticky contents. The FAQ is shown as visible Q&A, not an accordion, because the answers are content.
- **Footer.**

### 3c. Catalogue `/tools` and category pages (Operate/index)
A big search field, then a filter row of categories as text toggles with counts, then the index: one row per tool with name, one-line description, input → output formats in a tabular column, and an arrow. Keyboard: ↑↓ to move, ↵ to open. Category pages are the same index pre-filtered, with a 2-sentence intro.

### 3d. Compare pages (Read, new)
`/compare/unfck-vs-smallpdf` and similar. Sourced, dated, neutral tables (uploads, limits, account, price, offline), with "checked on <date>" and links to sources. No disparagement. Built only from facts checked at the time of writing.

---

## 4. Typography system

| Role | Face | Why |
|---|---|---|
| Display + UI headings | **Bricolage Grotesque** (variable, OFL, opsz 12–96, wght 200–800) | A heavy grotesk with ink traps and slightly quirky terminals: carries the PreFilm-grade weight at 800 and tight tracking while having a voice of its own. The optical-size axis lets the same family do 120px heroes and 20px tool titles crisply. New to this workspace (not used in any previous site plan). |
| Text + controls | **Schibsted Grotesk** (variable, OFL, wght 400–900) | Built for a news organisation's dense interfaces: excellent at 13–16px, tabular figures, a sturdy and neutral counterweight to Bricolage. |
| Data / code only | **Fragment Mono** (OFL) | Only inside code editors, JSON/hex/hash outputs and numeric readouts where columns must align. Never as a "techy" costume on labels. |

Banned list respected: no Inter, Space Grotesk, DM Sans, Geist or JetBrains Mono. V1 faces removed: Clash Display, Satoshi, Plex Mono, Permanent Marker (the handwritten marker voice is cut entirely).

**Scale (rem at 16px):**
| Token | Size | Line-height | Tracking | Weight | Use |
|---|---|---|---|---|---|
| `--t-hero` | `clamp(3.25rem, 9.5vw, 9.5rem)` | 0.88 | −0.045em | 800, opsz 96 | Home hero only (≤4 words per line) |
| `--t-display` | `clamp(2.5rem, 5.5vw, 5rem)` | 0.92 | −0.035em | 800 | Home chapter heads, catalogue H1 |
| `--t-title` | `clamp(2rem, 3.4vw, 3.25rem)` | 0.98 | −0.03em | 750 | Tool H1 |
| `--t-h2` | 1.75rem | 1.1 | −0.02em | 700 | Guide H2 |
| `--t-h3` | 1.25rem | 1.25 | −0.01em | 650 | Guide H3, panel titles |
| `--t-body` | 1.0625rem (17px) | 1.6 | 0 | 400 | Guide body, Schibsted |
| `--t-ui` | 0.9375rem (15px) | 1.4 | 0 | 500 | Controls, Schibsted |
| `--t-small` | 0.8125rem (13px) | 1.4 | +0.005em | 500 | Help text |
| `--t-label` | 0.71875rem (11.5px) | 1.2 | +0.09em, uppercase | 650 | Control labels, panel captions |
| `--t-readout` | `clamp(2.25rem, 5vw, 4rem)` | 1 | −0.03em | 800, `tabular-nums` | Result numerals (Bricolage) |

Details: `text-wrap: balance` on headings and `pretty` on body; `font-variant-numeric: tabular-nums` on every figure; curly quotes; `…`. Light-on-dark body gets +0.005em. Font budget: 3 families, 4 files (Bricolage variable, Schibsted variable, Fragment Mono 400), latin subset, ≤ 200 KiB, self-hosted via `next/font/local` with `adjustFontFallback`.

---

## 5. Colour system

One accent, **Signal red**. It is used only for the primary action, the LOCAL dot, the active state and focus. It stays under 5% of pixels per viewport.

| Token | Hex | OKLCH | Role |
|---|---|---|---|
| `--ink-0` | `#0E0D0C` | oklch(16.0% 0.003 68) | Canvas |
| `--ink-1` | `#161513` | oklch(19.6% 0.004 85) | Raised surface (workspace bed) |
| `--ink-2` | `#1E1C1A` | oklch(22.8% 0.005 68) | Fields, wells |
| `--line` | `#2A2724` | oklch(27.5% 0.007 68) | Hairlines, dividers |
| `--line-2` | `#3B3733` | oklch(34.0% 0.009 68) | Strong hairline, control borders |
| `--text` | `#F3EFEA` | oklch(95.4% 0.008 74) | Primary text |
| `--text-2` | `#ABA49C` | oklch(72.2% 0.014 71) | Secondary text |
| `--text-3` | `#857E76` | oklch(59.7% 0.015 71) | Labels, meta (on ink-0/ink-1 only) |
| `--signal` | `#FF4632` | oklch(66.3% 0.224 30) | Accent on dark: dot, active, focus ring, one word |
| `--action` | `#D92A1C` | oklch(57.3% 0.211 30) | Primary button fill (white label) |
| `--paper` | `#F3EFEA` | oklch(95.4% 0.008 74) | Paper chapter, document previews |
| `--paper-ink-2` | `#5B554F` | oklch(45.3% 0.012 68) | Secondary text on paper |
| `--ok` | `#3FB87A` | oklch(70.0% 0.141 157) | Success state only (never decorative) |
| `--warn` | `#E8B33A` | oklch(79.5% 0.145 84) | Warning state only |

**Measured contrast (WCAG):**
- `--text`: 16.96 on ink-0, 15.94 on ink-1, 14.84 on ink-2.
- `--text-2`: 7.88, 7.41 and 6.89 on the same three.
- `--text-3`: 4.85 on ink-0 and 4.56 on ink-1, so it is never used on ink-2 for text (4.24 there).
- `--signal` as text: 5.71 on ink-0, 4.99 on ink-2.
- White on `--action`: 4.89. White on `--signal` is 3.40, so the signal colour is **never** a button fill with white text.
- On paper: ink 16.96 and paper-ink-2 6.42.

Browser surfaces: `::selection` signal at 35% on ink; `caret-color: var(--signal)`; `scrollbar-color: var(--line-2) transparent`; `accent-color: var(--action)`; `color-scheme: dark`; `theme-color #0E0D0C`. Light mode is not in V2 scope (logged as a later option), except the paper chapter and document previews.

Banned: gradients on text, glows, glass, tinted icon tiles, and per-category colours (V1's coloured category icons are removed; categories are distinguished by name and glyph, not hue).

---

## 6. Grid and spacing

- 12 columns. Max content width 1320px; the workspace may go full width to 1600px.
- Outer margins: `clamp(16px, 4vw, 48px)`. Gutter: `clamp(12px, 1.6vw, 24px)`.
- Base unit 4px. Named roles: `--s-1` 4 · `--s-2` 8 · `--s-3` 12 · `--s-4` 16 · `--s-5` 24 · `--s-6` 32 · `--s-7` 48 · `--s-8` 64 · `--s-9` 96 · `--s-10` 128.
- Section padding: home `clamp(96px, 16vh, 200px)`. Tool page guide sections 64–96px. The workspace gets no section padding: it sits under the header with `--s-6`.
- **Hairline grid motif:** a 1px `--line` grid at 96px squares, at 40% opacity, masked to fade at the edges. It appears only on the home hero and proof chapters and behind the workspace frame, never behind reading text.
- **Registration marks:** 14px L-corners in `--line-2` frame the active workspace (the drop target and the result). This is the brand's signature device, borrowed from print production, where crop marks frame the real output. It replaces boxes and borders.
- z-scale: `--z-content 10`, `--z-sticky 30`, `--z-nav 50`, `--z-palette 80`, `--z-toast 90`.

---

## 7. Section layouts, in words

**Top bar (all pages), 56px, sticky.**
- Left: the UNFCK wordmark (custom-set in Bricolage 800 with the red bar mark) and the breadcrumb on tool pages.
- Centre (≥1024px): a search trigger, "Search 762 tools  ⌘K".
- Right: the LOCAL meter `● 0 B UPLOADED` and "All tools".
- No sidebar anywhere. V1's sidebar with 19 coloured categories is deleted; navigation is the palette, the catalogue and "Continue with".
- Absent: avatars, favourites stars in the bar, coffee button.

**Home 1 (Hero).**
- Left-aligned on a 12-column grid, starting at col 1.
- The LOCAL meter as the label line, then the two-line heavy headline (cols 1–10), then the subline (cols 1–6, 18px).
- Then the command field (cols 1–8, 72px tall, ink-2 well with a 1px line-2 border, red caret, placeholder "Compress a PDF, convert HEIC, format JSON…", a ⌘K hint, a file-drop affordance).
- Below it, a row of six text shortcuts (the most-searched tools).
- Focal point: the field. Absent: illustrations, product screenshots, badges.

**Home 2 (Proof).**
- Left: a framed live demo, 60%, inside registration marks.
- Right: a numeric readout stack (before, after, saved %, bytes uploaded) and one line of copy.
- One button: "Try it with your photo".

**Home 3 (Index).**
- A two-column list. Each row: category name (h3, 28px Bricolage), count (tabular, right), a hairline under it.
- Clicking or hovering expands the row to show its 8 top tools as text links and a 320px-wide live mini preview on the right column (desktop only).

**Home 4 (Paper).** A full-bleed paper ground. A 6-column measure with three short statements in Bricolage 32px and body text under each. One link: "Read the privacy page".

**Tool page.**
- Breadcrumb (category ▸ tool). H1, one line of description, and a meta line in label style: `PDF → PDF · Runs in this tab`.
- Then the workspace frame, full content width, whose layout depends on the kind (§7a).
- Then "Continue with" (one row of 4 text links with arrows).
- Then the guide: 2 columns on desktop, a sticky contents rail (cols 1–3) and an article (cols 4–10).
- Then related tools as an index list (not cards).
- Then the footer.

### 7a. Workspace kinds (covering 726 of 762 tools)

| Kind | Count | Layout |
|---|---|---|
| **file** (Bench) | 208 | Before input: a full-width drop bed inside registration marks. Centre text "Drop PDFs here" (Bricolage 28px) with "or choose files" (button) and "paste ⌘V". Formats in label style below. After input: a **queue** on the left (file rows: name, size, pages/dimensions, remove) and an **instrument panel** on the right (settings as segmented controls and sliders with numeric readouts, grouped under small-caps labels). A primary red "Compress 3 files" button at the bottom of the panel. After run: the **result row** replaces the queue: per file before → after sizes in tabular numerals with a −% delta (big readout for a single file), and preview: image compare slider (images), page thumbnails (PDF), waveform (audio), poster (video). Actions: Download (red), Download all as ZIP, Start over (text). |
| **text** (Split) | 292 | Two panes side by side (stacked on mobile): Input (left, with paste and clear) and Output (right, read-only, copy and download). A status bar under each pane (chars, words, lines, bytes; Fragment Mono 12px). Options sit as a slim instrument row above the panes. Live tools update as you type; others have a red Run button in the row. Code and data in Fragment Mono, prose in Schibsted. |
| **form** (Readout) | 183 | Left (5 cols): input fields as large numeric fields with unit suffixes and steppers, labelled in small caps. Right (7 cols): the **readout**, the main result in `--t-readout` with its unit, then secondary results as a definition list, then the formula in Fragment Mono and a "how it was worked out" line. Converters add a swap control and a live reference table. |
| **generate** (Press) | 43 | Controls left (instrument panel), live preview right on a checkerboard or paper bed inside registration marks, and an export bar (format segmented control, size, red Download). |
| **custom / studio** | 34 | Each keeps its bespoke interaction and adopts V2 tokens, type, controls and chrome. Studios get a full-viewport app frame with the V2 toolbar. |

**States everywhere:** empty, dragging-over (marks contract and the bed lightens one step), processing (a determinate progress bar in signal red with the step label "Rendering page 3 of 12…" and a Cancel control), success, error (inline, says the problem and the fix, with Try again), and disabled.

---

## 8. Signature concept (replaces "3D concept")

**There is no 3D in V2.** A WebGL object would have no narrative job on a utility site and would cost performance on 762 pages. The signatures are:

1. **The LOCAL meter.** A live readout in the top bar: `● LOCAL · 0 B UPLOADED`. It is real, not decorative. A tiny client module instruments `fetch`, `XMLHttpRequest` and `navigator.sendBeacon` and sums the body bytes of any request that sends data from the page. Analytics, if present, is the only expected sender; the meter's tooltip says exactly what it counts and links to the privacy page. The dot pulses once (scale 1 → 1.35 → 1, 600 ms) when a tool starts processing, showing that the work is happening locally. This is the brand's version of PreFilm's "REC · timecode": it states the core promise as an instrument reading, not a claim.
2. **Registration marks.** The L-corner crop marks frame anything that is "your output". They animate in when a file lands: from 24px outside the bed to their resting spot, 360 ms, `--ease-out`.
3. **Numeral readouts.** Results speak in big tabular Bricolage numerals that count up from the before value to the after value (600 ms, ease-out). This is the moment of value, so it gets the motion budget.
4. **Generated imagery:** only OG cards. Every page gets a designed 1200×630 OG image rendered at build time from the design system (tool name in Bricolage, category, formats, registration marks, the LOCAL dot). No stock, no AI faces, no illustrations.

---

## 9. Scroll effects

None pinned, none scrubbed, no smooth-scroll library: this is an Operate site, and native scroll keeps anchors, keyboard and find-in-page working.
- Home 2 (Proof): the readout counts when 50% in view (once).
- Home 3 (Index): rows reveal by opacity 0 → 1 with 40 ms stagger, once, CSS `animation-timeline: view()` with a fallback of visible.
- Tool pages: none. The guide contents rail highlights the current section (IntersectionObserver).

---

## 10. Animation inventory

| Element | Trigger | Property | From → to | Duration | Easing | Stagger |
|---|---|---|---|---|---|---|
| Hero headline lines | page load | opacity, translateY | 0, 24px → 1, 0 | 700 ms | `cubic-bezier(.16,1,.3,1)` | 90 ms per line |
| Command field | page load (after the headline) | opacity | 0 → 1 | 400 ms | ease-out | — |
| LOCAL dot | tool run start | scale | 1 → 1.35 → 1 | 600 ms | ease-in-out | — |
| Registration marks | file lands / result | translate (per corner) | ±24px → 0 | 360 ms | `--ease-out` | 30 ms |
| Readout numerals | result shown / in view | text value count | before → after | 600 ms | ease-out | — |
| Delta badge | after the count | opacity | 0 → 1 | 200 ms | ease-out | — |
| Result panel | run complete | opacity, translateY | 0, 8px → 1, 0 | 240 ms | ease-out | — |
| Progress bar | processing | scaleX | 0 → p | continuous | linear | — |
| Command palette | ⌘K | opacity, scale | 0, 0.98 → 1, 1 | 160 ms in / 100 ms out | ease-out | — |
| Index rows | in view | opacity | 0 → 1 | 300 ms | ease-out | 40 ms |
| Category row expand (home) | hover/click | grid-template-rows | 0fr → 1fr | 280 ms | `--ease-out` | — |
| Toast | copy/download | opacity, translateY | 0, 8px → 1 | 180 ms in / 120 ms out | ease-out | — |

Rules: only transform, opacity and clip-path (plus the grid-rows trick); content is visible by default; motion never delays the workspace.

---

## 11. Micro-interactions

- **Text link:** underline at `text-underline-offset .2em`, 1px, `--line-2`; on hover it becomes `--text` and draws from the left (`background-size` 0 → 100%, 240 ms). Focus-visible matches hover plus a 2px signal outline offset 2px.
- **Primary button** (red, one per view): rest `--action`. Hover: one step brighter (`#E5301F`) and the label arrow moves 3px right (the box itself never moves). Active: translateY 1px and darker. Focus-visible: a 2px `--text` outline offset 2px. Disabled: ink-2 fill with text-3 label. Loading: the label becomes "Working…" with a determinate bar along the bottom edge.
- **Secondary button:** transparent with a 1px line-2 border; hover → border `--text-2`, fill ink-1.
- **Segmented control:** a sliding indicator (transform) under the active option, 200 ms; arrow keys move between options.
- **Slider:** a 2px track, a 14px thumb in `--text`, the filled part in `--signal`; the numeric readout sits right of the label and updates live; the value can be typed by clicking the readout.
- **Drop bed:** on dragenter the marks contract 6px and the bed lightens to ink-2; on drop the marks snap and the file row slides in.
- **Index row:** on hover the arrow translates 4px and the name turns `--text` (from text-2); the row background stays put.
- **Copy:** the button label turns to "Copied" with a check for 1.2 s.
- **Cursor:** native. No custom cursor.
- **Touch:** 44px minimum targets, `touch-action: manipulation`.

## 12. Page transitions
Native navigation, plus the View Transitions API (`@view-transition { navigation: auto }`) with a 160 ms cross-fade of the main region. The top bar is persistent (named transition). No curtains.

## 13. Mobile adaptations
- **Top bar:** the wordmark, a search icon (opens the palette) and the LOCAL dot (the meter text collapses to the dot plus "0 B").
- **Home hero:** the headline at clamp minimum (52px), with each line set to fit 390px without breaking a word. The command field goes full width and the six shortcuts become two rows of a horizontal scroll strip.
- **Home proof:** the demo stacks above the readout.
- **Home index:** one column; rows expand on tap; no previews.
- **Tool workspaces:**
  - file: the panel moves under the queue as a collapsible "Settings" block that stays open by default, and the red action becomes a sticky bottom bar with safe-area padding.
  - text: the panes stack, with a sticky Input/Output switch.
  - form: the readout comes first (sticky, compact) and the inputs follow.
- **Guide:** the contents rail becomes a "Contents" disclosure at the top of the guide.

## 14. Reduced motion
`prefers-reduced-motion: reduce` means:
- headline and row reveals are instant
- readouts show the final value without counting
- the marks appear in place
- the LOCAL pulse becomes a 150 ms colour flash
- the palette and toasts cross-fade at 120 ms
- view transitions are off

All state changes stay visible.

---

## 15. Build phases and gates

0. **Foundations:** fonts, tokens (`src/app/v2/tokens.css`), Radix primitives (dialog, popover, slider, select, tabs, toggle-group, tooltip) wrapped as UNFCK components, a monoline icon set (1.5px stroke on a 20px grid, drawn for the 19 categories and the controls), the registration-mark component and the LOCAL meter module.
1. **Shell:** top bar, command palette (rebuilt), footer and the 404. Remove the sidebar and the sponsor rail.
2. **Tool page template and the five workspace kinds**, with every state. Verify with the existing browser suite (all 762 tools must still pass).
3. **Home, catalogue, category pages, about, privacy, support, sponsor page, compare pages.**
4. **34 custom tools and 9 studios:** restyle onto V2.
5. **OG image generator** for all pages.
6. **Hardening:**
   - full tool suite in Chromium
   - screenshots at 390/768/1024/1440 of home, catalogue, and 2 tools per kind plus every studio
   - Lighthouse
   - axe a11y
   - console clean
   - a strict self-review against the H2/H3/§3 anti-slop list, logged in `docs/critique-log.md`
   - the owner's standing instruction is no sub-agents, so the review is a strict self-critique and the score is recorded as unverified (capped per the skill)
7. **Launch:** one commit series, one deploy, push, IndexNow, and the V2 changelog on /about.

**Deviation log:**
- 3D omitted (see §8).
- Three font families instead of two: the mono is required for genuine code and data panes.
- The independent critic is replaced by self-review per the owner's no-sub-agent rule.
- Home index rows open on click or keyboard only, not hover, so the two-column list never shifts under a moving pointer. The per-category live mini previews were cut: they added weight without helping anyone choose.
- Home index rows have no scroll-linked reveal. A view-timeline fade hid rows in full-page captures and in find-in-page, and opacity reveals add nothing on an index.
- File tools with 2 to 5 long choices show them as a radio list in the panel instead of a select, so no option label gets truncated.
- Compare pages (§3d) are deferred. They need competitor facts checked on the day of publishing, with sources. They are not shipped in the V2 launch.
- Page wrappers use the 1600px width (`--maxw-wide`) so content aligns with the top bar. Reading measures are capped by their own column widths.

---

## 16. V3 refinement: from "styled" to "built" (2026-12-17)

**Why.** The owner's verdict on V2 after launch: the tools still read as AI-made and the buy-me-a-coffee buttons dominate. Audit of the live UI (shots at 1440 and 390) found the cause is decoration, not structure. The grid, the workspaces and the guides work; the ornaments on top of them are what read as generated.

**Found and removed** (each one a "removal test" failure: it carries no information):
1. Two red Buy-me-a-coffee buttons on every page (sidebar and top bar), louder than the tool's own primary action.
2. A coloured icon tile per category in the sidebar (the category cliché §2 refuses).
3. Registration-mark brackets around drop zones, results and studios (`Marks`).
4. A red dot plus an uppercase letter-spaced kicker under every title, and uppercase letter-spaced labels on every panel.
5. Red on every on-state (switches, slider fill, segmented dot, radio dot), so red stopped meaning "do it".
6. Tool titles at weight 800 with -0.035em tracking: shouted, and tracked tighter than the text face allows.
7. Dashboard: six placeholder "YOUR LOGO / Claim slot" cards, a paper tip-jar card and a script "Kept free by", taking the space where tools should be.
8. Home: a torn-paper search field with an "OPEN" stamp, and a "$0.00 spent · 0 accounts" stat strip.
9. "Continue with" as four equal cards with big bold titles.

**References (technique only).**
- **Vercel Geist:** a neutral grey ramp, 1px borders, an 8px radius and one control height. On-states are neutral; colour is reserved for the action and for status.
- **Linear:** the sidebar is monochrome icons and text, the active row a quiet filled pill; density without boxes.
- **Raycast:** the command bar is the hero of search. It's a plain field with a keyboard hint, not a prop.
- **Squoosh:** the tool is the page.

All of this is built on the Radix primitives already in the project (Dialog, Popover, Select, Slider, Tabs, ToggleGroup, Tooltip), restyled to one token set.

**System rules.**
- **Red (`--action`) appears only on:**
  - the primary action button;
  - the focus ring and selection;
  - live progress;
  - the logo's F bar and the home dot-matrix.
- **Controls:** on-states use `--text` (bone) on ink. Switch on = bone track with an ink knob, slider fill = bone, segmented on = raised ink-3 with no dot, radio = bone dot.
- **Labels:** sentence case at 13px/500 `--text-2`. Uppercase letter-spaced labels are allowed only for tabular column heads.
- **Tool title:** the text face at 650, clamp(1.75rem, 2.4vw, 2.5rem), -0.02em. The display face is kept for the home hero and the wordmark.
- **The privacy line under the title** is a quiet chip: lock icon plus "Runs on your device · nothing uploaded", in sentence case.
- **Surfaces:**
  - workspace panels are ink-1 with a 1px `--line` border and a 10px radius;
  - the drop zone has a 1.5px dashed `--line-2` border, which turns bone, then red, while a file is over it;
  - nothing gets corner marks.
- **Sidebar:**
  - 16px monochrome icons in `--text-3`, which turn `--text` when active or hovered;
  - active row: ink-2 fill;
  - counts in `--text-3` tabular numerals;
  - no tiles.
- **Support:**
  - one quiet sidebar row ("Support UNFCK", coffee icon, the same style as the other rows);
  - the top-bar button is removed;
  - the dashboard gets one slim sponsor line instead of the slot wall.
- **Continue with:** a two-column list of rows (name, one line, arrow) with hairline dividers.

**Kept on purpose:** the dark ink palette, the logo, the dot-matrix "UNFCKED" hero (the owner restored it in V2.1), the command palette, every workspace layout, and the guides.

**Verification:** all 782 tool tests and the 203 studio checks must pass. Check desktop and mobile screenshots of home, dashboard, a category page and each workspace kind (text, text2, file, form, generate, studio). axe must report 0 serious issues.
