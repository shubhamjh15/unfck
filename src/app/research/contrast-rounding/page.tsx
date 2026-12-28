import type { Metadata } from "next";
import Link from "next/link";
import { AppShell } from "@/components/shell/AppShell";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta } from "@/config/seo";
import { SITE } from "@/config/site";
import { breadcrumb, graph, ORG_ID } from "@/config/schema";
import { ThresholdDemo } from "./ThresholdDemo";
import s from "./article.module.css";

const path = "/research/contrast-rounding";
const title = "Why a 4.50:1 contrast ratio can fail WCAG";
const description = "Compare two colours that both show 4.50:1 but get opposite results. Download 100,719 WCAG contrast test pairs and reproduce the full sRGB experiment.";
const published = "2026-12-28";
const files = "/research/contrast/";
const url = SITE.url + path;
const cover = files + "contrast.png";
const meta = pageMeta({ title, description, path, image: cover, imageAlt: "Two swatches round to 4.50 to 1. Only the second passes." });
export const metadata: Metadata = {
  ...meta,
  openGraph: { ...meta.openGraph, type: "article", publishedTime: published },
};
const counts = [
  ["White", "3", "13,242", "13,122"],
  ["White", "4.5", "9,074", "9,111"],
  ["White", "7", "4,066", "4,102"],
  ["Black", "3", "9,564", "9,534"],
  ["Black", "4.5", "8,843", "8,879"],
  ["Black", "7", "5,563", "5,619"],
];
const creator = { "@type": "Organization", "@id": ORG_ID, name: SITE.name, url: SITE.url };
const article = {
  "@type": "Article", "@id": url + "#article", headline: title, description,
  author: creator, publisher: creator, datePublished: published, dateModified: published,
  mainEntityOfPage: url, image: SITE.url + cover, about: { "@id": url + "#data" },
};
const data = {
  "@type": "Dataset", "@id": url + "#data",
  name: "WCAG 2.2 contrast pairs at two-decimal thresholds",
  description: "100,719 opaque 8-bit sRGB foregrounds paired with white or black whose WCAG contrast displays as 3.00, 4.50 or 7.00. Includes failures and passes, ratios and threshold counts.",
  creator, url: url + "#downloads", datePublished: published, isAccessibleForFree: true,
  measurementTechnique: "WCAG 2.2 relative luminance and contrast ratio for opaque sRGB colours",
  distribution: ["threshold-pairs.csv", "counts.csv"].map(file => ({
    "@type": "DataDownload", name: file, contentUrl: SITE.url + files + file, encodingFormat: "text/csv",
  })),
};

