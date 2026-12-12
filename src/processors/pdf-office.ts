/**
 * PDF → Word / Excel layout engine.
 *
 * Reads every text item with its position, size and font flags, the page's link annotations and its
 * images (through the operator list), then rebuilds document structure: reading order (including
 * two-column pages), paragraphs, headings, lists, tables, alignment and indentation. Repeated
 * headers, footers and page numbers are dropped. Everything runs in the browser with PDF.js.
 */
import { ToolError, type ProcessingContext } from "@/registry/types";

/* ---------------- types ---------------- */
export interface Span { x: number; w: number; y: number; size: number; text: string; bold: boolean; italic: boolean; family: "serif" | "sans" | "mono"; link?: string }
export interface Line { y: number; top: number; x0: number; x1: number; size: number; spans: Span[]; segs: Span[][] }
export interface Img { x: number; y: number; w: number; h: number; png: Uint8Array; pw: number; ph: number }
export interface PageLayout { w: number; h: number; lines: Line[]; images: Img[]; scanned: boolean }

type PdfJs = typeof import("pdfjs-dist");
type PdfPage = Awaited<ReturnType<Awaited<ReturnType<PdfJs["getDocument"]>["promise"]>["getPage"]>>;

const median = (a: number[]) => {
  if (!a.length) return 0;
  const s = [...a].sort((x, y) => x - y);
  return s[Math.floor(s.length / 2)];
};
const mode = (a: number[], round = 1) => {
  const m = new Map<number, number>();
  for (const v of a) m.set(Math.round(v / round) * round, (m.get(Math.round(v / round) * round) ?? 0) + 1);
  let best = 0, bv = 0;
  for (const [k, n] of m) if (n > bv) (best = k), (bv = n);
  return best;
};

/* ---------------- extraction ---------------- */
async function readImage(page: PdfPage, id: string): Promise<{ data?: Uint8ClampedArray; bitmap?: ImageBitmap; width: number; height: number; kind?: number } | null> {
  const store = id.startsWith("g_") ? page.commonObjs : page.objs;
  return new Promise((res) => {
    let done = false;
    const t = setTimeout(() => !done && res(null), 4000);
    try {
      store.get(id, (o: unknown) => {
        done = true;
        clearTimeout(t);
        res(o as never);
      });
    } catch {
      clearTimeout(t);
      res(null);
    }
  });
}

function toCanvas(img: { data?: Uint8ClampedArray; bitmap?: ImageBitmap; width: number; height: number; kind?: number }, maxSide = 2000) {
  const { width: W, height: H } = img;
  if (!W || !H) return null;
  const src = new OffscreenCanvas(W, H);
  const g = src.getContext("2d")!;
  if (img.bitmap) g.drawImage(img.bitmap, 0, 0);
  else if (img.data) {
    const out = new ImageData(W, H);
    const d = img.data, o = out.data;
    if (img.kind === 3) o.set(d.subarray(0, o.length));
    else if (img.kind === 2) for (let p = 0, q = 0; p < W * H; p++, q += 3) (o[p * 4] = d[q]), (o[p * 4 + 1] = d[q + 1]), (o[p * 4 + 2] = d[q + 2]), (o[p * 4 + 3] = 255);
    else if (img.kind === 1) {
      const rowBytes = (W + 7) >> 3;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const v = (d[y * rowBytes + (x >> 3)] >> (7 - (x & 7))) & 1 ? 255 : 0;
        const p = (y * W + x) * 4;
        (o[p] = o[p + 1] = o[p + 2] = v), (o[p + 3] = 255);
      }
    } else return null;
    g.putImageData(out, 0, 0);
  } else return null;
  const s = Math.min(1, maxSide / Math.max(W, H));
  if (s === 1) return src;
  const c = new OffscreenCanvas(Math.round(W * s), Math.round(H * s));
  c.getContext("2d")!.drawImage(src, 0, 0, c.width, c.height);
  return c;
}

async function pageImages(p: PdfJs, page: PdfPage, pw: number, ph: number, ops: { fnArray: number[]; argsArray: unknown[][] }): Promise<Img[]> {
  const out: Img[] = [];
  const stack: number[][] = [];
  let ctm = [1, 0, 0, 1, 0, 0];
  const mul = (m: number[], n: number[]) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const O = p.OPS;
  for (let k = 0; k < ops.fnArray.length && out.length < 60; k++) {
    const fn = ops.fnArray[k], args = ops.argsArray[k];
    if (fn === O.save) stack.push(ctm);
    else if (fn === O.restore) ctm = stack.pop() ?? [1, 0, 0, 1, 0, 0];
    else if (fn === O.transform) ctm = mul(ctm, args as number[]);
    else if (fn === O.paintImageXObject || fn === O.paintInlineImageXObject) {
      const w = Math.hypot(ctm[0], ctm[1]), h = Math.hypot(ctm[2], ctm[3]);
      const x = Math.min(ctm[4], ctm[4] + ctm[0] + ctm[2]), y = Math.min(ctm[5], ctm[5] + ctm[1] + ctm[3]);
      if (w < 14 || h < 14) continue;
      const obj = fn === O.paintInlineImageXObject ? (args[0] as never) : await readImage(page, String(args[0]));
      if (!obj) continue;
      const c = toCanvas(obj);
      if (!c) continue;
      const png = new Uint8Array(await (await c.convertToBlob({ type: "image/png" })).arrayBuffer());
      out.push({ x: Math.max(0, x), y: Math.max(0, y), w: Math.min(w, pw), h: Math.min(h, ph), png, pw: c.width, ph: c.height });
    }
  }
  return out;
}

