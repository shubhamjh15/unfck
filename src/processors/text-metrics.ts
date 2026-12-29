const wordSegmenter = typeof Intl.Segmenter === "function" ? new Intl.Segmenter(undefined, {granularity: "word"}) : undefined;
const charSegmenter = typeof Intl.Segmenter === "function" ? new Intl.Segmenter(undefined, {granularity: "grapheme"}) : undefined;

export function graphemes(s: string): string[] {
  return charSegmenter ? Array.from(charSegmenter.segment(s), (x) => x.segment) : Array.from(s);
}

/**
 * Use the same Unicode counts for the input footer and the results.
 * Keep hyphenated compounds together and preserve the original text.
 */
export function words(s: string): string[] {
  if (wordSegmenter) {
    // same-length swap: "_" joins letters in Unicode segmentation, "-" does not
    const joined = s.replace(/(?<=[\p{L}\p{N}])[-\u2010\u2011](?=[\p{L}\p{N}])/gu, "_");
    const r: string[] = [];
    for (const p of wordSegmenter.segment(joined)) if (p.isWordLike) r.push(s.slice(p.index, p.index + p.segment.length));
    return r;
  }
  return s.match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}'\u2019_-]*/gu) ?? [];
}
