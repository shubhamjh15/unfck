import type { Tok } from "./prism";

/* ------------------------------------------------------------------ */
/* Themes (original palettes)                                          */
/* ------------------------------------------------------------------ */

export interface Theme {
  name: string;
  bg: string;
  bar: string;
  fg: string;
  dim: string;
  hl: string;
  c: Partial<Record<"comment" | "keyword" | "string" | "number" | "function" | "class" | "operator" | "punct" | "prop" | "tag" | "const" | "regex" | "builtin" | "inserted" | "deleted", string>>;
  dark: boolean;
}

export const THEMES: Theme[] = [
  { name: "Unfck Night", dark: true, bg: "#0f0f10", bar: "#161618", fg: "#e8e5dc", dim: "#5d5b55", hl: "rgba(225, 29, 42,.09)", c: { comment: "#6d6a62", keyword: "#ec3b46", string: "#ffd479", number: "#ff9e7a", function: "#9fd3ff", class: "#ffd479", operator: "#b9b6ad", punct: "#8f8c84", prop: "#c7b8ff", tag: "#ec3b46", const: "#ff9e7a", regex: "#ff8ab3", builtin: "#9fd3ff", inserted: "#ec3b46", deleted: "#ff6b5a" } },
  { name: "Paper", dark: false, bg: "#fbfaf6", bar: "#efede6", fg: "#26251f", dim: "#a9a69b", hl: "rgba(255,214,10,.18)", c: { comment: "#9a978c", keyword: "#b3261e", string: "#2f7d32", number: "#8a4fd8", function: "#1a5bb8", class: "#9a5b00", operator: "#5b5a52", punct: "#7b7a70", prop: "#0b6e6e", tag: "#b3261e", const: "#8a4fd8", regex: "#c2185b", builtin: "#1a5bb8", inserted: "#2f7d32", deleted: "#b3261e" } },
  { name: "Ember", dark: true, bg: "#1a1210", bar: "#221815", fg: "#f3e6d8", dim: "#6e5a50", hl: "rgba(255,138,92,.12)", c: { comment: "#7d685c", keyword: "#ff8a5c", string: "#ffd166", number: "#f4978e", function: "#ffb4a2", class: "#ffd166", operator: "#d9c4b4", punct: "#a8907f", prop: "#e9c46a", tag: "#ff8a5c", const: "#f4978e", regex: "#e76f51", builtin: "#ffb4a2", inserted: "#a7c957", deleted: "#e63946" } },
  { name: "Ocean", dark: true, bg: "#0b1622", bar: "#0f1d2c", fg: "#d6e6f5", dim: "#4c6278", hl: "rgba(56,189,248,.12)", c: { comment: "#5c738a", keyword: "#38bdf8", string: "#a5f3a1", number: "#fbbf77", function: "#7dd3fc", class: "#fde68a", operator: "#94a9bd", punct: "#7e93a8", prop: "#c4b5fd", tag: "#38bdf8", const: "#fbbf77", regex: "#f9a8d4", builtin: "#67e8f9", inserted: "#a5f3a1", deleted: "#fb7185" } },
  { name: "Grape", dark: true, bg: "#17121f", bar: "#1e1828", fg: "#ece6f5", dim: "#5f5470", hl: "rgba(255,107,213,.12)", c: { comment: "#6f6482", keyword: "#ff6bd5", string: "#b8f2a0", number: "#ffb86b", function: "#9ad7ff", class: "#ffe28a", operator: "#bcb2cc", punct: "#9a8fab", prop: "#c4a7ff", tag: "#ff6bd5", const: "#ffb86b", regex: "#ff9bb3", builtin: "#9ad7ff", inserted: "#b8f2a0", deleted: "#ff6b81" } },
  { name: "Forest", dark: true, bg: "#0e1712", bar: "#121e17", fg: "#e1eee4", dim: "#4f6656", hl: "rgba(167,201,87,.12)", c: { comment: "#5f7867", keyword: "#a7c957", string: "#f2e8cf", number: "#f4a261", function: "#90e0ef", class: "#e9c46a", operator: "#a3b8a9", punct: "#86998b", prop: "#c9ada7", tag: "#a7c957", const: "#f4a261", regex: "#e76f51", builtin: "#90e0ef", inserted: "#a7c957", deleted: "#e76f51" } },
  { name: "Mono Light", dark: false, bg: "#ffffff", bar: "#f2f2f2", fg: "#111111", dim: "#b0b0b0", hl: "rgba(0,0,0,.05)", c: { comment: "#9b9b9b", keyword: "#111111", string: "#555555", number: "#333333", function: "#111111", class: "#111111", operator: "#666666", punct: "#888888", prop: "#333333", tag: "#111111", const: "#333333", regex: "#444444", builtin: "#111111", inserted: "#1b7f3a", deleted: "#c0262d" } },
  { name: "Mono Dark", dark: true, bg: "#0b0b0c", bar: "#141415", fg: "#f1eee6", dim: "#55534e", hl: "rgba(255,255,255,.06)", c: { comment: "#6a6862", keyword: "#ffffff", string: "#c9c6bd", number: "#dedad0", function: "#ffffff", class: "#ffffff", operator: "#9d9a92", punct: "#7c7a73", prop: "#d6d3ca", tag: "#ffffff", const: "#dedad0", regex: "#bdbab1", builtin: "#ffffff", inserted: "#e11d2a", deleted: "#ff6b5a" } },
];