async function pageLayout(p: PdfJs, page: PdfPage): Promise<PageLayout> {
  const vp = page.getViewport({ scale: 1 });
  const W = vp.width, H = vp.height;
  const ops = await page.getOperatorList();
  const tc = await page.getTextContent();
  type It = { str: string; transform: number[]; width: number; height: number; fontName: string };
  const styles = tc.styles as Record<string, { fontFamily?: string }>;
  const fontInfo = new Map<string, { bold: boolean; italic: boolean; family: Span["family"] }>();
  const info = (name: string) => {
    let f = fontInfo.get(name);
    if (f) return f;
    let bold = false, italic = false;
    let fam = String(styles[name]?.fontFamily ?? "");
    try {
      if (page.commonObjs.has(name)) {
        const o = page.commonObjs.get(name) as { bold?: boolean; black?: boolean; italic?: boolean; fallbackName?: string; loadedName?: string; systemFontInfo?: { css?: string } };
        bold = !!(o.bold || o.black);
        italic = !!o.italic;
        fam += " " + (o.fallbackName ?? "") + " " + (o.systemFontInfo?.css ?? "");
      }
    } catch {
      /* font not loaded */
    }
    if (/bold|black|heavy|semibold|demi/i.test(fam)) bold = true;
    if (/italic|oblique/i.test(fam)) italic = true;
    const family: Span["family"] = /mono|courier|consol/i.test(fam) ? "mono" : /serif|times|georgia|garamond|cambria|minion|palatino/i.test(fam) && !/sans/i.test(fam) ? "serif" : "sans";
    f = { bold, italic, family };
    fontInfo.set(name, f);
    return f;
  };
  // links
  const links: { r: number[]; url: string }[] = [];
  try {
    for (const a of (await page.getAnnotations()) as { subtype?: string; url?: string; rect?: number[] }[]) if (a.subtype === "Link" && a.url && a.rect) links.push({ r: a.rect, url: a.url });
  } catch {
    /* ignore */
  }
  const spans: Span[] = [];
  for (const it of tc.items as It[]) {
    if (!("str" in it) || !it.str.trim()) continue; // whitespace items bridge real gaps; spaces are re-added from geometry
    const t = it.transform;
    if (Math.abs(t[1]) > Math.abs(t[0]) * 0.2) continue; // rotated text: skip (watermarks, side labels)
    const size = Math.hypot(t[2], t[3]) || it.height;
    if (size < 2) continue;
    const fi = info(it.fontName);
    const x = t[4], y = t[5];
    const cx = x + it.width / 2, cy = y + size / 3;
    const link = links.find((l) => cx >= Math.min(l.r[0], l.r[2]) && cx <= Math.max(l.r[0], l.r[2]) && cy >= Math.min(l.r[1], l.r[3]) && cy <= Math.max(l.r[1], l.r[3]))?.url;
    spans.push({ x, w: it.width, y, size, text: it.str, ...fi, link });
  }
  // group into lines by baseline
  spans.sort((a, b) => b.y - a.y || a.x - b.x);
  const lines: Line[] = [];
  for (const s of spans) {
    const l = lines.find((L) => Math.abs(L.y - s.y) < Math.max(2, Math.min(L.size, s.size) * 0.45));
    if (l) {
      l.spans.push(s);
      l.size = Math.max(l.size, s.size);
    } else lines.push({ y: s.y, top: s.y + s.size, x0: 0, x1: 0, size: s.size, spans: [s], segs: [] });
  }
  for (const l of lines) {
    l.spans.sort((a, b) => a.x - b.x);
    // drop exact duplicates (fake bold drawn twice)
    l.spans = l.spans.filter((s, k, arr) => !(k && arr[k - 1].text === s.text && Math.abs(arr[k - 1].x - s.x) < 1));
    l.x0 = l.spans[0].x;
    l.x1 = Math.max(...l.spans.map((s) => s.x + s.w));
    l.top = l.y + l.size * 0.8;
    // split into segments at wide gaps (table cells, columns)
    let seg: Span[] = [];
    for (const s of l.spans) {
      const prev = seg[seg.length - 1];
      if (prev && s.x - (prev.x + prev.w) > Math.max(l.size * 1.1, 7)) {
        l.segs.push(seg);
        seg = [];
      }
      seg.push(s);
    }
    if (seg.length) l.segs.push(seg);
    // re-insert word spaces from geometry, inside segments and between them
    const space = (a: Span): Span => ({ ...a, x: a.x + a.w, w: 0, text: " ", link: undefined });
    l.segs = l.segs.map((sg) => sg.flatMap((sp, k) => (k && !/\s$/.test(sg[k - 1].text) && !/^\s/.test(sp.text) && sp.x - (sg[k - 1].x + sg[k - 1].w) > sp.size * 0.18 ? [space(sg[k - 1]), sp] : [sp])));
    l.spans = l.segs.flatMap((sg, k) => (k ? [space(l.segs[k - 1][l.segs[k - 1].length - 1]), ...sg] : sg));
  }
  lines.sort((a, b) => b.y - a.y);
  const images = typeof OffscreenCanvas === "undefined" ? [] : await pageImages(p, page, W, H, ops as never);
  const textChars = lines.reduce((n, l) => n + l.spans.reduce((m, s) => m + s.text.trim().length, 0), 0);
  const scanned = textChars < 20 && images.some((im) => im.w * im.h > W * H * 0.5);
  return { w: W, h: H, lines, images, scanned };
}

