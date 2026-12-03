# UNFCK — DESIGN PLAN

_Plan gate (H1). Written before any component code on 2026-12-03. Deviations get logged at the bottom with a reason._

---

## 1. Business, audience, register, surface modes, the ONE action

**Business.** UNFCK (unfck.site) is a free, browser-only utility platform: hundreds of PDF, image, text, developer, data, audio, video, calculator and generator tools. No accounts, no paywalls, no uploads. Revenue = voluntary support (Buy Me a Coffee) + clearly labelled sponsor slots on the dashboard.

**Market gap.** The category leader that went viral (a free tools site) proves demand, but its UI is cluttered: sponsor tiles compete with the tool, a yellow drop zone dominates, nine competing calls to action sit above the fold. The rest of the category (iLovePDF-style sites, converters) is ad-soaked and dark-patterned: signup walls, "2 free files a day", countdown downloads, watermarks. UNFCK wins on **clarity**: one search, one tool, one download.

**Audience.** Students (assignments, PDFs, images), developers (JSON, regex, hashes), office workers (DOCX, spreadsheets), creators (audio/video, images). Mostly arriving from X/LinkedIn shares or Google ("compress pdf free no signup"). Desktop 55 / mobile 45. Mood on arrival: mildly annoyed, in a hurry, suspicious of yet another tools site.

**Emotional register (3 adjectives).** Relieved. Defiant. Fast.

**Register: BOLD.** Scale and contrast carry everything. Black ground, warm white type at huge sizes, one acid accent used as the "strike" that cancels bullshit.

**Surface modes.**
| Page | Mode | Ambition |
|---|---|---|
| `/` landing | Persuade | Full: type-led story, custom visuals, a live proof demo |
| `/tools` dashboard | Operate | Calm, dense, zero choreography, instant search |
| `/tools/[category]` | Operate | Same shell as dashboard, filtered |
| `/tools/[slug]` tool page | Operate → Read | Tool first, then how-to/limits/FAQ in Read mode |
| `/about`, `/privacy`, `/terms`, `/support`, `/contact` | Read | Measure and rhythm |

**The ONE visitor action (landing):** open the toolbox (`/tools`), or jump straight into a tool through the hero search. Both are the same action: get to a working tool.

---

## 2. Reference research (techniques only)

Studied `reference-lib/reports/flow-archetypes.md` (893 award sites) plus category products.

| Reference | What it does and why it works | Take | Refuse |
|---|---|---|---|
| Typographic-only archetype (corpus: 12 sites, e.g. statement sites) | Huge type is the image; contrast and rhythm replace imagery; loads instantly | Type as the hero visual; a single statement per viewport | Wall-of-type with no action |
| Index-first list with hover previews (corpus: 12 sites) | A list of rows *is* the navigation; hovering a row previews content | Category index rows with live tool counts and a hover reveal of example tools | Pointer-following images (nothing to preview but names) |
| Linear / Raycast style product pages (adjacent, SaaS) | Product UI shown as the hero proof; keyboard-first | A real search field as hero CTA; ⌘K-style shortcut on dashboard | Glass cards, gradient glows |
| Scroll-scrubbed word reveal (corpus technique) | Manifesto lines read at scroll pace, emotional build | Scrubbed **strike-through** across dark-pattern lines (new twist: the reveal is a cancellation) | Opacity-only word fades |
| The viral free-tools site | Proves "free, local, no signup" sells | Promise wording, sponsor slots, support link | 9 CTAs above fold, sponsor grid beside hero, noisy icons |

**Flow archetype chosen: "Typographic statement + index-first" sectioned landing.** Short (≈5 viewports), native scroll, no smooth-scroll engine, no 3D. Why for THIS story: the product's whole promise is *less bullshit*; a heavy WebGL preloader would contradict it. Speed is the brand. The custom visuals are built from the enemy itself: the dark-pattern UI pieces (signup walls, upgrade modals, countdowns) that UNFCK cancels. Structurally distinct from site 1–6 (all WebGL/pinned chapter stories with Lenis).

