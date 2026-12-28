// WCAG contrast regression cases and independent census. Node.js 20+.
// Run "node docs/contrast-neighbours.mjs" for four checks, add --scan for all.
// No libraries, CSV or network needed. AI assisted with implementation.
// Definitions: https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio
import assert from "node:assert/strict";

const weights = [0.2126, 0.7152, 0.0722];
const linear = Array.from({ length: 256 }, (_, i) => {
  const c = i / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
});

function luminance(rgb) {
  return weights[0] * linear[rgb[0]] + weights[1] * linear[rgb[1]] + weights[2] * linear[rgb[2]];
}

function ratio(fg, bg) {
  const y = luminance(fg);
  if (bg === "#ffffff") return 1.05 / (y + 0.05);
  if (bg === "#000000") return (y + 0.05) / 0.05;
  throw new Error("This test only covers opaque colours on pure white or black.");
}

// These expected decisions come from the verified dataset. Both displayed
// numbers stay the same while the decisions swap. Compare before formatting.
const cases = [
  ["#769f77", "#ffffff", 3, true],
  ["#769f78", "#ffffff", 3, false],
  ["#769f77", "#000000", 7, false],
  ["#769f78", "#000000", 7, true],
];
for (const [fg, bg, cutoff, expected] of cases) {
  const rgb = Buffer.from(fg.slice(1), "hex");
  const n = ratio(rgb, bg);
  assert.equal(n >= cutoff, expected);
  assert.equal(n.toFixed(2), cutoff.toFixed(2));
  console.log(fg, "on", bg, n.toFixed(10), "displays", n.toFixed(2), expected ? "pass" : "fail");
}

function census() {
  // Increasing one channel makes the colour lighter. The contrast against
  // white goes down while contrast against black goes up.
  const thresholds = [3, 4.5, 7];
  const counts = Array.from({ length: 6 }, () => [0, 0, 0]);
  let total = 0, distinct = 0, both = 0;
  for (let code = 0; code < 256 ** 3; code++) {
    const rgb = [code >> 16, (code >> 8) & 255, code & 255];
    const y = luminance(rgb);
    const white = 1.05 / (y + 0.05);
    const black = (y + 0.05) / 0.05;
    for (let c = 0; c < 3; c++) {
      if (rgb[c] === 255) continue;
      total++;
      rgb[c]++;
      const y2 = luminance(rgb);
      rgb[c]--;
      const white2 = 1.05 / (y2 + 0.05);
      const black2 = (y2 + 0.05) / 0.05;
      let flips = 0;
      for (let j = 0; j < thresholds.length; j++) {
        const t = thresholds[j];
        if (white >= t && white2 < t && white.toFixed(2) === white2.toFixed(2)) {
          counts[j][c]++;
          flips++;
        }
        if (black < t && black2 >= t && black.toFixed(2) === black2.toFixed(2)) {
          counts[j + 3][c]++;
          flips++;
        }
      }
      if (flips > 0) distinct++;
      if (flips === 2) both++;
      if (flips > 2) throw new Error("Unexpected third crossing");
    }
  }
  console.table(counts.map(([red, green, blue], i) => ({
    background: i < 3 ? "white" : "black",
    cutoff: thresholds[i % 3], red, green, blue, total: red + green + blue,
  })));
  const decisions = counts.flat().reduce((a, b) => a + b, 0);
  console.log({ total, decisions, distinct, both });
  assert.deepEqual([total, decisions, distinct, both], [50135040, 33123, 28849, 4274]);
}
if (process.argv.includes("--scan")) census();