export async function extractLayout(f: File, ctx: ProcessingContext, loadJs: (f: File, name: string) => Promise<{ numPages: number; getPage: (n: number) => Promise<PdfPage>; loadingTask: { destroy: () => Promise<void> } }>, pdfjs: () => Promise<PdfJs>) {
  const p = await pdfjs();
  const doc = await loadJs(f, f.name);
  const pages: PageLayout[] = [];
  try {
    if (doc.numPages > 300) throw new ToolError("This PDF has more than 300 pages. Split it first (Split PDF), then convert the parts.");
    for (let k = 1; k <= doc.numPages; k++) {
      if (ctx.signal?.aborted) throw new DOMException("Cancelled", "AbortError");
      ctx.progress(((k - 1) / doc.numPages) * 0.8, `Reading page ${k} of ${doc.numPages}`);
      pages.push(await pageLayout(p, await doc.getPage(k)));
    }
  } finally {
    await doc.loadingTask.destroy();
  }
  stripRunningText(pages);
  return pages;
}

/** Removes headers, footers and page numbers that repeat in the top or bottom band of most pages. */
function stripRunningText(pages: PageLayout[]) {
  const norm = (l: Line) => l.spans.map((s) => s.text).join("").replace(/\d+/g, "#").replace(/\s+/g, " ").trim().toLowerCase();
  const isNum = (l: Line) => /^(page\s*)?#(\s*(of|\/)\s*#)?$|^[-–]\s*#\s*[-–]$/.test(norm(l));
  const count = new Map<string, number>();
  for (const pg of pages) {
    const seen = new Set<string>();
    for (const l of pg.lines) if (l.top > pg.h * 0.9 || l.y < pg.h * 0.1) seen.add(norm(l));
    for (const s of seen) count.set(s, (count.get(s) ?? 0) + 1);
  }
  const min = Math.max(2, Math.ceil(pages.length * 0.5));
  for (const pg of pages) pg.lines = pg.lines.filter((l) => !((l.top > pg.h * 0.9 || l.y < pg.h * 0.1) && (isNum(l) || (pages.length >= 2 && (count.get(norm(l)) ?? 0) >= min))));
}

/* ---------------- structure ---------------- */
export type Block =
  | { kind: "p"; spans: Span[]; size: number; heading: 0 | 1 | 2 | 3; align: "left" | "center" | "right" | "justify"; indent: number; first: number; list?: { type: "bullet" | "number"; level: number }; spaceAfter: number }
  | { kind: "table"; rows: Span[][][]; widths: number[]; header: boolean }
  | { kind: "img"; img: Img; width: number }
  | { kind: "pagebreak" };

const BULLET = /^\s*([•●▪◦‣∙○■□➢►✓✔–]|[-*])\s+/;
const NUMBER = /^\s*(\(?\d{1,3}[.)]|\(?[a-z][.)]|[ivx]{1,4}[.)])\s+/i;

function lineText(l: Line) {
  let out = "";
  let prev: Span | null = null;
  for (const s of l.spans) {
    if (prev && !/\s$/.test(out) && !/^\s/.test(s.text) && s.x - (prev.x + prev.w) > s.size * 0.18) out += " ";
    out += s.text;
    prev = s;
  }
  return out.replace(/\s+/g, " ").trim();
}