---

## 3. Story spine and chapter script

**Spine.** Setup: the internet charges you for trivial things → Tension: the familiar wall of dark patterns → Reveal: here, your device does the work, nothing is sent (proved live) → Resolution: hundreds of tools, one search, free; support it if you like.

### Ch 1 — Hero "The internet, unfcked."
- Purpose: state the promise in 1 s and give the action.
- Emotion: defiance, relief.
- Headline: **THE INTERNET,** / **UNFCKED.** (second word with an acid strike bar that wipes across "F" position — the bar is the logo mark: a censor bar turned into a cross-out)
- Body: "Free tools for PDFs, images, text, code, data, audio and video. No account. No paywall. Your files never leave your device."
- Action: Search field "What do you need to unfck today?" with live results dropdown (real registry) + primary button **Open the toolbox →** + quiet line "or press / to search".
- Signature moment: the **Bullshit Stack** — to the right on desktop, a pile of 4 generic dark-pattern dialogs (built in HTML/CSS, generic, no real brand): "Create an account to download", "Upgrade to Pro · $12/mo", "Your file will be ready in 0:59", "Free plan: 2 files per day". On load they drop in staggered; then the acid bar strikes each one and they fall away, leaving a single clean result card: "merged.pdf · 1.2 MB · Download". Replays on click ("Do it again").
- Transition out: the result card's download arrow points down; next chapter starts on the same black.

### Ch 2 — Tension "You just wanted to merge two PDFs."
- Purpose: name the pain the visitor carries.
- Emotion: recognition → anger → release.
- Layout: one large headline, then 6 lines of dark-pattern copy in display size, left-aligned on the grid:
  "Create an account." / "Verify your email." / "Free plan: 2 files a day." / "Watermark added." / "Wait 60 seconds." / "Upgrade to Pro."
- Signature moment: scroll-scrubbed **strike-through**: each line gets an acid bar drawn across it (scaleX 0→1) as it crosses the reading line; the line text drops to 35% opacity once struck.
- End line (not struck, accent word): "**None of that here.**"
- Transition: hard cut to Ch 3.

### Ch 3 — Reveal "Your device does the work."
- Purpose: prove the privacy claim instead of asserting it.
- Emotion: trust, surprise.
- Layout: left: headline + 2 sentences. Right: **the Proof Box** — a live drop zone. Drop any image → converted to WebP in the browser → shows original size, new size, time, and **"Bytes sent to a server: 0"**, measured with `PerformanceObserver` (resource entries started during processing; transferSize summed). Download button gives the real file.
- Below, a 1-line flow: Pick a tool → Add a file → Get it back. (PRD 2.6 How it works, compressed to one honest line.)
- Signature moment: the live counter is real, not decorative.

### Ch 4 — The toolbox index "N tools. One search away."
- Purpose: show breadth; route to categories.
- Layout: full-width index list. Each row: category name in large type, real count at right (tabular). Hover/focus: row inverts to warm-white ground, and a line of 4 example tool names slides in under the name. Click → `/tools/c/[category]`.
- Counts come from the registry, never hand-typed.
- Followed by "Popular right now" — no, refused: popularity is curated, so the list is labelled **"Most needed"** and links 10 tools (curated list per PRD 2.3).

### Ch 5 — Resolution "Free. Kept alive by people like you."
- Purpose: final CTA + support.
- Layout: giant line **OPEN THE TOOLBOX** as a link (the whole line is the button), arrow that slides on hover. Below: small paragraph on why it's free + "Buy me a coffee" secondary.
- Footer: one row: wordmark small, links (All tools, Categories, About, Privacy, Terms, Contact, Support), © 2026 UNFCK. No giant wordmark.

---

## 4. Typography

