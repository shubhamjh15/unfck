# unfck.site against the Orlume SEO/GEO/AEO playbook (2026-12-12)

Data: Search Console (via OpenSEO), last 3 months, plus Google Autocomplete for all 762 tools.
Raw data lives in `unfck.site-audit/gsc/` (query-page export, autocomplete harvest and the filtered picks).

## What the data says
- Prime Number Checker has 19,457 of about 21,200 impressions (position 5.7, CTR 0.09%). It started ranking on 5 Dec, at 4,000–6,000 impressions a day, far above what this keyword gets from real people, so rank-tracker impressions are likely. Autocomplete shows much of the real demand is code ("python", "c++", "java", "algorithm").
- Almost every other page ranks at 30–70. That is a young site with low authority.
- About 97% of impressions are on `www.` URLs, from before the www→apex 301. These consolidate as Google recrawls.

## Done
| Playbook item | unfck.site |
|---|---|
| B1 one source of truth | `config/site.ts`, `registry/compare.ts` (competitor facts with source URLs and a checked date), `registry/searched-as.ts` |
| B2 absolute titles, no suffix, query first | done; GSC striking-distance titles sharpened |
| B3 valid schema (no SoftwareApplication without a rating) | tool pages: Service + additionalType + WebPage; comparisons: WebPage + Brand + FAQPage + BreadcrumbList |
| B4 host and crawl control | www→apex 301; real 404s; trailing slash 301; robots with AI crawlers and Content-Signal |
| B4 honest lastmod | per-tool guide dates, per-section constants, comparisons = FACTS_CHECKED |
| B5 llms.txt / llms-full.txt | includes comparisons and, in the full file, competitor facts |
| B5 IndexNow | run on every deploy |
| B6 comparisons (UNFCK first, honest "when to pick them", sources, date) | 9 vs pages, 9 alternatives pages, hub |
| B12 GSC and Autocomplete feedback loop | 3,176 real phrasings on 678 tools; prime-checker code section |

## Next, in order
1. **Answer pages for question queries** ("how to compress a pdf to 100kb", "how to convert heic to jpg on windows"): Autocomplete shows these around the top tools. Build them as a gated family (answer of 40–70 words first, sources, FAQ, a link to the tool), not as thin pages.
2. **OG cards for /compare and /alternatives** (they use the site card now).
3. **Bing Webmaster Tools**: verify the site and submit the sitemap (needs the owner's account). Bing feeds ChatGPT search and Copilot.
4. **Off-site**: directory listings and profiles that link back (Product Hunt, tool directories); add them to Organization `sameAs`.
5. **Weekly**: GSC queries at position 5–15 with low CTR → open the title with the exact query; re-check competitor facts monthly and move FACTS_CHECKED.
