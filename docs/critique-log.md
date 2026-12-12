# V2 critique log

The owner's standing rule is no sub-agents, so this is the builder's own strict review. Per the design-agency skill, the score is **unverified**; no score is claimed.

## Round 1 (2026-12-12): production build, served locally with brotli

**Evidence:** `unfck.site-audit/redesign/v2/` (desktop 1440, tablet 768, mobile 390; every workspace kind in its empty, queue, working and result states; palette; guide; studios; OG images).

**Gates**
| Check | Result |
|---|---|
| Tool suite (`run-tool-tests`) | 762 / 762 pass |
| Studio e2e (`studio-e2e`) | 198 / 198 pass. The recorders first failed because the Save button's accessible name contained the tool name; fixed. |
| vitest | 14 / 14 pass |
| Typecheck | clean |
| axe (WCAG 2 A/AA + best practice), 12 pages × 2 widths | 0 violations after fixes: contrast on `.cat__keys`, `.st-empty__formats` and buttons in `.info__body`; scroll-region focus on tables; studio landmark; duplicate table labels |
| Horizontal overflow at 390px | none after fixes (home shortcut strip, privacy button) |
| Console errors | 0 on every audited page |
| Egress meter in production | 0 B on every audited page |
| Lighthouse mobile, /tools/compress-pdf | Perf 71 (V1 live: 61), Accessibility 100, Best practices 100, SEO 92. The SEO deduction is the deliberate `Content-Signal` robots line. |
| Lighthouse mobile, / | Perf 67, Accessibility 100, Best practices 100, SEO 92 |
| CLS | 0 |

**Anti-slop self-check (H2/H3/§3)**
- **Removed:** the sidebar with coloured category tiles; nine empty sponsor slots; the emoji and Unicode-glyph icons (the compare knob, the star and the arrows are now SVG); the FAQ accordion (now visible Q&A); card grids for related tools (now an index list); duotone icon fills; and four type voices (now Bricolage, Schibsted, and Fragment Mono for data only).
- **One accent:** signal red for the dot, focus and active states; action red only on the primary button.
- **Kept and justified:** registration marks frame outputs only. The hairline grid appears only behind the hero and the drop bed.

**Known gaps**
- Compare pages are deferred (they need sourced facts).
- Mobile performance is still bound by the Next.js and React runtime (about 440 KB of framework JavaScript before compression).

## Correction (2026-12-12)
Round 1 recorded "0 B egress in production". That was measured on a local server, which doesn't inject Cloudflare's scripts. The live site has Cloudflare Web Analytics switched on at the edge, and it sends a timing report of about 1 KB per page load. The upload meter has been removed, and the privacy and sponsor pages again state this accurately.