| Role | Face | Why |
|---|---|---|
| Display + headings | **Bricolage Grotesque** variable (Google Fonts, OFL; axes opsz 12–96, wght 200–800, wdth 75–100) | A grotesk with ink traps and slightly wonky, hand-cut details at display opsz. Reads loud and human, not corporate; condensed width (wdth 75) lets huge headlines fit. Not used in any previous site. |
| Text, UI, dashboard | **Hanken Grotesk** variable (Google Fonts, OFL; wght 100–900) | Neutral, compact, excellent at 13–16px in dense lists; tabular figures for sizes and counts. |
| Code / data output only | `ui-monospace, SFMono-Regular, Consolas, monospace` | Only inside code editors and hashes (real code/data), never as costume. |

Self-hosted via `@fontsource-variable/*` (latin subset only). Budget: 2 families, 2 files, ≈ 110 KiB.

**Scale**
| Token | Size | LH | Tracking | Weight / axes |
|---|---|---|---|---|
| `--t-mega` (hero, final CTA) | `clamp(3.5rem, 11vw, 12.5rem)` | 0.86 | -0.045em | 800, wdth 75, opsz 96 |
| `--t-xl` (chapter headlines) | `clamp(2.5rem, 6.4vw, 6.5rem)` | 0.92 | -0.035em | 750, wdth 80 |
| `--t-strike` (Ch2 lines, index rows) | `clamp(2rem, 5vw, 4.75rem)` | 1.0 | -0.03em | 700, wdth 85 |
| `--t-h2` (app/page titles) | `clamp(1.75rem, 3vw, 2.75rem)` | 1.05 | -0.02em | 700 |
| `--t-h3` (tool card name) | 1rem/16px | 1.3 | -0.005em | 600 |
| `--t-body` | 1.0625rem/17px (landing 18px) | 1.55 | +0.005em (light on dark) | 400 |
| `--t-small` | 0.875rem | 1.45 | 0 | 450 |
| `--t-label` | 0.75rem | 1.3 | +0.08em uppercase | 600 |

Features: `font-variant-numeric: tabular-nums` on counts/sizes; `text-wrap: balance` on headings, `pretty` on body; curly quotes; `…`.

---

## 5. Colour system

| Token | Hex | OKLCH | Role | Contrast |
|---|---|---|---|---|
| `--ink` | `#0C0C0B` | oklch(0.155 0.002 106) | canvas (not pure black) | — |
| `--ink-2` | `#151513` | oklch(0.19 0.003 106) | raised surface (inputs, cards, dropdown) | — |
| `--ink-3` | `#1F1F1C` | oklch(0.235 0.004 106) | hover surface / pressed | — |
| `--line` | `#2C2C28` | oklch(0.29 0.006 106) | hairlines, borders | decorative |
| `--bone` | `#F1EEE6` | oklch(0.951 0.011 90) | primary text | 17.0:1 on ink |
| `--bone-2` | `#A7A398` | oklch(0.71 0.015 90) | secondary text | 7.7:1 on ink |
| `--bone-3` | `#7A776E` | oklch(0.56 0.013 90) | tertiary (placeholders, meta) | 4.5:1 on ink |
| `--acid` | `#D4FF3A` | oklch(0.94 0.2 122) | THE accent: strike bars, primary button fill, focus ring, selection, one word | ink on acid 16.4:1 |
| `--danger` | `#FF6B5A` | oklch(0.71 0.17 29) | error text only | 7.0:1 on ink |

Acid stays < 5% of pixels on any landing viewport (the strike bars and one CTA). Dashboard: acid only on primary buttons, focus, the active category marker.
Browser surfaces: `::selection` acid on ink; `caret-color: var(--acid)`; `scrollbar-color: var(--line) var(--ink)`; `color-scheme: dark`; `<meta name="theme-color" content="#0C0C0B">`; `accent-color: var(--acid)`.

---

## 6. Grid and spacing