/** Splits a page into reading-order flows: full-width bands and, inside them, left then right column. */
function readingOrder(pg: PageLayout, body: number): { lines: Line[]; left: number; right: number }[] {
  const L = pg.lines;
  if (L.length < 8) return [{ lines: L, left: Math.min(...L.map((l) => l.x0), pg.w), right: Math.max(...L.map((l) => l.x1), 0) }];
  // find a gutter: an x range in the middle of the page that no body-size line crosses
  const step = 2, cover = new Array(Math.ceil(pg.w / step)).fill(0);
  const bodyLines = L.filter((l) => Math.abs(l.size - body) < 1.5);
  for (const l of bodyLines) for (const sg of l.segs) {
    const a = sg[0].x, b = Math.max(...sg.map((s) => s.x + s.w));
    for (let x = Math.floor(a / step); x <= Math.floor(b / step) && x < cover.length; x++) cover[x]++;
  }
  let best: [number, number] | null = null;
  for (let x = Math.floor((pg.w * 0.3) / step); x < Math.floor((pg.w * 0.7) / step); x++) {
    if (cover[x] > 0) continue;
    let e = x;
    while (e < cover.length && cover[e] === 0) e++;
    if (!best || e - x > best[1] - best[0]) best = [x, e];
    x = e;
  }
  const flowOf = (ls: Line[]) => ({ lines: ls, left: Math.min(...ls.map((l) => l.x0)), right: Math.max(...ls.map((l) => l.x1)) });
  if (!best || (best[1] - best[0]) * step < 10) return [flowOf(L)];
  const gx = ((best[0] + best[1]) / 2) * step;
  // real columns hold wide runs of text on both sides (narrow table cells don't count)
  const wide = bodyLines.flatMap((l) => l.segs).filter((sg) => Math.max(...sg.map((s) => s.x + s.w)) - sg[0].x > pg.w * 0.2);
  const leftN = wide.filter((sg) => Math.max(...sg.map((s) => s.x + s.w)) < gx).length, rightN = wide.filter((sg) => sg[0].x > gx).length;
  if (leftN < 5 || rightN < 5) return [flowOf(L)];
  // bands: runs of lines that sit in columns, separated by full-width lines
  const out: { lines: Line[]; left: number; right: number }[] = [];
  let band: Line[] = [];
  const flush = () => {
    if (!band.length) return;
    const left = band.filter((l) => l.x1 <= gx + 2), right = band.filter((l) => l.x0 >= gx - 2);
    if (left.length) out.push(flowOf(left));
    if (right.length) out.push(flowOf(right));
    band = [];
  };
  for (const l of L) {
    const full = l.x0 < gx && l.x1 > gx;
    if (full) {
      // a line that crosses the gutter is either full-width text or a two-column row: split it into its sides
      const leftSegs = l.segs.filter((s) => Math.max(...s.map((x) => x.x + x.w)) <= gx + 2), rightSegs = l.segs.filter((s) => s[0].x >= gx - 2);
      if (leftSegs.length && rightSegs.length && leftSegs.length + rightSegs.length === l.segs.length) {
        const mk = (segs: Span[][]): Line => ({ ...l, spans: segs.flat(), segs, x0: segs[0][0].x, x1: Math.max(...segs.flat().map((s) => s.x + s.w)) });
        band.push(mk(leftSegs), mk(rightSegs));
        continue;
      }
      flush();
      out.push(flowOf([l]));
    } else band.push(l);
  }
  flush();
  return out;
}

/** Finds runs of lines whose segments line up in columns. */
function findTables(lines: Line[]) {
  const tables: { start: number; end: number; cols: number[] }[] = [];
  let k = 0;
  while (k < lines.length) {
    if (lines[k].segs.length < 2) {
      k++;
      continue;
    }
    let e = k;
    while (e + 1 < lines.length && (lines[e + 1].segs.length >= 2 || (lines[e + 1].segs.length === 1 && lines[e].y - lines[e + 1].y < lines[e].size * 1.4 && e > k)) && lines[e].y - lines[e + 1].y < Math.max(lines[e].size, lines[e + 1].size) * 3) e++;
    // trim trailing single-segment lines
    while (e > k && lines[e].segs.length < 2) e--;
    const run = lines.slice(k, e + 1).filter((l) => l.segs.length >= 2);
    if (run.length >= 2) {
      // cluster segment starts
      const xs = run.flatMap((l) => l.segs.map((s) => s[0].x)).sort((a, b) => a - b);
      const cols: number[] = [];
      for (const x of xs) if (!cols.length || x - cols[cols.length - 1] > 10) cols.push(x);
      const aligned = run.filter((l) => l.segs.every((s) => cols.some((c) => Math.abs(c - s[0].x) <= 10))).length;
      if (cols.length >= 2 && cols.length <= 12 && aligned >= run.length * 0.7) {
        tables.push({ start: k, end: e, cols });
        k = e + 1;
        continue;
      }
    }
    k = e + 1;
  }
  return tables;
}

