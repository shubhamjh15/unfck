/**
 * Meme document model and renderer: pure, shared by the Meme Generator studio and the unfck-tools
 * package (src/processors/studio.ts), so both draw the same pixels.
 */
import { uiFont } from "../fonts";

export type Layout = "classic" | "caption" | "stack" | "side" | "grid" | "blank";
export type FontKey = "impact" | "sans" | "serif";

export interface TextLayer {
  id: string;
  text: string;
  cx: number;
  cy: number;
  w: number;
  size: number;
  font: FontKey;
  color: string;
  stroke: string;
  sw: number;
  caps: boolean;
  align: CanvasTextAlign;
  rot: number;
  shadow: boolean;
}
export interface Panel {
  img: string | null;
  fit: "cover" | "contain";
}
export interface Doc {
  layout: Layout;
  W: number;
  H: number;
  panels: Panel[];
  texts: TextLayer[];
  caption: string;
  captionSize: number;
  bg: string;
  gap: number;
}

export const PANELS: Record<Layout, number> = { classic: 1, caption: 1, stack: 2, side: 2, grid: 4, blank: 0 };
let seq = 0;
export const tid = () => `t${Date.now().toString(36)}${seq++}`;
export const T = (p: Partial<TextLayer>): TextLayer => ({ id: tid(), text: "TEXT", cx: 0.5, cy: 0.5, w: 0.9, size: 0.1, font: "impact", color: "#ffffff", stroke: "#000000", sw: 0.12, caps: true, align: "center", rot: 0, shadow: false, ...p });

export function defaults(layout: Layout, W = 1200, H = 1200): Doc {
  const n = PANELS[layout];
  const texts: TextLayer[] =
    layout === "classic"
      ? [T({ text: "When the tool is free", cy: 0.1 }), T({ text: "and actually works", cy: 0.9 })]
      : layout === "caption"
        ? []
        : layout === "blank"
          ? [T({ text: "Your text here", font: "sans", color: "#0b0b0c", sw: 0, caps: false, size: 0.08 })]
          : layout === "grid"
            ? [0.25, 0.75].flatMap((cy) => [0.25, 0.75].map((cx, i) => T({ text: ["Me", "Also me", "Still me", "Me again"][i + (cy > 0.5 ? 2 : 0)], cx, cy: cy + 0.17, w: 0.45, size: 0.055 })))
            : layout === "stack"
              ? [T({ text: "Paying for a PDF tool", cy: 0.42, size: 0.06 }), T({ text: "Doing it locally for free", cy: 0.92, size: 0.06 })]
              : [T({ text: "Before", cx: 0.25, cy: 0.88, w: 0.45, size: 0.07 }), T({ text: "After", cx: 0.75, cy: 0.88, w: 0.45, size: 0.07 })];
  return { layout, W, H: layout === "side" ? Math.round(W * 0.6) : H, panels: Array.from({ length: n }, () => ({ img: null, fit: "cover" })), texts, caption: "When you find out the paid app was running in your browser the whole time", captionSize: 0.055, bg: layout === "blank" ? "#ffd60a" : "#ffffff", gap: 8 };
}

export function panelRects(d: Doc, capH: number) {
  const g = d.layout === "classic" || d.layout === "caption" ? 0 : d.gap;
  const top = capH;
  const W = d.W,
    H = d.H - capH;
  switch (d.layout) {
    case "stack":
      return [
        { x: 0, y: top, w: W, h: (H - g) / 2 },
        { x: 0, y: top + (H + g) / 2, w: W, h: (H - g) / 2 },
      ];
    case "side":
      return [
        { x: 0, y: top, w: (W - g) / 2, h: H },
        { x: (W + g) / 2, y: top, w: (W - g) / 2, h: H },
      ];
    case "grid":
      return [0, 1, 2, 3].map((i) => ({ x: i % 2 ? (W + g) / 2 : 0, y: top + (i > 1 ? (H + g) / 2 : 0), w: (W - g) / 2, h: (H - g) / 2 }));
    case "blank":
      return [];
    default:
      return [{ x: 0, y: top, w: W, h: H }];
  }
}

export const FONT: Record<FontKey, (s: number, fam: { anton: string; serif: string }) => string> = {
  impact: (s, f) => `400 ${s}px "${f.anton}", Impact, "Arial Narrow", sans-serif`,
  sans: (s) => `800 ${s}px ${uiFont()}, "Segoe UI", sans-serif`,
  serif: (s, f) => `400 ${s}px "${f.serif}", Georgia, serif`,
};

