import { ToolError, type EngineModule, type ToolInput, type ToolOutput } from "@/registry/types";

import { graphemes, words } from "./text-metrics";
export { words } from "./text-metrics";

/* ---------- helpers ---------- */
const T = (i: ToolInput) => i.text ?? "";
const out = (text: string, extra: Partial<ToolOutput> = {}): ToolOutput => ({ text, ...extra });
const lines = (s: string) => (s === "" ? [] : s.split(/\r\n|\r|\n/));
const nl = (s: string) => (s.includes("\r\n") ? "\r\n" : "\n");

const sentenceSegmenter = typeof Intl.Segmenter === "function" ? new Intl.Segmenter(undefined, {granularity: "sentence"}) : undefined;
const ABBR = /(?:^|[\s(])(?:mr|mrs|ms|mx|dr|prof|sr|jr|st|vs|e\.g|i\.e|approx|dept|fig|vol|pp|ch|est|jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec)\.$/i;
const paragraphs = (s: string, eachLine = false) =>
  s.replace(/\r\n?|\u2028/g, "\n").replace(/\u2029/g, "\n\n")
    .split(eachLine ? /\n/ : /\n(?:[^\S\n]*\n)+/).filter((p) => p.trim());

// Treat a single line wrap as a space while segmenting. Using a one-to-one
// replacement means every boundary still maps back to the original excerpt.
function splitBlock(block: string): string[] {
  const original = block.trim();
  const flat = original.replace(/\n/g, " ");
  const spans: string[] = [];
  if (sentenceSegmenter) {
    for (const {segment, index} of sentenceSegmenter.segment(flat)) {
      spans.push(original.slice(index, index + segment.length).trim());
    }
  } else {
    spans.push(...original.split(/(?<=[.!?…।！？。])\s+|(?<=[！？。])(?=\S)/u));
  }
  const out: string[] = [];
  for (const p of spans) {
    const prev = out[out.length - 1];
    // "Dr. Rao" and "J. K. Rowling" are not three short sentences. A time
    // can also end a sentence ("3 p.m. We left.") so do not always merge it.
    if (prev && (ABBR.test(prev) || /(?:^|\s)\p{Lu}\.$/u.test(prev) ||
        (/\b[ap]\.m\.\s*$/i.test(prev) && /^\p{Ll}/u.test(p)))) out[out.length - 1] += ` ${p}`;
    else out.push(p);
  }
  return out.filter((x) => /[\p{L}\p{N}]/u.test(x));
}
export const sentences = (s: string): string[] => paragraphs(s).flatMap(splitBlock);

const chars = (s: string) => Array.from(s);
const fmt = (n: number) => n.toLocaleString("en-US");
const dur = (minutes: number) => {
  const total = Math.round(minutes * 60);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return m ? `${m} min ${s} s` : `${s} s`;
};
const capFirst = (w: string) => (w ? w.charAt(0).toLocaleUpperCase() + w.slice(1) : w);
const SMALL = new Set("a an and as at but by en for if in nor of on or per the to v vs via with".split(" "));
function titleCase(s: string) {
  return s.replace(/[\p{L}\p{N}'\u2019]+/gu, (w, idx: number) => {
    const lw = w.toLocaleLowerCase();
    const prev = s.slice(0, idx).trimEnd();
    const first = idx === 0 || /[:.!?\u2014\u2013-]$/.test(prev) || prev === "";
    if (!first && SMALL.has(lw)) return lw;
    return capFirst(lw);
  });
}
function sentenceCase(s: string) {
  const lower = s.toLocaleLowerCase();
  return lower.replace(/(^\s*|[.!?\u2026]\s+)(\p{L})/gu, (_m, p, c) => p + c.toLocaleUpperCase()).replace(/\bi\b/g, "I");
}
function splitIdent(s: string): string[] {
  return s
    .replace(/([\p{Ll}\p{N}])(\p{Lu})/gu, "$1 $2")
    .replace(/(\p{Lu})(\p{Lu}\p{Ll})/gu, "$1 $2")
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean)
    .map((w) => w.toLocaleLowerCase());
}
const perLine = (s: string, f: (w: string[]) => string) => lines(s).map((l) => f(splitIdent(l))).join(nl(s));

function stripDiacritics(s: string) {
  return s
    .normalize("NFD")
    .replace(/\p{M}+/gu, "")
    .replace(/\u00df/g, "ss")
    .replace(/[\u00d8\u00f8]/g, (c) => (c === "\u00d8" ? "O" : "o"))
    .replace(/[\u0141\u0142]/g, (c) => (c === "\u0141" ? "L" : "l"))
    .replace(/[\u00c6\u00e6]/g, (c) => (c === "\u00c6" ? "AE" : "ae"))
    .replace(/\u0152/g, "OE")
    .replace(/\u0153/g, "oe")
    .replace(/\u0110/g, "D")
    .replace(/\u0111/g, "d")
    .normalize("NFC");
}

