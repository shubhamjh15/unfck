import { drawAnno, textFont, type Anno } from "../annotate";

/* ------------------------------------------------------------------ */
/* Document model                                                      */
/* ------------------------------------------------------------------ */

export type BgType = "none" | "solid" | "gradient" | "mesh" | "blur" | "image";
export type FrameType = "none" | "mac" | "windows" | "browser" | "outline" | "glass" | "phone";
export type ShadowType = "none" | "soft" | "medium" | "large" | "float" | "hard";
export type Align = "tl" | "t" | "tr" | "l" | "c" | "r" | "bl" | "b" | "br";

export interface SSDoc {
  bg: { type: BgType; solid: string; g1: string; g2: string; angle: number; mesh: number; blur: number; grain: number; dim: number };
  frame: { type: FrameType; theme: "light" | "dark"; title: string; url: string; showTitle: boolean };
  layout: { pad: number; radius: number; shadow: ShadowType; shadowOpacity: number; size: string; align: Align; inset: number };
  persp: { rx: number; ry: number; rz: number; dist: number };
  crop: { t: number; r: number; b: number; l: number };
  annos: Anno[];
}

export const DEFAULT_DOC: SSDoc = {
  bg: { type: "mesh", solid: "#f1eee6", g1: "#ff4b3e", g2: "#5a0610", angle: 135, mesh: 0, blur: 60, grain: 0, dim: 0 },
  frame: { type: "mac", theme: "dark", title: "", url: "unfck.site", showTitle: false },
  layout: { pad: 10, radius: 14, shadow: "large", shadowOpacity: 100, size: "auto", align: "c", inset: 100 },
  persp: { rx: 0, ry: 0, rz: 0, dist: 3 },
  crop: { t: 0, r: 0, b: 0, l: 0 },
  annos: [],
};

export const SIZES: { id: string; label: string; w?: number; h?: number; ratio?: number }[] = [
  { id: "auto", label: "Auto (fit screenshot)" },
  { id: "16:9", label: "16 : 9", ratio: 16 / 9 },
  { id: "4:3", label: "4 : 3", ratio: 4 / 3 },
  { id: "3:2", label: "3 : 2", ratio: 3 / 2 },
  { id: "1:1", label: "1 : 1 square", ratio: 1 },
  { id: "4:5", label: "4 : 5 portrait", ratio: 4 / 5 },
  { id: "9:16", label: "9 : 16 story", ratio: 9 / 16 },
  { id: "21:9", label: "21 : 9 ultrawide", ratio: 21 / 9 },
  { id: "x", label: "X / Twitter post \u00b7 1600\u00d7900", w: 1600, h: 900 },
  { id: "og", label: "Open Graph \u00b7 1200\u00d7630", w: 1200, h: 630 },
  { id: "li", label: "LinkedIn post \u00b7 1200\u00d7627", w: 1200, h: 627 },
  { id: "ig", label: "Instagram portrait \u00b7 1080\u00d71350", w: 1080, h: 1350 },
  { id: "igs", label: "Instagram square \u00b7 1080\u00d71080", w: 1080, h: 1080 },
  { id: "story", label: "Story / Reel \u00b7 1080\u00d71920", w: 1080, h: 1920 },
  { id: "drib", label: "Dribbble shot \u00b7 1600\u00d71200", w: 1600, h: 1200 },
  { id: "ph", label: "Product Hunt gallery \u00b7 1270\u00d7760", w: 1270, h: 760 },
  { id: "yt", label: "YouTube thumbnail \u00b7 1280\u00d7720", w: 1280, h: 720 },
  { id: "4k", label: "Wallpaper 4K \u00b7 3840\u00d72160", w: 3840, h: 2160 },
];

export const GRADIENTS: [string, string, number][] = [
  ["#ff4b3e", "#5a0610", 135],
  ["#ffb199", "#ff0844", 135],
  ["#f6d365", "#fda085", 120],
  ["#a1c4fd", "#c2e9fb", 120],
  ["#fbc2eb", "#a6c1ee", 135],
  ["#ff9a9e", "#fecfef", 160],
  ["#84fab0", "#8fd3f4", 120],
  ["#30cfd0", "#330867", 135],
  ["#43e97b", "#38f9d7", 135],
  ["#fa709a", "#fee140", 120],
  ["#232526", "#414345", 135],
  ["#0f2027", "#2c5364", 135],
  ["#e0c3fc", "#8ec5fc", 135],
  ["#ffecd2", "#fcb69f", 135],
  ["#f093fb", "#f5576c", 135],
  ["#4facfe", "#00f2fe", 135],
  ["#d4fc79", "#96e6a1", 135],
  ["#1d1d1f", "#0b0b0c", 180],
];

