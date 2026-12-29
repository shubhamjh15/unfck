import { preferredTool, searchLabel } from "./search-intent";

/**
 * Tool search (PRD \u00a72.2). Understands intent and synonyms ("make pdf smaller" \u2192
 * Compress PDF), formats ("png webp"), partial words and small typos. Returns
 * only registered tools, ranked by score.
 */

export interface CatalogItem {
  id: string;
  name: string;
  description: string;
  category: string;
  categoryName: string;
  keywords: string[];
  aliases: string[];
  formats: string[];
  picker?: {accept?: string; text?: boolean};
  featured: boolean;
  addedAt: string;
}

/** Synonym groups: any word in a group also matches the group's canonical word. */
const SYNONYMS: [string, string[]][] = [
  ["compress", ["smaller", "shrink", "reduce", "optimize", "optimise", "minimize", "squeeze", "lighter", "decrease size", "compressor", "smaller size", "less size"]],
  ["merge", ["combine", "join", "concatenate", "append", "unite", "glue", "merger", "joiner", "together"]],
  ["split", ["separate", "divide", "cut", "break", "splitter", "chunk"]],
  ["convert", ["change", "turn", "transform", "make", "into", "export", "save as", "converter", "to"]],
  ["remove", ["delete", "erase", "strip", "clear", "get rid", "eliminate", "remover", "without"]],
  ["extract", ["get", "pull", "rip", "grab", "take out", "export", "extractor"]],
  ["format", ["beautify", "prettify", "pretty", "indent", "tidy", "clean up", "formatter", "beautifier", "prettier", "lint"]],
  ["minify", ["compact", "uglify", "minifier", "minified"]],
  ["image", ["picture", "photo", "pic", "img", "images", "pictures", "photos", "screenshot", "jpg", "jpeg", "png"]],
  ["audio", ["sound", "music", "song", "voice", "mp3", "track"]],
  ["video", ["movie", "clip", "film", "mp4", "recording", "footage"]],
  ["pdf", ["pdfs", "acrobat", "document"]],
  ["docx", ["word", "doc", "microsoft word", "ms word"]],
  ["xlsx", ["excel", "spreadsheet", "xls", "sheet", "workbook"]],
  ["resize", ["scale", "dimensions", "resizer", "enlarge", "make bigger", "width height"]],
  ["rotate", ["turn", "rotation", "rotator", "spin"]],
  ["generate", ["create", "make", "generator", "new", "random", "build"]],
  ["count", ["counter", "how many", "number of", "length"]],
  ["qr", ["qrcode", "qr code"]],
  ["password", ["passcode", "passwd", "pwd"]],
  ["calculate", ["calculator", "calc", "compute", "work out"]],
  ["text", ["words", "string", "letters", "characters", "copy"]],
  ["color", ["colour", "hex", "rgb", "palette"]],
  ["timestamp", ["epoch", "unix time", "unix"]],
  ["background", ["bg"]],
  ["watermark", ["stamp", "logo on"]],
  ["unlock", ["decrypt", "remove password"]],
  ["sign", ["signature"]],
  ["gif", ["animated", "animation"]],
  ["hash", ["checksum", "digest", "md5", "sha"]],
  ["encode", ["encoder", "escape", "encoding"]],
  ["decode", ["decoder", "unescape", "decoding", "read"]],
  ["duplicate", ["duplicates", "dedupe", "repeated", "unique"]],
  ["trim", ["cut", "shorten", "crop"]],
];

const STOP = new Set(["a", "an", "the", "my", "of", "for", "online", "free", "tool", "tools", "file", "files", "i", "want", "need", "how", "do", "can", "please", "with", "from", "in", "and", "app", "unfck", "it", "is", "this", "that", "are", "there", "does", "what", "me", "you", "your", "best", "way", "these", "them", "on", "two", "to"]);

const norm = (s: string) => s.toLowerCase().replace(/(?:->|=>|→|⇒)/g, " to ").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9+#./ ]+/g, " ").replace(/\s+/g, " ").trim();
const tokens = (s: string) => norm(s).split(" ").filter((t) => t && !STOP.has(t));

const synonymMap = new Map<string, string>();
for (const [canon, words] of SYNONYMS) for (const w of words) for (const t of tokens(w)) if (!synonymMap.has(t)) synonymMap.set(t, canon);

function expand(t: string): string[] {
  const out = [t];
  const s = synonymMap.get(t);
  if (s && s !== t) out.push(s);
  if (t.endsWith("s") && t.length > 3) out.push(t.slice(0, -1));
  return out;
}

