"""Cross-check the two UNFCK CSVs in this directory with Python 3.10+, no packages.

Uses a sorted blue channel and binary search instead of decimal string rounding.
It also checks every CSV example and both sides of each threshold.
"""
import csv
from bisect import bisect_left, bisect_right
from itertools import product
from math import isclose
from pathlib import Path
import sys

folder = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent
def load(name):
    with (folder / name).open(encoding="utf-8", newline="") as source:
        yield from csv.DictReader(source)

def linear(i):
    x = i / 255
    return x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4

# WCAG 2.2 relative luminance. For any fixed red and green, blue increases Y.
red, green, blue = [[weight * linear(i) for i in range(256)] for weight in (.2126, .7152, .0722)]
red_green = [r + g for r, g in product(red, green)]
def strictly_below(bg, ratio):
    if bg == "#000000":
        y = 0.05 * (ratio - 1)
        return sum(bisect_left(blue, y - rg) for rg in red_green)
    assert bg == "#ffffff"
    y = 1.05 / ratio - .05
    return sum(256 - bisect_right(blue, y - rg) for rg in red_green)

counts = {}
rollups = [0] * 6
for r in load("counts.csv"):
    bg, t = r["background"], float(r["threshold"])
    assert (bg, t) not in counts
    below = strictly_below(bg, t)
    assert int(r["tested"]) == 256**3 == below + int(r["at_or_above"])
    assert below == int(r["below"])
    for p in range(1, 7):
        n = below - strictly_below(bg, t - .5 * 10**(-p))
        assert n == int(r[f"below_rounds_up_{p}dp"]), (bg, t, p, n)
        rollups[p-1] += n
    above = strictly_below(bg, t + .005) - below
    assert above == int(r["passes_displayed_at_threshold_2dp"])
    counts[bg, t] = [int(r["below_rounds_up_2dp"]), above]

assert set(counts) == set(product(("#ffffff", "#000000"), (3, 4.5, 7)))
seen = set()
for r in load("threshold-pairs.csv"):
    bg, fg, t = r["background"], r["foreground"], float(r["threshold"])
    code = int(fg[1:], 16)
    assert fg == f"#{code:06x}" and 0 <= code < 256**3
    assert (bg, code) not in seen
    seen.add((bg, code))
    y = red[code // 65536] + green[code // 256 % 256] + blue[code % 256]
    ratio = (1 + 20*y) if bg == "#000000" else 21 / (1 + 20*y)
    assert isclose(ratio, float(r["ratio"]), abs_tol=1e-12, rel_tol=0)
    assert f"{ratio:.2f}" == r["display_2dp"] == f"{t:.2f}"
    assert r["meets_threshold"] == ("yes" if ratio >= t else "no")
    counts[bg, t][int(ratio >= t)] -= 1
assert all(v == [0, 0] for v in counts.values())
print(f"Verified {len(seen):,} unique pairs and six summary rows.")
print("Failures displayed at the cutoff for 1 to 6 decimal places:", rollups)
