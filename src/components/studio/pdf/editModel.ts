/**
 * PDF Editor document model + writer.
 * Objects live in DISPLAYED page coordinates (points, top-left origin,
 * after the page's own /Rotate), and are converted to PDF user space on save.
 */
import type { PDFFont, PDFPage } from "pdf-lib";

export type ObjType = "text" | "image" | "rect" | "ellipse" | "line" | "arrow" | "highlight" | "whiteout" | "redact" | "ink" | "check" | "cross";
export type FontId = "helv" | "times" | "cour";

export interface PObj {
  id: string;
  page: number;
  type: ObjType;
  x: number;
  y: number;
  w: number;
  h: number;
  x2?: number;
  y2?: number;
  pts?: number[];
  text?: string;
  font?: FontId;
  bold?: boolean;
  size?: number;
  color: string;
  fill?: string | null;
  sw?: number;
  opacity?: number;
  /** PNG data URL (images, signatures, non-Latin text fallback) */
  src?: string;
  label?: string;
}

export const FONT_CSS: Record<FontId, string> = {
  helv: "Helvetica, Arial, sans-serif",
  times: '"Times New Roman", Times, serif',
  cour: '"Courier New", Courier, monospace',
};
/** first-baseline offset (em) for CSS line-height 1.2, so the saved PDF matches the screen */
export const BASELINE: Record<FontId, number> = { helv: 0.947, times: 0.937, cour: 0.866 };
export const LINE_H = 1.2;

let seq = 0;
export const oid = () => `o${Date.now().toString(36)}${(seq++).toString(36)}`;

function segDist(px: number, py: number, x1: number, y1: number, x2: number, y2: number) {
  const dx = x2 - x1, dy = y2 - y1;
  const l = dx * dx + dy * dy;
  const t = l ? Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / l)) : 0;
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

/**
 * Eraser for the PDF editor (page coordinates, pt). Ink strokes are cut where
 * the eraser passes; any other object it touches is removed whole. Returns
 * the same array when nothing changed.
 */
export function eraseObjs(objs: PObj[], page: number, x: number, y: number, r: number, newId: () => string): PObj[] {
  let changed = false;
  const out: PObj[] = [];
  for (const o of objs) {
    if (o.page !== page) {
      out.push(o);
      continue;
    }
    const R = r + (o.sw ?? 0) / 2;
    if (o.type === "ink" && o.pts && o.pts.length >= 4) {
      const p = o.pts;
      const runs: number[][] = [];
      let cur: number[] = [];
      for (let i = 0; i < p.length; i += 2) {
        const gone = Math.hypot(p[i] - x, p[i + 1] - y) <= R;
        const cut = !gone && cur.length >= 2 && segDist(x, y, cur[cur.length - 2], cur[cur.length - 1], p[i], p[i + 1]) <= R;
        if (gone || cut) {
          if (cur.length >= 4) runs.push(cur);
          cur = gone ? [] : [p[i], p[i + 1]];
          continue;
        }
        cur.push(p[i], p[i + 1]);
      }
      if (cur.length >= 4) runs.push(cur);
      if (runs.length === 1 && runs[0].length === p.length) {
        out.push(o);
        continue;
      }
      changed = true;
      runs.forEach((pts, k) => out.push({ ...o, id: k ? newId() : o.id, pts, x: pts[0], y: pts[1] }));
      continue;
    }
    const hit =
      o.type === "line" || o.type === "arrow"
        ? segDist(x, y, o.x, o.y, o.x2 ?? o.x, o.y2 ?? o.y) <= R
        : x >= o.x - r && x <= o.x + o.w + r && y >= o.y - r && y <= o.y + o.h + r;
    if (hit) {
      changed = true;
      continue;
    }
    out.push(o);
  }
  return changed ? out : objs;
}

export function hexRgb(hex: string) {
  const n = parseInt(hex.replace("#", "").padEnd(6, "0").slice(0, 6), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255] as const;
}