/** Damerau\u2013Levenshtein distance capped at 2. */
function dist(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 2) return 3;
  const d: number[][] = Array.from({ length: a.length + 1 }, (_x, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    let rowMin = 99;
    for (let j = 1; j <= b.length; j++) {
      const c = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      rowMin = Math.min(rowMin, d[i][j]);
    }
    if (rowMin > 2) return 3;
  }
  return d[a.length][b.length];
}

interface Indexed {
  item: CatalogItem;
  name: string[];
  strong: string[]; // aliases + formats
  weak: string[]; // keywords + description + category
  title: string;
  phrase: string;
}

export class ToolSearch {
  private idx: Indexed[];
  private vocab: Set<string>;
  private ids: Set<string>;
  constructor(items: CatalogItem[]) {
    this.ids = new Set(items.map((item) => item.id));
    this.idx = items.map((item) => {
      const name = tokens(item.name);
      const strong = [...new Set([...item.aliases.flatMap(tokens), ...item.formats.map((f) => f.toLowerCase())])];
      const weak = [...new Set([...item.keywords.flatMap(tokens), ...tokens(item.description), ...tokens(item.categoryName), item.category])];
      return { item, name, strong, weak, title: norm(item.name), phrase: norm([item.name, ...item.aliases, ...item.keywords].join(" | ")) };
    });
    this.vocab = new Set(this.idx.flatMap((x) => [...x.name, ...x.strong, ...x.weak]).filter((w) => w.length >= 4));
  }

  /** Correct a query token to a known vocabulary word when it's a likely typo. */
  private fix(t: string): string | null {
    if (t.length < 4 || t.length > 28 || /\d/.test(t) || this.vocab.has(t) || synonymMap.has(t)) return null;
    let best: string | null = null, bd = 3;
    for (const w of this.vocab) {
      const d = dist(t, w);
      if (d < bd || (d === bd && best && w.length < best.length)) {
        bd = d;
        best = w;
      }
    }
    return bd <= (t.length >= 7 ? 2 : 1) ? best : null;
  }

  search(query: string, limit = 50): CatalogItem[] {
    // Keep the keystroke path bounded if someone pastes a long document.
    const q = norm(searchLabel(query.slice(0, 240)));
    if (!q || limit <= 0) return [];
    const target = preferredTool(q, this.ids);
    const raw = tokens(q);
    const qt = [...new Set(raw.length ? raw : q.split(" "))].slice(0, 12);
    const groups = qt.map((t) => {
      const fixed = this.fix(t);
      return [...new Set([...expand(t), ...(fixed ? expand(fixed) : [])])];
    });
    const scored: { s: number; item: CatalogItem }[] = [];
    for (const x of this.idx) {
      if (x.title === q || x.item.id === target) {
        scored.push({ s: x.title === q ? 500 : 400, item: x.item });
        continue;
      }
      let score = 0, matched = 0;
      for (const g of groups) {
        let best = 0;
        for (const t of g) {
          const syn = t !== g[0] ? 0.85 : 1;
          const partial = (arr: string[]) => arr.some((w) => w.startsWith(t) && t.length >= 2);
          if (x.name.includes(t)) best = Math.max(best, 10 * syn);
          else if (partial(x.name)) best = Math.max(best, 7 * syn);
          if (x.strong.includes(t)) best = Math.max(best, 7 * syn);
          else if (partial(x.strong)) best = Math.max(best, 5 * syn);
          if (x.weak.includes(t)) best = Math.max(best, 3.5 * syn);
          else if (t.length >= 3 && partial(x.weak)) best = Math.max(best, 2 * syn);
        }
        if (best > 0) matched++;
        score += best;
      }
      if (!matched) continue;
      // require most query words to match (all for 1\u20132 word queries)
      const need = groups.length <= 2 ? groups.length : Math.ceil(groups.length * 0.6);
      if (matched < need) continue;
      if (x.phrase.includes(q)) score += 12;
      if (x.title.startsWith(q)) score += 8;
      if (x.item.featured) score += 1.5;
      score -= x.item.name.length * 0.02;
      scored.push({ s: score, item: x.item });
    }
    return scored.sort((a, b) => b.s - a.s).slice(0, limit).map((x) => x.item);
  }

  /** Related suggestions for an empty result: match any single word. */
  suggest(query: string, limit = 6): CatalogItem[] {
    const ts = [...new Set(tokens(query.slice(0, 240)))].slice(0, 6);
    const seen = new Set<string>();
    const out: CatalogItem[] = [];
    for (const t of ts) for (const r of this.search(t, limit)) if (!seen.has(r.id)) {
      seen.add(r.id);
      out.push(r);
    }
    return out.slice(0, limit);
  }
}
