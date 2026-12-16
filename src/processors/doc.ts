import DOMPurify from "dompurify";
import { ToolError, type EngineModule, type ProcessingContext, type ToolInput } from "@/registry/types";
import { baseName } from "@/runtime/download";

/* ============================================================
   Document engine: DOCX (Mammoth), Markdown (marked), HTML
   (Turndown), RTF, EPUB, ODT, PPTX, and an HTML -> PDF paginator.
   ============================================================ */

const one = (i: ToolInput, what = "a file") => {
  const f = i.files?.[0];
  if (!f) throw new ToolError(`Choose ${what} first.`);
  return f;
};
const bytes = async (f: Blob) => new Uint8Array(await f.arrayBuffer());
const isZip = (d: Uint8Array) => d[0] === 0x50 && d[1] === 0x4b;
const clean = (html: string) => DOMPurify.sanitize(html, { USE_PROFILES: { html: true }, FORBID_TAGS: ["style", "script", "iframe", "form", "input"], ADD_ATTR: ["colspan", "rowspan"] });
const txtBlob = (s: string, type = "text/plain") => new Blob([s], { type: `${type};charset=utf-8` });

const DOC_CSS = (serif: boolean) => `
  .doc{font-family:${serif ? 'Georgia,"Times New Roman",serif' : '"Segoe UI",Arial,Helvetica,sans-serif'};font-size:15px;line-height:1.55;color:#1d1d1f;word-wrap:break-word}
  .doc h1{font-size:28px;margin:0 0 14px;line-height:1.2}.doc h2{font-size:22px;margin:22px 0 10px;line-height:1.25}.doc h3{font-size:18px;margin:18px 0 8px}
  .doc h4,.doc h5,.doc h6{font-size:15px;margin:14px 0 6px}.doc p{margin:0 0 10px}.doc ul,.doc ol{margin:0 0 10px;padding-left:26px}.doc li{margin:2px 0}
  .doc table{border-collapse:collapse;margin:0 0 12px;width:100%}.doc td,.doc th{border:1px solid #c9c9cf;padding:5px 8px;vertical-align:top;text-align:left}.doc th{background:#f2f2f4}
  .doc img{max-width:100%;height:auto}.doc pre{background:#f4f4f6;padding:10px 12px;border-radius:6px;white-space:pre-wrap;font:12.5px Consolas,"Courier New",monospace}
  .doc code{font:13px Consolas,"Courier New",monospace;background:#f4f4f6;padding:1px 4px;border-radius:4px}.doc pre code{background:none;padding:0}
  .doc blockquote{margin:0 0 10px;padding:4px 14px;border-left:3px solid #c9c9cf;color:#55555a}.doc hr{border:0;border-top:1px solid #d6d6da;margin:16px 0}.doc a{color:#1a56db}`;

export function htmlDocument(body: string, title: string, serif = false) {
  return `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${title.replace(/</g, "&lt;")}</title>\n<style>body{max-width:760px;margin:40px auto;padding:0 20px}${DOC_CSS(serif)}</style>\n</head>\n<body class="doc">\n${body}\n</body>\n</html>\n`;
}

