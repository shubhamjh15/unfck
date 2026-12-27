import { ToolError, type EngineModule, type OutFile, type ProcessingContext, type ToolInput } from "@/registry/types";
import { baseName } from "@/runtime/download";

/* ============================================================
   PDF engine: pdf-lib (edit/write) + PDF.js (render/text).
   Everything runs in this tab.
   ============================================================ */

type PdfLib = typeof import("pdf-lib");
const lib = (): Promise<PdfLib> => import("pdf-lib");
// fetched with the engine while the page is idle, so a run still works if the connection drops afterwards
if (typeof window !== "undefined") void lib().catch(() => {});

async function pdfjs() {
  const p = await import("pdfjs-dist");
  if (typeof window !== "undefined" && !p.GlobalWorkerOptions.workerSrc) p.GlobalWorkerOptions.workerSrc = "/vendor/pdf.worker.min.mjs";
  return p;
}

const files = (i: ToolInput, min = 1) => {
  const f = i.files ?? [];
  if (f.length < min) throw new ToolError(min === 1 ? "Choose a PDF first." : `Choose at least ${min} PDFs.`);
  return f;
};
const pdfBlob = (b: Uint8Array) => new Blob([b as BlobPart], { type: "application/pdf" });
const check = (ctx: ProcessingContext) => {
  if (ctx.signal.aborted) throw new DOMException("Cancelled", "AbortError");
};

/** True when an encrypted PDF opens with an empty password (it only carries editing restrictions). */
async function loadOwnerOnly(bytes: Uint8Array) {
  try {
    const C = await import("@cantoo/pdf-lib");
    await C.PDFDocument.load(bytes, { password: "", ignoreEncryption: false } as never);
    return true;
  } catch {
    return false;
  }
}
/** Loads with pdf-lib, mapping common failures to clear messages. */
async function load(f: File | Blob, name = "file.pdf") {
  const { PDFDocument } = await lib();
  const bytes = new Uint8Array(await f.arrayBuffer());
  try {
    return await PDFDocument.load(bytes, { updateMetadata: false });
  } catch (e) {
    const m = String((e as Error).message);
    if (/encrypt/i.test(m)) {
      // many "protected" PDFs open for anyone and only restrict editing: say so instead of asking for a password nobody has
      const open = await loadOwnerOnly(bytes);
      if (open) throw new ToolError(`\u201c${name}\u201d opens without a password, but its author restricted editing. If you're allowed to change it, run it through \u201cUnlock PDF\u201d first and leave the password empty.`);
      throw new ToolError(`\u201c${name}\u201d is password-protected. Unlock it first with \u201cUnlock PDF\u201d (you need the password).`);
    }
    throw new ToolError(`\u201c${name}\u201d isn't a readable PDF (${m.split("\n")[0]}). If it opens elsewhere, try \u201cRepair PDF\u201d.`);
  }
}
async function loadJs(f: File | Blob, name = "file.pdf", password?: string) {
  const p = await pdfjs();
  const data = new Uint8Array(await f.arrayBuffer());
  try {
    return await p.getDocument({ data, password, useSystemFonts: true }).promise;
  } catch (e) {
    const n = (e as { name?: string }).name;
    if (n === "PasswordException") throw new ToolError(`\u201c${name}\u201d needs a password to open.`);
    throw new ToolError(`\u201c${name}\u201d isn't a readable PDF: ${(e as Error).message}`);
  }
}

/** Parses "1-3, 5, 8-" style page ranges (1-based) into 0-based indexes. */
export function parseRanges(spec: string, count: number): number[] {
  const s = String(spec ?? "").trim().toLowerCase();
  if (!s || s === "all") return Array.from({ length: count }, (_x, k) => k);
  const out: number[] = [];
  for (const part of s.split(/[,;\s]+/).filter(Boolean)) {
    if (part === "odd" || part === "even") {
      for (let k = part === "odd" ? 0 : 1; k < count; k += 2) out.push(k);
      continue;
    }
    if (part === "last") {
      out.push(count - 1);
      continue;
    }
    const m = part.match(/^(\d+)?\s*-\s*(\d+|end|last)?$/) ?? part.match(/^(\d+)$/);
    if (!m) throw new ToolError(`\u201c${part}\u201d isn't a page range. Use forms like 1-3, 5, 8-end, odd or even.`);
    const a = m[1] ? Number(m[1]) : 1;
    const b = part.includes("-") ? (m[2] && /\d/.test(m[2]) ? Number(m[2]) : count) : a;
    if (a < 1 || b < 1 || a > count || b > count) throw new ToolError(`Page ${Math.max(a, b)} doesn't exist; this PDF has ${count} page${count === 1 ? "" : "s"}.`);
    const step = a <= b ? 1 : -1;
    for (let k = a; step > 0 ? k <= b : k >= b; k += step) out.push(k - 1);
  }
  if (!out.length) throw new ToolError("No pages selected.");
  return out;
}

const PAGE_SIZES: Record<string, [number, number]> = { a4: [595.28, 841.89], a3: [841.89, 1190.55], a5: [419.53, 595.28], letter: [612, 792], legal: [612, 1008], tabloid: [792, 1224] };
const mmToPt = (mm: number) => (mm * 72) / 25.4;
function sizeName(w: number, h: number) {
  const [a, b] = [Math.min(w, h), Math.max(w, h)];
  for (const [n, [x, y]] of Object.entries(PAGE_SIZES)) if (Math.abs(a - x) < 3 && Math.abs(b - y) < 3) return n === "letter" || n === "legal" || n === "tabloid" ? n[0].toUpperCase() + n.slice(1) : n.toUpperCase();
  return "Custom";
}

/** Renders pages to canvases with PDF.js at a given DPI. */
async function renderPages(f: File, dpi: number, ctx: ProcessingContext, pages?: number[], onPage?: (c: HTMLCanvasElement | OffscreenCanvas, n: number, total: number) => Promise<void>) {
  const doc = await loadJs(f, f.name);
  const list = pages ?? Array.from({ length: doc.numPages }, (_x, k) => k);
  const scale = dpi / 72;
  try {
    for (let k = 0; k < list.length; k++) {
      check(ctx);
      ctx.progress(k / list.length, `Rendering page ${list[k] + 1} of ${doc.numPages}`);
      const page = await doc.getPage(list[k] + 1);
      const vp = page.getViewport({ scale });
      const w = Math.floor(vp.width), h = Math.floor(vp.height);
      if (w * h > 120_000_000) throw new ToolError(`Page ${list[k] + 1} is too large at ${dpi} DPI. Choose a lower resolution.`);
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      const g = c.getContext("2d")!;
      g.fillStyle = "#ffffff";
      g.fillRect(0, 0, w, h);
      await page.render({ canvasContext: g, viewport: vp, canvas: c } as never).promise;
      await onPage?.(c, list[k], doc.numPages);
      page.cleanup();
      c.width = c.height = 0;
    }
  } finally {
    await doc.loadingTask.destroy();
  }
  ctx.progress(1, "Done");
}
const canvasBlob = (c: HTMLCanvasElement | OffscreenCanvas, type: string, q?: number): Promise<Blob> =>
  "convertToBlob" in c ? c.convertToBlob({ type, quality: q }) : new Promise((res, rej) => (c as HTMLCanvasElement).toBlob((b) => (b ? res(b) : rej(new ToolError("Couldn't encode the page image."))), type, q));