export const SOLIDS = ["#f1eee6", "#ffffff", "#0b0b0c", "#1c1c1e", "#e11d2a", "#ffd60a", "#ff6b5a", "#0a84ff", "#e8e1d4", "#d8e2dc", "#2b2d42", "#ffccd5"];

/** Mesh backgrounds: base colour + soft radial blobs (x, y, r as fractions). */
export const MESHES: { base: string; blobs: [number, number, number, string][] }[] = [
  { base: "#1a0306", blobs: [[0.15, 0.2, 0.7, "#e11d2a"], [0.85, 0.15, 0.6, "#7a0a12"], [0.7, 0.9, 0.7, "#ff7a5c"], [0.1, 0.95, 0.5, "#3b0408"]] },
  { base: "#ffd6c0", blobs: [[0.1, 0.1, 0.7, "#ff8a5c"], [0.9, 0.2, 0.6, "#ffcf6e"], [0.6, 0.95, 0.7, "#ff5e7e"], [0.05, 0.9, 0.5, "#ffe8d6"]] },
  { base: "#cfe3ff", blobs: [[0.1, 0.2, 0.7, "#8fb8ff"], [0.9, 0.1, 0.6, "#d9c6ff"], [0.75, 0.9, 0.7, "#9fe6ff"], [0.2, 0.95, 0.5, "#ffffff"]] },
  { base: "#17111f", blobs: [[0.2, 0.15, 0.6, "#ff4d8d"], [0.85, 0.3, 0.6, "#7a5cff"], [0.5, 1, 0.7, "#ff9b54"], [0.05, 0.8, 0.4, "#2d1b4e"]] },
  { base: "#f4efe4", blobs: [[0.15, 0.2, 0.6, "#e9d8b4"], [0.85, 0.15, 0.6, "#cfe0c3"], [0.7, 0.9, 0.7, "#f2c9b0"], [0.1, 0.9, 0.5, "#ffffff"]] },
  { base: "#06141f", blobs: [[0.2, 0.2, 0.6, "#0ea5e9"], [0.85, 0.2, 0.55, "#22d3ee"], [0.6, 0.95, 0.7, "#1e3a8a"], [0.05, 0.9, 0.5, "#0f766e"]] },
  { base: "#fff7c2", blobs: [[0.1, 0.15, 0.7, "#ffe14d"], [0.9, 0.1, 0.6, "#b8f2a0"], [0.75, 0.9, 0.6, "#ffb86b"], [0.1, 0.9, 0.5, "#fffbe6"]] },
  { base: "#111111", blobs: [[0.2, 0.15, 0.6, "#3a3a3a"], [0.85, 0.85, 0.7, "#2a2a2a"], [0.75, 0.1, 0.5, "#5a5a5a"], [0.1, 0.9, 0.5, "#000000"]] },
];

/* ------------------------------------------------------------------ */
/* Geometry                                                            */
/* ------------------------------------------------------------------ */

export interface Geo {
  /** source crop rect in the original image */
  sx: number;
  sy: number;
  iw: number;
  ih: number;
  /** chrome */
  k: number;
  top: number;
  side: number;
  bottom: number;
  lw: number;
  lh: number;
  radius: number;
  /** output (1x units) */
  outW: number;
  outH: number;
  /** projected bounds of the layer relative to its centre */
  bx: number;
  by: number;
  bw: number;
  bh: number;
  /** centre of the layer on the output */
  cx: number;
  cy: number;
  /** multiply 1x geometry by this for preset sizes */
  presetScale: number;
  N: number;
  /** projected grid (relative to centre), (N+1)^2 points */
  grid: Float64Array;
  /** content scale inside the output (inset) */
  s: number;
}

const rad = (d: number) => (d * Math.PI) / 180;