export default function ContrastRounding() {
  return (
    <AppShell crumb={<ol className="crumbs"><li><Link href="/how-to">How-to</Link></li><li aria-current="page">Contrast rounding</li></ol>}>
      <main className={s.page} id="main">
        <JsonLd data={graph(article, data, breadcrumb([["Home", "/"], ["How-to", "/how-to"], [title, path]]))} />
        <article>
          <header>
            <p className={s.byline}>UNFCK research <span aria-hidden="true"> / </span><time dateTime={published}>28 December 2026</time></p>
            <h1>{title}</h1>
            <p className={s.lead}>Change the last digit of <code>#6c7a73</code> to a 2. On white, both colours show <strong>4.50:1</strong> at two decimals. Only the second clears the AA threshold for normal text.</p>
          </header>
          <ThresholdDemo />
          <p>Try three decimal places. The first ratio now reads 4.498 and the second reads 4.502. The verdicts stay the same because the check uses the value before rounding.</p>
          <p>We found this while fixing a confusing result in our <Link href="/tools/color-contrast-checker">contrast checker</Link>. The grey <code>#959595</code> on white came back as a failure for large text, yet a two-decimal readout said 3.00. The actual value is about 2.995346. We changed the display and then checked every 8-bit sRGB foreground to find out how often this could happen.</p>
          <section aria-labelledby="results">
            <h2 id="results">How many pairs land on the line?</h2>
            <p>We tested all 16,777,216 colours on white and again on black. Of 33,554,432 pairs, <strong>100,719</strong> display one of the three text thresholds at two decimals. Of those, <strong>50,352 fall short</strong> and 50,367 meet the displayed threshold.</p>
            <table>
              <caption>Pairs that display exactly the cutoff at two decimals</caption>
              <thead><tr><th scope="col">Background</th><th scope="col">Cutoff</th><th scope="col">Fail</th><th scope="col">Pass</th></tr></thead>
              <tbody>{counts.map(([bg, limit, fail, pass]) => (
                <tr key={bg + limit}><th scope="row">{bg}</th><td>{limit}:1</td><td>{fail}</td><td>{pass}</td></tr>
              ))}</tbody>
              <tfoot><tr><th scope="row" colSpan={2}>Total</th><td>50,352</td><td>50,367</td></tr></tfoot>
            </table>
            <p>That is about 0.15% of <em>all</em> tested pairs falling short while displaying the cutoff. The nearly even split applies only to pairs that land exactly on a displayed threshold. Real designers choose colours unevenly, so this experiment cannot tell us how common the mistake is on websites.</p>
          </section>
          <section aria-labelledby="fix">
            <h2 id="fix">Compare first, format second</h2>
            <p>The <a href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html">WCAG 2.2 minimum contrast guidance</a> specifies 4.5:1 for normal text and 3:1 for large text, subject to exceptions. For <a href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html">enhanced contrast</a> the cutoffs are 7:1 and 4.5:1 respectively. A value just below a cutoff fails, however close it is.</p>
            <p>For a design system, test a pair on each side of the boundary. Keep the unrounded number until you have the verdict. If the rounded number hides a failure, show a less-than sign or expand the precision.</p>
            <pre tabIndex={0} aria-label="JavaScript contrast formatting example"><code>{`function verdict(ratio, target) {
  const pass = ratio >= target;
  const shown = ratio.toFixed(2);
  const label = !pass && Number(shown) >= target
    ? "< " + target.toFixed(2)
    : shown;
  return { pass, label };
}`}</code></pre>
            <p>Increasing precision alone still leaves edge cases. At four decimals, 515 failures display a cutoff. At six decimals there are still eight. Try <code>#458301</code> on black. The ratio is about 4.4999999323, which displays as 4.500000.</p>
            <p>For a real interface, leave a margin. Test the actual colours behind the text in each state. Use a label, icon or pattern when colour carries meaning. The sample compares two solid colours and says nothing about contrast across a photograph, translucency, or whether the rest of a page meets WCAG.</p>
          </section>
          <section aria-labelledby="downloads">
            <h2 id="downloads">Reproduce the result</h2>
            <p>For each integer colour from <code>#000000</code> to <code>#ffffff</code>, we linearised the three sRGB channels using the 0.04045 breakpoint. We computed <a href="https://www.w3.org/TR/WCAG22/#dfn-relative-luminance">relative luminance</a> and the <a href="https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio">contrast ratio</a> using double precision. The scan compares each ratio to each cutoff and separately formats it with JavaScript’s <code>toFixed</code>.</p>
            <ul className={s.files}>
              <li><a download href={files + "threshold-pairs.csv"}>Download the 100,719 test pairs</a> <span>CSV · 4.58 MB</span></li>
              <li><a download href={files + "counts.csv"}>Counts at one to six decimals</a> <span>CSV · 6 rows</span></li>
              <li><a download href={files + "scan.mjs"}>Exhaustive scan</a> <span>Node.js 20+</span></li>
              <li><a download href={files + "verify.py"}>Independent cross-check</a> <span>Python 3.10+</span></li>
            </ul>
            <p>Save both scripts in an empty folder. Neither needs a network connection or any extra packages. Run these commands in that folder to create and verify both CSV files.</p>
            <pre tabIndex={0} aria-label="Reproduction commands"><code>{"node scan.mjs results\npython verify.py results"}</code></pre>
            <p>The Python program holds red and green fixed, then finds the blue-channel limits by binary search. It independently counts each interval and checks each exported row for the correct ratio, display and verdict. For spreadsheet imports, keep <code>display_2dp</code> as text to preserve trailing zeros.</p>
            <p className={s.note}>Published by <Link href="/about">UNFCK</Link>. AI assisted with the code, analysis and writing. Both programs ran against the published data. The data covers a defined colour space and contains no user files. <Link href="/contact">Report a discrepancy</Link>.</p>
          </section>
        </article>
      </main>
    </AppShell>
  );
}
