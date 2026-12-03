/**
 * PDF documents for the PDF studios: open (PDF.js for rendering, pdf-lib for
 * writing), render page thumbnails on demand, and rebuild a new PDF from an
 * arbitrary page list (reordered / rotated / duplicated / blank / image pages).
 */
import type { PDFDocument as PDFDoc } from "pdf-lib";

type PdfJs = typeof import("pdfjs-dist");
type JsDoc = Awaited<ReturnType<PdfJs["getDocument"]>["promise"]>;

let pdfjsP: Promise<PdfJs> | null = null;
export function pdfjs() {
  pdfjsP ??= import("pdfjs-dist").then((p) => {
    if (!p.GlobalWorkerOptions.workerSrc) p.GlobalWorkerOptions.workerSrc = "/vendor/pdf.worker.min.mjs";
    return p;
  });
  return pdfjsP;
}

export interface Source {
  id: string;
  name: string;
  kind: "pdf" | "image";
  bytes: Uint8Array;
  js?: JsDoc;
  /** for images */
  img?: { w: number; h: number; type: string };
  pageCount: number;
  /** base size (points) + intrinsic rotation per page */
  sizes: { w: number; h: number; rot: number }[];
  color: string;
}

export interface PageRef {
  key: string;
  src: string; // source id, or "" for blank
  index: number; // page index inside the source
  rot: number; // extra rotation added by the user (0/90/180/270)
  w: number; // blank pages: size in points
  h: number;
}

const COLORS = ["#e11d2a", "#ffd60a", "#ff8a5c", "#8fb8ff", "#ff6bd5", "#b8f2a0", "#c4a7ff", "#ffb4a2"];
let n = 0;
export const pageKey = () => `p${Date.now().toString(36)}${(n++).toString(36)}`;

export class PdfError extends Error {
  name = "PdfError";
}

export async function openSource(file: File, idx: number, password?: string): Promise<Source> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const id = `s${Date.now().toString(36)}${idx}`;
  const color = COLORS[idx % COLORS.length];
  if (file.type.startsWith("image/") || /\.(png|jpe?g|webp|gif|avif|bmp)$/i.test(file.name)) {
    const bmp = await createImageBitmap(file).catch(() => {
      throw new PdfError(`"${file.name}" couldn't be read as an image.`);
    });
    // 96 dpi -> points
    const w = bmp.width * 0.75;
    const h = bmp.height * 0.75;
    bmp.close();
    return { id, name: file.name, kind: "image", bytes, img: { w, h, type: file.type || "image/png" }, pageCount: 1, sizes: [{ w, h, rot: 0 }], color };
  }
  const p = await pdfjs();
  let js: JsDoc;
  try {
    js = await p.getDocument({ data: bytes.slice(), password, useSystemFonts: true }).promise;
  } catch (e) {
    const name = (e as { name?: string }).name;
    if (name === "PasswordException") throw new PdfError(`"${file.name}" is password-protected. Unlock it first with Unlock PDF.`);
    throw new PdfError(`"${file.name}" isn't a readable PDF.`);
  }
  const sizes: Source["sizes"] = [];
  for (let i = 1; i <= js.numPages; i++) {
    const pg = await js.getPage(i);
    const vp = pg.getViewport({ scale: 1, rotation: 0 });
    // viewport already includes the page's own /Rotate; store unrotated size + rot
    const rot = pg.rotate || 0;
    sizes.push(rot % 180 ? { w: vp.height, h: vp.width, rot } : { w: vp.width, h: vp.height, rot });
  }
  return { id, name: file.name, kind: "pdf", bytes, js, pageCount: js.numPages, sizes, color };
}

/** Displayed (pre-user-rotation) size of a page in points, including its intrinsic /Rotate. */
export function baseSize(s: Source | undefined, p: PageRef) {
  if (!s) return { w: p.w, h: p.h };
  const z = s.sizes[p.index];
  return z.rot % 180 ? { w: z.h, h: z.w } : { w: z.w, h: z.h };
}