function escapeRe(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function uniq<T>(a: T[], key: (x: T) => string = (x) => String(x)) {
  const seen = new Set<string>();
  return a.filter((x) => {
    const k = key(x);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

function shuffle<T>(a: T[]): T[] {
  const r = a.slice();
  const buf = new Uint32Array(r.length || 1);
  crypto.getRandomValues(buf);
  for (let i = r.length - 1; i > 0; i--) {
    const j = buf[i] % (i + 1);
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });

/* fancy unicode maps */
function mapAlpha(s: string, upperStart: number, lowerStart: number, digitStart?: number, exceptions: Record<string, string> = {}) {
  return Array.from(s)
    .map((c) => {
      if (exceptions[c]) return exceptions[c];
      const code = c.charCodeAt(0);
      if (c.length === 1 && code >= 65 && code <= 90) return String.fromCodePoint(upperStart + code - 65);
      if (c.length === 1 && code >= 97 && code <= 122) return String.fromCodePoint(lowerStart + code - 97);
      if (digitStart && c.length === 1 && code >= 48 && code <= 57) return String.fromCodePoint(digitStart + code - 48);
      return c;
    })
    .join("");
}
const UPSIDE: Record<string, string> = {
  a: "\u0250", b: "q", c: "\u0254", d: "p", e: "\u01dd", f: "\u025f", g: "\u0183", h: "\u0265", i: "\u1d09", j: "\u027e", k: "\u029e", l: "l", m: "\u026f", n: "u", o: "o", p: "d", q: "b", r: "\u0279", s: "s", t: "\u0287", u: "n", v: "\u028c", w: "\u028d", x: "x", y: "\u028e", z: "z",
  A: "\u2200", B: "\u15fa", C: "\u0186", D: "\u15e1", E: "\u018e", F: "\u2132", G: "\u2141", H: "H", I: "I", J: "\u017f", K: "\u029e", L: "\u02e5", M: "W", N: "N", O: "O", P: "\u0500", Q: "\u038c", R: "\u1d1a", S: "S", T: "\u22a5", U: "\u2229", V: "\u039b", W: "M", X: "X", Y: "\u2144", Z: "Z",
  "1": "\u0196", "2": "\u1105", "3": "\u0190", "4": "\u3123", "5": "\u03db", "6": "9", "7": "\u3125", "8": "8", "9": "6", "0": "0",
  ".": "\u02d9", ",": "'", "'": ",", '"': "\u201e", "?": "\u00bf", "!": "\u00a1", "(": ")", ")": "(", "[": "]", "]": "[", "{": "}", "}": "{", "<": ">", ">": "<", _: "\u203e", "&": "\u214b",
};
const SMALLCAPS: Record<string, string> = { a: "\u1d00", b: "\u0299", c: "\u1d04", d: "\u1d05", e: "\u1d07", f: "\ua730", g: "\u0262", h: "\u029c", i: "\u026a", j: "\u1d0a", k: "\u1d0b", l: "\u029f", m: "\u1d0d", n: "\u0274", o: "\u1d0f", p: "\u1d18", q: "\u01eb", r: "\u0280", s: "\ua731", t: "\u1d1b", u: "\u1d1c", v: "\u1d20", w: "\u1d21", x: "x", y: "\u028f", z: "\u1d22" };


/** Every Unicode letter style at once, for the font generator hub. Script, Fraktur and double-struck borrow the
 * older Letterlike Symbols for the letters missing from the Mathematical Alphanumeric block. */
const upperOnly = (s: string, start: number) => Array.from(s.toUpperCase()).map((c) => (c >= "A" && c <= "Z" ? String.fromCodePoint(start + c.charCodeAt(0) - 65) : c)).join("");
const FONT_STYLES: [string, (s: string) => string][] = [
  ["Bold", (s) => mapAlpha(s, 0x1d400, 0x1d41a, 0x1d7ce)],
  ["Italic", (s) => mapAlpha(s, 0x1d434, 0x1d44e, undefined, { h: "\u210e" })],
  ["Bold italic", (s) => mapAlpha(s, 0x1d468, 0x1d482)],
  ["Cursive (bold script)", (s) => mapAlpha(s, 0x1d4d0, 0x1d4ea)],
  ["Script", (s) => mapAlpha(s, 0x1d49c, 0x1d4b6, undefined, { B: "\u212c", E: "\u2130", F: "\u2131", H: "\u210b", I: "\u2110", L: "\u2112", M: "\u2133", R: "\u211b", e: "\u212f", g: "\u210a", o: "\u2134" })],
  ["Fraktur (gothic)", (s) => mapAlpha(s, 0x1d504, 0x1d51e, undefined, { C: "\u212d", H: "\u210c", I: "\u2111", R: "\u211c", Z: "\u2128" })],
  ["Bold Fraktur", (s) => mapAlpha(s, 0x1d56c, 0x1d586)],
  ["Double-struck", (s) => mapAlpha(s, 0x1d538, 0x1d552, 0x1d7d8, { C: "\u2102", H: "\u210d", N: "\u2115", P: "\u2119", Q: "\u211a", R: "\u211d", Z: "\u2124" })],
  ["Sans-serif", (s) => mapAlpha(s, 0x1d5a0, 0x1d5ba, 0x1d7e2)],
  ["Sans-serif bold", (s) => mapAlpha(s, 0x1d5d4, 0x1d5ee, 0x1d7ec)],
  ["Sans-serif italic", (s) => mapAlpha(s, 0x1d608, 0x1d622)],
  ["Sans-serif bold italic", (s) => mapAlpha(s, 0x1d63c, 0x1d656)],
  ["Monospace", (s) => mapAlpha(s, 0x1d670, 0x1d68a, 0x1d7f6)],
  ["Full-width", (s) => mapAlpha(s, 0xff21, 0xff41, 0xff10).replace(/ /g, "\u3000")],
  ["Circled", (s) => mapAlpha(s, 0x24b6, 0x24d0)],
  ["Negative circled", (s) => upperOnly(s, 0x1f150)],
  ["Squared", (s) => upperOnly(s, 0x1f130)],
  ["Negative squared", (s) => upperOnly(s, 0x1f170)],
  ["Small caps", (s) => Array.from(s.toLowerCase()).map((c) => SMALLCAPS[c] ?? c).join("")],
  ["Upside down", (s) => Array.from(s).reverse().map((c) => UPSIDE[c] ?? c).join("")],
  ["Strikethrough", (s) => Array.from(s).map((c) => (c === "\n" ? c : c + "\u0336")).join("")],
  ["Underline", (s) => Array.from(s).map((c) => (c === "\n" ? c : c + "\u0332")).join("")],
];

/* ---------- processors ---------- */
const DETAIL_ROWS = 1000;
function countBreakdown(text: string, byParagraph: boolean, eachLine = false): ToolOutput {
  const parts = byParagraph ? paragraphs(text, eachLine) : sentences(text);
  const rows: (string | number)[][] = [];
  let wordCount = 0, sentenceCount = 0, longest = 0, hasExcerpt = false;
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i].trim();
    const length = words(part).length;
    const count = byParagraph ? splitBlock(part).length : 1;
    wordCount += length;
    sentenceCount += count;
    longest = Math.max(longest, length);
    if (i >= DETAIL_ROWS) continue;
    // Limit per-cell memory and avoid cutting through an emoji or accent.
    const excerpt = part.replace(/\s+/g, " ");
    const chars = excerpt.length > 140 ? graphemes(excerpt) : [];
    const preview = chars.length > 140 ? chars.slice(0, 140).join("") + "…" : excerpt;
    hasExcerpt ||= preview !== excerpt;
    rows.push(byParagraph ? [i + 1, length, count, preview] : [i + 1, length, preview]);
  }
  const average = parts.length ? (wordCount / parts.length).toFixed(1) : "0.0";
  const notes: string[] = [];
  if (parts.length > DETAIL_ROWS) notes.push(`Totals include all ${fmt(parts.length)} ${byParagraph ? "paragraphs" : "sentences"}. The table shows the first ${fmt(DETAIL_ROWS)}.`);
  if (hasExcerpt) notes.push("An ellipsis marks a shortened preview. Counts include the full text.");
  return {
    stats: byParagraph ? [
      {label:"Paragraphs", value:fmt(parts.length)}, {label:"Words", value:fmt(wordCount)},
      {label:"Sentences", value:fmt(sentenceCount)}, {label:"Average words per paragraph", value:average},
      {label:"Longest paragraph (words)", value:fmt(longest)},
    ] : [
      {label:"Sentences", value:fmt(parts.length)}, {label:"Average words per sentence", value:average},
      {label:"Words", value:fmt(wordCount)}, {label:"Longest sentence (words)", value:fmt(longest)},
    ],
    table: { columns: byParagraph ? ["Paragraph","Words","Sentences","Preview"] : ["Sentence","Words","Preview"], rows },
    notes,
  };
}

export const processors: EngineModule = {
  "word-counter": (i) => {
    const s = T(i);
    const w = words(s);
    return {
      stats: [
        { label: "Words", value: fmt(w.length) },
        { label: "Characters", value: fmt(graphemes(s).length) },
        { label: "Characters (no spaces)", value: fmt(graphemes(s.replace(/\s/g, "")).length) },
        { label: "Sentences", value: fmt(sentences(s).length) },
        { label: "Paragraphs", value: fmt(paragraphs(s).length) },
        { label: "Reading time", value: dur(w.length / 238) },
      ],
    };
  },
  "character-counter": (i) => {
    const s = T(i);
    const bytes = new TextEncoder().encode(s).length;
    return {
      stats: [
        { label: "Characters", value: fmt(graphemes(s).length) },
        { label: "Characters (no spaces)", value: fmt(graphemes(s.replace(/\s/g, "")).length) },
        { label: "Code points", value: fmt(chars(s).length) },
        { label: "UTF-16 units (JS length)", value: fmt(s.length) },
        { label: "UTF-8 bytes", value: fmt(bytes) },
        { label: "Letters", value: fmt((s.match(/\p{L}/gu) ?? []).length) },
        { label: "Digits", value: fmt((s.match(/\p{N}/gu) ?? []).length) },
        { label: "Spaces", value: fmt((s.match(/ /g) ?? []).length) },
      ],
    };
  },
  "character-counter-no-spaces": (i) => {
    const s = T(i);
    return {
      stats: [
        { label: "Characters without spaces", value: fmt(graphemes(s.replace(/\s/g, "")).length) },
        { label: "Characters with spaces", value: fmt(graphemes(s).length) },
        { label: "Whitespace characters", value: fmt((s.match(/\s/g) ?? []).length) },
      ],
    };
  },
  "sentence-counter": (i) => countBreakdown(T(i), false),
  "paragraph-counter": (i, o) => countBreakdown(T(i), true, o.breaks === "line"),
  "line-counter": (i) => {
    const l = lines(T(i));
    return {
      stats: [
        { label: "Lines", value: fmt(l.length) },
        { label: "Non-empty lines", value: fmt(l.filter((x) => x.trim()).length) },
        { label: "Empty lines", value: fmt(l.filter((x) => !x.trim()).length) },
        { label: "Longest line (chars)", value: fmt(l.reduce((m, x) => Math.max(m, graphemes(x).length), 0)) },
      ],
    };
  },
  "reading-time-calculator": (i, o) => {
    const w = words(T(i)).length;
    const wpm = Number(o.wpm) || 238;
    return { stats: [{ label: "Reading time", value: dur(w / wpm) }, { label: "Words", value: fmt(w) }, { label: "Speed", value: `${wpm} words/min` }] };
  },
  "speaking-time-calculator": (i, o) => {
    const w = words(T(i)).length;
    const wpm = Number(o.wpm) || 140;
    return { stats: [{ label: "Speaking time", value: dur(w / wpm) }, { label: "Words", value: fmt(w) }, { label: "Pace", value: `${wpm} words/min` }] };
  },
  "vowel-counter": (i) => {
    const s = stripDiacritics(T(i)).toLowerCase();
    const v = (s.match(/[aeiou]/g) ?? []).length;
    const c = (s.match(/[b-df-hj-np-tv-z]/g) ?? []).length;
    return { stats: [{ label: "Vowels", value: fmt(v) }, { label: "Consonants", value: fmt(c) }] };
  },
  "text-statistics": (i) => {
    const s = T(i);
    const w = words(s);
    const uniqW = new Set(w.map((x) => x.toLocaleLowerCase()));
    const avgLen = w.length ? w.reduce((a, x) => a + graphemes(x).length, 0) / w.length : 0;
    return {
      stats: [
        { label: "Words", value: fmt(w.length) },
        { label: "Unique words", value: fmt(uniqW.size) },
        { label: "Characters", value: fmt(graphemes(s).length) },
        { label: "Sentences", value: fmt(sentences(s).length) },
        { label: "Paragraphs", value: fmt(paragraphs(s).length) },
        { label: "Lines", value: fmt(lines(s).length) },
        { label: "Average word length", value: avgLen.toFixed(2) },
        { label: "Type-token ratio", value: w.length ? `${((uniqW.size / w.length) * 100).toFixed(1)}%` : "0%" },
      ],
    };
  },
  "count-occurrences": (i, o) => {
    const s = T(i);
    const needle = String(o.find ?? "");
    if (!needle) throw new ToolError("Type the word or phrase to count in the \u201cFind\u201d box.");
    const flags = o.caseSensitive ? "g" : "gi";
    const re = o.wholeWord ? new RegExp(`(?<![\\p{L}\\p{N}_])${escapeRe(needle)}(?![\\p{L}\\p{N}_])`, flags + "u") : new RegExp(escapeRe(needle), flags + "u");
    // Count every match, but retain only enough context to check the first few.
    const rows: string[][] = [];
    let count = 0;
    for (const m of s.matchAll(re)) {
      count++;
      if (rows.length >= 8) continue;
      const start = m.index, end = start + m[0].length;
      rows.push([String(count), (start > 28 ? "…" : "") + s.slice(Math.max(0, start - 28), start),
        m[0].length > 64 ? m[0].slice(0, 64) + "…" : m[0], s.slice(end, end + 28) + (end + 28 < s.length ? "…" : "")]);
    }
    return { stats: [{ label: `Occurrences of \u201c${needle}\u201d`, value: fmt(count) }],
      ...(count ? { table: { columns: ["#", "Before", "Match", "After"], rows } } : {}),
      ...(count > rows.length ? { notes: ["Showing the first eight matches. The total includes every non-overlapping match."] } : {}),
    };
  },

  /* case */
  "case-converter": (i, o) => {
    const s = T(i);
    const m = String(o.mode || "upper");
    const map: Record<string, (s: string) => string> = {
      upper: (x) => x.toLocaleUpperCase(),
      lower: (x) => x.toLocaleLowerCase(),
      title: titleCase,
      sentence: sentenceCase,
      toggle: (x) => Array.from(x).map((c) => (c === c.toLocaleUpperCase() ? c.toLocaleLowerCase() : c.toLocaleUpperCase())).join(""),
      capitalize: (x) => x.replace(/[\p{L}\p{N}'\u2019]+/gu, (w) => capFirst(w.toLocaleLowerCase())),
    };
    return out((map[m] ?? map.upper)(s));
  },
  "uppercase-converter": (i) => out(T(i).toLocaleUpperCase()),
  "lowercase-converter": (i) => out(T(i).toLocaleLowerCase()),
  "title-case-converter": (i) => out(titleCase(T(i))),
  "sentence-case-converter": (i) => out(sentenceCase(T(i))),
  "toggle-case-converter": (i) => out(Array.from(T(i)).map((c) => (c === c.toLocaleUpperCase() ? c.toLocaleLowerCase() : c.toLocaleUpperCase())).join("")),
  "capitalize-words": (i) => out(T(i).replace(/[\p{L}\p{N}'\u2019]+/gu, (w) => capFirst(w.toLocaleLowerCase()))),
  "alternating-case": (i) => {
    let k = 0;
    return out(Array.from(T(i)).map((c) => (/\p{L}/u.test(c) ? (k++ % 2 ? c.toLocaleUpperCase() : c.toLocaleLowerCase()) : c)).join(""));
  },
  "camel-case-converter": (i) => out(perLine(T(i), (w) => w.map((x, k) => (k ? capFirst(x) : x)).join(""))),
  "pascal-case-converter": (i) => out(perLine(T(i), (w) => w.map(capFirst).join(""))),
  "snake-case-converter": (i) => out(perLine(T(i), (w) => w.join("_"))),
  "kebab-case-converter": (i) => out(perLine(T(i), (w) => w.join("-"))),
  "constant-case-converter": (i) => out(perLine(T(i), (w) => w.join("_").toUpperCase())),
  "dot-case-converter": (i) => out(perLine(T(i), (w) => w.join("."))),

  /* lines */
  "remove-duplicate-lines": (i, o) => {
    const s = T(i);
    const key = (l: string) => {
      let k = o.trim ? l.trim() : l;
      if (!o.caseSensitive) k = k.toLocaleLowerCase();
      return k;
    };
    const l = lines(s);
    const r = uniq(l, key);
    return out(r.join(nl(s)), { stats: [{ label: "Lines removed", value: fmt(l.length - r.length) }] });
  },
  "sort-lines": (i, o) => {
    const s = T(i);
    let l = lines(s);
    const mode = String(o.order || "az");
    if (o.ignoreEmpty) l = l.filter((x) => x.trim());
    const cmp = o.caseSensitive ? (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0) : (a: string, b: string) => collator.compare(a, b);
    if (mode === "az") l.sort(cmp);
    else if (mode === "za") l.sort((a, b) => cmp(b, a));
    else if (mode === "len") l.sort((a, b) => graphemes(a).length - graphemes(b).length || cmp(a, b));
    else if (mode === "len-desc") l.sort((a, b) => graphemes(b).length - graphemes(a).length || cmp(a, b));
    else if (mode === "num") l.sort((a, b) => (parseFloat(a) || 0) - (parseFloat(b) || 0));
    return out(l.join(nl(s)));
  },
  "reverse-lines": (i) => out(lines(T(i)).reverse().join(nl(T(i)))),
  "shuffle-lines": (i) => out(shuffle(lines(T(i))).join(nl(T(i)))),
  "remove-empty-lines": (i, o) => out(lines(T(i)).filter((l) => (o.whitespaceOnly === false ? l !== "" : l.trim() !== "")).join(nl(T(i)))),
  "remove-extra-spaces": (i) => out(lines(T(i)).map((l) => l.replace(/[ \t\u00a0]{2,}/g, " ").trim()).join(nl(T(i)))),
  "remove-line-breaks": (i, o) => {
    const s = T(i);
    if (o.keepParagraphs) return out(paragraphs(s).map((p) => p.replace(/\s*\r?\n\s*/g, " ").trim()).join("\n\n"));
    return out(s.replace(/\s*(\r\n|\r|\n)\s*/g, String(o.joiner ?? " ")).trim());
  },
  "remove-leading-spaces": (i) => out(lines(T(i)).map((l) => l.replace(/^[ \t\u00a0]+/, "")).join(nl(T(i)))),
  "remove-trailing-spaces": (i) => out(lines(T(i)).map((l) => l.replace(/[ \t\u00a0]+$/, "")).join(nl(T(i)))),
  "trim-lines": (i) => out(lines(T(i)).map((l) => l.trim()).join(nl(T(i)))),
  "remove-all-spaces": (i, o) => out(o.allWhitespace ? T(i).replace(/\s+/g, "") : T(i).replace(/[ \u00a0]+/g, "")),
  "add-line-numbers": (i, o) => {
    const l = lines(T(i));
    const start = Number(o.start ?? 1);
    const sep = String(o.separator ?? ". ");
    const width = String(start + l.length - 1).length;
    return out(l.map((x, k) => `${o.pad ? String(start + k).padStart(width, "0") : start + k}${sep}${x}`).join(nl(T(i))));
  },
  "remove-line-numbers": (i) => out(lines(T(i)).map((l) => l.replace(/^\s*\d+[.):\]\-\u2013]?\s?/, "")).join(nl(T(i)))),
  "text-reverser": (i, o) => {
    const s = T(i);
    const m = String(o.mode || "chars");
    if (m === "words") return out(lines(s).map((l) => l.split(/(\s+)/).reverse().join("")).join(nl(s)));
    if (m === "each-word") return out(s.replace(/[^\s]+/g, (w) => graphemes(w).reverse().join("")));
    return out(graphemes(s).reverse().join(""));
  },
  "word-frequency-counter": (i, o) => {
    const STOP = new Set("the a an and or but of to in on at for with is are was were be been it its this that as by from i you he she we they not".split(" "));
    const counts = new Map<string, number>();
    for (const w of words(T(i))) {
      const k = o.caseSensitive ? w : w.toLocaleLowerCase();
      if (o.skipStop && STOP.has(k.toLowerCase())) continue;
      counts.set(k, (counts.get(k) ?? 0) + 1);
    }
    const total = [...counts.values()].reduce((a, b) => a + b, 0);
    const rows = [...counts.entries()].sort((a, b) => b[1] - a[1] || collator.compare(a[0], b[0])).slice(0, Number(o.limit) || 100);
    return {
      table: { columns: ["Word", "Count", "Share"], rows: rows.map(([w, c]) => [w, c, `${((c / total) * 100).toFixed(2)}%`]) },
      text: rows.map(([w, c]) => `${w}\t${c}`).join("\n"),
    };
  },
  "find-and-replace": (i, o) => {
    const s = T(i);
    const find = String(o.find ?? "");
    if (!find) throw new ToolError("Type what to find in the \u201cFind\u201d box.");
    let re: RegExp;
    try {
      const flags = "g" + (o.caseSensitive ? "" : "i") + "u" + (o.regex ? "m" : "");
      re = o.regex ? new RegExp(find, flags) : new RegExp(o.wholeWord ? `(?<![\\p{L}\\p{N}_])${escapeRe(find)}(?![\\p{L}\\p{N}_])` : escapeRe(find), flags);
    } catch (e) {
      throw new ToolError(`That regular expression is invalid: ${(e as Error).message}`);
    }
    let n = 0;
    const r = s.replace(re, (...m) => {
      n++;
      if (!o.regex) return String(o.replace ?? "");
      return String(o.replace ?? "").replace(/\$(\d+|&)/g, (_x, g) => (g === "&" ? m[0] : m[Number(g)] ?? ""));
    });
    return out(r, { stats: [{ label: "Replacements", value: fmt(n) }] });
  },
  "text-repeater": (i, o) => {
    const n = Math.max(0, Math.min(10000, Math.floor(Number(o.count ?? 3))));
    const sep = String(o.separator ?? "\\n").replace(/\\n/g, "\n").replace(/\\t/g, "\t");
    if (T(i).length * n > 20_000_000) throw new ToolError("That would create more than 20 million characters. Lower the repeat count.");
    return out(Array(n).fill(T(i)).join(sep));
  },
  "duplicate-word-remover": (i, o) => {
    const seen = new Set<string>();
    // Unicode-aware boundaries: \b only knows ASCII, so "caf\u00e9 caf\u00e9" would slip through.
    if (o.mode === "adjacent") return out(T(i).replace(/(?<![\p{L}\p{N}_'\u2019])([\p{L}\p{N}'\u2019]+)(?:\s+\1(?![\p{L}\p{N}_'\u2019]))+/giu, "$1"));
    return out(
      T(i).replace(/([\p{L}\p{N}'\u2019]+)(\s*)/gu, (m, w, sp) => {
        const k = o.caseSensitive ? w : w.toLocaleLowerCase();
        if (seen.has(k)) return "";
        seen.add(k);
        return w + sp;
      }).trim(),
    );
  },
  "repeated-character-remover": (i, o) => {
    const max = Math.max(1, Number(o.max ?? 1));
    return out(graphemes(T(i)).reduce<{ r: string[]; run: number }>((acc, c) => {
      const prev = acc.r[acc.r.length - 1];
      acc.run = prev === c ? acc.run + 1 : 1;
      if (acc.run <= max) acc.r.push(c);
      return acc;
    }, { r: [], run: 0 }).r.join(""));
  },
  "word-shuffler": (i) => out(lines(T(i)).map((l) => shuffle(l.split(/\s+/).filter(Boolean)).join(" ")).join(nl(T(i)))),
  "sort-words": (i, o) => {
    const w = T(i).split(/\s+/).filter(Boolean).sort(collator.compare);
    if (o.order === "za") w.reverse();
    return out(w.join(" "));
  },
  "unique-words": (i) => out(uniq(words(T(i)), (w) => w.toLocaleLowerCase()).join("\n")),
  "diacritics-remover": (i) => out(stripDiacritics(T(i))),
  "punctuation-remover": (i, o) => out(o.keepApostrophes ? T(i).replace(/(?!['\u2019])\p{P}/gu, "") : T(i).replace(/\p{P}/gu, "")),
  "remove-emoji": (i) => out(T(i).replace(/(\p{Extended_Pictographic}|\p{Regional_Indicator})(\u200d\p{Extended_Pictographic}|\ufe0f|\p{Emoji_Modifier}|\p{Regional_Indicator})*/gu, "").replace(/[ \t]{2,}/g, " ")),
  "remove-html-tags": (i) => {
    const s = T(i).replace(/<(script|style)[\s\S]*?<\/\1>/gi, "").replace(/<br\s*\/?>/gi, "\n").replace(/<\/(p|div|li|h[1-6]|tr)>/gi, "\n").replace(/<[^>]+>/g, "");
    const ta = typeof document !== "undefined" ? document.createElement("textarea") : null;
    if (ta) {
      ta.innerHTML = s;
      return out(ta.value.replace(/\n{3,}/g, "\n\n").trim());
    }
    return out(s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim());
  },
  "number-extractor": (i, o) => {
    const m = T(i).match(o.integersOnly ? /-?\d+/g : /-?\d+(?:[.,]\d+)*(?:[eE][-+]?\d+)?/g) ?? [];
    return out(m.join("\n"), { stats: [{ label: "Numbers found", value: fmt(m.length) }] });
  },
  "email-extractor": (i, o) => {
    let m: string[] = [...(T(i).match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) ?? [])];
    if (o.unique !== false) m = uniq(m, (x) => x.toLowerCase());
    return out(m.join("\n"), { stats: [{ label: "Emails found", value: fmt(m.length) }] });
  },
  "url-extractor": (i, o) => {
    let m = (T(i).match(/\bhttps?:\/\/[^\s<>"'`)\]]+/gi) ?? []).map((u) => u.replace(/[.,;:!?]+$/, ""));
    if (o.unique !== false) m = uniq(m);
    return out(m.join("\n"), { stats: [{ label: "URLs found", value: fmt(m.length) }] });
  },
  "hashtag-extractor": (i) => {
    const m = uniq(T(i).match(/(?<![\p{L}\p{N}_])#[\p{L}\p{N}_]+/gu) ?? [], (x) => x.toLowerCase());
    return out(m.join("\n"), { stats: [{ label: "Hashtags found", value: fmt(m.length) }] });
  },
  "mention-extractor": (i) => {
    const m = uniq(T(i).match(/(?<![\p{L}\p{N}_.@])@[A-Za-z0-9_](?:[A-Za-z0-9_.]*[A-Za-z0-9_])?/gu) ?? [], (x) => x.toLowerCase());
    return out(m.join("\n"), { stats: [{ label: "Mentions found", value: fmt(m.length) }] });
  },
  "phone-number-extractor": (i) => {
    const m = uniq((T(i).match(/(?:\+?\d[\d\s().-]{6,}\d)/g) ?? []).map((x) => x.trim()).filter((x) => x.replace(/\D/g, "").length >= 7 && x.replace(/\D/g, "").length <= 15));
    return out(m.join("\n"), { stats: [{ label: "Phone-like numbers", value: fmt(m.length) }] });
  },
  "text-cleaner": (i) => {
    const s = T(i)
      .replace(/[\u200b-\u200d\ufeff\u00ad]/g, "")
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
      .replace(/\u00a0/g, " ")
      .replace(/[\u201c\u201d]/g, '"')
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[ \t]+/g, " ")
      .replace(/ *(\r\n|\r|\n) */g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
    return out(s);
  },
  "unicode-normalizer": (i, o) => out(T(i).normalize((String(o.form || "NFC") as "NFC"))),
  "whitespace-normalizer": (i) => out(T(i).replace(/[\t\u00a0\u1680\u2000-\u200a\u202f\u205f\u3000]/g, " ").replace(/[\u2028\u2029]/g, "\n").replace(/ {2,}/g, " ")),
  "line-break-converter": (i, o) => {
    const to = o.to === "crlf" ? "\r\n" : o.to === "cr" ? "\r" : "\n";
    return out(T(i).replace(/\r\n|\r|\n/g, to));
  },
  "tab-to-spaces": (i, o) => {
    const n = Math.max(1, Number(o.size ?? 4));
    return out(lines(T(i)).map((l) => {
      let col = 0;
      return Array.from(l).map((c) => {
        if (c === "\t") {
          const pad = n - (col % n);
          col += pad;
          return " ".repeat(pad);
        }
        col++;
        return c;
      }).join("");
    }).join(nl(T(i))));
  },
  "spaces-to-tabs": (i, o) => {
    const n = Math.max(1, Number(o.size ?? 4));
    return out(lines(T(i)).map((l) => l.replace(/^ +/, (m) => "\t".repeat(Math.floor(m.length / n)) + " ".repeat(m.length % n))).join(nl(T(i))));
  },
  "smart-quotes": (i) =>
    out(
      T(i)
        .replace(/(^|[\s(\[{<\u2014\u2013-])"/g, "$1\u201c")
        .replace(/"/g, "\u201d")
        .replace(/(\p{L})'(\p{L})/gu, "$1\u2019$2")
        // abbreviated years ('90s, '26) take an apostrophe, not an opening quote
        .replace(/(^|[\s(\[{<\u2014\u2013-])'(?=\d)/g, "$1\u2019")
        .replace(/(^|[\s(\[{<\u2014\u2013-])'/g, "$1\u2018")
        .replace(/'/g, "\u2019")
        .replace(/\.\.\./g, "\u2026")
        .replace(/ -- /g, " \u2013 "),
    ),
  "straight-quotes": (i) => out(T(i).replace(/[\u201c\u201d\u201e\u201f\u2033]/g, '"').replace(/[\u2018\u2019\u201a\u201b\u2032]/g, "'").replace(/\u2026/g, "...")),
  "add-prefix-suffix": (i, o) => {
    const l = lines(T(i));
    return out(l.map((x) => (o.skipEmpty && !x.trim() ? x : `${o.prefix ?? ""}${x}${o.suffix ?? ""}`)).join(nl(T(i))));
  },
  "join-lines": (i, o) => {
    const sep = String(o.separator ?? ", ").replace(/\\n/g, "\n").replace(/\\t/g, "\t");
    let l = lines(T(i));
    if (o.skipEmpty !== false) l = l.filter((x) => x.trim());
    if (o.trim !== false) l = l.map((x) => x.trim());
    const q = String(o.quote ?? "");
    return out(l.map((x) => q + x + q).join(sep));
  },
  "text-splitter": (i, o) => {
    const by = String(o.delimiter ?? ",").replace(/\\n/g, "\n").replace(/\\t/g, "\t");
    if (!by) throw new ToolError("Enter a delimiter to split on, for example a comma.");
    let parts = T(i).split(by);
    if (o.trim !== false) parts = parts.map((p) => p.trim());
    if (o.skipEmpty !== false) parts = parts.filter(Boolean);
    return out(parts.join("\n"), { stats: [{ label: "Pieces", value: fmt(parts.length) }] });
  },
  "word-wrap": (i, o) => {
    const width = Math.max(1, Number(o.width ?? 80));
    return out(
      lines(T(i))
        .map((l) => {
          const ws = l.split(/ +/);
          const rows: string[] = [];
          let cur = "";
          for (const w of ws) {
            if (!cur) cur = w;
            else if ((cur + " " + w).length <= width) cur += " " + w;
            else {
              rows.push(cur);
              cur = w;
            }
            while (o.breakLong && cur.length > width) {
              rows.push(cur.slice(0, width));
              cur = cur.slice(width);
            }
          }
          rows.push(cur);
          return rows.join("\n");
        })
        .join("\n"),
    );
  },
  "filter-lines": (i, o) => {
    const q = String(o.query ?? "");
    let test: (l: string) => boolean;
    if (o.regex) {
      let re: RegExp;
      try {
        re = new RegExp(q, o.caseSensitive ? "u" : "iu");
      } catch (e) {
        throw new ToolError(`Invalid regular expression: ${(e as Error).message}`);
      }
      test = (l) => re.test(l);
    } else test = o.caseSensitive ? (l) => l.includes(q) : (l) => l.toLocaleLowerCase().includes(q.toLocaleLowerCase());
    const l = lines(T(i));
    const r = l.filter((x) => (o.mode === "remove" ? !test(x) : test(x)));
    return out(r.join(nl(T(i))), { stats: [{ label: "Lines kept", value: `${fmt(r.length)} of ${fmt(l.length)}` }] });
  },
  "column-extractor": (i, o) => {
    const d = String(o.delimiter ?? ",").replace(/\\t/g, "\t");
    const idx = Math.max(1, Number(o.column ?? 1)) - 1;
    return out(lines(T(i)).map((l) => (l.split(d)[idx] ?? "").trim()).join("\n"));
  },
  "random-line-picker": (i, o) => {
    const l = lines(T(i)).filter((x) => x.trim());
    if (!l.length) throw new ToolError("Add at least one line to pick from.");
    const n = Math.max(1, Math.min(l.length, Number(o.count ?? 1)));
    return out(shuffle(l).slice(0, n).join("\n"));
  },
  "palindrome-checker": (i) => {
    const s = stripDiacritics(T(i)).toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
    if (!s) throw new ToolError("Type a word or sentence to check.");
    const p = s === Array.from(s).reverse().join("");
    return { stats: [{ label: "Palindrome", value: p ? "Yes" : "No" }, { label: "Compared (letters and digits only)", value: s }] };
  },
  "anagram-checker": (i) => {
    const norm = (x: string) => Array.from(stripDiacritics(x).toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")).sort().join("");
    const a = norm(T(i));
    const b = norm(i.text2 ?? "");
    if (!a || !b) throw new ToolError("Enter text in both boxes.");
    return { stats: [{ label: "Anagrams", value: a === b ? "Yes" : "No" }] };
  },
  "upside-down-text": (i) => out(Array.from(T(i)).reverse().map((c) => UPSIDE[c] ?? c).join("")),
  "small-caps-text": (i) => out(Array.from(T(i).toLowerCase()).map((c) => SMALLCAPS[c] ?? c).join("")),
  "font-generator": (i) => {
    const s = T(i).replace(/\r?\n/g, " ").trim();
    if (!s) throw new ToolError("Type some text to see it in every style.");
    if (s.length > 500) throw new ToolError("Keep it under 500 characters; fancy fonts are for names, bios and short posts.");
    const rows = FONT_STYLES.map(([name, f]) => [name, f(s)]);
    return { text: rows.map((r) => r[1]).join("\n"), table: { columns: ["Style", "Text"], rows }, notes: ["These are Unicode characters, not a font file, so they paste anywhere that shows text. Screen readers may read them oddly or not at all, so keep important words in plain text."] };
  },
  "bold-text-generator": (i) => out(mapAlpha(T(i), 0x1d400, 0x1d41a, 0x1d7ce)),
  "italic-text-generator": (i) => out(mapAlpha(T(i), 0x1d434, 0x1d44e, undefined, { h: "\u210e" })),
  "cursive-text-generator": (i) => out(mapAlpha(T(i), 0x1d4d0, 0x1d4ea)),
  "monospace-text-generator": (i) => out(mapAlpha(T(i), 0x1d670, 0x1d68a, 0x1d7f6)),
  "double-struck-text-generator": (i) => out(mapAlpha(T(i), 0x1d538, 0x1d552, 0x1d7d8, { C: "\u2102", H: "\u210d", N: "\u2115", P: "\u2119", Q: "\u211a", R: "\u211d", Z: "\u2124" })),
  "strikethrough-text-generator": (i) => out(Array.from(T(i)).map((c) => (c === "\n" ? c : c + "\u0336")).join("")),
  "underline-text-generator": (i) => out(Array.from(T(i)).map((c) => (c === "\n" ? c : c + "\u0332")).join("")),
  "text-template-replacer": (i) => {
    const tpl = T(i);
    const raw = (i.text2 ?? "").trim();
    if (!raw) throw new ToolError("Add values in the second box: one \u201cname = value\u201d per line, or a JSON object.");
    let vars: Record<string, string> = {};
    if (raw.startsWith("{")) {
      try {
        vars = JSON.parse(raw);
      } catch {
        throw new ToolError("The values look like JSON but don't parse. Check quotes and commas.");
      }
    } else for (const l of lines(raw)) {
      const m = l.match(/^\s*([^=:]+?)\s*[=:]\s*(.*)$/);
      if (m) vars[m[1]] = m[2];
    }
    const missing = new Set<string>();
    const r = tpl.replace(/\{\{\s*([\w.-]+)\s*\}\}/g, (m, k) => {
      if (k in vars) return String(vars[k]);
      missing.add(k);
      return m;
    });
    return out(r, missing.size ? { warnings: [`No value for: ${[...missing].join(", ")}`] } : {});
  },
};
