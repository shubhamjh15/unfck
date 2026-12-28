"""Find single-channel moves that hide a WCAG contrast change at two decimals.

Python 3.10+, standard library only. Run from a checkout with
    python docs/contrast-neighbours.py
or pass the path to threshold-pairs.csv from the original dataset at
https://unfck.site/research/contrast-rounding#downloads

A move here is an unordered pair of 8-bit sRGB foregrounds. One channel
changes by one code value. Black and white are separate test contexts.
AI assisted with this analysis. The companion JavaScript scan uses no CSV.
"""
import csv
import sys
from collections import Counter, defaultdict
from pathlib import Path


def load(path):
    pairs = {}
    with path.open(encoding="utf-8-sig", newline="") as source:
        for row in csv.DictReader(source):
            fg = bytes.fromhex(row["foreground"][1:])
            bg = row["background"]
            cutoff = float(row["threshold"])
            ratio = float(row["ratio"])
            key = bg, cutoff, fg
            if len(fg) != 3 or key in pairs:
                raise ValueError(f"Invalid or repeated foreground in {key}")
            if not (f"{ratio:.2f}" == row["display_2dp"] == f"{cutoff:.2f}"):
                raise ValueError(f"Different display in {key}")
            passed = ratio >= cutoff
            if row["meets_threshold"] != ("yes" if passed else "no"):
                raise ValueError(f"Unexpected verdict in {key}")
            pairs[key] = passed
    if len(pairs) != 100_719:
        raise ValueError("Expected the complete 100,719-row threshold-pairs.csv")
    return pairs


def census(pairs):
    counts = Counter()
    changes = defaultdict(set)
    for (bg, cutoff, fg), passed in pairs.items():
        for i, channel in enumerate("RGB"):
            # Only increase a channel. That visits each edge once per context.
            # Incrementing the entire hex code could change two channels at FF.
            if fg[i] == 255:
                continue
            end = bytearray(fg)
            end[i] += 1
            end = bytes(end)
            neighbour = pairs.get((bg, cutoff, end))
            if neighbour is None or passed == neighbour:
                continue
            counts[bg, cutoff, channel] += 1
            changes[fg, end].add((bg, cutoff))
    return counts, changes


def main(path):
    counts, changes = census(load(path))
    print("background  cutoff    red  green   blue  total")
    for bg in ("#ffffff", "#000000"):
        for cutoff in (3, 4.5, 7):
            nums = [counts[bg, cutoff, c] for c in "RGB"]
            print(f"{bg:10}  {cutoff:6} " + "".join(f"{v:7}" for v in [*nums, sum(nums)]))
    both = Counter(tuple(sorted(ctx)) for ctx in changes.values() if len(ctx) == 2)
    print(f"Decisions flipped: {counts.total():,}")
    print(f"Distinct edits: {len(changes):,}")
    print(f"Edits affecting both backgrounds: {both.total():,}")
    for contexts, n in sorted(both.items()):
        print(" + ".join(f"{bg} at {t:g}" for bg, t in contexts), f"{n:,}")
    assert counts.total() == 33_123
    assert len(changes) == 28_849
    assert both == {
        (("#000000", 7), ("#ffffff", 3)): 2_965,
        (("#000000", 3), ("#ffffff", 7)): 1_309,
    }


if __name__ == "__main__":
    if len(sys.argv) > 2:
        raise SystemExit("Usage: python contrast-neighbours.py [threshold-pairs.csv]")
    path = (Path(sys.argv[1]) if len(sys.argv) == 2 else
            Path(__file__).resolve().parents[1] / "public/research/contrast/threshold-pairs.csv")
    main(path)