- 12 columns; gutter `clamp(16px, 2vw, 28px)`; outer margin `clamp(20px, 4vw, 64px)`; max content width 1440px.
- Breakpoints: 390 (base), 768, 1024, 1440.
- Spacing scale (4px base): `--s-1 4, --s-2 8, --s-3 12, --s-4 16, --s-5 24, --s-6 32, --s-7 48, --s-8 64, --s-9 96, --s-10 128`.
- Roles: `--space-tight 8`, `--space-group 24`, `--space-section clamp(96px, 16vh, 200px)`, `--space-chapter clamp(128px, 20vh, 240px)`.
- Landing section padding ≥ `clamp(96px,16vh,200px)`. App pages use 24–48px (Operate mode).
- Radius: 10px on inputs/buttons/cards in app; 0 on landing type blocks. No `rounded-2xl shadow-lg` anywhere; elevation in dark = lighter surface, not shadow.

---

## 7. Section layouts (one idea per screen)

**Landing nav (fixed, 64px):** left wordmark "UNFCK" (Bricolage 800 wdth 75 with the acid bar through the F); right: "Tools" link + "Support" link + primary small button "Open toolbox". No hamburger on mobile: the two links collapse to only the button.

**Ch1 hero (100svh):** desktop cols 1–7 headline (mega, 2 lines), body (max 46ch), search field (cols 1–6) with results dropdown, buttons row. Cols 8–12: Bullshit Stack, vertically centred. Focal point: headline. Absent: badges, user counts, logos, eyebrow.
Mobile: stack below search, scaled 0.8; headline 2 lines at 3.5rem min.

**Ch2 tension:** cols 1–10. Headline (xl) "You just wanted to merge two PDFs." then six strike lines (strike size) with 8px rhythm, end line. Focal point: the current line being struck. Absent: icons, imagery.

**Ch3 reveal:** cols 1–5 headline + 2 sentences + flow line; cols 7–12 Proof Box (aspect 4/3, dashed hairline border → becomes result panel). Focal: Proof Box. Absent: illustrations of servers/clouds.

**Ch4 index:** heading row (xl) "N tools. One search away." cols 1–12; then list rows full-width with hairline separators; each row: name (strike size) left, count right, examples line (small) appears on hover. After the list: "Most needed" — a single wrapping line of 10 text links separated by hairline dots (no cards).

**Ch5 resolution:** centered? No — left aligned on grid. Mega line "OPEN THE TOOLBOX ↗" as one link spanning cols 1–12; under it cols 1–6 a short paragraph + "Buy me a coffee" text button. Footer row.

**Dashboard `/tools` (Operate):**
- Top bar (56px): wordmark → `/`, search field center (always visible, `/` and Ctrl/⌘K focus), right: "Support" button (coffee).
- Left rail (desktop 240px, sticky): "All tools" + categories with counts; mobile: horizontal scroll chips.
- Main column: when no query → "Most needed" grid (compact list cards: name + one-line description, no icons in tinted squares; category shown as small text), then "Recently added", then "All tools" grouped by category (alphabetical, progressive render 60 per category with "Show all N").
- Right rail (≥1280px, 300px): **Sponsor slots** (3 slots, config-driven; empty slots render "This spot is open — sponsor UNFCK" → `/support#sponsor`), then **Buy me a coffee** card. On < 1280px they move below "Most needed" as a single row.
- Query active → result count, sort (Relevance / A–Z), category filter chips; empty state suggests related tools.

**Tool page `/tools/[slug]`:** breadcrumb, H1 (h2 token), one-line description, then the **workspace** (input left / output right on desktop ≥1024 for text tools; stacked for file tools), then Read-mode content: How to use (steps), Formats, Limitations, Privacy note, FAQ (as plain dl, not accordion), Related tools (links). Right rail: one sponsor slot + support link (small; never above the tool on mobile).

---

## 8. 3D concept

**None.** Deliberate: speed is the brand promise; WebGL would add weight and a loading moment on a page whose argument is "no waiting". Custom visuals are DOM/SVG: the Bullshit Stack, the strike bars, the live Proof Box, the inverting index rows. Recorded as a choice, not an omission.

---

## 9. Scroll effects per chapter