function makeProjector(d: SSDoc, lw: number, lh: number) {
  const { rx, ry, rz, dist } = d.persp;
  const ax = rad(rx);
  const ay = rad(ry);
  const az = rad(rz);
  const cx = Math.cos(ax),
    sx = Math.sin(ax),
    cy = Math.cos(ay),
    sy = Math.sin(ay),
    cz = Math.cos(az),
    sz = Math.sin(az);
  const D = Math.max(1.2, dist) * Math.max(lw, lh);
  return (u: number, v: number): [number, number] => {
    let x = u - lw / 2;
    let y = v - lh / 2;
    let z = 0;
    // rotate X
    let y2 = y * cx - z * sx;
    let z2 = y * sx + z * cx;
    y = y2;
    z = z2;
    // rotate Y
    const x2 = x * cy + z * sy;
    z2 = -x * sy + z * cy;
    x = x2;
    z = z2;
    // rotate Z
    const x3 = x * cz - y * sz;
    y2 = x * sz + y * cz;
    const f = D / (D + z);
    return [x3 * f, y2 * f];
  };
}

export function geometry(d: SSDoc, img: { width: number; height: number }): Geo {
  const W = img.width;
  const H = img.height;
  const sx = Math.round((d.crop.l / 100) * W);
  const sy = Math.round((d.crop.t / 100) * H);
  const iw = Math.max(8, Math.round(W * (1 - (d.crop.l + d.crop.r) / 100)));
  const ih = Math.max(8, Math.round(H * (1 - (d.crop.t + d.crop.b) / 100)));
  const k = Math.min(3, Math.max(0.55, Math.max(iw, ih) / 1400));
  const f = d.frame.type;
  let top = 0,
    side = 0,
    bottom = 0;
  if (f === "mac") top = 38 * k;
  else if (f === "windows") top = 36 * k;
  else if (f === "browser") top = 52 * k;
  else if (f === "outline" || f === "glass") side = top = bottom = 14 * k;
  else if (f === "phone") {
    side = 22 * k;
    top = 64 * k;
    bottom = 46 * k;
  }
  const lw = iw + side * 2;
  const lh = ih + top + bottom;
  const radius = f === "phone" ? Math.max(d.layout.radius, 30) * k * 2 : d.layout.radius * k;
  const N = d.persp.rx || d.persp.ry ? 24 : 1;
  const P = makeProjector(d, lw, lh);
  const grid = new Float64Array((N + 1) * (N + 1) * 2);
  let minX = Infinity,
    minY = Infinity,
    maxX = -Infinity,
    maxY = -Infinity;
  for (let j = 0; j <= N; j++)
    for (let i = 0; i <= N; i++) {
      const [x, y] = P((i / N) * lw, (j / N) * lh);
      const o = (j * (N + 1) + i) * 2;
      grid[o] = x;
      grid[o + 1] = y;
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }
  const bw = maxX - minX;
  const bh = maxY - minY;
  const s = d.layout.inset / 100;
  const pad = (d.layout.pad / 100) * Math.max(bw, bh);
  const preset = SIZES.find((z) => z.id === d.layout.size) ?? SIZES[0];
  const ratio = preset.ratio ?? (preset.w && preset.h ? preset.w / preset.h : 0);
  let outW = bw + pad * 2;
  let outH = bh + pad * 2;
  if (ratio) {
    outW = Math.max(outW, outH * ratio);
    outH = outW / ratio;
  }
  outW = Math.max(16, Math.round(outW));
  outH = Math.max(16, Math.round(outH));
  const presetScale = preset.w ? preset.w / outW : 1;
  // alignment inside the padded inner box (content scaled by inset s around its centre)
  const a = d.layout.align;
  const ax = a.endsWith("l") ? 0 : a.endsWith("r") ? 1 : 0.5;
  const ay = a.startsWith("t") ? 0 : a.startsWith("b") ? 1 : 0.5;
  const innerW = outW - pad * 2;
  const innerH = outH - pad * 2;
  const cx = pad + (innerW - bw * s) * ax + (-minX) * s;
  const cy = pad + (innerH - bh * s) * ay + (-minY) * s;
  return { sx, sy, iw, ih, k, top, side, bottom, lw, lh, radius, outW, outH, bx: minX, by: minY, bw, bh, cx, cy, presetScale, N, grid, s };
}

/** Forward map: image px (inside crop) -> output 1x units. */
export function imageToOut(g: Geo, d: SSDoc, x: number, y: number): [number, number] {
  const P = makeProjector(d, g.lw, g.lh);
  const [px, py] = P(x + g.side, y + g.top);
  return [g.cx + px * g.s, g.cy + py * g.s];
}