export function tokColor(th: Theme, type: string) {
  const t = ` ${type} `;
  const has = (k: string) => t.includes(` ${k} `);
  if (has("comment") || has("prolog") || has("doctype") || has("cdata")) return th.c.comment!;
  if (has("inserted")) return th.c.inserted!;
  if (has("deleted")) return th.c.deleted!;
  if (has("regex")) return th.c.regex!;
  if (has("string") || has("char") || has("attr-value") || has("template-string") || has("url")) return th.c.string!;
  if (has("number")) return th.c.number!;
  if (has("boolean") || has("constant") || has("symbol")) return th.c.const!;
  if (has("function") || has("method")) return th.c.function!;
  if (has("class-name") || has("maybe-class-name") || has("namespace")) return th.c.class!;
  if (has("tag") || has("selector")) return th.c.tag!;
  if (has("keyword") || has("atrule") || has("important") || has("rule")) return th.c.keyword!;
  if (has("builtin")) return th.c.builtin!;
  if (has("property") || has("attr-name") || has("key") || has("parameter")) return th.c.prop!;
  if (has("operator") || has("entity")) return th.c.operator!;
  if (has("punctuation")) return th.c.punct!;
  return th.fg;
}

/* ------------------------------------------------------------------ */
/* Layout + render                                                     */
/* ------------------------------------------------------------------ */

export interface CodeDoc {
  code: string;
  lang: string;
  auto: boolean;
  theme: number;
  frame: "mac" | "windows" | "none";
  title: string;
  bg: "gradient" | "solid" | "none";
  g1: string;
  g2: string;
  angle: number;
  solid: string;
  pad: number;
  radius: number;
  shadow: boolean;
  font: number;
  lh: number;
  numbers: boolean;
  start: number;
  highlight: string;
  minWidth: number;
}

export function parseLines(spec: string) {
  const s = new Set<number>();
  for (const part of spec.split(/[,\s]+/)) {
    const m = /^(\d+)(?:-(\d+))?$/.exec(part.trim());
    if (!m) continue;
    const a = +m[1],
      b = m[2] ? +m[2] : a;
    for (let i = Math.min(a, b); i <= Math.max(a, b) && i - a < 5000; i++) s.add(i);
  }
  return s;
}

let measureCtx: CanvasRenderingContext2D | null = null;
/** Layout is always measured on an untransformed canvas (scaled contexts hint glyph widths differently). */
export function layout(d: CodeDoc, lines: Tok[][], _ctx: CanvasRenderingContext2D | null, family: string) {
  const ctx = (measureCtx ??= document.createElement("canvas").getContext("2d")!);
  ctx.font = `400 ${d.font}px "${family}", monospace`;
  const cw = ctx.measureText("M").width;
  const lineH = d.font * d.lh;
  const maxChars = Math.max(d.minWidth, ...lines.map((l) => l.reduce((n, t) => n + t.t.replace(/\t/g, "  ").length, 0)));
  const gutter = d.numbers ? String(d.start + lines.length - 1).length * cw + cw * 2.2 : 0;
  const inner = Math.round(d.font * 1.6);
  const bar = d.frame === "none" ? 0 : Math.round(d.font * 2.6);
  const winW = Math.ceil(inner * 2 + gutter + maxChars * cw);
  const winH = Math.ceil(bar + inner * 2 + lines.length * lineH - (lineH - d.font * 1.2) * 0);
  const pad = d.bg === "none" ? Math.max(d.shadow ? 40 : 0, 0) : d.pad;
  return { cw, lineH, gutter, inner, bar, winW, winH, pad, W: winW + pad * 2, H: winH + pad * 2 };
}