export function wrap(x: CanvasRenderingContext2D, text: string, maxW: number) {
  const out: string[] = [];
  for (const para of text.split("\n")) {
    let line = "";
    for (const word of para.split(/\s+/)) {
      const t = line ? `${line} ${word}` : word;
      if (x.measureText(t).width > maxW && line) {
        out.push(line);
        line = word;
      } else line = t;
    }
    out.push(line);
  }
  return out;
}

export interface Box {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export function render(c: HTMLCanvasElement, d: Doc, imgs: Map<string, HTMLImageElement>, S: number, fam: { anton: string; serif: string }, skip?: string) {
  c.width = Math.round(d.W * S);
  c.height = Math.round(d.H * S);
  const x = c.getContext("2d")!;
  x.setTransform(S, 0, 0, S, 0, 0);
  x.fillStyle = d.bg;
  x.fillRect(0, 0, d.W, d.H);
  // caption bar
  let capH = 0;
  if (d.layout === "caption") {
    const fs = d.captionSize * d.W;
    x.font = FONT.sans(fs, fam);
    const lines = wrap(x, d.caption, d.W * 0.9);
    capH = Math.round(lines.length * fs * 1.22 + fs * 1.4);
    x.fillStyle = "#ffffff";
    x.fillRect(0, 0, d.W, capH);
    x.fillStyle = "#111111";
    x.textAlign = "left";
    x.textBaseline = "top";
    lines.forEach((l, i) => x.fillText(l, d.W * 0.05, fs * 0.7 + i * fs * 1.22));
  }
  const rects = panelRects(d, capH);
  rects.forEach((r, i) => {
    const p = d.panels[i];
    const im = p?.img ? imgs.get(p.img) : null;
    x.save();
    x.beginPath();
    x.rect(r.x, r.y, r.w, r.h);
    x.clip();
    if (im) {
      const sc = p.fit === "cover" ? Math.max(r.w / im.width, r.h / im.height) : Math.min(r.w / im.width, r.h / im.height);
      const dw = im.width * sc,
        dh = im.height * sc;
      if (p.fit === "contain") {
        x.fillStyle = "#111";
        x.fillRect(r.x, r.y, r.w, r.h);
      }
      x.drawImage(im, r.x + (r.w - dw) / 2, r.y + (r.h - dh) / 2, dw, dh);
    } else {
      x.fillStyle = "#1c1c1f";
      x.fillRect(r.x, r.y, r.w, r.h);
      x.fillStyle = "#6d6a62";
      x.font = `600 ${Math.max(14, r.w * 0.035)}px ${uiFont()}, sans-serif`;
      x.textAlign = "center";
      x.textBaseline = "middle";
      x.fillText(`Click to add image ${rects.length > 1 ? i + 1 : ""}`.trim(), r.x + r.w / 2, r.y + r.h / 2);
    }
    x.restore();
  });
  // text layers
  const boxes: Box[] = [];
  for (const t of d.texts) {
    const fs = t.size * d.W;
    x.save();
    x.font = FONT[t.font](fs, fam);
    const maxW = t.w * d.W;
    const lines = wrap(x, t.caps ? t.text.toUpperCase() : t.text, maxW);
    const lh = fs * (t.font === "impact" ? 1.08 : 1.18);
    const h = lines.length * lh;
    const cx = t.cx * d.W,
      cy = t.cy * d.H;
    const widest = Math.max(...lines.map((l) => x.measureText(l).width), 10);
    boxes.push({ id: t.id, x: cx - (t.align === "center" ? widest / 2 : t.align === "left" ? 0 : widest) - 8, y: cy - h / 2 - 6, w: widest + 16, h: h + 12 });
    if (t.id === skip) {
      x.restore();
      continue;
    }
    x.translate(cx, cy);
    x.rotate((t.rot * Math.PI) / 180);
    x.textAlign = t.align;
    x.textBaseline = "middle";
    x.lineJoin = "round";
    x.miterLimit = 2;
    lines.forEach((l, i) => {
      const y = -h / 2 + lh / 2 + i * lh;
      const ax = t.align === "center" ? 0 : t.align === "left" ? -maxW / 2 : maxW / 2;
      if (t.shadow) {
        x.shadowColor = "rgba(0,0,0,.55)";
        x.shadowBlur = fs * 0.25;
        x.shadowOffsetY = fs * 0.06;
      }
      if (t.sw > 0) {
        x.strokeStyle = t.stroke;
        x.lineWidth = fs * t.sw;
        x.strokeText(l, ax, y);
        x.shadowColor = "transparent";
      }
      x.fillStyle = t.color;
      x.fillText(l, ax, y);
    });
    x.restore();
  }
  return { rects, boxes, capH };
}