/** Measure a text object's box in points using the browser (matches the on-screen render). */
export function measureText(o: Pick<PObj, "text" | "font" | "size" | "bold">) {
  const c = measureText.ctx ?? (measureText.ctx = document.createElement("canvas").getContext("2d")!);
  const size = o.size ?? 14;
  c.font = `${o.bold ? 700 : 400} ${size}px ${FONT_CSS[o.font ?? "helv"]}`;
  const lines = (o.text ?? "").split("\n");
  const w = Math.max(4, ...lines.map((l) => c.measureText(l || " ").width));
  return { w: Math.ceil(w + 2), h: lines.length * size * LINE_H };
}
measureText.ctx = null as CanvasRenderingContext2D | null;

/* ---------------- coordinate conversion ---------------- */

interface PageGeom {
  W: number; // displayed width
  H: number; // displayed height
  rot: number; // page /Rotate
  ox: number; // mediabox origin
  oy: number;
}
function toUser(g: PageGeom, dx: number, dy: number): [number, number] {
  switch (((g.rot % 360) + 360) % 360) {
    case 90:
      return [g.ox + dy, g.oy + dx];
    case 180:
      return [g.ox + g.W - dx, g.oy + dy];
    case 270:
      return [g.ox + g.H - dy, g.oy + g.W - dx];
    default:
      return [g.ox + dx, g.oy + g.H - dy];
  }
}

/* ---------------- raster helpers ---------------- */

async function dataUrlBytes(u: string) {
  const r = await fetch(u);
  return new Uint8Array(await r.arrayBuffer());
}

/** Render text that the standard fonts can't encode (e.g. CJK, emoji) to a PNG. */
function textToPng(o: PObj) {
  const s = 4;
  const m = measureText(o);
  const c = document.createElement("canvas");
  c.width = Math.ceil(m.w * s);
  c.height = Math.ceil(m.h * s);
  const x = c.getContext("2d")!;
  x.scale(s, s);
  const size = o.size ?? 14;
  x.font = `${o.bold ? 700 : 400} ${size}px ${FONT_CSS[o.font ?? "helv"]}`;
  x.fillStyle = o.color;
  x.textBaseline = "alphabetic";
  (o.text ?? "").split("\n").forEach((l, i) => x.fillText(l, 0, size * BASELINE[o.font ?? "helv"] + i * size * LINE_H));
  return { url: c.toDataURL("image/png"), w: m.w, h: m.h };
}

/* ---------------- writer ---------------- */

export interface SaveOpts {
  formValues?: Record<string, string | boolean>;
  flattenForm?: boolean;
  redactScale?: number;
  /** renders a page (displayed orientation) to a canvas at scale; used for true redaction */
  renderPage?: (page: number, scale: number) => Promise<HTMLCanvasElement>;
}