/** Inverse map: output 1x units -> image px (extrapolates outside the layer). */
export function outToImage(g: Geo, x: number, y: number): [number, number] {
  const qx = (x - g.cx) / g.s;
  const qy = (y - g.cy) / g.s;
  const N = g.N;
  const G = g.grid;
  let best: { d: number; u: number; v: number } | null = null;
  for (let j = 0; j < N; j++)
    for (let i = 0; i < N; i++) {
      const o00 = (j * (N + 1) + i) * 2;
      const o10 = o00 + 2;
      const o01 = o00 + (N + 1) * 2;
      const o11 = o01 + 2;
      const tris: [number, number, number, number[], number[], number[]][] = [
        [o00, o10, o11, [i, j], [i + 1, j], [i + 1, j + 1]],
        [o00, o11, o01, [i, j], [i + 1, j + 1], [i, j + 1]],
      ];
      for (const [a, b, c, ua, ub, uc] of tris) {
        const x0 = G[a],
          y0 = G[a + 1],
          x1 = G[b],
          y1 = G[b + 1],
          x2 = G[c],
          y2 = G[c + 1];
        const det = (y1 - y2) * (x0 - x2) + (x2 - x1) * (y0 - y2);
        if (Math.abs(det) < 1e-9) continue;
        const l0 = ((y1 - y2) * (qx - x2) + (x2 - x1) * (qy - y2)) / det;
        const l1 = ((y2 - y0) * (qx - x2) + (x0 - x2) * (qy - y2)) / det;
        const l2 = 1 - l0 - l1;
        const out = Math.max(0, -l0) + Math.max(0, -l1) + Math.max(0, -l2);
        if (!best || out < best.d) {
          best = { d: out, u: l0 * ua[0] + l1 * ub[0] + l2 * uc[0], v: l0 * ua[1] + l1 * ub[1] + l2 * uc[1] };
          if (out === 0) break;
        }
      }
      if (best?.d === 0) break;
    }
  const u = ((best?.u ?? 0) / N) * g.lw;
  const v = ((best?.v ?? 0) / N) * g.lh;
  return [u - g.side, v - g.top];
}

/* ------------------------------------------------------------------ */
/* Rendering                                                           */
/* ------------------------------------------------------------------ */

function canvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
}

let grainTile: HTMLCanvasElement | null = null;
function grain() {
  if (grainTile) return grainTile;
  const c = canvas(160, 160);
  const x = c.getContext("2d")!;
  const id = x.createImageData(160, 160);
  let seed = 1337;
  for (let i = 0; i < id.data.length; i += 4) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const v = seed >>> 24;
    id.data[i] = id.data[i + 1] = id.data[i + 2] = v;
    id.data[i + 3] = 255;
  }
  x.putImageData(id, 0, 0);
  grainTile = c;
  return c;
}

/** Blur by repeated down/up sampling (works in every browser, unlike ctx.filter). */
export function softBlur(src: CanvasImageSource, sw: number, sh: number, w: number, h: number, amount: number) {
  const factor = Math.max(4, Math.min(96, amount));
  const tw = Math.max(2, Math.round(w / factor));
  const th = Math.max(2, Math.round(h / factor));
  let cur = canvas(tw, th);
  let cx = cur.getContext("2d")!;
  cx.imageSmoothingQuality = "high";
  cx.drawImage(src, 0, 0, sw, sh, 0, 0, tw, th);
  // upscale in steps for a smooth result
  let cw = tw,
    ch = th;
  while (cw * 2 < w || ch * 2 < h) {
    const n = canvas(cw * 2, ch * 2);
    const nx = n.getContext("2d")!;
    nx.imageSmoothingQuality = "high";
    nx.drawImage(cur, 0, 0, n.width, n.height);
    cur = n;
    cx = nx;
    cw *= 2;
    ch *= 2;
  }
  const out = canvas(w, h);
  const ox = out.getContext("2d")!;
  ox.imageSmoothingQuality = "high";
  ox.drawImage(cur, 0, 0, w, h);
  return out;
}