/** Paginate sanitized HTML onto A4/Letter pages and rasterise each page into a PDF. */
export async function htmlToPdf(html: string, o: { page?: string; margin?: number; serif?: boolean; scale?: number }, ctx: ProcessingContext) {
  const page = o.page === "letter" ? { w: 816, h: 1056, pt: [612, 792] } : { w: 794, h: 1123, pt: [595.28, 841.89] };
  const m = Math.max(24, Math.min(120, Number(o.margin ?? 64)));
  const cw = page.w - m * 2,
    ch = page.h - m * 2;
  const host = document.createElement("div");
  host.style.cssText = `position:fixed;left:-20000px;top:0;width:${cw}px;background:#fff`;
  const style = document.createElement("style");
  style.textContent = DOC_CSS(!!o.serif);
  const doc = document.createElement("div");
  doc.className = "doc";
  doc.innerHTML = clean(html);
  host.append(style, doc);
  document.body.appendChild(host);
  try {
    // let images decode before measuring
    await Promise.all([...doc.querySelectorAll("img")].map((im) => (im.complete ? null : new Promise((r) => ((im.onload = r), (im.onerror = r))))));
    const total = doc.scrollHeight;
    const top0 = doc.getBoundingClientRect().top;
    const bottoms = [...doc.querySelectorAll("p,li,tr,h1,h2,h3,h4,h5,h6,pre,blockquote,table,img,hr,figure,div,ul,ol,dt,dd")]
      .map((e) => e.getBoundingClientRect().bottom - top0)
      .filter((b) => b > 0)
      .sort((a, b) => a - b);
    const cuts = [0];
    while (cuts[cuts.length - 1] + ch < total) {
      const start = cuts[cuts.length - 1];
      const cand = bottoms.filter((b) => b > start + ch * 0.4 && b <= start + ch);
      cuts.push(cand.length ? Math.ceil(cand[cand.length - 1]) : start + ch);
      if (cuts.length > 2000) throw new ToolError("This document is too long to convert (over 2,000 pages).");
    }
    cuts.push(total);
    // serialise a clean, in-flow copy (the live host is positioned off-screen)
    const ser = new XMLSerializer();
    const inner = [...doc.childNodes].map((n) => ser.serializeToString(n)).join("");
    const xml = `<div xmlns="http://www.w3.org/1999/xhtml" style="width:${cw}px;background:#ffffff"><style>${DOC_CSS(!!o.serif).replace(/&/g, "&amp;").replace(/</g, "&lt;")}</style><div class="doc">${inner}</div></div>`;
    const hasText = (doc.textContent ?? "").trim().length > 0 || !!doc.querySelector("img");
    const { PDFDocument } = await import("pdf-lib");
    const pdf = await PDFDocument.create();
    const S = Number(o.scale ?? 2);
    for (let k = 0; k < cuts.length - 1; k++) {
      ctx.progress(k / (cuts.length - 1), `Rendering page ${k + 1} of ${cuts.length - 1}`);
      const y0 = cuts[k],
        hh = cuts[k + 1] - cuts[k];
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${cw}" height="${hh}"><foreignObject x="0" y="${-y0}" width="${cw}" height="${total}">${xml}</foreignObject></svg>`;
      const img = new Image();
      img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
      await img.decode().catch(() => {
        throw new ToolError("The document couldn't be rendered (it may contain unsupported content).");
      });
      const c = document.createElement("canvas");
      c.width = page.w * S;
      c.height = page.h * S;
      const x = c.getContext("2d")!;
      x.fillStyle = "#fff";
      x.fillRect(0, 0, c.width, c.height);
      x.drawImage(img, m * S, m * S, cw * S, hh * S);
      // guard: never hand back blank pages
      if (k === 0 && hasText) {
        const t = document.createElement("canvas");
        t.width = 120;
        t.height = 170;
        const tx = t.getContext("2d", { willReadFrequently: true })!;
        tx.drawImage(c, 0, 0, 120, 170);
        const px = tx.getImageData(0, 0, 120, 170).data;
        let ink = 0;
        for (let q = 0; q < px.length; q += 4) if (px[q] < 235 || px[q + 1] < 235 || px[q + 2] < 235) ink++;
        if (!ink) throw new ToolError("The document couldn't be rendered in this browser (the page came out blank).");
      }
      const jpg = await new Promise<Blob>((r) => c.toBlob((b) => r(b!), "image/jpeg", 0.9));
      const emb = await pdf.embedJpg(await bytes(jpg));
      const pg = pdf.addPage(page.pt as [number, number]);
      pg.drawImage(emb, { x: 0, y: 0, width: page.pt[0], height: page.pt[1] });
    }
    pdf.setProducer("UNFCK (unfck.site)");
    return { bytes: await pdf.save(), pages: cuts.length - 1 };
  } finally {
    host.remove();
  }
}