| Ch | Pin | Scrub | Length |
|---|---|---|---|
| 1 | no | no | 1 viewport |
| 2 | no | yes: each strike bar scaleX tied to its line crossing 65%→45% of viewport height (GSAP ScrollTrigger, scrub 0.6) | ≈1.6 viewports natural |
| 3 | no | no (reveal once) | 1 viewport |
| 4 | no | no | ≈1.5 viewports |
| 5 | no | no | 0.8 viewport |

Native scroll everywhere; no Lenis (keeps keyboard/anchor behaviour perfect and the bundle small).

---

## 10. Animations

| Element | Trigger | Property | From → to | Duration | Ease | Stagger |
|---|---|---|---|---|---|---|
| Hero headline lines | load (after fonts.ready) | translateY (masked) | 105% → 0 | 0.9s | expo.out | 0.08 lines |
| Wordmark strike bar | load, after headline | scaleX | 0 → 1 (origin left) | 0.5s | power3.out | — |
| Hero body/search/buttons | load | opacity, y | 0, 12px → 1, 0 | 0.6s | power3.out | 0.06 |
| Bullshit dialogs drop in | load +0.4s | y, rotate, opacity | -24px, ±3°, 0 → 0, ±2°, 1 | 0.5s | back? no → power3.out | 0.12 |
| Strike bar per dialog | +1.4s sequence | scaleX | 0 → 1 | 0.28s | power2.out | 0.35 per dialog |
| Struck dialog falls away | after its strike | y, rotate, opacity | 0 → 120px, ±8°, 0 | 0.45s | power2.in | — |
| Result card appears | after last falls | opacity, scale | 0, .96 → 1, 1 | 0.4s | expo.out | — |
| Ch2 strike bars | scroll | scaleX | 0 → 1 | scrub | none | per line |
| Ch2 struck text | scroll (same) | opacity | 1 → 0.35 | scrub | none | — |
| Ch3/Ch4 headings | enter 80% | translateY masked | 100% → 0 | 0.8s | expo.out | once |
| Index row hover | hover/focus | background clip-path inset(0 0 100% 0)→inset(0) ; examples opacity/y | — | 0.35s | expo.out | — |
| Final CTA arrow | hover | translate | 0 → 8px,-8px | 0.35s | expo.out | — |
| Dashboard | none beyond state transitions (150ms) | — | — | — | — | — |

Never: fade-up on every element, bounce, parallax.

---

## 11. Micro-interactions

- **Text link:** underline from `scaleX(0)→1` origin left on hover, 0.35s; focus-visible mirrors it + 2px acid outline offset 3px.
- **Primary button (acid fill, ink text):** hover: label rolls up (stacked duplicate, yPercent -100) 0.4s expo.out; active: scale 0.98; focus-visible: 2px bone outline offset 3px; disabled: 40% opacity, no hover; loading: label "Working…" + indeterminate bar.
- **Secondary button (hairline):** hover: background `--ink-3`; same focus/active.
- **Search field:** focus: border acid; results list keyboard (↑ ↓ Enter Esc); active row has ink-3 bg + acid 2px left marker? (banned: coloured bar on rounded box) → active row uses ink-3 bg + "↵" hint at right.
- **Tool card (dashboard):** hover: surface ink-2 → ink-3, name underline; card box never moves.
- **Drop zone:** dragover: dashed border becomes solid acid, label "Drop it."
- **Cursor:** native. No custom cursor (Operate product).
- **Nav:** current page link has acid underline.

---

## 12. Page transitions

None custom. Next.js client navigation is instant; heavy curtains would contradict "fast". `view-transition` is not used.

---

## 13. Mobile adaptations

- Hero: headline min 3.5rem (≈ 2 lines "THE INTERNET," / "UNFCKED."), Bullshit Stack below search at 85% scale, plays once.
- Ch2: lines wrap allowed; strike bars span the actual text width (inline-block bars).
- Ch3: Proof Box below copy; "Choose image" button (tap) since drag isn't available.
- Ch4: rows smaller (2rem), examples shown always (no hover on touch).
- Dashboard: left rail → horizontal category chips; sponsor rail → below "Most needed"; search full width.
- Tool page: input/output stacked; sticky action bar with the primary action at bottom.