export async function savePdf(bytes: Uint8Array, objs: PObj[], opts: SaveOpts = {}) {
  const { PDFDocument, StandardFonts, rgb, degrees, LineCapStyle, PDFTextField, PDFCheckBox, PDFDropdown, PDFOptionList, PDFRadioGroup } = await import("pdf-lib");
  const doc = await PDFDocument.load(bytes, { ignoreEncryption: true, updateMetadata: false });

  // forms first (so flattening bakes values in)
  if (opts.formValues && Object.keys(opts.formValues).length) {
    const form = doc.getForm();
    for (const [name, v] of Object.entries(opts.formValues)) {
      try {
        const f = form.getField(name);
        if (f instanceof PDFTextField) f.setText(String(v));
        else if (f instanceof PDFCheckBox) (v ? f.check() : f.uncheck());
        else if (f instanceof PDFDropdown || f instanceof PDFOptionList || f instanceof PDFRadioGroup) f.select(String(v));
      } catch {
        /* a field that rejects the value is left as-is */
      }
    }
    if (opts.flattenForm) form.flatten();
  }

  const fonts = new Map<string, PDFFont>();
  const font = async (id: FontId, bold: boolean) => {
    const key = `${id}${bold ? "b" : ""}`;
    if (!fonts.has(key)) {
      const name = id === "times" ? (bold ? StandardFonts.TimesRomanBold : StandardFonts.TimesRoman) : id === "cour" ? (bold ? StandardFonts.CourierBold : StandardFonts.Courier) : bold ? StandardFonts.HelveticaBold : StandardFonts.Helvetica;
      fonts.set(key, await doc.embedFont(name));
    }
    return fonts.get(key)!;
  };
  const images = new Map<string, Awaited<ReturnType<typeof doc.embedPng>>>();
  const image = async (src: string) => {
    if (!images.has(src)) images.set(src, /^data:image\/jpe?g/.test(src) ? await doc.embedJpg(await dataUrlBytes(src)) : await doc.embedPng(await dataUrlBytes(src)));
    return images.get(src)!;
  };

  const byPage = new Map<number, PObj[]>();
  for (const o of objs) byPage.set(o.page, [...(byPage.get(o.page) ?? []), o]);

  for (const [pi, list] of byPage) {
    let page: PDFPage = doc.getPage(pi);
    const mb = page.getMediaBox();
    let rot = page.getRotation().angle || 0;
    let W = rot % 180 ? mb.height : mb.width;
    let H = rot % 180 ? mb.width : mb.height;
    let ox = mb.x,
      oy = mb.y;

    // TRUE redaction: flatten the page to pixels with the boxes burnt in, so the
    // text/vectors underneath are gone from the file (not just covered).
    const redacts = list.filter((o) => o.type === "redact");
    if (redacts.length && opts.renderPage) {
      const sc = opts.redactScale ?? 2.5;
      const c = await opts.renderPage(pi, sc);
      const x = c.getContext("2d")!;
      x.fillStyle = "#000";
      for (const r of redacts) x.fillRect(r.x * sc, r.y * sc, r.w * sc, r.h * sc);
      const png = await new Promise<Blob>((res) => c.toBlob((b) => res(b!), "image/png"));
      const img = await doc.embedPng(new Uint8Array(await png.arrayBuffer()));
      doc.removePage(pi);
      page = doc.insertPage(pi, [W, H]);
      page.drawImage(img, { x: 0, y: 0, width: W, height: H });
      rot = 0;
      ox = 0;
      oy = 0;
    }
    const g: PageGeom = { W, H, rot, ox, oy };
    const R = degrees(rot);

    for (const o of list) {
      if (o.type === "redact") {
        if (!opts.renderPage) {
          const [ax, ay] = toUser(g, o.x, o.y + o.h);
          page.drawRectangle({ x: ax, y: ay, width: o.w, height: o.h, color: rgb(0, 0, 0), rotate: R });
        }
        continue;
      }
      const [cr, cg, cb] = hexRgb(o.color);
      const color = rgb(cr, cg, cb);
      const opacity = o.opacity ?? 1;
      switch (o.type) {
        case "text": {
          const id = o.font ?? "helv";
          const f = await font(id, !!o.bold);
          const size = o.size ?? 14;
          const lines = (o.text ?? "").split("\n");
          let encodable = true;
          try {
            lines.forEach((l) => f.encodeText(l));
          } catch {
            encodable = false;
          }
          if (!encodable) {
            const t = textToPng(o);
            const im = await image(t.url);
            const [ax, ay] = toUser(g, o.x, o.y + t.h);
            page.drawImage(im, { x: ax, y: ay, width: t.w, height: t.h, rotate: R, opacity });
            break;
          }
          lines.forEach((l, i) => {
            const [ax, ay] = toUser(g, o.x, o.y + size * BASELINE[id] + i * size * LINE_H);
            page.drawText(l, { x: ax, y: ay, size, font: f, color, rotate: R, opacity });
          });
          break;
        }
        case "image": {
          if (!o.src) break;
          const im = await image(o.src);
          const [ax, ay] = toUser(g, o.x, o.y + o.h);
          page.drawImage(im, { x: ax, y: ay, width: o.w, height: o.h, rotate: R, opacity });
          break;
        }
        case "rect":
        case "whiteout":
        case "highlight": {
          const [ax, ay] = toUser(g, o.x, o.y + o.h);
          const fill = o.type === "whiteout" ? rgb(1, 1, 1) : o.type === "highlight" ? color : o.fill ? rgb(...hexRgb(o.fill)) : undefined;
          page.drawRectangle({
            x: ax,
            y: ay,
            width: o.w,
            height: o.h,
            rotate: R,
            color: fill,
            opacity: o.type === "highlight" ? 0.38 : o.type === "whiteout" ? 1 : opacity,
            borderColor: o.type === "rect" && (o.sw ?? 2) > 0 ? color : undefined,
            borderWidth: o.type === "rect" ? (o.sw ?? 2) : 0,
            borderOpacity: opacity,
          });
          break;
        }
        case "ellipse": {
          const [cx, cy] = toUser(g, o.x + o.w / 2, o.y + o.h / 2);
          const side = rot % 180 !== 0;
          page.drawEllipse({
            x: cx,
            y: cy,
            xScale: (side ? o.h : o.w) / 2,
            yScale: (side ? o.w : o.h) / 2,
            color: o.fill ? rgb(...hexRgb(o.fill)) : undefined,
            borderColor: (o.sw ?? 2) > 0 ? color : undefined,
            borderWidth: o.sw ?? 2,
            opacity,
            borderOpacity: opacity,
          });
          break;
        }
        case "line":
        case "arrow": {
          const [x1, y1] = toUser(g, o.x, o.y);
          const [x2, y2] = toUser(g, o.x2 ?? o.x, o.y2 ?? o.y);
          const t = o.sw ?? 2;
          page.drawLine({ start: { x: x1, y: y1 }, end: { x: x2, y: y2 }, thickness: t, color, opacity, lineCap: LineCapStyle.Round });
          if (o.type === "arrow") {
            const a = Math.atan2(y2 - y1, x2 - x1);
            const hl = Math.max(8, t * 4);
            for (const s of [-0.45, 0.45])
              page.drawLine({ start: { x: x2, y: y2 }, end: { x: x2 - Math.cos(a + s) * hl, y: y2 - Math.sin(a + s) * hl }, thickness: t, color, opacity, lineCap: LineCapStyle.Round });
          }
          break;
        }
        case "ink": {
          const p = o.pts ?? [];
          const t = o.sw ?? 2;
          for (let i = 0; i + 3 < p.length; i += 2) {
            const [x1, y1] = toUser(g, p[i], p[i + 1]);
            const [x2, y2] = toUser(g, p[i + 2], p[i + 3]);
            page.drawLine({ start: { x: x1, y: y1 }, end: { x: x2, y: y2 }, thickness: t, color, opacity, lineCap: LineCapStyle.Round });
          }
          break;
        }
        case "check":
        case "cross": {
          const t = Math.max(1.5, o.w / 9);
          const segs: [number, number, number, number][] =
            o.type === "check"
              ? [
                  [0.12, 0.55, 0.4, 0.82],
                  [0.4, 0.82, 0.9, 0.18],
                ]
              : [
                  [0.15, 0.15, 0.85, 0.85],
                  [0.85, 0.15, 0.15, 0.85],
                ];
          for (const [a, b, c, d] of segs) {
            const [x1, y1] = toUser(g, o.x + a * o.w, o.y + b * o.h);
            const [x2, y2] = toUser(g, o.x + c * o.w, o.y + d * o.h);
            page.drawLine({ start: { x: x1, y: y1 }, end: { x: x2, y: y2 }, thickness: t, color, opacity, lineCap: LineCapStyle.Round });
          }
          break;
        }
      }
    }
  }
  doc.setProducer("UNFCK (unfck.site), edited in the browser");
  return doc.save();
}

/** Read AcroForm fields for the form panel. */
export async function readForm(bytes: Uint8Array) {
  const { PDFDocument, PDFTextField, PDFCheckBox, PDFDropdown, PDFOptionList, PDFRadioGroup } = await import("pdf-lib");
  try {
    const doc = await PDFDocument.load(bytes, { ignoreEncryption: true, updateMetadata: false });
    return doc
      .getForm()
      .getFields()
      .map((f) => {
        if (f instanceof PDFTextField) return { name: f.getName(), kind: "TextField", value: f.getText() ?? "", options: [] as string[] };
        if (f instanceof PDFCheckBox) return { name: f.getName(), kind: "CheckBox", value: f.isChecked(), options: [] as string[] };
        if (f instanceof PDFDropdown || f instanceof PDFOptionList) return { name: f.getName(), kind: "Dropdown", value: f.getSelected()[0] ?? "", options: f.getOptions() };
        if (f instanceof PDFRadioGroup) return { name: f.getName(), kind: "RadioGroup", value: f.getSelected() ?? "", options: f.getOptions() };
        return null;
      })
      .filter((f): f is { name: string; kind: string; value: string | boolean; options: string[] } => !!f);
  } catch {
    return [];
  }
}
