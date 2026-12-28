/**
 * Reproduce UNFCK's contrast rounding experiment with Node.js 20 or later.
 * Usage: node scan.mjs [output-directory]
 * Writes two CSV files in that directory. No dependencies or network access.
 * WCAG 2.2 https://www.w3.org/TR/WCAG22/#dfn-relative-luminance
 *          https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

const dir = process.argv[2] || "contrast-results";
mkdirSync(dir, { recursive: true });
const thresholds = [3, 4.5, 7];
const precisions = [1, 2, 3, 4, 5, 6];
const linear = Array.from({ length: 256 }, (_, i) => {
  const v = i / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
});
const hex = n => "#" + n.toString(16).padStart(6, "0");
const summary = [["background", "threshold", "tested", "below", "at_or_above",
  ...precisions.map(n => "below_rounds_up_" + n + "dp"), "passes_displayed_at_threshold_2dp"]];
const rows = [["background", "foreground", "threshold", "ratio", "display_2dp", "meets_threshold"]];

for (const paper of [0xffffff, 0]) {
  const background = hex(paper);
  const buckets = thresholds.map(t => ({ t, below: 0, pass2: 0, up: precisions.map(() => 0) }));
  for (let rgb = 0; rgb < 256 ** 3; ++rgb) {
    const Y = 0.2126 * linear[rgb >> 16] + 0.7152 * linear[rgb >> 8 & 255] + 0.0722 * linear[rgb & 255];
    const ratio = paper === 0 ? (Y + 0.05) / 0.05 : 1.05 / (Y + 0.05);
    for (const cell of buckets) {
      const { t } = cell;
      if (ratio < t) ++cell.below;
      // Outside this band even a one-decimal display cannot round to the cutoff.
      if (Math.abs(ratio - t) > 0.051) continue;
      const shown = ratio.toFixed(2);
      if (Number(shown) === t) {
        rows.push([background, hex(rgb), t, ratio, shown, ratio >= t ? "yes" : "no"]);
        if (ratio >= t) ++cell.pass2;
      }
      if (ratio >= t) continue;
      for (let k = 0; k < precisions.length; k++) {
        if (Number(ratio.toFixed(precisions[k])) === t) ++cell.up[k];
        else break; // A narrower rounding interval is contained in a wider one.
      }
    }
  }
  for (const { t, below, pass2, up } of buckets) {
    assert(up[1] > 0 && pass2 > 0);
    summary.push([background, t, 256 ** 3, below, 256 ** 3 - below, ...up, pass2]);
  }
}
for (const [name, data] of [["counts.csv", summary], ["threshold-pairs.csv", rows]]) {
  writeFileSync(join(dir, name), data.map(row => row.join(",")).join("\n") + "\n");
}
console.table(summary.slice(1).map(row => Object.fromEntries(summary[0].map((key, i) => [key, row[i]]))));
console.log(rows.length - 1, "records display a threshold at two decimal places.");