/** Builds lines of text from PDF.js text items, keeping reading order. */
async function pageText(page: { getTextContent: () => Promise<{ items: unknown[] }> }) {
  const tc = await page.getTextContent();
  type It = { str: string; transform: number[]; height: number; hasEOL?: boolean };
  const items = (tc.items as It[]).filter((x) => "str" in x);
  const lines: { y: number; size: number; parts: { x: number; s: string }[] }[] = [];
  for (const it of items) {
    if (!it.str && !it.hasEOL) continue;
    const x = it.transform[4], y = it.transform[5], size = Math.abs(it.transform[3]) || it.height;
    let line = lines.find((l) => Math.abs(l.y - y) < Math.max(2, size * 0.4));
    if (!line) {
      line = { y, size, parts: [] };
      lines.push(line);
    }
    line.parts.push({ x, s: it.str });
    line.size = Math.max(line.size, size);
  }
  lines.sort((a, b) => b.y - a.y);
  return lines.map((l) => ({ text: l.parts.sort((a, b) => a.x - b.x).map((p) => p.s).join("").replace(/\s+/g, " ").trim(), size: l.size, y: l.y })).filter((l) => l.text);
}

async function textAll(f: File, ctx: ProcessingContext) {
  const doc = await loadJs(f, f.name);
  const pages: { text: string; size: number; y: number }[][] = [];
  try {
    for (let k = 1; k <= doc.numPages; k++) {
      check(ctx);
      ctx.progress((k - 1) / doc.numPages, `Reading page ${k} of ${doc.numPages}`);
      pages.push(await pageText(await doc.getPage(k)));
    }
  } finally {
    await doc.loadingTask.destroy();
  }
  return pages;
}

/** Joins lines into paragraphs using vertical gaps. */
function paragraphs(lines: { text: string; size: number; y: number }[]) {
  const out: { text: string; size: number }[] = [];
  let cur: { text: string; size: number } | null = null;
  let prevY = Infinity, prevSize = 0;
  for (const l of lines) {
    const gap = prevY - l.y;
    const newPara = !cur || gap > Math.max(prevSize, l.size) * 1.6 || Math.abs(l.size - prevSize) > 1.5;
    if (newPara) {
      if (cur) out.push(cur);
      cur = { text: l.text, size: l.size };
    } else cur!.text = cur!.text.endsWith("-") ? cur!.text.slice(0, -1) + l.text : `${cur!.text} ${l.text}`;
    prevY = l.y;
    prevSize = l.size;
  }
  if (cur) out.push(cur);
  return out;
}

const WINANSI_FAIL = "This text contains characters (for example non-Latin scripts or emoji) that the built-in PDF fonts can't show. Use \u201cMarkdown to PDF\u201d or your browser's Print \u2192 Save as PDF for those.";

/** Lays out plain text onto PDF pages with word wrap. */
async function textToPdf(text: string, o: Record<string, any>) {
  const { PDFDocument, StandardFonts, rgb } = await lib();
  const doc = await PDFDocument.create();
  const fontName = o.font === "serif" ? StandardFonts.TimesRoman : o.font === "mono" ? StandardFonts.Courier : StandardFonts.Helvetica;
  const font = await doc.embedFont(fontName);
  const size = Math.max(6, Math.min(48, Number(o.fontSize ?? 11)));
  const [W, H] = PAGE_SIZES[String(o.pageSize ?? "a4")] ?? PAGE_SIZES.a4;
  const margin = mmToPt(Number(o.margin ?? 20));
  const lh = size * 1.45;
  const maxW = W - margin * 2;
  const clean = text.replace(/\t/g, "    ").replace(/\r\n?/g, "\n");
  try {
    font.encodeText(clean.replace(/\n/g, " "));
  } catch {
    throw new ToolError(WINANSI_FAIL);
  }
  let page = doc.addPage([W, H]);
  let y = H - margin - size;
  const newPage = () => {
    page = doc.addPage([W, H]);
    y = H - margin - size;
  };
  for (const para of clean.split("\n")) {
    const words = para.split(/(\s+)/);
    let line = "";
    const flush = () => {
      if (y < margin) newPage();
      page.drawText(line, { x: margin, y, size, font, color: rgb(0.08, 0.08, 0.08) });
      y -= lh;
      line = "";
    };
    if (!para.trim()) {
      y -= lh;
      if (y < margin) newPage();
      continue;
    }
    for (const w of words) {
      const next = line + w;
      if (font.widthOfTextAtSize(next, size) > maxW && line.trim()) {
        flush();
        line = w.trimStart();
        while (font.widthOfTextAtSize(line, size) > maxW) {
          let cut = line.length;
          while (cut > 1 && font.widthOfTextAtSize(line.slice(0, cut), size) > maxW) cut--;
          const rest = line.slice(cut);
          line = line.slice(0, cut);
          flush();
          line = rest;
        }
      } else line = next;
    }
    if (line.trim()) flush();
  }
  return doc;
}