function drawBackground(ctx: CanvasRenderingContext2D, d: SSDoc, W: number, H: number, img: CanvasImageSource & { width: number; height: number }, bgImg: (CanvasImageSource & { width: number; height: number }) | null) {
  const b = d.bg;
  switch (b.type) {
    case "none":
      break;
    case "solid":
      ctx.fillStyle = b.solid;
      ctx.fillRect(0, 0, W, H);
      break;
    case "gradient": {
      const a = rad(b.angle - 90);
      const L = Math.abs(W * Math.cos(a)) + Math.abs(H * Math.sin(a));
      const gx = (Math.cos(a) * L) / 2;
      const gy = (Math.sin(a) * L) / 2;
      const g = ctx.createLinearGradient(W / 2 - gx, H / 2 - gy, W / 2 + gx, H / 2 + gy);
      g.addColorStop(0, b.g1);
      g.addColorStop(1, b.g2);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      break;
    }
    case "mesh": {
      const m = MESHES[b.mesh % MESHES.length];
      ctx.fillStyle = m.base;
      ctx.fillRect(0, 0, W, H);
      const R = Math.max(W, H);
      for (const [x, y, r, c] of m.blobs) {
        const g = ctx.createRadialGradient(x * W, y * H, 0, x * W, y * H, r * R);
        g.addColorStop(0, c);
        g.addColorStop(1, c + "00");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
      }
      break;
    }
    case "blur":
    case "image": {
      const src = b.type === "image" && bgImg ? bgImg : img;
      const sc = Math.max(W / src.width, H / src.height);
      const dw = src.width * sc;
      const dh = src.height * sc;
      if (b.type === "blur") {
        const bl = softBlur(src, src.width, src.height, dw, dh, (b.blur / 100) * 80 + 8);
        ctx.drawImage(bl, (W - dw) / 2, (H - dh) / 2);
      } else ctx.drawImage(src, (W - dw) / 2, (H - dh) / 2, dw, dh);
      break;
    }
  }
  if (b.type !== "none" && b.dim) {
    ctx.fillStyle = `rgba(0,0,0,${b.dim / 100})`;
    ctx.fillRect(0, 0, W, H);
  }
  if (b.type !== "none" && b.grain) {
    ctx.save();
    ctx.globalAlpha = (b.grain / 100) * 0.35;
    ctx.globalCompositeOperation = "overlay";
    ctx.fillStyle = ctx.createPattern(grain(), "repeat")!;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }
}