export function buildBlocks(pages: PageLayout[], o: { pageBreaks?: boolean; images?: boolean } = {}) {
  const allLines = pages.flatMap((p) => p.lines);
  const sizes: number[] = [];
  for (const l of allLines) for (const s of l.spans) for (let n = 0; n < Math.min(40, s.text.length); n++) sizes.push(Math.round(s.size * 2) / 2);
  const body = mode(sizes, 0.5) || 11;
  const blocks: Block[] = [];
  const stats = { paragraphs: 0, headings: 0, tables: 0, images: 0, lists: 0, scanned: 0 };
  const textW = Math.max(200, ...pages.map((p) => Math.max(0, ...p.lines.map((l) => l.x1)) - Math.min(p.w, ...p.lines.map((l) => l.x0))));

  pages.forEach((pg, pi) => {
    if (pi > 0 && o.pageBreaks !== false) blocks.push({ kind: "pagebreak" });
    if (pg.scanned) {
      stats.scanned++;
      const big = pg.images.sort((a, b) => b.w * b.h - a.w * a.h)[0];
      if (big) blocks.push({ kind: "img", img: big, width: textW }), stats.images++;
      return;
    }
    const flows = readingOrder(pg, body);
    for (const flow of flows) {
      const colW = Math.max(50, flow.right - flow.left);
      const tables = findTables(flow.lines);
      // images that belong to this flow, placed by their top edge
      const imgs = o.images === false ? [] : pg.images.filter((im) => !(im.w * im.h > pg.w * pg.h * 0.85) && (flows.length === 1 || (im.x + im.w / 2 >= flow.left - 5 && im.x + im.w / 2 <= flow.right + 5)));
      const placed = new Set<Img>();
      const emitImagesAbove = (y: number) => {
        for (const im of imgs) if (!placed.has(im) && im.y + im.h >= y - 1) {
          placed.add(im);
          blocks.push({ kind: "img", img: im, width: Math.min(im.w, colW) });
          stats.images++;
        }
      };
      let cur: Extract<Block, { kind: "p" }> | null = null;
      let lineCount = 0, prev: Line | null = null;
      const close = () => {
        if (!cur) return;
        blocks.push(cur);
        if (cur.heading) stats.headings++;
        else stats.paragraphs++;
        cur = null;
      };
      const gaps: number[] = [];
      for (let k = 1; k < flow.lines.length; k++) if (Math.abs(flow.lines[k].size - flow.lines[k - 1].size) < 0.6) gaps.push(flow.lines[k - 1].y - flow.lines[k].y);
      const lead = median(gaps.filter((g) => g > 0 && g < body * 2.2)) || body * 1.25;
      for (let k = 0; k < flow.lines.length; k++) {
        const t = tables.find((tb) => tb.start === k);
        if (t) {
          close();
          emitImagesAbove(flow.lines[k].top);
          const rows: Span[][][] = [];
          let lastRow: Span[][] | null = null;
          for (let j = t.start; j <= t.end; j++) {
            const l = flow.lines[j];
            const cells: Span[][] = t.cols.map(() => []);
            for (const sg of l.segs) {
              let ci = 0, bd = Infinity;
              t.cols.forEach((c, n) => {
                const d = Math.abs(c - sg[0].x);
                if (d < bd) (bd = d), (ci = n);
              });
              cells[ci].push(...sg);
            }
            const filled = cells.filter((c) => c.length).length;
            if (lastRow && prev && filled < t.cols.length && filled <= 2 && prev.y - l.y < l.size * 1.45) {
              cells.forEach((c, n) => c.length && lastRow![n].push({ ...c[0], text: " " }, ...c));
            } else {
              rows.push(cells);
              lastRow = cells;
            }
            prev = l;
          }
          const widths = t.cols.map((c, n) => (t.cols[n + 1] ?? flow.right) - c);
          const header = rows[0].every((c) => !c.length || c.every((s) => s.bold || !s.text.trim()));
          blocks.push({ kind: "table", rows, widths, header });
          stats.tables++;
          k = t.end;
          continue;
        }
        const l = flow.lines[k];
        emitImagesAbove(l.top);
        const text = lineText(l);
        const isBullet = BULLET.test(text) || (l.spans[0].text.trim().length === 1 && /[-•●▪◦]/.test(l.spans[0].text));
        const isNumber = !isBullet && NUMBER.test(text) && text.length > 3 && Math.abs(l.size - body) <= 1 && !l.spans.every((s) => s.bold || !s.text.trim());
        const gap = prev ? prev.y - l.y : 0;
        const sizeJump = cur ? Math.abs(l.size - cur.size) > 1 : false;
        const prevShort = prev ? prev.x1 < flow.right - Math.max(l.size * 4, colW * 0.12) : false;
        const prevEnds = prev ? /[.!?:;”"]$/.test(lineText(prev)) : false;
        const indented = l.x0 - flow.left > l.size * 1.2 && (!prev || prev.x0 - flow.left < l.size * 0.6);
        const styleFlip = cur && prev && l.spans.every((s) => s.bold) !== prev.spans.every((s) => s.bold) && (text.length < 90 || lineText(prev).length < 90);
        const newPara = !cur || gap > lead * 1.45 || gap < 0 || sizeJump || isBullet || isNumber || (cur.heading && gap > lead * 0.5) || (prevShort && prevEnds) || (indented && prevEnds) || styleFlip;
        if (newPara) {
          close();
          lineCount = 0;
          let spans = l.spans.map((s) => ({ ...s }));
          let list: { type: "bullet" | "number"; level: number } | undefined;
          if (isBullet || isNumber) {
            // strip the marker text
            const m = (isBullet ? BULLET : NUMBER).exec(text);
            let cut = m ? m[0].trimEnd().length : 1;
            while (cut > 0 && spans.length) {
              const s = spans[0];
              const t2 = s.text.replace(/^\s+/, "");
              if (t2.length <= cut) {
                cut -= t2.length;
                spans.shift();
              } else {
                spans[0] = { ...s, text: t2.slice(cut).replace(/^\s+/, "") };
                cut = 0;
              }
            }
            spans = spans.filter((s) => s.text);
            list = { type: isBullet ? "bullet" : "number", level: Math.max(0, Math.min(3, Math.round((l.x0 - flow.left) / (body * 2.2)))) };
            stats.lists++;
          }
          cur = { kind: "p", spans, size: l.size, heading: 0, align: "left", indent: list ? 0 : Math.max(0, l.x0 - flow.left), first: 0, list, spaceAfter: 0 };
          (cur as unknown as { _lines: Line[] })._lines = [l];
        } else {
          const ls = (cur as unknown as { _lines: Line[] })._lines;
          ls.push(l);
          const last = cur!.spans[cur!.spans.length - 1];
          if (last && /[A-Za-z]-$/.test(last.text) && /^[a-z]/.test(l.spans[0].text)) cur!.spans[cur!.spans.length - 1] = { ...last, text: last.text.slice(0, -1) };
          else cur!.spans.push({ ...l.spans[0], text: " " });
          cur!.spans.push(...l.spans.map((s) => ({ ...s })));
          if (lineCount === 0 && cur!.indent > 0 && l.x0 - flow.left < cur!.indent - l.size) {
            cur!.first = cur!.indent - (l.x0 - flow.left);
            cur!.indent = l.x0 - flow.left;
          }
        }
        lineCount++;
        prev = l;
      }
      close();
      emitImagesAbove(-Infinity);
      // classify the paragraphs of this flow
      for (const b of blocks) {
        if (b.kind !== "p" || !(b as unknown as { _lines?: Line[] })._lines) continue;
        const ls = (b as unknown as { _lines: Line[] })._lines;
        delete (b as unknown as { _lines?: Line[] })._lines;
        const txt = b.spans.map((s) => s.text).join("").trim();
        const r = b.size / body;
        const allBold = b.spans.every((s) => s.bold || !s.text.trim());
        if (!b.list && txt.length < 200 && ls.length <= 3) {
          if (r >= 1.6) b.heading = 1;
          else if (r >= 1.28) b.heading = 2;
          else if (r >= 1.12 || (allBold && ls.length === 1 && txt.length < 80 && !/[.,;]$/.test(txt) && r > 0.95)) b.heading = 3;
        }
        const single = flows.length === 1, mid = single ? pg.w / 2 : (flow.left + flow.right) / 2;
        const centres = ls.map((l) => (l.x0 + l.x1) / 2), span = single ? pg.w - 2 * Math.min(flow.left, pg.w - flow.right) : colW;
        const widest = Math.max(...ls.map((l) => l.x1 - l.x0));
        if (ls.every((l, n) => Math.abs(centres[n] - mid) < Math.max(span * 0.04, 6)) && widest < span * 0.9 && ls[0].x0 - flow.left > l0(ls) * 2) b.align = "center";
        else if (ls.length === 1 && Math.abs(ls[0].x1 - flow.right) < 3 && ls[0].x0 - flow.left > colW * 0.35) b.align = "right";
        else if (ls.length >= 3 && ls.slice(0, -1).filter((l) => Math.abs(l.x1 - flow.right) < 3).length >= (ls.length - 1) * 0.8) b.align = "justify";
        if (b.align === "center" || b.align === "right") (b.indent = 0), (b.first = 0);
      }
    }
  });
  function l0(ls: Line[]) {
    return ls[0].size;
  }
  return { blocks, stats, body };
}

/* ---------------- Word output ---------------- */
const FAMILY = { serif: "Times New Roman", sans: "Arial", mono: "Courier New" } as const;

export async function blocksToDocx(blocks: Block[], page: { w: number; h: number }, title: string, body: number) {
  const D = await import("docx");
  const tw = (pt: number) => Math.round(pt * 20);
  const pageW = page.w, marginPt = Math.min(72, Math.max(36, pageW * 0.12));
  const contentW = pageW - marginPt * 2;
  const run = (s: Span, extra: Record<string, unknown> = {}) =>
    new D.TextRun({ text: s.text, bold: s.bold || undefined, italics: s.italic || undefined, font: FAMILY[s.family], size: Math.round(s.size * 2), ...extra });
  const runs = (spans: Span[], heading = false) => {
    const merged: Span[] = [];
    for (const s of spans) {
      const p = merged[merged.length - 1];
      if (p && p.bold === s.bold && p.italic === s.italic && p.family === s.family && Math.abs(p.size - s.size) < 0.6 && p.link === s.link) merged[merged.length - 1] = { ...p, text: p.text + s.text };
      else merged.push({ ...s });
    }
    if (merged.length) merged[0] = { ...merged[0], text: merged[0].text.replace(/^\s+/, "") };
    if (merged.length) merged[merged.length - 1] = { ...merged[merged.length - 1], text: merged[merged.length - 1].text.replace(/\s+$/, "") };
    return merged
      .filter((s) => s.text)
      .map((s) => {
        const extra = heading ? { size: undefined, font: undefined, bold: undefined } : {};
        if (s.link && /^(https?:|mailto:)/i.test(s.link)) return new D.ExternalHyperlink({ link: s.link, children: [run(s, { ...extra, style: "Hyperlink" })] });
        return run(s, extra);
      });
  };
  const children: (InstanceType<typeof D.Paragraph> | InstanceType<typeof D.Table>)[] = [];
  let listInstance = 0, lastWasList = false;
  for (const b of blocks) {
    if (b.kind === "pagebreak") {
      children.push(new D.Paragraph({ children: [new D.PageBreak()] }));
      lastWasList = false;
      continue;
    }
    if (b.kind === "img") {
      const px = (pt: number) => Math.round((pt * 96) / 72);
      const wPt = Math.min(b.width, contentW);
      const hPt = wPt * (b.img.ph / b.img.pw);
      children.push(new D.Paragraph({ alignment: D.AlignmentType.CENTER, children: [new D.ImageRun({ type: "png", data: b.img.png, transformation: { width: px(wPt), height: px(hPt) } })] }));
      lastWasList = false;
      continue;
    }
    if (b.kind === "table") {
      const total = b.widths.reduce((a, c) => a + c, 0) || 1;
      const colW = b.widths.map((w) => Math.round((tw(contentW) * w) / total));
      children.push(
        new D.Table({
          width: { size: tw(contentW), type: D.WidthType.DXA },
          columnWidths: colW,
          rows: b.rows.map((r, ri) => new D.TableRow({ tableHeader: ri === 0 && b.header, children: r.map((cell, ci) => new D.TableCell({ width: { size: colW[ci], type: D.WidthType.DXA }, shading: ri === 0 && b.header ? { type: D.ShadingType.CLEAR, fill: "F2F2F2", color: "auto" } : undefined, children: [new D.Paragraph({ children: runs(cell) })] })) })),
        }),
      );
      children.push(new D.Paragraph({ children: [] }));
      lastWasList = false;
      continue;
    }
    const heading = b.heading ? [D.HeadingLevel.HEADING_1, D.HeadingLevel.HEADING_2, D.HeadingLevel.HEADING_3][b.heading - 1] : undefined;
    if (b.list && !lastWasList) listInstance++;
    lastWasList = !!b.list;
    children.push(
      new D.Paragraph({
        heading,
        alignment: { left: D.AlignmentType.LEFT, center: D.AlignmentType.CENTER, right: D.AlignmentType.RIGHT, justify: D.AlignmentType.JUSTIFIED }[b.align],
        indent: b.list ? undefined : b.indent > 2 || b.first > 2 ? { left: tw(b.indent), firstLine: b.first > 2 ? tw(b.first) : undefined } : undefined,
        numbering: b.list ? { reference: b.list.type === "bullet" ? "bul" : "num", level: b.list.level, instance: listInstance } : undefined,
        spacing: { after: b.heading ? 120 : 160 },
        children: runs(b.spans, !!b.heading),
      }),
    );
  }
  const levels = (fmt: (typeof D.LevelFormat)[keyof typeof D.LevelFormat], text: (k: number) => string) =>
    Array.from({ length: 4 }, (_, k) => ({ level: k, format: fmt, text: text(k), alignment: D.AlignmentType.START, style: { paragraph: { indent: { left: 720 + k * 360, hanging: 360 } } } }));
  const doc = new D.Document({
    title,
    creator: "UNFCK PDF to Word",
    styles: { default: { document: { run: { size: Math.round(body * 2), font: "Arial" } } } },
    numbering: {
      config: [
        { reference: "bul", levels: levels(D.LevelFormat.BULLET, (k) => ["•", "◦", "▪", "•"][k]) },
        { reference: "num", levels: levels(D.LevelFormat.DECIMAL, (k) => `%${k + 1}.`) },
      ],
    },
    sections: [{ properties: { page: { size: { width: tw(page.w), height: tw(page.h) }, margin: { top: tw(marginPt), bottom: tw(marginPt), left: tw(marginPt), right: tw(marginPt) } } }, children: children.length ? children : [new D.Paragraph("")] }],
  });
  return D.Packer.toBlob(doc);
}

/** “Exact look” mode: every page as a full-page picture. */
export async function imagesToDocx(pages: { jpg: Uint8Array; w: number; h: number; pw: number; ph: number }[], title: string) {
  const D = await import("docx");
  const tw = (pt: number) => Math.round(pt * 20);
  const px = (pt: number) => Math.round((pt * 96) / 72);
  return D.Packer.toBlob(
    new D.Document({
      title,
      creator: "UNFCK PDF to Word",
      sections: pages.map((p) => ({
        properties: { page: { size: { width: tw(p.w), height: tw(p.h) }, margin: { top: 0, bottom: 0, left: 0, right: 0, header: 0, footer: 0 } } },
        children: [new D.Paragraph({ children: [new D.ImageRun({ type: "jpg", data: p.jpg, transformation: { width: px(p.w), height: px(p.h) - 2 } })] })],
      })),
    }),
  );
}

/* ---------------- Excel output ---------------- */
export function cellValue(s: string): string | number {
  const t = s.trim();
  if (/^0\d/.test(t.replace(/^[-+]/, ""))) return t; // leading zeros: codes, keep text
  const neg = /^\(.*\)$/.test(t);
  const core = t.replace(/^\((.*)\)$/, "$1").replace(/^[$€£¥₹]\s?/, "").replace(/\s?[$€£¥₹]$/, "");
  if (/^[-+]?\d{1,3}(,\d{3})+(\.\d+)?$/.test(core) || /^[-+]?\d+(\.\d+)?$/.test(core)) {
    if (core.replace(/[^\d]/g, "").length > 15) return t;
    const n = Number(core.replace(/,/g, ""));
    return neg ? -n : n;
  }
  return t;
}

export function tablesForExcel(pages: PageLayout[], mode: "tables" | "all") {
  const sheets: { name: string; rows: (string | number)[][] }[] = [];
  let count = 0;
  pages.forEach((pg, pi) => {
    const rows: (string | number)[][] = [];
    const body = mode === "all" ? 0 : 1;
    const flows = readingOrder(pg, median(pg.lines.map((l) => l.size)) || 11);
    for (const flow of flows) {
      const tables = findTables(flow.lines);
      if (mode === "all") {
        // one row per line, with cells aligned to the page's column positions
        const xs = flow.lines.flatMap((l) => l.segs.map((s) => s[0].x)).sort((a, b) => a - b);
        const cols: number[] = [];
        for (const x of xs) if (!cols.length || x - cols[cols.length - 1] > 10) cols.push(x);
        for (const l of flow.lines) {
          const r: (string | number)[] = cols.map(() => "");
          for (const sg of l.segs) {
            let ci = 0, bd = Infinity;
            cols.forEach((c, n) => Math.abs(c - sg[0].x) < bd && ((bd = Math.abs(c - sg[0].x)), (ci = n)));
            r[ci] = cellValue(lineText({ ...l, spans: sg }));
          }
          while (r.length && r[r.length - 1] === "") r.pop();
          rows.push(r);
        }
        continue;
      }
      for (const t of tables) {
        if (rows.length) rows.push([]);
        let last: string[] | null = null;
        for (let j = t.start; j <= t.end; j++) {
          const l = flow.lines[j];
          const cells = t.cols.map(() => [] as Span[]);
          for (const sg of l.segs) {
            let ci = 0, bd = Infinity;
            t.cols.forEach((c, n) => Math.abs(c - sg[0].x) < bd && ((bd = Math.abs(c - sg[0].x)), (ci = n)));
            cells[ci].push(...sg);
          }
          const txt = cells.map((c) => (c.length ? lineText({ ...l, spans: c }) : ""));
          const filled = txt.filter(Boolean).length;
          if (last && j > t.start && filled <= 2 && filled < t.cols.length && flow.lines[j - 1].y - l.y < l.size * 1.45) {
            txt.forEach((v, n) => v && (last![n] = `${last![n]} ${v}`.trim()));
            rows[rows.length - 1] = last.map(cellValue);
          } else {
            rows.push(txt.map(cellValue));
            last = txt;
          }
        }
        count++;
      }
    }
    void body;
    if (rows.length) sheets.push({ name: `Page ${pi + 1}`, rows });
  });
  return { sheets, tables: count };
}

export async function sheetsToXlsx(sheets: { name: string; rows: (string | number)[][] }[]) {
  const X = await import("xlsx");
  const wb = X.utils.book_new();
  for (const s of sheets) {
    const ws = X.utils.aoa_to_sheet(s.rows);
    const width = Math.max(0, ...s.rows.map((r) => r.length));
    ws["!cols"] = Array.from({ length: width }, (_x, c) => ({ wch: Math.min(60, Math.max(8, ...s.rows.map((r) => String(r[c] ?? "").length + 2))) }));
    X.utils.book_append_sheet(wb, ws, s.name.slice(0, 31));
  }
  const out = X.write(wb, { type: "array", bookType: "xlsx" });
  return new Blob([out], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
}