/* ---------- processors ---------- */
export const processors: EngineModule = {
  "pdf-to-docx": async (i, o, ctx) => {
    const [f] = files(i);
    const office = await import("./pdf-office");
    const name = `${baseName(f.name)}.docx`;
    if (o.mode === "exact") {
      const dpi = Number(o.dpi ?? 150);
      const pages: { jpg: Uint8Array; w: number; h: number; pw: number; ph: number }[] = [];
      await renderPages(f, dpi, ctx, undefined, async (c) => {
        const jpg = new Uint8Array(await (await canvasBlob(c, "image/jpeg", 0.88)).arrayBuffer());
        pages.push({ jpg, w: (c.width * 72) / dpi, h: (c.height * 72) / dpi, pw: c.width, ph: c.height });
      });
      return { files: [{ name, blob: await office.imagesToDocx(pages, baseName(f.name)) }], stats: [{ label: "Pages", value: String(pages.length) }], notes: ["Exact look: each page is placed as a picture, so it looks identical but the text can't be edited. Choose “Editable text” to edit."] };
    }
    const pages = await office.extractLayout(f, ctx, loadJs as never, pdfjs);
    ctx.progress(0.85, "Building the Word document");
    const { blocks, stats, body } = office.buildBlocks(pages, { pageBreaks: o.pageBreaks !== false, images: o.images !== false });
    const textBlocks = stats.paragraphs + stats.headings + stats.tables;
    if (!textBlocks && !stats.images) throw new ToolError("No text or images were found in this PDF.");
    const blob = await office.blocksToDocx(blocks, pages[0] ?? { w: 595, h: 842 }, baseName(f.name), body);
    const warnings: string[] = [];
    if (stats.scanned) warnings.push(`${stats.scanned} page${stats.scanned === 1 ? " is a scan" : "s are scans"} (pictures of text), so ${stats.scanned === 1 ? "it was" : "they were"} added as an image. Scanned text can't be made editable without OCR.`);
    return {
      files: [{ name, blob }],
      stats: [
        { label: "Pages", value: String(pages.length) },
        { label: "Paragraphs", value: String(stats.paragraphs) },
        { label: "Headings", value: String(stats.headings) },
        { label: "Tables", value: String(stats.tables) },
        { label: "Images", value: String(stats.images) },
      ],
      warnings: warnings.length ? warnings : undefined,
      notes: ["Check reading order, table boundaries and links in Word. Repeated headers, footers and page numbers may be omitted."],
    };
  },
  "pdf-to-xlsx": async (i, o, ctx) => {
    const [f] = files(i);
    const office = await import("./pdf-office");
    const pages = await office.extractLayout(f, ctx, loadJs as never, pdfjs);
    const mode = o.mode === "all" ? "all" : "tables";
    let { sheets, tables } = office.tablesForExcel(pages, mode);
    if (!sheets.length && mode === "tables") ({ sheets } = office.tablesForExcel(pages, "all"));
    if (!sheets.length) throw new ToolError(pages.some((p) => p.scanned) ? "This PDF is a scan (pictures of pages), so there's no text to put in a spreadsheet. It needs OCR first." : "No text was found in this PDF.");
    if (o.oneSheet) sheets = [{ name: "All pages", rows: sheets.flatMap((s, k) => (k ? [[], [s.name], ...s.rows] : [[s.name], ...s.rows])) }];
    const rows = sheets.reduce((n, s) => n + s.rows.length, 0);
    const preview = sheets[0].rows.slice(0, 30);
    const width = Math.max(...preview.map((row) => row.length));
    return {
      files: [{ name: `${baseName(f.name)}.xlsx`, blob: await office.sheetsToXlsx(sheets) }],
      table: { columns: Array.from({length: width}, (_, k) => `Column ${k + 1}`), rows: preview.map((r) => Array.from({length: width}, (_, k) => String(r[k] ?? ""))) },
      stats: [{ label: "Pages", value: String(pages.length) }, { label: mode === "tables" && tables ? "Tables found" : "Mode", value: mode === "tables" && tables ? String(tables) : "All text" }, { label: "Rows", value: String(rows) }, { label: "Sheets", value: String(sheets.length) }],
      notes: [mode === "tables" && !tables ? "No aligned tables were found, so every line of text was exported instead." : "Recognized amounts become numbers. Codes with leading zeros stay text. Check the first and last entries against the PDF."],
    };
  },
  "merge-pdf": async (i, _o, ctx) => {
    const fs = files(i, 2);
    const { PDFDocument } = await lib();
    const out = await PDFDocument.create();
    let pages = 0;
    for (let k = 0; k < fs.length; k++) {
      check(ctx);
      ctx.progress(k / fs.length, `Adding ${fs[k].name}`);
      const src = await load(fs[k], fs[k].name);
      const copied = await out.copyPages(src, src.getPageIndices());
      copied.forEach((p) => out.addPage(p));
      pages += copied.length;
    }
    ctx.progress(0.95, "Saving");
    const bytes = await out.save({ useObjectStreams: true });
    return { files: [{ name: "merged.pdf", blob: pdfBlob(bytes) }], stats: [{ label: "Pages", value: String(pages) }, { label: "Files merged", value: String(fs.length) }] };
  },
  "split-pdf": async (i, o, ctx) => {
    const [f] = files(i);
    const { PDFDocument } = await lib();
    const src = await load(f, f.name);
    const n = src.getPageCount();
    const mode = String(o.mode ?? "each");
    const groups: number[][] = [];
    if (mode === "each") for (let k = 0; k < n; k++) groups.push([k]);
    else if (mode === "every") {
      const size = Math.max(1, Math.round(Number(o.every ?? 2)));
      for (let k = 0; k < n; k += size) groups.push(Array.from({ length: Math.min(size, n - k) }, (_x, j) => k + j));
    } else {
      const specs = String(o.ranges ?? "").split(/[;\n]|,(?=\s*\d+\s*-)/).map((s) => s.trim()).filter(Boolean);
      if (!specs.length) throw new ToolError("Enter ranges like 1-3; 4-6; 7-end (one output PDF per range).");
      for (const s of specs) groups.push(parseRanges(s, n));
    }
    const out: OutFile[] = [];
    for (let g = 0; g < groups.length; g++) {
      check(ctx);
      ctx.progress(g / groups.length, `Creating part ${g + 1} of ${groups.length}`);
      const d = await PDFDocument.create();
      (await d.copyPages(src, groups[g])).forEach((p) => d.addPage(p));
      const label = groups[g].length === 1 ? `page-${groups[g][0] + 1}` : `pages-${groups[g][0] + 1}-${groups[g][groups[g].length - 1] + 1}`;
      out.push({ name: `${baseName(f.name)}-${label}.pdf`, blob: pdfBlob(await d.save()) });
    }
    return { files: out, stats: [{ label: "Source pages", value: String(n) }, { label: "Files created", value: String(out.length) }] };
  },
  "extract-pages": async (i, o) => {
    const [f] = files(i);
    const { PDFDocument } = await lib();
    const src = await load(f, f.name);
    const pages = parseRanges(String(o.pages ?? ""), src.getPageCount());
    const d = await PDFDocument.create();
    (await d.copyPages(src, pages)).forEach((p) => d.addPage(p));
    return { files: [{ name: `${baseName(f.name)}-extracted.pdf`, blob: pdfBlob(await d.save()) }], stats: [{ label: "Pages kept", value: String(pages.length) }] };
  },
  "delete-pages": async (i, o) => {
    const [f] = files(i);
    const src = await load(f, f.name);
    const n = src.getPageCount();
    const del = new Set(parseRanges(String(o.pages ?? ""), n));
    if (del.size >= n) throw new ToolError("That would delete every page. Leave at least one.");
    [...del].sort((a, b) => b - a).forEach((k) => src.removePage(k));
    return { files: [{ name: `${baseName(f.name)}-edited.pdf`, blob: pdfBlob(await src.save()) }], stats: [{ label: "Pages removed", value: String(del.size) }, { label: "Pages left", value: String(n - del.size) }] };
  },
  "reorder-pages": async (i, o) => {
    const [f] = files(i);
    const { PDFDocument } = await lib();
    const src = await load(f, f.name);
    const n = src.getPageCount();
    let order: number[];
    if (o.mode === "reverse") order = Array.from({ length: n }, (_x, k) => n - 1 - k);
    else if (o.mode === "odd-even") order = [...parseRanges("odd", n), ...parseRanges("even", n)];
    else {
      order = parseRanges(String(o.order ?? ""), n);
      if (o.mode === "custom" && o.appendRest !== false) for (let k = 0; k < n; k++) if (!order.includes(k)) order.push(k);
    }
    const d = await PDFDocument.create();
    (await d.copyPages(src, order)).forEach((p) => d.addPage(p));
    return { files: [{ name: `${baseName(f.name)}-reordered.pdf`, blob: pdfBlob(await d.save()) }], stats: [{ label: "New order", value: order.slice(0, 30).map((x) => x + 1).join(", ") + (order.length > 30 ? "\u2026" : "") }] };
  },
  "duplicate-pages": async (i, o) => {
    const [f] = files(i);
    const { PDFDocument } = await lib();
    const src = await load(f, f.name);
    const n = src.getPageCount();
    const pages = new Set(parseRanges(String(o.pages ?? "all"), n));
    const times = Math.max(1, Math.min(50, Number(o.copies ?? 1)));
    const order: number[] = [];
    for (let k = 0; k < n; k++) {
      order.push(k);
      if (pages.has(k)) for (let t = 0; t < times; t++) order.push(k);
    }
    const d = await PDFDocument.create();
    (await d.copyPages(src, order)).forEach((p) => d.addPage(p));
    return { files: [{ name: `${baseName(f.name)}-duplicated.pdf`, blob: pdfBlob(await d.save()) }], stats: [{ label: "Pages now", value: String(order.length) }] };
  },
  "interleave-pdf": async (i, o) => {
    const fs = files(i, 2);
    const { PDFDocument } = await lib();
    const [a, b] = [await load(fs[0], fs[0].name), await load(fs[1], fs[1].name)];
    const d = await PDFDocument.create();
    const bp = o.reverseSecond !== false ? b.getPageIndices().reverse() : b.getPageIndices();
    const ap = a.getPageIndices();
    const A = await d.copyPages(a, ap), B = await d.copyPages(b, bp);
    for (let k = 0; k < Math.max(A.length, B.length); k++) {
      if (A[k]) d.addPage(A[k]);
      if (B[k]) d.addPage(B[k]);
    }
    return { files: [{ name: "interleaved.pdf", blob: pdfBlob(await d.save()) }], stats: [{ label: "Pages", value: String(A.length + B.length) }], notes: ["Pages alternate: A1, B1, A2, B2\u2026 With \u201creverse second file\u201d on, it fixes duplex scans where the back sides were scanned last page first."] };
  },
  "rotate-pdf": async (i, o, ctx) => {
    const { degrees } = await lib();
    const out: OutFile[] = [];
    for (const f of files(i)) {
      check(ctx);
      const doc = await load(f, f.name);
      const pages = new Set(parseRanges(String(o.pages ?? "all"), doc.getPageCount()));
      const angle = Number(o.angle ?? 90);
      doc.getPages().forEach((p, k) => {
        if (pages.has(k)) p.setRotation(degrees((((p.getRotation().angle + angle) % 360) + 360) % 360));
      });
      out.push({ name: `${baseName(f.name)}-rotated.pdf`, blob: pdfBlob(await doc.save()) });
    }
    return { files: out, notes: ["Rotation is stored in the page settings, so text and quality are untouched."] };
  },
  "compress-pdf": async (i, o, ctx) => {
    const [f] = files(i);
    const mode = String(o.mode ?? "strong");
    const kb = (n: number) => (n < 1024 * 1024 ? `${Math.max(1, Math.round(n / 1024))} KB` : `${(n / 1048576).toFixed(2)} MB`);
    const sizeStats = (after: number) => {
      const pct = (1 - after / f.size) * 100;
      return [{ label: "Saved", value: pct >= 0.5 ? `${pct.toFixed(0)}% smaller` : "Already minimal" }, { label: "Before", value: kb(f.size) }, { label: "After", value: kb(after) }];
    };
    const original = new Uint8Array(await f.arrayBuffer());
    const src = await load(f, f.name);
    if (mode === "lossless") {
      ctx.progress(null, "Rewriting structure");
      const packed = await src.save({ useObjectStreams: true });
      const best = packed.length < f.size ? packed : original;
      return {
        files: [{ name: `${baseName(f.name)}-compressed.pdf`, blob: pdfBlob(best) }],
        stats: sizeStats(best.length),
        warnings: best === original ? ["This PDF is already as compact as lossless repacking gets, so you get the original back. \u201cStrong\u201d mode recompresses scanned or image-heavy pages."] : [],
        notes: ["Lossless mode repacks the file's internal structure. Text stays selectable and quality is unchanged."],
      };
    }
    const { PDFDocument } = await lib();
    const sizes = src.getPages().map((p) => {
      const r = p.getRotation().angle % 180 !== 0;
      const { width, height } = p.getSize();
      return r ? [height, width] : [width, height];
    });
    const renderAt = async (dpi: number, quality: number) => {
      const out = await PDFDocument.create();
      await renderPages(f, dpi, ctx, undefined, async (c, n) => {
        const jpg = await canvasBlob(c, "image/jpeg", quality);
        const img = await out.embedJpg(new Uint8Array(await jpg.arrayBuffer()));
        const [w, h] = sizes[n];
        out.addPage([w, h]).drawImage(img, { x: 0, y: 0, width: w, height: h });
      });
      return out.save({ useObjectStreams: true });
    };
    if (mode === "target") {
      const target = Math.max(10, Number(o.targetKb ?? 200)) * 1000; // some forms count 1 KB as 1,000 bytes: fit those too
      const want = `${Math.round(target / 1000)} KB`;
      // 1) lossless first: if repacking alone fits, text stays selectable
      ctx.progress(null, "Trying lossless first");
      const packed = await src.save({ useObjectStreams: true });
      const smallest = packed.length < f.size ? packed : original;
      if (smallest.length <= target)
        return { files: [{ name: `${baseName(f.name)}-compressed.pdf`, blob: pdfBlob(smallest) }], stats: sizeStats(smallest.length), notes: [`Already under ${want} without re-rendering, so text stays selectable and quality is unchanged.`] };
      // 2) binary search a quality ladder (sharpest first) for the best render that fits
      const LADDER: [number, number][] = [[150, 0.8], [130, 0.72], [110, 0.62], [96, 0.55], [85, 0.5], [72, 0.45], [60, 0.4], [50, 0.35], [40, 0.3]];
      let lo = 0, hi = LADDER.length - 1, fit: Uint8Array | null = null, fitAt = -1, last: Uint8Array | null = null;
      while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        ctx.progress(null, `Trying ${LADDER[mid][0]} DPI`);
        const b = await renderAt(...LADDER[mid]);
        if (b.length <= target) { fit = b; fitAt = mid; hi = mid - 1; }
        else { last = b; lo = mid + 1; }
      }
      if (fit)
        return {
          files: [{ name: `${baseName(f.name)}-compressed.pdf`, blob: pdfBlob(fit) }],
          stats: sizeStats(fit.length),
          warnings: [`To fit under ${want}, pages were re-rendered as images at ${LADDER[fitAt][0]} DPI, so text is no longer selectable.`],
        };
      const floor = last && last.length < smallest.length ? last : smallest;
      return {
        files: [{ name: `${baseName(f.name)}-compressed.pdf`, blob: pdfBlob(floor) }],
        stats: sizeStats(floor.length),
        warnings: [`This PDF can't get under ${want} in the browser without becoming unreadable; the smallest readable version is ${kb(floor.length)}. Split it with Split PDF and send the parts, or remove pages you don't need.`],
      };
    }
    const dpi = mode === "extreme" ? 72 : mode === "balanced" ? 150 : 110;
    const quality = mode === "extreme" ? 0.45 : mode === "balanced" ? 0.78 : 0.62;
    const rendered = await renderAt(dpi, quality);
    ctx.progress(null, "Comparing results");
    const packed = await src.save({ useObjectStreams: true });
    // never hand back a bigger file: keep whichever is smallest
    const best = [rendered, packed, original].reduce((x, y) => (y.length < x.length ? y : x));
    const kind = best === rendered ? "rendered" : best === packed ? "packed" : "original";
    return {
      files: [{ name: `${baseName(f.name)}-compressed.pdf`, blob: pdfBlob(best) }],
      stats: sizeStats(best.length),
      warnings: kind === "rendered" ? ["Pages were re-rendered as images at " + dpi + " DPI, so text is no longer selectable or searchable."] : [],
      notes:
        kind === "rendered"
          ? []
          : [kind === "packed" ? "Re-rendering pages made this PDF bigger (it\u2019s mostly text), so it was repacked losslessly instead. Text stays selectable." : "This PDF is already smaller than any recompression could make it, so you get the original back unchanged."],
    };
  },
  "pdf-to-image": async (i, o, ctx) => {
    const [f] = files(i);
    const to = String(ctx.params.to ?? o.format ?? "jpg");
    const type = to === "png" ? "image/png" : to === "webp" ? "image/webp" : "image/jpeg";
    const dpi = Math.max(36, Math.min(600, Number(o.dpi ?? 150)));
    const doc = await load(f, f.name);
    const pages = parseRanges(String(o.pages ?? "all"), doc.getPageCount());
    const out: OutFile[] = [];
    await renderPages(f, dpi, ctx, pages, async (c, n) => {
      const b = await canvasBlob(c, type, Number(o.quality ?? 90) / 100);
      if (b.type !== type) throw new ToolError(`Your browser can't create ${to.toUpperCase()} images.`);
      out.push({ name: `${baseName(f.name)}-page-${String(n + 1).padStart(3, "0")}.${to}`, blob: b });
    });
    return { files: out, stats: [{ label: "Pages converted", value: String(out.length) }, { label: "Resolution", value: `${dpi} DPI` }] };
  },
  "images-to-pdf": async (i, o, ctx) => {
    const fs = files(i);
    const { PDFDocument } = await lib();
    const { decode, makeCanvas, ctx2d, encode } = await import("./image");
    const doc = await PDFDocument.create();
    const size = String(o.pageSize ?? "fit");
    const margin = mmToPt(Number(o.margin ?? 0));
    for (let k = 0; k < fs.length; k++) {
      check(ctx);
      ctx.progress(k / fs.length, `Adding image ${k + 1} of ${fs.length}`);
      const f = fs[k];
      const head = new Uint8Array(await f.slice(0, 4).arrayBuffer());
      let img;
      if (head[0] === 0xff && head[1] === 0xd8) img = await doc.embedJpg(new Uint8Array(await f.arrayBuffer()));
      else if (head[0] === 0x89 && head[1] === 0x50) img = await doc.embedPng(new Uint8Array(await f.arrayBuffer()));
      else {
        const d = await decode(f, f.name);
        const c = makeCanvas(d.w, d.h);
        ctx2d(c).drawImage(d.img as CanvasImageSource, 0, 0);
        img = await doc.embedPng(new Uint8Array(await (await encode(c, "image/png")).arrayBuffer()));
      }
      const iw = img.width, ih = img.height;
      let W: number, H: number;
      if (size === "fit") {
        W = iw * 0.75 + margin * 2;
        H = ih * 0.75 + margin * 2;
      } else {
        [W, H] = PAGE_SIZES[size] ?? PAGE_SIZES.a4;
        const landscape = o.orientation === "landscape" || (o.orientation === "auto" && iw > ih);
        if (landscape) [W, H] = [H, W];
      }
      const s = Math.min((W - margin * 2) / iw, (H - margin * 2) / ih);
      const page = doc.addPage([W, H]);
      page.drawImage(img, { x: (W - iw * s) / 2, y: (H - ih * s) / 2, width: iw * s, height: ih * s });
    }
    return { files: [{ name: fs.length === 1 ? `${baseName(fs[0].name)}.pdf` : "images.pdf", blob: pdfBlob(await doc.save()) }], stats: [{ label: "Pages", value: String(fs.length) }], notes: ["JPEG and PNG images are embedded as-is, without re-compression."] };
  },
  "watermark-pdf": async (i, o, ctx) => {
    const text = String(o.text ?? "").trim();
    if (!text) throw new ToolError("Type the watermark text.");
    const { StandardFonts, rgb, degrees } = await lib();
    const out: OutFile[] = [];
    for (const f of files(i)) {
      check(ctx);
      const doc = await load(f, f.name);
      const font = await doc.embedFont(StandardFonts.HelveticaBold);
      try {
        font.encodeText(text);
      } catch {
        throw new ToolError(WINANSI_FAIL);
      }
      const hex = String(o.color ?? "#ff0000").replace("#", "");
      const color = rgb(parseInt(hex.slice(0, 2), 16) / 255, parseInt(hex.slice(2, 4), 16) / 255, parseInt(hex.slice(4, 6), 16) / 255);
      const pages = new Set(parseRanges(String(o.pages ?? "all"), doc.getPageCount()));
      doc.getPages().forEach((p, k) => {
        if (!pages.has(k)) return;
        const { width, height } = p.getSize();
        const size = Number(o.size ?? 0) || Math.min(width, height) / Math.max(4, text.length * 0.55);
        const tw = font.widthOfTextAtSize(text, size);
        const rot = Number(o.rotation ?? 45);
        const rad = (rot * Math.PI) / 180;
        const opacity = Math.max(0.05, Math.min(1, Number(o.opacity ?? 25) / 100));
        const cx = width / 2, cy = height / 2;
        p.drawText(text, { x: cx - (tw / 2) * Math.cos(rad) + (size / 3) * Math.sin(rad), y: cy - (tw / 2) * Math.sin(rad) - (size / 3) * Math.cos(rad), size, font, color, opacity, rotate: degrees(rot) });
      });
      out.push({ name: `${baseName(f.name)}-watermarked.pdf`, blob: pdfBlob(await doc.save()) });
    }
    return { files: out };
  },
  "add-text-pdf": async (i, o) => {
    const [f] = files(i);
    const text = String(o.text ?? "");
    if (!text.trim()) throw new ToolError("Type the text to add.");
    const { StandardFonts, rgb } = await lib();
    const doc = await load(f, f.name);
    const font = await doc.embedFont(StandardFonts.Helvetica);
    try {
      font.encodeText(text.replace(/\n/g, " "));
    } catch {
      throw new ToolError(WINANSI_FAIL);
    }
    const pages = new Set(parseRanges(String(o.pages ?? "1"), doc.getPageCount()));
    const size = Number(o.size ?? 12);
    const hex = String(o.color ?? "#000000").replace("#", "");
    const color = rgb(parseInt(hex.slice(0, 2), 16) / 255, parseInt(hex.slice(2, 4), 16) / 255, parseInt(hex.slice(4, 6), 16) / 255);
    doc.getPages().forEach((p, k) => {
      if (!pages.has(k)) return;
      const { height } = p.getSize();
      p.drawText(text, { x: mmToPt(Number(o.x ?? 20)), y: height - mmToPt(Number(o.y ?? 20)) - size, size, font, color, lineHeight: size * 1.3 });
    });
    return { files: [{ name: `${baseName(f.name)}-text.pdf`, blob: pdfBlob(await doc.save()) }], notes: ["Position is measured in millimetres from the top-left corner of the page."] };
  },
  "page-numbers": async (i, o) => {
    const [f] = files(i);
    const { StandardFonts, rgb } = await lib();
    const doc = await load(f, f.name);
    const font = await doc.embedFont(StandardFonts.Helvetica);
    const n = doc.getPageCount();
    const start = Number(o.start ?? 1);
    const skip = Number(o.skip ?? 0);
    if (!Number.isSafeInteger(skip) || skip < 0 || skip >= n) throw new ToolError(`This PDF has ${n} page${n === 1 ? "" : "s"}. Skip fewer pages to leave at least one to number.`);
    if (!Number.isSafeInteger(start) || start < 0) throw new ToolError("Choose a non-negative whole starting number.");
    const fmt = String(o.format ?? "n");
    const pos = String(o.position ?? "bottom-center");
    const size = Number(o.size ?? 10);
    doc.getPages().forEach((p, k) => {
      if (k < skip) return;
      const num = start + k - skip, total = n - skip + start - 1;
      const label = fmt === "n-of-total" ? `${num} of ${total}` : fmt === "page-n" ? `Page ${num}` : fmt === "dash" ? `- ${num} -` : String(num);
      const { width, height } = p.getSize();
      const tw = font.widthOfTextAtSize(label, size);
      const m = mmToPt(Number(o.margin ?? 12));
      const x = pos.endsWith("left") ? m : pos.endsWith("right") ? width - m - tw : (width - tw) / 2;
      const y = pos.startsWith("top") ? height - m - size : m;
      p.drawText(label, { x, y, size, font, color: rgb(0.15, 0.15, 0.15) });
    });
    return { files: [{ name: `${baseName(f.name)}-numbered.pdf`, blob: pdfBlob(await doc.save()) }], stats: [{ label: "Pages numbered", value: String(n - skip) }] };
  },
  "blank-pages": async (i, o) => {
    const [f] = files(i);
    const doc = await load(f, f.name);
    const n = doc.getPageCount();
    const mode = String(o.mode ?? "end");
    const count = Math.max(1, Math.min(100, Number(o.count ?? 1)));
    const sizeOf = (k: number) => {
      const s = doc.getPage(Math.min(k, n - 1)).getSize();
      return [s.width, s.height] as [number, number];
    };
    let added = 0;
    if (mode === "end") for (let t = 0; t < count; t++, added++) doc.addPage(sizeOf(n - 1));
    else if (mode === "start") for (let t = 0; t < count; t++, added++) doc.insertPage(0, sizeOf(0));
    else if (mode === "after-each") for (let k = n - 1; k >= 0; k--) for (let t = 0; t < count; t++, added++) doc.insertPage(k + 1, sizeOf(k));
    else {
      const after = parseRanges(String(o.after ?? "1"), n).sort((a, b) => b - a);
      for (const k of after) for (let t = 0; t < count; t++, added++) doc.insertPage(k + 1, sizeOf(k));
    }
    return { files: [{ name: `${baseName(f.name)}-with-blanks.pdf`, blob: pdfBlob(await doc.save()) }], stats: [{ label: "Blank pages added", value: String(added) }, { label: "Total pages", value: String(doc.getPageCount()) }] };
  },
  "pdf-text": async (i, o, ctx) => {
    const [f] = files(i);
    const pages = await textAll(f, ctx);
    const mode = String(ctx.params.mode ?? o.mode ?? "text");
    const words = pages.flat().reduce((nn, l) => nn + l.text.split(/\s+/).filter(Boolean).length, 0);
    if (!words) return { text: "", warnings: ["No text layer found. This PDF is probably a scan (images of pages); text extraction needs OCR, which isn't supported yet."] };
    if (mode === "markdown") {
      const sizes = pages.flat().map((l) => Math.round(l.size));
      const body = [...sizes].sort((a, b) => sizes.filter((x) => x === b).length - sizes.filter((x) => x === a).length)[0];
      const md = pages.map((p) => paragraphs(p).map((pa) => {
        const s = Math.round(pa.size);
        if (s >= body * 1.6 && pa.text.length < 120) return `# ${pa.text}`;
        if (s >= body * 1.25 && pa.text.length < 140) return `## ${pa.text}`;
        if (/^[\u2022\u25cf\u25aa\u25e6\-\u2013]\s/.test(pa.text)) return `- ${pa.text.replace(/^[\u2022\u25cf\u25aa\u25e6\-\u2013]\s*/, "")}`;
        return pa.text;
      }).join("\n\n")).join("\n\n---\n\n");
      return { text: md, lang: "markdown", files: [{ name: `${baseName(f.name)}.md`, blob: new Blob([md], { type: "text/markdown" }) }], stats: [{ label: "Pages", value: String(pages.length) }, { label: "Words", value: words.toLocaleString("en-US") }], notes: ["Headings are guessed from font size; tables and columns come out as plain paragraphs."] };
    }
    if (mode === "html") {
      const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      const html = `<!doctype html>\n<html lang="en">\n<head><meta charset="utf-8"><title>${esc(baseName(f.name))}</title>\n<style>body{font:16px/1.6 Georgia,serif;max-width:720px;margin:40px auto;padding:0 20px;color:#111}section{margin-bottom:3em}</style></head>\n<body>\n${pages.map((p, k) => `<section aria-label="Page ${k + 1}">\n${paragraphs(p).map((pa) => `<p>${esc(pa.text)}</p>`).join("\n")}\n</section>`).join("\n")}\n</body>\n</html>`;
      return { text: html, lang: "html", files: [{ name: `${baseName(f.name)}.html`, blob: new Blob([html], { type: "text/html" }) }], notes: ["Keeps text and paragraphs. Layout, images and fonts are not reproduced."] };
    }
    const txt = pages.map((p) => (o.paragraphs === false ? p.map((l) => l.text).join("\n") : paragraphs(p).map((x) => x.text).join("\n\n"))).join("\n\n\f\n\n");
    return { text: txt, files: [{ name: `${baseName(f.name)}.txt`, blob: new Blob([txt], { type: "text/plain" }) }], stats: [{ label: "Pages", value: String(pages.length) }, { label: "Words", value: words.toLocaleString("en-US") }] };
  },
  "pdf-info": async (i) => {
    const rows: (string | number)[][] = [];
    for (const f of files(i)) {
      const doc = await load(f, f.name);
      const head = new TextDecoder().decode(new Uint8Array(await f.slice(0, 16).arrayBuffer()));
      const p0 = doc.getPage(0).getSize();
      let fields = 0;
      try {
        fields = doc.getForm().getFields().length;
      } catch {
        /* no form */
      }
      rows.push([f.name, doc.getPageCount(), `${(p0.width / 72 * 25.4).toFixed(0)} \u00d7 ${(p0.height / 72 * 25.4).toFixed(0)} mm (${sizeName(p0.width, p0.height)})`, head.match(/%PDF-(\d\.\d)/)?.[1] ?? "?", fields, doc.getTitle() ?? "\u2014", `${(f.size / 1024).toFixed(0)} KB`]);
    }
    return { table: { columns: ["File", "Pages", "First page size", "PDF version", "Form fields", "Title", "Size"], rows } };
  },
  "page-count": async (i) => {
    let total = 0;
    const rows: (string | number)[][] = [];
    for (const f of files(i)) {
      const n = (await load(f, f.name)).getPageCount();
      total += n;
      rows.push([f.name, n]);
    }
    return { stats: [{ label: "Total pages", value: String(total) }, { label: "Files", value: String(rows.length) }], table: rows.length > 1 ? { columns: ["File", "Pages"], rows } : undefined };
  },
  "page-sizes": async (i) => {
    const [f] = files(i);
    const doc = await load(f, f.name);
    const rows = doc.getPages().map((p, k) => {
      const { width, height } = p.getSize();
      return [k + 1, `${(width / 72 * 25.4).toFixed(1)} \u00d7 ${(height / 72 * 25.4).toFixed(1)} mm`, `${(width / 72).toFixed(2)} \u00d7 ${(height / 72).toFixed(2)} in`, sizeName(width, height), width > height ? "Landscape" : "Portrait", p.getRotation().angle ? `${p.getRotation().angle}\u00b0` : "\u2014"];
    });
    const uniq = new Set(rows.map((r) => r[1])).size;
    return { table: { columns: ["Page", "Size (mm)", "Size (in)", "Paper", "Orientation", "Rotation"], rows }, stats: [{ label: "Pages", value: String(rows.length) }, { label: "Different sizes", value: String(uniq) }] };
  },
  "pdf-metadata": async (i) => {
    const [f] = files(i);
    const doc = await load(f, f.name);
    const d = (x?: Date) => (x ? x.toISOString().replace("T", " ").slice(0, 19) : "\u2014");
    return { table: { columns: ["Field", "Value"], rows: [["Title", doc.getTitle() ?? "\u2014"], ["Author", doc.getAuthor() ?? "\u2014"], ["Subject", doc.getSubject() ?? "\u2014"], ["Keywords", doc.getKeywords() ?? "\u2014"], ["Creator (app)", doc.getCreator() ?? "\u2014"], ["Producer", doc.getProducer() ?? "\u2014"], ["Created", d(doc.getCreationDate())], ["Modified", d(doc.getModificationDate())], ["Pages", String(doc.getPageCount())]] } };
  },
  "edit-metadata": async (i, o) => {
    const [f] = files(i);
    const doc = await load(f, f.name);
    const set = (v: unknown, fn: (s: string) => void) => {
      if (v !== undefined && String(v) !== "") fn(String(v));
    };
    if (o.clear) {
      doc.setTitle("");
      doc.setAuthor("");
      doc.setSubject("");
      doc.setKeywords([]);
      doc.setCreator("");
      doc.setProducer("");
    }
    set(o.title, (s) => doc.setTitle(s));
    set(o.author, (s) => doc.setAuthor(s));
    set(o.subject, (s) => doc.setSubject(s));
    set(o.keywords, (s) => doc.setKeywords(s.split(",").map((x) => x.trim())));
    set(o.creator, (s) => doc.setCreator(s));
    doc.setModificationDate(new Date());
    return { files: [{ name: `${baseName(f.name)}.pdf`, blob: pdfBlob(await doc.save()) }], notes: [o.clear ? "Existing metadata was cleared before applying your values." : "Blank fields keep their current values."] };
  },
  "pdf-grayscale": async (i, o, ctx) => {
    const [f] = files(i);
    const { PDFDocument } = await lib();
    const src = await load(f, f.name);
    const sizes = src.getPages().map((p) => {
      const { width, height } = p.getSize();
      return p.getRotation().angle % 180 ? [height, width] : [width, height];
    });
    const out = await PDFDocument.create();
    const bw = ctx.params.bw === true || o.bw === true;
    await renderPages(f, Number(o.dpi ?? 150), ctx, undefined, async (c, n) => {
      const g = c.getContext("2d") as CanvasRenderingContext2D;
      const d = g.getImageData(0, 0, c.width, c.height);
      for (let k = 0; k < d.data.length; k += 4) {
        let y = 0.2126 * d.data[k] + 0.7152 * d.data[k + 1] + 0.0722 * d.data[k + 2];
        if (bw) y = y < 160 ? 0 : 255;
        d.data[k] = d.data[k + 1] = d.data[k + 2] = y;
      }
      g.putImageData(d, 0, 0);
      const img = bw ? await out.embedPng(new Uint8Array(await (await canvasBlob(c, "image/png")).arrayBuffer())) : await out.embedJpg(new Uint8Array(await (await canvasBlob(c, "image/jpeg", 0.85)).arrayBuffer()));
      const [w, h] = sizes[n];
      out.addPage([w, h]).drawImage(img, { x: 0, y: 0, width: w, height: h });
    });
    return { files: [{ name: `${baseName(f.name)}-${bw ? "bw" : "grayscale"}.pdf`, blob: pdfBlob(await out.save()) }], warnings: ["Pages are re-rendered as images, so text is no longer selectable."] };
  },
  "crop-pdf": async (i, o) => {
    const [f] = files(i);
    const doc = await load(f, f.name);
    const [t, r, b, l] = ["top", "right", "bottom", "left"].map((k) => mmToPt(Number(o[k] ?? 0)));
    const pages = new Set(parseRanges(String(o.pages ?? "all"), doc.getPageCount()));
    doc.getPages().forEach((p, k) => {
      if (!pages.has(k)) return;
      const { x, y, width, height } = p.getMediaBox();
      if (l + r >= width || t + b >= height) throw new ToolError(`The margins are bigger than page ${k + 1}.`);
      p.setCropBox(x + l, y + b, width - l - r, height - t - b);
      p.setMediaBox(x + l, y + b, width - l - r, height - t - b);
    });
    return { files: [{ name: `${baseName(f.name)}-cropped.pdf`, blob: pdfBlob(await doc.save()) }], notes: ["Cropping hides the margins; content outside is still in the file but not shown or printed."] };
  },
  "resize-pdf": async (i, o) => {
    const [f] = files(i);
    const { PDFDocument } = await lib();
    const src = await load(f, f.name);
    const [W0, H0] = PAGE_SIZES[String(o.size ?? "a4")] ?? PAGE_SIZES.a4;
    const out = await PDFDocument.create();
    const embedded = await out.embedPages(src.getPages());
    embedded.forEach((ep) => {
      const land = o.orientation === "landscape" || (o.orientation !== "portrait" && ep.width > ep.height);
      const [W, H] = land ? [H0, W0] : [W0, H0];
      const s = Math.min(W / ep.width, H / ep.height);
      out.addPage([W, H]).drawPage(ep, { x: (W - ep.width * s) / 2, y: (H - ep.height * s) / 2, xScale: s, yScale: s });
    });
    return { files: [{ name: `${baseName(f.name)}-${String(o.size ?? "a4")}.pdf`, blob: pdfBlob(await out.save()) }], notes: ["Content is scaled to fit and centred; text stays vector and selectable."] };
  },
  "n-up": async (i, o) => {
    const [f] = files(i);
    const { PDFDocument } = await lib();
    const src = await load(f, f.name);
    const per = Number(o.perSheet ?? 2);
    const [cols, rows] = per === 2 ? [2, 1] : per === 4 ? [2, 2] : per === 6 ? [3, 2] : [3, 3];
    let [W, H] = PAGE_SIZES[String(o.size ?? "a4")] ?? PAGE_SIZES.a4;
    if (per === 2 || per === 6) [W, H] = [H, W];
    const out = await PDFDocument.create();
    const eps = await out.embedPages(src.getPages());
    const cw = W / cols, ch = H / rows, pad = 10;
    for (let k = 0; k < eps.length; k += per) {
      const page = out.addPage([W, H]);
      eps.slice(k, k + per).forEach((ep, j) => {
        const s = Math.min((cw - pad * 2) / ep.width, (ch - pad * 2) / ep.height);
        const cx = (j % cols) * cw, cy = H - (Math.floor(j / cols) + 1) * ch;
        page.drawPage(ep, { x: cx + (cw - ep.width * s) / 2, y: cy + (ch - ep.height * s) / 2, xScale: s, yScale: s });
      });
    }
    return { files: [{ name: `${baseName(f.name)}-${per}-up.pdf`, blob: pdfBlob(await out.save()) }], stats: [{ label: "Sheets", value: String(out.getPageCount()) }] };
  },
  "flatten-form": async (i) => {
    const [f] = files(i);
    const doc = await load(f, f.name);
    const form = doc.getForm();
    const n = form.getFields().length;
    if (!n) throw new ToolError("This PDF has no form fields to flatten.");
    form.flatten();
    return { files: [{ name: `${baseName(f.name)}-flattened.pdf`, blob: pdfBlob(await doc.save()) }], stats: [{ label: "Fields flattened", value: String(n) }], notes: ["Filled values are now part of the page and can't be edited."] };
  },
  "form-fields": async (i) => {
    const [f] = files(i);
    const doc = await load(f, f.name);
    const L = await lib();
    const fields = doc.getForm().getFields();
    const rows = fields.map((fl) => {
      // constructor.name is minified in the production build. A radio group
      // returns a string, while lists and dropdowns return an array.
      const type = fl instanceof L.PDFTextField ? "TextField"
        : fl instanceof L.PDFCheckBox ? "CheckBox"
        : fl instanceof L.PDFRadioGroup ? "RadioGroup"
        : fl instanceof L.PDFDropdown ? "Dropdown"
        : fl instanceof L.PDFOptionList ? "OptionList"
        : fl instanceof L.PDFButton ? "Button"
        : fl instanceof L.PDFSignature ? "Signature" : "Unknown";
      let value = "";
      try {
        if (fl instanceof L.PDFTextField) value = fl.getText() ?? "";
        else if (fl instanceof L.PDFCheckBox) value = fl.isChecked() ? "\u2611 checked" : "\u2610 unchecked";
        else if (fl instanceof L.PDFRadioGroup) value = fl.getSelected() ?? "";
        else if (fl instanceof L.PDFDropdown || fl instanceof L.PDFOptionList) value = fl.getSelected().join(", ");
      } catch {
        value = "";
      }
      return [fl.getName(), type, value ?? "", fl.isReadOnly() ? "yes" : "no", fl.isRequired() ? "yes" : "no"];
    });
    return { stats: [{ label: "Form fields", value: String(rows.length) }], table: { columns: ["Name", "Type", "Value", "Read-only", "Required"], rows }, notes: rows.length ? [] : ["No fillable form fields in this PDF."] };
  },
  "extract-images": async (i, _o, ctx) => {
    const [f] = files(i);
    const L = await lib();
    const doc = await load(f, f.name);
    const { makeCanvas, ctx2d, encode } = await import("./image");
    const out: OutFile[] = [];
    let skipped = 0;
    const seen = new Set<string>();
    const pages = doc.getPages();
    for (let pi = 0; pi < pages.length; pi++) {
      check(ctx);
      ctx.progress(pi / pages.length, `Scanning page ${pi + 1}`);
      const res = pages[pi].node.Resources();
      const xo = res?.lookupMaybe(L.PDFName.of("XObject"), L.PDFDict);
      if (!xo) continue;
      for (const key of xo.keys()) {
        const ref = xo.get(key);
        const refKey = String(ref);
        if (seen.has(refKey)) continue;
        seen.add(refKey);
        const stream = doc.context.lookup(ref);
        if (!(stream instanceof L.PDFRawStream)) continue;
        const dict = stream.dict;
        if (dict.get(L.PDFName.of("Subtype")) !== L.PDFName.of("Image")) continue;
        const filter = String(dict.get(L.PDFName.of("Filter")) ?? "");
        const w = Number((dict.get(L.PDFName.of("Width")) as { asNumber?: () => number })?.asNumber?.() ?? 0);
        const h = Number((dict.get(L.PDFName.of("Height")) as { asNumber?: () => number })?.asNumber?.() ?? 0);
        const nm = `${baseName(f.name)}-p${pi + 1}-${out.length + 1}`;
        if (filter.includes("DCTDecode")) {
          out.push({ name: `${nm}.jpg`, blob: new Blob([stream.contents as BlobPart], { type: "image/jpeg" }) });
          continue;
        }
        if (filter.includes("JPXDecode")) {
          out.push({ name: `${nm}.jp2`, blob: new Blob([stream.contents as BlobPart], { type: "image/jp2" }) });
          continue;
        }
        const bpc = Number((dict.get(L.PDFName.of("BitsPerComponent")) as { asNumber?: () => number })?.asNumber?.() ?? 8);
        const cs = String(dict.get(L.PDFName.of("ColorSpace")) ?? "");
        const comps = cs.includes("DeviceRGB") ? 3 : cs.includes("DeviceGray") ? 1 : cs.includes("DeviceCMYK") ? 4 : 0;
        if (!comps || bpc !== 8 || !w || !h) {
          skipped++;
          continue;
        }
        let raw: Uint8Array;
        try {
          raw = L.decodePDFRawStream(stream).decode();
        } catch {
          skipped++;
          continue;
        }
        if (raw.length < w * h * comps) {
          skipped++;
          continue;
        }
        const c = makeCanvas(w, h);
        const g = ctx2d(c);
        const id = g.createImageData(w, h);
        for (let p = 0; p < w * h; p++) {
          if (comps === 1) id.data[p * 4] = id.data[p * 4 + 1] = id.data[p * 4 + 2] = raw[p];
          else if (comps === 3) {
            id.data[p * 4] = raw[p * 3];
            id.data[p * 4 + 1] = raw[p * 3 + 1];
            id.data[p * 4 + 2] = raw[p * 3 + 2];
          } else {
            const [C, M, Y, K] = [raw[p * 4] / 255, raw[p * 4 + 1] / 255, raw[p * 4 + 2] / 255, raw[p * 4 + 3] / 255];
            id.data[p * 4] = 255 * (1 - C) * (1 - K);
            id.data[p * 4 + 1] = 255 * (1 - M) * (1 - K);
            id.data[p * 4 + 2] = 255 * (1 - Y) * (1 - K);
          }
          id.data[p * 4 + 3] = 255;
        }
        g.putImageData(id, 0, 0);
        out.push({ name: `${nm}.png`, blob: await encode(c, "image/png") });
      }
    }
    if (!out.length) throw new ToolError(skipped ? `Found ${skipped} image(s) in formats this tool can't extract yet. Use \u201cPDF to PNG\u201d to capture pages instead.` : "This PDF has no embedded images.");
    return { files: out, stats: [{ label: "Images extracted", value: String(out.length) }], warnings: skipped ? [`${skipped} image(s) used formats that couldn't be extracted (for example masks or 1-bit images).`] : [], notes: ["JPEG images are extracted byte-for-byte, at their original quality."] };
  },
  "compare-pdf": async (i, _o, ctx) => {
    const fs = files(i, 2);
    const a = (await textAll(fs[0], ctx)).map((p) => paragraphs(p).map((x) => x.text).join("\n")).join("\n\n");
    const b = (await textAll(fs[1], ctx)).map((p) => paragraphs(p).map((x) => x.text).join("\n")).join("\n\n");
    const Diff = await import("diff");
    const parts = Diff.diffWords(a, b) ?? [];
    const added = parts.filter((p) => p.added).reduce((n, p) => n + p.value.split(/\s+/).filter(Boolean).length, 0);
    const removed = parts.filter((p) => p.removed).reduce((n, p) => n + p.value.split(/\s+/).filter(Boolean).length, 0);
    return { diff: parts.map((p) => ({ type: p.added ? "add" : p.removed ? "del" : "same", value: p.value })) as never, stats: [{ label: "Words added", value: String(added) }, { label: "Words removed", value: String(removed) }, { label: "Identical text", value: a === b ? "Yes" : "No" }], notes: ["Compares the text of both PDFs. Layout, images and formatting changes aren't detected."] };
  },
  "repair-pdf": async (i, _o, ctx) => {
    const [f] = files(i);
    const { PDFDocument } = await lib();
    ctx.progress(null, "Rebuilding");
    let doc;
    try {
      doc = await PDFDocument.load(new Uint8Array(await f.arrayBuffer()), { ignoreEncryption: true, throwOnInvalidObject: false, updateMetadata: false });
    } catch (e) {
      throw new ToolError(`This PDF is too damaged to recover in the browser: ${(e as Error).message.split("\n")[0]}`);
    }
    const out = await PDFDocument.create();
    const pages = await out.copyPages(doc, doc.getPageIndices());
    pages.forEach((p) => out.addPage(p));
    return { files: [{ name: `${baseName(f.name)}-repaired.pdf`, blob: pdfBlob(await out.save()) }], stats: [{ label: "Pages recovered", value: String(pages.length) }], notes: ["Rebuilds the file's structure (cross-reference table and objects). It can't recover pages whose content was destroyed."] };
  },
  "protect-pdf": async (i, o) => {
    const [f] = files(i);
    const pw = String(o.password ?? "");
    if (pw.length < 4) throw new ToolError("Choose a password of at least 4 characters (longer is much safer).");
    if (o.confirm !== undefined && String(o.confirm) !== pw) throw new ToolError("The two passwords don't match.");
    const C = await import("@cantoo/pdf-lib");
    let doc;
    try {
      doc = await C.PDFDocument.load(new Uint8Array(await f.arrayBuffer()));
    } catch (e) {
      throw new ToolError(/encrypt/i.test(String(e)) ? "This PDF is already password-protected." : `Couldn't read this PDF: ${(e as Error).message}`);
    }
    const owner = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
    doc.encrypt({ userPassword: pw, ownerPassword: owner, permissions: { printing: o.allowPrint !== false ? "highResolution" : undefined, copying: !!o.allowCopy, modifying: false, annotating: false, fillingForms: true, contentAccessibility: true, documentAssembly: false } });
    return { files: [{ name: `${baseName(f.name)}-protected.pdf`, blob: pdfBlob(await doc.save()) }], notes: ["Encrypted with AES. Anyone opening the PDF must enter the password. Keep it safe: it can't be recovered."] };
  },
  "unlock-pdf": async (i, o) => {
    const [f] = files(i);
    const pw = String(o.password ?? "");
    const C = await import("@cantoo/pdf-lib");
    let doc;
    const bytes = new Uint8Array(await f.arrayBuffer());
    // the loaded document no longer says it was encrypted, so look for the /Encrypt entry in the file itself
    const encrypted = new TextDecoder("latin1").decode(bytes).includes("/Encrypt");
    try {
      doc = await C.PDFDocument.load(bytes, { password: pw, ignoreEncryption: false } as never);
    } catch (e) {
      const m = String((e as Error).message);
      if (/password/i.test(m)) throw new ToolError(pw ? "That password is wrong. Check capital letters and spaces, then try again." : "This PDF needs its password. Type it in the settings, then run again.");
      throw new ToolError(`Couldn't open this PDF: ${m.split("\n")[0]}`);
    }
    if (!encrypted) throw new ToolError("This PDF isn't password-protected.");
    const out = await C.PDFDocument.create();
    (await out.copyPages(doc, doc.getPageIndices())).forEach((p) => out.addPage(p));
    return { files: [{ name: `${baseName(f.name)}-unlocked.pdf`, blob: pdfBlob(await out.save()) }], notes: ["Only use this on documents you're entitled to open. The password never leaves this page."] };
  },
  "text-to-pdf": async (i, o) => {
    const text = i.files?.length ? await i.files[0].text() : i.text ?? "";
    if (!text.trim()) throw new ToolError("Type or open some text first.");
    const doc = await textToPdf(text, o);
    doc.setTitle(String(o.title ?? "Document"));
    return { files: [{ name: `${i.files?.[0] ? baseName(i.files[0].name) : "document"}.pdf`, blob: pdfBlob(await doc.save()) }], stats: [{ label: "Pages", value: String(doc.getPageCount()) }] };
  },
};

export { textToPdf, PAGE_SIZES, WINANSI_FAIL };