/** Frame + screenshot + annotations at scale S (layer px = 1x * S). */
export function renderLayer(d: SSDoc, g: Geo, img: CanvasImageSource, S: number, opts: { skipAnno?: string } = {}) {
  const c = canvas(g.lw * S, g.lh * S);
  const x = c.getContext("2d")!;
  x.scale(S, S);
  const k = g.k;
  const dark = d.frame.theme === "dark";
  const f = d.frame.type;
  // clip whole layer to rounded rect
  x.save();
  x.beginPath();
  x.roundRect(0, 0, g.lw, g.lh, g.radius);
  x.clip();
  if (f === "mac" || f === "windows" || f === "browser") {
    x.fillStyle = dark ? "#232326" : "#ececee";
    x.fillRect(0, 0, g.lw, g.top);
    x.fillStyle = dark ? "rgba(255,255,255,.06)" : "rgba(0,0,0,.08)";
    x.fillRect(0, g.top - k, g.lw, k);
  } else if (f === "outline") {
    x.fillStyle = dark ? "#1c1c1f" : "#ffffff";
    x.fillRect(0, 0, g.lw, g.lh);
  } else if (f === "glass") {
    x.fillStyle = dark ? "rgba(20,20,22,.45)" : "rgba(255,255,255,.38)";
    x.fillRect(0, 0, g.lw, g.lh);
  } else if (f === "phone") {
    x.fillStyle = dark ? "#0b0b0c" : "#f4f4f5";
    x.fillRect(0, 0, g.lw, g.lh);
  }
  // screenshot (inner radius for padded frames)
  x.save();
  if (f === "outline" || f === "glass" || f === "phone") {
    x.beginPath();
    x.roundRect(g.side, g.top, g.iw, g.ih, Math.max(0, g.radius - g.side * (f === "phone" ? 0.6 : 1)));
    x.clip();
  }
  x.drawImage(img, g.sx, g.sy, g.iw, g.ih, g.side, g.top, g.iw, g.ih);
  // annotations
  if (d.annos.length) {
    x.translate(g.side, g.top);
    const base = c; // pixelate samples what's drawn so far
    for (const a of d.annos) if (a.id !== opts.skipAnno) drawAnno(x, a, base, S, [g.side, g.top]);
    x.translate(-g.side, -g.top);
  }
  x.restore();
  // chrome details
  if (f === "mac" || f === "browser") {
    const cols = ["#ff5f57", "#febc2e", "#28c840"];
    cols.forEach((col, i) => {
      x.beginPath();
      x.arc((20 + i * 20) * k, g.top / 2, 6.2 * k, 0, Math.PI * 2);
      x.fillStyle = col;
      x.fill();
    });
  }
  if (f === "mac" && d.frame.showTitle && d.frame.title) {
    x.fillStyle = dark ? "#c9c9cc" : "#4a4a4f";
    x.font = textFont(13 * k, 600);
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillText(d.frame.title, g.lw / 2, g.top / 2 + 0.5 * k, g.lw - 160 * k);
  }
  if (f === "browser") {
    const bw = Math.min(g.lw * 0.56, 620 * k);
    const bx = (g.lw - bw) / 2;
    const bh = 28 * k;
    x.fillStyle = dark ? "#151517" : "#ffffff";
    x.beginPath();
    x.roundRect(bx, (g.top - bh) / 2, bw, bh, 8 * k);
    x.fill();
    x.fillStyle = dark ? "#9a9aa0" : "#6b6b70";
    x.font = textFont(12.5 * k, 500);
    x.textAlign = "center";
    x.textBaseline = "middle";
    // lock glyph
    const tw = x.measureText(d.frame.url).width;
    x.fillText(d.frame.url, g.lw / 2 + 7 * k, g.top / 2 + 0.5 * k, bw - 40 * k);
    const lx = g.lw / 2 - Math.min(tw, bw - 40 * k) / 2 - 6 * k;
    x.strokeStyle = x.fillStyle;
    x.lineWidth = 1.3 * k;
    x.strokeRect(lx - 4 * k, g.top / 2 - 1 * k, 8 * k, 6 * k);
    x.beginPath();
    x.arc(lx, g.top / 2 - 1 * k, 2.6 * k, Math.PI, 0);
    x.stroke();
  }
  if (f === "windows") {
    x.strokeStyle = dark ? "#d0d0d4" : "#333";
    x.lineWidth = 1.1 * k;
    const cy = g.top / 2;
    const r = g.lw - 23 * k;
    // close
    x.beginPath();
    x.moveTo(r - 5 * k, cy - 5 * k);
    x.lineTo(r + 5 * k, cy + 5 * k);
    x.moveTo(r + 5 * k, cy - 5 * k);
    x.lineTo(r - 5 * k, cy + 5 * k);
    // max
    x.rect(r - 51 * k, cy - 5 * k, 10 * k, 10 * k);
    // min
    x.moveTo(r - 97 * k, cy);
    x.lineTo(r - 87 * k, cy);
    x.stroke();
    if (d.frame.showTitle && d.frame.title) {
      x.fillStyle = dark ? "#c9c9cc" : "#333";
      x.font = textFont(12.5 * k, 500);
      x.textBaseline = "middle";
      x.fillText(d.frame.title, 14 * k, cy, g.lw - 160 * k);
    }
  }
  if (f === "phone") {
    // dynamic island + home bar
    x.fillStyle = "#000";
    x.beginPath();
    x.roundRect(g.lw / 2 - 58 * k, 20 * k, 116 * k, 30 * k, 15 * k);
    x.fill();
    x.fillStyle = dark ? "#e8e8ea" : "#111";
    x.beginPath();
    x.roundRect(g.lw / 2 - 70 * k, g.lh - 26 * k, 140 * k, 6 * k, 3 * k);
    x.fill();
  }
  x.restore();
  // hairline edge
  if (f !== "none") {
    x.beginPath();
    x.roundRect(0.5 * k, 0.5 * k, g.lw - k, g.lh - k, g.radius);
    x.strokeStyle = f === "glass" ? "rgba(255,255,255,.45)" : dark ? "rgba(255,255,255,.12)" : "rgba(0,0,0,.12)";
    x.lineWidth = k;
    x.stroke();
  }
  return c;
}