async function docxHtml(f: File) {
  const d = await bytes(f);
  if (!isZip(d)) throw new ToolError(`\u201c${f.name}\u201d isn't a Word .docx file. (Old .doc files must be saved as .docx first.)`);
  const mammoth = (await import("mammoth")).default ?? (await import("mammoth"));
  try {
    const r = await (mammoth as unknown as { convertToHtml: (i: { arrayBuffer: ArrayBuffer }) => Promise<{ value: string; messages: { message: string }[] }> }).convertToHtml({ arrayBuffer: d.buffer.slice(d.byteOffset, d.byteOffset + d.byteLength) as ArrayBuffer });
    return { html: r.value, warnings: [...new Set(r.messages.map((m) => m.message))].slice(0, 5) };
  } catch (e) {
    throw new ToolError(`\u201c${f.name}\u201d couldn't be read as a Word document (${(e as Error).message?.slice(0, 80)}).`);
  }
}
async function toMarkdown(html: string) {
  const TD = (await import("turndown")).default;
  const td = new TD({ headingStyle: "atx", codeBlockStyle: "fenced", bulletListMarker: "-", emDelimiter: "*" });
  td.addRule("tables", {
    filter: "table",
    replacement: (_c: string, node: unknown) => {
      const rows = [...(node as HTMLTableElement).rows].map((r) => [...r.cells].map((c) => (c.textContent ?? "").replace(/\|/g, "\\|").replace(/\s+/g, " ").trim()));
      if (!rows.length) return "";
      const w = Math.max(...rows.map((r) => r.length));
      const line = (r: string[]) => `| ${Array.from({ length: w }, (_, k) => r[k] ?? "").join(" | ")} |`;
      return `\n\n${line(rows[0])}\n| ${Array(w).fill("---").join(" | ")} |\n${rows.slice(1).map(line).join("\n")}\n\n`;
    },
  });
  return td.turndown(html).replace(/\n{3,}/g, "\n\n").trim() + "\n";
}
const htmlText = (html: string) => {
  const d = new DOMParser().parseFromString(clean(html.replace(/<\/(p|h[1-6]|li|tr|div|blockquote|pre)>/gi, "</$1>\n").replace(/<br\s*\/?>/gi, "\n")), "text/html");
  return (d.body.textContent ?? "").replace(/\n{3,}/g, "\n\n").trim() + "\n";
};
async function md(text: string) {
  const { marked } = await import("marked");
  return marked.parse(text, { gfm: true, breaks: false }) as string;
}