/** Render one page (intrinsic rotation applied, user rotation NOT applied) to a canvas `width` px wide. */
export async function renderPage(s: Source, index: number, width: number): Promise<HTMLCanvasElement> {
  const c = document.createElement("canvas");
  if (s.kind === "image") {
    const bmp = await createImageBitmap(new Blob([s.bytes as BlobPart], { type: s.img!.type }));
    const sc = width / bmp.width;
    c.width = Math.max(1, Math.round(bmp.width * sc));
    c.height = Math.max(1, Math.round(bmp.height * sc));
    const x = c.getContext("2d")!;
    x.imageSmoothingQuality = "high";
    x.drawImage(bmp, 0, 0, c.width, c.height);
    bmp.close();
    return c;
  }
  const pg = await s.js!.getPage(index + 1);
  const vp1 = pg.getViewport({ scale: 1 });
  const vp = pg.getViewport({ scale: width / vp1.width });
  c.width = Math.max(1, Math.round(vp.width));
  c.height = Math.max(1, Math.round(vp.height));
  const x = c.getContext("2d")!;
  x.fillStyle = "#fff";
  x.fillRect(0, 0, c.width, c.height);
  await pg.render({ canvasContext: x, viewport: vp, canvas: c } as Parameters<typeof pg.render>[0]).promise;
  return c;
}

/** Thumbnail cache + serial render queue (PDF.js is happiest one page at a time). */
export function thumbCache() {
  const map = new Map<string, string>();
  const pending = new Map<string, Promise<string>>();
  let chain: Promise<unknown> = Promise.resolve();
  return {
    get: (k: string) => map.get(k),
    request(s: Source, index: number, width: number) {
      const k = `${s.id}:${index}:${width}`;
      if (map.has(k)) return Promise.resolve(map.get(k)!);
      if (pending.has(k)) return pending.get(k)!;
      const p = (chain = chain.then(async () => {
        const c = await renderPage(s, index, width);
        const url = await new Promise<string>((res) => c.toBlob((b) => res(b ? URL.createObjectURL(b) : c.toDataURL()), "image/jpeg", 0.82));
        map.set(k, url);
        return url;
      })) as Promise<string>;
      pending.set(k, p);
      return p;
    },
    clear() {
      map.forEach((u) => u.startsWith("blob:") && URL.revokeObjectURL(u));
      map.clear();
      pending.clear();
    },
  };
}

/** Build a new PDF from the page list. */
export async function buildPdf(pages: PageRef[], sources: Source[], meta: { title?: string } = {}): Promise<Uint8Array> {
  const { PDFDocument, degrees } = await import("pdf-lib");
  const out = await PDFDocument.create();
  const loaded = new Map<string, PDFDoc>();
  const embedded = new Map<string, Awaited<ReturnType<PDFDoc["embedPng"]>>>();
  const byId = new Map(sources.map((s) => [s.id, s]));
  for (const p of pages) {
    const s = byId.get(p.src);
    if (!s) {
      const pg = out.addPage([p.w, p.h]);
      if (p.rot) pg.setRotation(degrees(p.rot));
      continue;
    }
    if (s.kind === "image") {
      let im = embedded.get(s.id);
      if (!im) {
        const t = s.img!.type;
        if (/jpe?g/.test(t)) im = await out.embedJpg(s.bytes);
        else if (/png/.test(t)) im = await out.embedPng(s.bytes);
        else {
          // re-encode other formats to PNG first
          const bmp = await createImageBitmap(new Blob([s.bytes as BlobPart], { type: t }));
          const c = document.createElement("canvas");
          c.width = bmp.width;
          c.height = bmp.height;
          c.getContext("2d")!.drawImage(bmp, 0, 0);
          const b = await new Promise<Blob>((r) => c.toBlob((x) => r(x!), "image/png"));
          im = await out.embedPng(new Uint8Array(await b.arrayBuffer()));
        }
        embedded.set(s.id, im);
      }
      const pg = out.addPage([s.img!.w, s.img!.h]);
      pg.drawImage(im, { x: 0, y: 0, width: s.img!.w, height: s.img!.h });
      if (p.rot) pg.setRotation(degrees(p.rot));
      continue;
    }
    let doc = loaded.get(s.id);
    if (!doc) {
      doc = await PDFDocument.load(s.bytes, { ignoreEncryption: true, updateMetadata: false });
      loaded.set(s.id, doc);
    }
    const [cp] = await out.copyPages(doc, [p.index]);
    const pg = out.addPage(cp);
    const base = pg.getRotation().angle || 0;
    pg.setRotation(degrees((((base + p.rot) % 360) + 360) % 360));
  }
  if (meta.title) out.setTitle(meta.title);
  out.setProducer("UNFCK (unfck.site), made in the browser");
  out.setCreator("UNFCK PDF Organizer");
  return out.save({ useObjectStreams: true });
}

export const pdfBlob = (b: Uint8Array) => new Blob([b as BlobPart], { type: "application/pdf" });

export const PAGE_SIZES: Record<string, [number, number]> = {
  A4: [595.28, 841.89],
  Letter: [612, 792],
  Legal: [612, 1008],
  A5: [419.53, 595.28],
  A3: [841.89, 1190.55],
};