/** Outline of the rounded layer rect, projected (for shadows). */
function outlinePath(d: SSDoc, g: Geo) {
  const P = makeProjector(d, g.lw, g.lh);
  const r = Math.min(g.radius, g.lw / 2, g.lh / 2);
  const pts: [number, number][] = [];
  const corner = (cx: number, cy: number, a0: number) => {
    for (let i = 0; i <= 8; i++) {
      const a = a0 + (i / 8) * (Math.PI / 2);
      pts.push(P(cx + Math.cos(a) * r, cy + Math.sin(a) * r));
    }
  };
  const edge = (x0: number, y0: number, x1: number, y1: number) => {
    for (let i = 1; i < 12; i++) pts.push(P(x0 + ((x1 - x0) * i) / 12, y0 + ((y1 - y0) * i) / 12));
  };
  corner(g.lw - r, r, -Math.PI / 2);
  edge(g.lw, r, g.lw, g.lh - r);
  corner(g.lw - r, g.lh - r, 0);
  edge(g.lw - r, g.lh, r, g.lh);
  corner(r, g.lh - r, Math.PI / 2);
  edge(0, g.lh - r, 0, r);
  corner(r, r, Math.PI);
  edge(r, 0, g.lw - r, 0);
  return pts;
}

const SHADOWS: Record<ShadowType, { blur: number; y: number; x?: number; a: number }[]> = {
  none: [],
  soft: [{ blur: 2.4, y: 0.8, a: 0.28 }],
  medium: [{ blur: 4, y: 2, a: 0.38 }],
  large: [
    { blur: 7, y: 4, a: 0.42 },
    { blur: 1.4, y: 0.6, a: 0.18 },
  ],
  float: [
    { blur: 12, y: 9, a: 0.45 },
    { blur: 2.5, y: 1.4, a: 0.25 },
  ],
  hard: [{ blur: 0, y: 1.6, x: 1.6, a: 0.9 }],
};

/** Full composition at output scale S (1 = 1x output units). */
export function renderDoc(
  target: HTMLCanvasElement,
  d: SSDoc,
  img: CanvasImageSource & { width: number; height: number },
  S: number,
  bgImg: (CanvasImageSource & { width: number; height: number }) | null = null,
  opts: { flatWhite?: boolean } = {},
) {
  const g = geometry(d, img);
  const W = Math.max(1, Math.round(g.outW * S));
  const H = Math.max(1, Math.round(g.outH * S));
  if (target.width !== W) target.width = W;
  if (target.height !== H) target.height = H;
  const ctx = target.getContext("2d")!;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, W, H);
  if (opts.flatWhite) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);
  }
  ctx.imageSmoothingQuality = "high";
  drawBackground(ctx, d, W, H, img, bgImg);

  const LS = S * g.s; // layer render scale
  const layer = renderLayer(d, g, img, LS);
  ctx.save();
  ctx.translate(g.cx * S, g.cy * S);
  ctx.scale(LS, LS);
  // shadow
  const sh = SHADOWS[d.layout.shadow];
  if (sh.length) {
    const unit = Math.max(g.lw, g.lh) / 100;
    const pts = outlinePath(d, g);
    for (const s of sh) {
      ctx.save();
      const off = 100000;
      ctx.shadowColor = `rgba(0,0,0,${Math.min(1, s.a * (d.layout.shadowOpacity / 100))})`;
      ctx.shadowBlur = s.blur * unit * LS;
      ctx.shadowOffsetX = ((s.x ?? 0) * unit + off) * LS;
      ctx.shadowOffsetY = s.y * unit * LS;
      ctx.beginPath();
      pts.forEach(([px, py], i) => (i ? ctx.lineTo(px - off, py) : ctx.moveTo(px - off, py)));
      ctx.closePath();
      ctx.fillStyle = "#000";
      ctx.fill();
      ctx.restore();
    }
  }
  // layer: plain affine or mesh-warped
  const N = g.N;
  const G = g.grid;
  if (N === 1) {
    const [x0, y0] = [G[0], G[1]];
    const [x1, y1] = [G[2], G[3]];
    const [x2, y2] = [G[4], G[5]];
    // affine from (0,0),(lw,0),(0,lh)
    ctx.transform((x1 - x0) / g.lw, (y1 - y0) / g.lw, (x2 - x0) / g.lh, (y2 - y0) / g.lh, x0, y0);
    ctx.drawImage(layer, 0, 0, g.lw, g.lh);
  } else {
    const cw = g.lw / N;
    const chh = g.lh / N;
    const sc = layer.width / g.lw;
    const exp = 0.7 / LS;
    for (let j = 0; j < N; j++)
      for (let i = 0; i < N; i++) {
        const o00 = (j * (N + 1) + i) * 2;
        const o10 = o00 + 2;
        const o01 = o00 + (N + 1) * 2;
        const o11 = o01 + 2;
        const u0 = i * cw,
          v0 = j * chh,
          u1 = u0 + cw,
          v1 = v0 + chh;
        tri(ctx, layer, sc, [u0, v0, u1, v0, u1, v1], [G[o00], G[o00 + 1], G[o10], G[o10 + 1], G[o11], G[o11 + 1]], exp);
        tri(ctx, layer, sc, [u0, v0, u1, v1, u0, v1], [G[o00], G[o00 + 1], G[o11], G[o11 + 1], G[o01], G[o01 + 1]], exp);
      }
  }
  ctx.restore();
  return g;
}