---

## 14. Reduced motion

`prefers-reduced-motion: reduce`: hero lines appear without travel (opacity 200ms); Bullshit Stack shows its final state (all four struck, result card visible) with no fall animation; Ch2 lines render already struck (static bars); index hover = instant colour swap; arrow does not slide. GSAP is not initialised at all under reduced motion.

---

## 15. Originality check

- [x] Differs from previous workspace sites: fonts (Bricolage + Hanken never used; prior: Gloock/Schibsted, Zodiak/Switzer, Bodoni/Instrument Sans), accent acid lime #D4FF3A vs ember/chlorophyll/signal red/none; no 3D; native scroll; no pinned chapters.
- [x] Not AI default: no Inter, no purple gradient, no centered hero + 3 cards, no glass.
- [x] Not a copy of the competitor (no yellow, no sponsor grid in the hero, no sidebar of tinted icon tiles).
- [x] Concept can't be pasted elsewhere: the visuals *are* the dark patterns this product cancels.
- [x] Why it fits: annoyed, hurried visitors need the promise and the search in one second; the strike-through visualises "no bullshit" literally.

---

## 16. Engineering choices (summary; full detail in ARCHITECTURE.md)

- Next.js 16 App Router with `output: "export"` → pure static HTML/JS on Cloudflare Pages. Every tool and category page is prerendered from the registry (SEO), no server.
- Central registry (`src/registry`) → processors lazy-loaded per engine (`src/processors/*`), heavy libs (pdf-lib, pdf.js, ffmpeg.wasm, mammoth, xlsx, prettier, jsquash) loaded only when a tool runs.
- Universal tool UIs by kind: `text`, `text2`, `file`, `form` (calculators), `generate`, `custom`.
- Tests: Vitest (registry validation + pure processors) and a Playwright-driven in-browser harness (`/__health`) that runs every tool's test cases in real Chromium and writes `TOOL_STATUS.json`. Tools publish only when their tests pass.

## Deviations log
| Date | Deviation | Reason |
|---|---|---|
| 2026-12-03 | Next.js static export instead of the PRD's Vite | Same static, serverless output on Cloudflare Pages, but each of the 500+ tool pages ships real prerendered HTML for SEO (PRD §12) without a hand-built prerender step. |
| 2026-12-03 | Hand-written CSS with tokens instead of Tailwind | Custom design system; small CSS; PRD lists Tailwind as a recommendation, not a requirement. |

---

# v2 — Landing redesign: "Dot-Matrix Blueprint" (2026-12-03)

The v1 landing was rejected by the client as "a bunch of text, no custom visuals". Four concepts were built (`/concepts/1-4`); the client chose to merge **Concept 4 (Drop Anything, dot-matrix field)** with **Concept 2 (Blueprint)** and asked for a deeper research pass first. This section supersedes §3, §4, §5, §7, §9, §10 for the landing page. The dashboard keeps v1 structure with the v2 type and colour.

## Research (what we take / refuse)
| Source | Finding | Take | Refuse |
|---|---|---|---|
| Smallpdf / iLovePDF (category) | Users arrive to do one task now; reviewers praise "immediate action" and tool visibility; free tiers cap at ~2 tasks/day | Act-in-the-hero (search + drop); tools visible above the fold; attack the daily-limit pain directly | Ads, upgrade prompts, trial CTAs |
| CRO guidance 2026 (Zoho, Landerlab, OptiMonk) | Median LP CVR 4.02%, top quartile 11.45%+; one goal/one action; social proof lowers perceived risk | One action (open a tool); proof that is *verifiable* instead of testimonials we don't have | Fake numbers, logos, star ratings |
| stripe.dev (7.43) | One headline word in a pixel/dot face; demos framed as "[FIG. n]" panels with window chrome; "+" registration marks | UNFCKED rendered by the live dot field; FIG panels; crosshair marks | Its navy palette, nav of bracketed links |
| osmo (7.52–7.65, dev toolkit product) | Chip words inside the subhead; arc of live product cards; framed product UI; promo ticker under nav | Chips; draggable rail of live tool cards; framed dashboard replica; zero-ticker | Light theme, login/join |
| contra-project-calculator (7.45) | A calculator *is* the experience | The Paywall Tax calculator | Its minimal star preloader |
| Corpus: generative 2D canvas (66 sites, 26% SOTD+) | Feels expensive when crisp, DPR-aware, palette-matched, interaction leaves a trace | Spring-physics dots, trace on pointer, morph bursts | CPU drain: pause offscreen, cap DPR 2, 1/4 field on coarse pointers |