/* ---------------- RTF ---------------- */
export function rtfToText(rtf: string) {
  if (!/^\s*\{\\rtf/.test(rtf)) throw new ToolError("This isn't an RTF document (it should start with {\\rtf).");
  const SKIP = /^(fonttbl|colortbl|stylesheet|info|pict|object|header|footer|headerl|headerr|footerl|footerr|listtable|listoverridetable|rsidtbl|generator|xmlnstbl|themedata|colorschememapping|latentstyles|datastore|mmathPr)$/;
  let out = "";
  const stack: { skip: boolean; uc: number }[] = [{ skip: false, uc: 1 }];
  let skipChars = 0;
  const cp1252: Record<number, string> = { 0x80: "\u20ac", 0x91: "\u2018", 0x92: "\u2019", 0x93: "\u201c", 0x94: "\u201d", 0x95: "\u2022", 0x96: "\u2013", 0x97: "\u2014", 0x85: "\u2026" };
  const emit = (s: string) => {
    if (stack[stack.length - 1].skip) return;
    if (skipChars > 0) {
      skipChars--;
      return;
    }
    out += s;
  };
  for (let i = 0; i < rtf.length; i++) {
    const ch = rtf[i];
    if (ch === "{") {
      stack.push({ ...stack[stack.length - 1] });
      if (rtf.startsWith("\\*", i + 1)) stack[stack.length - 1].skip = true;
    } else if (ch === "}") {
      stack.pop();
      if (!stack.length) break;
    } else if (ch === "\\") {
      const n = rtf[i + 1];
      if (n === "\\" || n === "{" || n === "}") {
        emit(n);
        i++;
      } else if (n === "'") {
        const code = parseInt(rtf.substr(i + 2, 2), 16);
        emit(cp1252[code] ?? String.fromCharCode(code));
        i += 3;
      } else if (n === "~") {
        emit("\u00a0");
        i++;
      } else if (n === "-" || n === "_") {
        if (n === "_") emit("-");
        i++;
      } else if (n === "\n" || n === "\r") {
        emit("\n");
        i++;
      } else {
        const m = /^([a-z]+)(-?\d+)? ?/i.exec(rtf.slice(i + 1, i + 40));
        if (!m) continue;
        const [all, word, arg] = m;
        i += all.length;
        if (SKIP.test(word)) stack[stack.length - 1].skip = true;
        else if (word === "par" || word === "line" || word === "sect" || word === "page") emit("\n");
        else if (word === "tab" || word === "cell") emit("\t");
        else if (word === "row") emit("\n");
        else if (word === "uc") stack[stack.length - 1].uc = Number(arg ?? 1);
        else if (word === "u") {
          let code = Number(arg);
          if (code < 0) code += 65536;
          emit(String.fromCharCode(code));
          skipChars = stack[stack.length - 1].uc;
        } else if (word === "emdash") emit("\u2014");
        else if (word === "endash") emit("\u2013");
        else if (word === "bullet") emit("\u2022");
        else if (word === "lquote") emit("\u2018");
        else if (word === "rquote") emit("\u2019");
        else if (word === "ldblquote") emit("\u201c");
        else if (word === "rdblquote") emit("\u201d");
      }
    } else if (ch !== "\r" && ch !== "\n") emit(ch);
  }
  return out.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}

/* ---------------- zipped XML formats ---------------- */
async function unzipText(f: File) {
  const d = await bytes(f);
  if (!isZip(d)) throw new ToolError(`\u201c${f.name}\u201d isn't a valid ${f.name.split(".").pop()?.toUpperCase()} file.`);
  const { unzipSync } = await import("fflate");
  let total = 0;
  const z = unzipSync(d, {
    filter: (fi) => {
      total += fi.originalSize;
      if (total > 512 * 1048576) throw new ToolError("This document expands to more than 512 MB; refused.");
      return /\.(xml|xhtml|html|htm|opf|ncx|rels)$/i.test(fi.name) || fi.name === "mimetype";
    },
  });
  const dec = new TextDecoder();
  return Object.fromEntries(Object.entries(z).map(([k, v]) => [k, dec.decode(v)]));
}
const xml = (s: string, type: DOMParserSupportedType = "application/xml") => new DOMParser().parseFromString(s, type);

async function epubHtml(f: File) {
  const z = await unzipText(f);
  const cont = z["META-INF/container.xml"];
  if (!cont) throw new ToolError("This EPUB is missing META-INF/container.xml.");
  const opfPath = xml(cont).querySelector("rootfile")?.getAttribute("full-path");
  if (!opfPath || !z[opfPath]) throw new ToolError("This EPUB's package file couldn't be found.");
  const opf = xml(z[opfPath]);
  const dir = opfPath.includes("/") ? opfPath.slice(0, opfPath.lastIndexOf("/") + 1) : "";
  const items = Object.fromEntries([...opf.querySelectorAll("manifest > item")].map((it) => [it.getAttribute("id"), it.getAttribute("href")]));
  const title = opf.querySelector("metadata > title, metadata > *|title")?.textContent ?? baseName(f.name);
  const author = opf.querySelector("metadata > creator, metadata > *|creator")?.textContent ?? "";
  const parts: string[] = [];
  for (const ref of opf.querySelectorAll("spine > itemref")) {
    const href = items[ref.getAttribute("idref") ?? ""];
    if (!href) continue;
    const path = decodeURIComponent(dir + href.split("#")[0]);
    const src = z[path];
    if (!src) continue;
    const d = xml(src, "text/html");
    d.querySelectorAll("img,image,svg,script,style").forEach((e) => e.remove());
    parts.push(d.body?.innerHTML ?? "");
  }
  if (!parts.length) throw new ToolError("No readable chapters were found in this EPUB.");
  return { html: `<h1>${title}</h1>${author ? `<p><em>${author}</em></p>` : ""}${parts.join("<hr>")}`, title, chapters: parts.length };
}

async function odtText(f: File) {
  const z = await unzipText(f);
  const c = z["content.xml"];
  if (!c) throw new ToolError("This ODF file has no content.xml.");
  const d = xml(c);
  const lines: string[] = [];
  const walk = (n: Element) => {
    for (const k of [...n.children]) {
      const tag = k.localName;
      if (tag === "p" || tag === "h") {
        let t = "";
        k.childNodes.forEach(function rec(x) {
          if (x.nodeType === 3) t += x.textContent;
          else if ((x as Element).localName === "s") t += " ".repeat(Number((x as Element).getAttribute("text:c") ?? 1));
          else if ((x as Element).localName === "tab") t += "\t";
          else if ((x as Element).localName === "line-break") t += "\n";
          else x.childNodes.forEach(rec);
        });
        lines.push(tag === "h" ? `# ${t}` : t);
      } else walk(k);
    }
  };
  walk(d.documentElement);
  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}

async function pptxText(f: File) {
  const z = await unzipText(f);
  const slides = Object.keys(z)
    .filter((k) => /^ppt\/slides\/slide\d+\.xml$/.test(k))
    .sort((a, b) => Number(a.match(/\d+/)![0]) - Number(b.match(/\d+/)![0]));
  if (!slides.length) throw new ToolError("No slides were found in this PowerPoint file.");
  return slides
    .map((k, n) => {
      const d = xml(z[k]);
      const paras = [...d.getElementsByTagNameNS("*", "p")].map((p) => [...p.getElementsByTagNameNS("*", "t")].map((t) => t.textContent).join("")).filter((t) => t.trim());
      const notesKey = `ppt/notesSlides/notesSlide${k.match(/\d+/)![0]}.xml`;
      const notes = z[notesKey] ? [...xml(z[notesKey]).getElementsByTagNameNS("*", "t")].map((t) => t.textContent).join(" ").replace(/\s+\d+\s*$/, "").trim() : "";
      return `--- Slide ${n + 1} ---\n${paras.join("\n")}${notes ? `\n\n[Notes] ${notes}` : ""}`;
    })
    .join("\n\n");
}

/* ---------------- Markdown -> DOCX ---------------- */
export async function markdownDocx(text: string, title: string) {
  const { marked } = await import("marked");
  const D = await import("docx");
  type Tok = { type: string; text?: string; raw?: string; depth?: number; tokens?: Tok[]; items?: Tok[]; ordered?: boolean; lang?: string; header?: { text: string; tokens: Tok[] }[]; rows?: { text: string; tokens: Tok[] }[][]; href?: string };
  const runs = (toks: Tok[] | undefined, st: { bold?: boolean; italics?: boolean; code?: boolean; strike?: boolean } = {}): InstanceType<typeof D.TextRun>[] =>
    (toks ?? []).flatMap((t) => {
      if (t.type === "strong") return runs(t.tokens, { ...st, bold: true });
      if (t.type === "em") return runs(t.tokens, { ...st, italics: true });
      if (t.type === "del") return runs(t.tokens, { ...st, strike: true });
      if (t.type === "codespan") return [new D.TextRun({ text: unescape(t.text ?? ""), font: "Consolas", ...st })];
      if (t.type === "link") return runs(t.tokens, { ...st }).concat(new D.TextRun({ text: ` (${t.href})`, color: "555555" }));
      if (t.type === "br") return [new D.TextRun({ text: "", break: 1 })];
      if (t.tokens) return runs(t.tokens, st);
      return [new D.TextRun({ text: unescape(t.text ?? t.raw ?? ""), bold: st.bold, italics: st.italics, strike: st.strike, font: st.code ? "Consolas" : undefined })];
    });
  const unescape = (s: string) => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  const H = [D.HeadingLevel.HEADING_1, D.HeadingLevel.HEADING_2, D.HeadingLevel.HEADING_3, D.HeadingLevel.HEADING_4, D.HeadingLevel.HEADING_5, D.HeadingLevel.HEADING_6];
  const blocks: (InstanceType<typeof D.Paragraph> | InstanceType<typeof D.Table>)[] = [];
  const list = (t: Tok, level: number) => {
    for (const it of t.items ?? []) {
      const inline = (it.tokens ?? []).filter((x) => x.type !== "list");
      blocks.push(new D.Paragraph({ children: runs(inline.flatMap((x) => (x.type === "text" && x.tokens ? x.tokens : [x]))), numbering: { reference: t.ordered ? "num" : "bul", level } }));
      for (const sub of (it.tokens ?? []).filter((x) => x.type === "list")) list(sub, Math.min(level + 1, 4));
    }
  };
  for (const t of marked.lexer(text) as unknown as Tok[]) {
    if (t.type === "heading") blocks.push(new D.Paragraph({ heading: H[(t.depth ?? 1) - 1], children: runs(t.tokens) }));
    else if (t.type === "paragraph") blocks.push(new D.Paragraph({ children: runs(t.tokens), spacing: { after: 120 } }));
    else if (t.type === "list") list(t, 0);
    else if (t.type === "code") for (const line of (t.text ?? "").split("\n")) blocks.push(new D.Paragraph({ children: [new D.TextRun({ text: line || " ", font: "Consolas", size: 19 })], shading: { type: D.ShadingType.CLEAR, fill: "F4F4F6", color: "auto" } }));
    else if (t.type === "blockquote") blocks.push(new D.Paragraph({ children: runs((t.tokens ?? []).flatMap((x) => x.tokens ?? [x]), { italics: true }), indent: { left: 480 } }));
    else if (t.type === "hr") blocks.push(new D.Paragraph({ border: { bottom: { style: D.BorderStyle.SINGLE, size: 6, color: "CCCCCC", space: 1 } }, children: [] }));
    else if (t.type === "table" && t.header && t.rows)
      blocks.push(
        new D.Table({
          width: { size: 100, type: D.WidthType.PERCENTAGE },
          rows: [
            new D.TableRow({ tableHeader: true, children: t.header.map((c) => new D.TableCell({ children: [new D.Paragraph({ children: runs(c.tokens, { bold: true }) })], shading: { type: D.ShadingType.CLEAR, fill: "F2F2F4", color: "auto" } })) }),
            ...t.rows.map((r) => new D.TableRow({ children: r.map((c) => new D.TableCell({ children: [new D.Paragraph({ children: runs(c.tokens) })] })) })),
          ],
        }),
      );
  }
  const levels = (fmt: (typeof D.LevelFormat)[keyof typeof D.LevelFormat], text: (k: number) => string) => Array.from({ length: 5 }, (_, k) => ({ level: k, format: fmt, text: text(k), alignment: D.AlignmentType.START, style: { paragraph: { indent: { left: 720 * (k + 1), hanging: 360 } } } }));
  const docx = new D.Document({
    title,
    creator: "UNFCK",
    numbering: {
      config: [
        { reference: "bul", levels: levels(D.LevelFormat.BULLET, (k) => ["\u2022", "\u25e6", "\u25aa", "\u2022", "\u25e6"][k]) },
        { reference: "num", levels: levels(D.LevelFormat.DECIMAL, (k) => `%${k + 1}.`) },
      ],
    },
    sections: [{ children: blocks.length ? blocks : [new D.Paragraph("")] }],
  });
  return D.Packer.toBlob(docx);
}

/* ---------------- processors ---------------- */
const pdfOut = (b: Uint8Array) => new Blob([b as BlobPart], { type: "application/pdf" });

export const processors: EngineModule = {
  async docxToHtml(i) {
    const f = one(i, "a .docx file");
    const r = await docxHtml(f);
    return { files: [{ name: `${baseName(f.name)}.html`, blob: txtBlob(htmlDocument(r.html, baseName(f.name)), "text/html") }], html: r.html, warnings: r.warnings.length ? r.warnings : undefined };
  },
  async docxToText(i) {
    const f = one(i, "a .docx file");
    const r = await docxHtml(f);
    const t = htmlText(r.html);
    return { text: t, files: [{ name: `${baseName(f.name)}.txt`, blob: txtBlob(t) }], stats: [{ label: "Words", value: (t.match(/\S+/g) ?? []).length.toLocaleString() }] };
  },
  async docxToMarkdown(i) {
    const f = one(i, "a .docx file");
    const r = await docxHtml(f);
    const m = await toMarkdown(r.html);
    return { text: m, lang: "markdown", files: [{ name: `${baseName(f.name)}.md`, blob: txtBlob(m, "text/markdown") }] };
  },
  async docxToPdf(i, o, ctx) {
    const f = one(i, "a .docx file");
    const r = await docxHtml(f);
    const p = await htmlToPdf(r.html, o, ctx);
    return { files: [{ name: `${baseName(f.name)}.pdf`, blob: pdfOut(p.bytes) }], stats: [{ label: "Pages", value: String(p.pages) }], warnings: r.warnings.length ? r.warnings : undefined };
  },
  async markdownToHtml(i, o) {
    const src = String(i.text ?? "");
    if (!src.trim()) throw new ToolError("Paste some Markdown first.");
    const body = await md(src);
    const out = o.full === false ? clean(body) : htmlDocument(clean(body), String(o.title || "Document"), !!o.serif);
    return { text: out, lang: "html", html: clean(body) };
  },
  async markdownToPdf(i, o, ctx) {
    const src = String(i.text ?? "");
    if (!src.trim()) throw new ToolError("Paste some Markdown first.");
    const p = await htmlToPdf(await md(src), o, ctx);
    return { files: [{ name: `${String(o.title || "document").replace(/[^\w-]+/g, "-")}.pdf`, blob: pdfOut(p.bytes) }], stats: [{ label: "Pages", value: String(p.pages) }] };
  },
  async markdownToDocx(i, o) {
    const src = String(i.text ?? "");
    if (!src.trim()) throw new ToolError("Paste some Markdown first.");
    const name = String(o.title || "document").replace(/[^\w-]+/g, "-");
    return { files: [{ name: `${name}.docx`, blob: await markdownDocx(src, String(o.title || "Document")) }] };
  },
  async htmlToMarkdown(i) {
    const src = String(i.text ?? "");
    if (!src.trim()) throw new ToolError("Paste some HTML first.");
    return { text: await toMarkdown(clean(src)), lang: "markdown" };
  },
  async htmlToPdf(i, o, ctx) {
    const src = String(i.text ?? "");
    if (!src.trim()) throw new ToolError("Paste some HTML first.");
    const body = new DOMParser().parseFromString(src, "text/html").body.innerHTML;
    const p = await htmlToPdf(body, o, ctx);
    return { files: [{ name: "document.pdf", blob: pdfOut(p.bytes) }], stats: [{ label: "Pages", value: String(p.pages) }] };
  },
  async rtfToText(i) {
    const f = one(i, "an .rtf file");
    const t = rtfToText(new TextDecoder("latin1").decode(await bytes(f)));
    return { text: t, files: [{ name: `${baseName(f.name)}.txt`, blob: txtBlob(t) }] };
  },
  async epubToText(i, o) {
    const f = one(i, "an .epub file");
    const r = await epubHtml(f);
    if (o.format === "html") return { files: [{ name: `${baseName(f.name)}.html`, blob: txtBlob(htmlDocument(clean(r.html), r.title, true), "text/html") }], stats: [{ label: "Chapters", value: String(r.chapters) }] };
    if (o.format === "markdown") {
      const m = await toMarkdown(clean(r.html));
      return { text: m, lang: "markdown", files: [{ name: `${baseName(f.name)}.md`, blob: txtBlob(m, "text/markdown") }], stats: [{ label: "Chapters", value: String(r.chapters) }] };
    }
    const t = htmlText(r.html);
    return { text: t.slice(0, 200000), files: [{ name: `${baseName(f.name)}.txt`, blob: txtBlob(t) }], stats: [{ label: "Chapters", value: String(r.chapters) }, { label: "Words", value: (t.match(/\S+/g) ?? []).length.toLocaleString() }] };
  },
  async odtToText(i) {
    const f = one(i, "an .odt file");
    const t = await odtText(f);
    return { text: t, files: [{ name: `${baseName(f.name)}.txt`, blob: txtBlob(t) }] };
  },
  async pptxToText(i) {
    const f = one(i, "a .pptx file");
    const t = await pptxText(f);
    return { text: t, files: [{ name: `${baseName(f.name)}.txt`, blob: txtBlob(t) }], stats: [{ label: "Slides", value: String((t.match(/--- Slide /g) ?? []).length) }] };
  },
};