/** Draw the source triangle s of `img` onto destination triangle d (affine), clipped. */
function tri(ctx: CanvasRenderingContext2D, img: HTMLCanvasElement, sc: number, s: number[], d: number[], exp: number) {
  const [sx0, sy0, sx1, sy1, sx2, sy2] = s;
  let [dx0, dy0, dx1, dy1, dx2, dy2] = d;
  // expand destination slightly around centroid to hide seams
  const mx = (dx0 + dx1 + dx2) / 3;
  const my = (dy0 + dy1 + dy2) / 3;
  const grow = (x: number, y: number): [number, number] => {
    const vx = x - mx;
    const vy = y - my;
    const l = Math.hypot(vx, vy) || 1;
    return [x + (vx / l) * exp, y + (vy / l) * exp];
  };
  const [ex0, ey0] = grow(dx0, dy0);
  const [ex1, ey1] = grow(dx1, dy1);
  const [ex2, ey2] = grow(dx2, dy2);
  const den = sx0 * (sy2 - sy1) - sx1 * sy2 + sx2 * sy1 + (sx1 - sx2) * sy0;
  if (!den) return;
  const a = -(sy0 * (dx2 - dx1) - sy1 * dx2 + sy2 * dx1 + (sy1 - sy2) * dx0) / den;
  const b = (sy1 * dy2 + sy0 * (dy1 - dy2) - sy2 * dy1 + (sy2 - sy1) * dy0) / den;
  const c = (sx0 * (dx2 - dx1) - sx1 * dx2 + sx2 * dx1 + (sx1 - sx2) * dx0) / den;
  const dd = -(sx1 * dy2 + sx0 * (dy1 - dy2) - sx2 * dy1 + (sx2 - sx1) * dy0) / den;
  const e = (sx0 * (sy2 * dx1 - sy1 * dx2) + sy0 * (sx1 * dx2 - sx2 * dx1) + (sx2 * sy1 - sx1 * sy2) * dx0) / den;
  const f = (sx0 * (sy2 * dy1 - sy1 * dy2) + sy0 * (sx1 * dy2 - sx2 * dy1) + (sx2 * sy1 - sx1 * sy2) * dy0) / den;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(ex0, ey0);
  ctx.lineTo(ex1, ey1);
  ctx.lineTo(ex2, ey2);
  ctx.closePath();
  ctx.clip();
  ctx.transform(a, b, c, dd, e, f);
  const minx = Math.max(0, Math.min(sx0, sx1, sx2) - 1);
  const miny = Math.max(0, Math.min(sy0, sy1, sy2) - 1);
  const maxx = Math.max(sx0, sx1, sx2) + 1;
  const maxy = Math.max(sy0, sy1, sy2) + 1;
  const w = Math.min(img.width / sc - minx, maxx - minx);
  const h = Math.min(img.height / sc - miny, maxy - miny);
  if (w > 0 && h > 0) ctx.drawImage(img, minx * sc, miny * sc, w * sc, h * sc, minx, miny, w, h);
  ctx.restore();
}

/** Average colour of the image border, as hex (for "match background"). */
export function edgeColor(img: CanvasImageSource & { width: number; height: number }) {
  const c = canvas(64, 64);
  const x = c.getContext("2d", { willReadFrequently: true })!;
  x.drawImage(img, 0, 0, 64, 64);
  const d = x.getImageData(0, 0, 64, 64).data;
  let r = 0,
    gg = 0,
    b = 0,
    n = 0;
  for (let y = 0; y < 64; y++)
    for (let xx = 0; xx < 64; xx++) {
      if (y > 1 && y < 62 && xx > 1 && xx < 62) continue;
      const o = (y * 64 + xx) * 4;
      r += d[o];
      gg += d[o + 1];
      b += d[o + 2];
      n++;
    }
  const h = (v: number) => Math.round(v / n).toString(16).padStart(2, "0");
  return `#${h(r)}${h(gg)}${h(b)}`;
}