## Story spine
Setup: the internet charges you for trivial things → Tension: you've been paying the paywall tax → Reveal: the tools run on your own device (proved live) → Resolution: 600 tools, free, one search away.

1. **Hero** — "The internet, UNFCKED." UNFCKED is drawn by the dot field (mint dots on matte). Sub with chips: Compress [PDF], convert [HEIC], format [JSON], merge, sign… Command bar auto-types tasks and the dots spell what each acts on; typing your own query makes the dots follow; dropping any file anywhere makes the dots become its type and the fitting tools rise. Ticker: $0.00 spent · 0 accounts · 0 bytes uploaded · ∞ files/day.
2. **[FIG. 01] The Paywall Tax** — "Stop paying for basic tools." Toggle the kinds of Pro plans you pay for (PDF editor, image compressor, file converter, video converter, QR generator, background remover) with editable typical prices; yearly total rolls up in dot-matrix digits; beside it UNFCK: $0.00. CTA under the result.
3. **[FIG. 02] On your device** — Blueprint (scroll-drawn) of device ⊃ browser tab ⊃ file ⊃ tool, server path cut. Live proof panel: convert a photo here, see the network-request count (PerformanceObserver). Claim: "Turn off your Wi-Fi. It still works."
4. **[FIG. 03] Tool arc** — Draggable horizontal rail (native scroll + drag) of live cards; each card loops a tiny animation of its tool working (pages merging, image shrinking, JSON indenting, QR assembling, waveform trimming, hash rolling) when visible.
5. **[FIG. 04] The toolbox** — Framed replica of the real dashboard: ⌘K palette types a query and results filter; link to /tools.
6. **What's the catch?** — Four honest answers: Why free? Do you see my files? Is there a limit? What happens if it breaks?
7. **Final CTA** — Dot field echo: "Stop paying. Start unfcking." + toolbox button + coffee line.

## Visual system
- Ground `#0B0B0C` matte + animated film grain (opacity .12, overlay) + soft vignette. Hairline `#232527`. Panel `#0F1011`. Dim dot `#272A29`.
- Text `#ECEBE7` / muted `#8E918F`. Accent **mint `#7CFFC4`** (CTA, dots, one word, focus). Mint on ink contrast 15.8:1.
- Type: **Clash Display** 600 (headlines, −0.035em), **Satoshi** 400–700 (body), **IBM Plex Mono** 500 (labels/readouts only, real data). Dot-matrix (canvas + 5×7 SVG font) is the brand device.
- Frames: FIG panels with 1px hairline, title bar "[ FIG. 01 ] PAYWALL TAX", "+" corner marks.

## Motion
Dots: spring physics (k .07, damping .8), pointer repel r150, morph "burst" on label change. Blueprint: stroke-dashoffset draw on enter (0.9s, stagger 0.16s). Numbers: roll-up 900ms expo-out. Cards: CSS loops paused offscreen. Native scroll; no smooth-scroll engine. Reduced motion: static frames, no loops, instant numbers.

## Mobile
Dot field gap 12 → 14 and 1/2 density; headline 2 lines; chips wrap; calculator stacks; rail is native horizontal scroll with snap; dashboard replica scales.