export function renderCode(c: HTMLCanvasElement, d: CodeDoc, lines: Tok[][], family: string, S: number, uiFamily: string) {
  const x0 = c.getContext("2d")!;
  const L = layout(d, lines, x0, family);
  c.width = Math.max(1, Math.round(L.W * S));
  c.height = Math.max(1, Math.round(L.H * S));
  const x = c.getContext("2d")!;
  x.setTransform(S, 0, 0, S, 0, 0);
  x.clearRect(0, 0, L.W, L.H);
  const th = THEMES[d.theme] ?? THEMES[0];
  // background
  if (d.bg === "solid") {
    x.fillStyle = d.solid;
    x.fillRect(0, 0, L.W, L.H);
  } else if (d.bg === "gradient") {
    const a = ((d.angle - 90) * Math.PI) / 180;
    const len = Math.abs(L.W * Math.cos(a)) + Math.abs(L.H * Math.sin(a));
    const g = x.createLinearGradient(L.W / 2 - (Math.cos(a) * len) / 2, L.H / 2 - (Math.sin(a) * len) / 2, L.W / 2 + (Math.cos(a) * len) / 2, L.H / 2 + (Math.sin(a) * len) / 2);
    g.addColorStop(0, d.g1);
    g.addColorStop(1, d.g2);
    x.fillStyle = g;
    x.fillRect(0, 0, L.W, L.H);
  }
  // window + shadow
  const wx = L.pad,
    wy = L.pad;
  x.save();
  if (d.shadow) {
    x.shadowColor = "rgba(0,0,0,.45)";
    x.shadowBlur = 50 * S;
    x.shadowOffsetY = 20 * S;
  }
  x.beginPath();
  x.roundRect(wx, wy, L.winW, L.winH, d.radius);
  x.fillStyle = th.bg;
  x.fill();
  x.restore();
  x.save();
  x.beginPath();
  x.roundRect(wx, wy, L.winW, L.winH, d.radius);
  x.clip();
  if (L.bar) {
    x.fillStyle = th.bar;
    x.fillRect(wx, wy, L.winW, L.bar);
    const cy = wy + L.bar / 2;
    const r = d.font * 0.42;
    if (d.frame === "mac") {
      ["#ff5f57", "#febc2e", "#28c840"].forEach((col, i) => {
        x.beginPath();
        x.arc(wx + L.inner + r + i * r * 3.3, cy, r, 0, Math.PI * 2);
        x.fillStyle = col;
        x.fill();
      });
    } else {
      x.strokeStyle = th.dim;
      x.lineWidth = 1.2;
      const rx = wx + L.winW - L.inner;
      const s = d.font * 0.36;
      x.beginPath();
      x.moveTo(rx - s, cy - s);
      x.lineTo(rx + s, cy + s);
      x.moveTo(rx + s, cy - s);
      x.lineTo(rx - s, cy + s);
      x.rect(rx - s * 6, cy - s, s * 2, s * 2);
      x.moveTo(rx - s * 11, cy);
      x.lineTo(rx - s * 9, cy);
      x.stroke();
    }
    if (d.title) {
      x.fillStyle = th.dim;
      x.font = `500 ${d.font * 0.85}px ${uiFamily}, system-ui, sans-serif`;
      x.textAlign = d.frame === "windows" ? "left" : "center";
      x.textBaseline = "middle";
      x.fillText(d.title, d.frame === "windows" ? wx + L.inner : wx + L.winW / 2, cy, L.winW - L.inner * 6);
      x.textAlign = "left";
    }
  }
  // code
  const hl = parseLines(d.highlight);
  const top = wy + L.bar + L.inner;
  x.textBaseline = "middle";
  lines.forEach((line, i) => {
    const n = d.start + i;
    const y = top + i * L.lineH;
    if (hl.has(n)) {
      x.fillStyle = th.hl;
      x.fillRect(wx, y, L.winW, L.lineH);
    }
    if (d.numbers) {
      x.font = `400 ${d.font}px "${family}", monospace`;
      x.fillStyle = hl.has(n) ? th.fg : th.dim;
      x.textAlign = "right";
      x.fillText(String(n), wx + L.inner + L.gutter - L.cw * 1.4, y + L.lineH / 2);
      x.textAlign = "left";
    }
    let cx = wx + L.inner + L.gutter;
    for (const t of line) {
      const text = t.t.replace(/\t/g, "  ");
      x.font = `${/\b(keyword|bold|important)\b/.test(t.type) ? 500 : 400} ${d.font}px "${family}", monospace`;
      x.fillStyle = tokColor(th, t.type);
      if (/\bcomment\b/.test(t.type)) x.font = `italic 400 ${d.font}px "${family}", monospace`;
      x.fillText(text, cx, y + L.lineH / 2);
      cx += text.length * L.cw;
    }
  });
  x.restore();
  return L;
}

/** The studio's starting document (also the npm package's defaults). */
export const CODE_DOC0: CodeDoc = {
  code: "",
  lang: "typescript",
  auto: true,
  theme: 0,
  frame: "mac",
  title: "debounce.ts",
  bg: "gradient",
  g1: "#ff4b3e",
  g2: "#5a0610",
  angle: 135,
  solid: "#f1eee6",
  pad: 64,
  radius: 14,
  shadow: true,
  font: 15,
  lh: 1.6,
  numbers: true,
  start: 1,
  highlight: "",
  minWidth: 40,
};
