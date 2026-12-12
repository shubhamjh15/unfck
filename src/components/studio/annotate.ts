/**
 * Vector annotations drawn onto a raster (arrow, line, rect, ellipse,
 * highlight, text, pixelate-redact, numbered steps, freehand pen).
 * Coordinates are in the target image's pixel space.
 */
export type AnnoKind = "arrow" | "line" | "rect" | "ellipse" | "highlight" | "text" | "blur" | "step" | "pen";

export interface Anno {
  id: string;
  kind: AnnoKind;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  pts?: number[];
  color: string;
  /** stroke width (image px) */
  w: number;
  text?: string;
  /** font size for text, circle radius base for steps, block size for blur */
  size?: number;
  n?: number;
  /** rect/ellipse: filled; text: pill background */
  fill?: boolean;
  /** arrow: curved head style */
  dash?: boolean;
}

export const ANNO_COLORS = ["#ff3b30", "#ff9500", "#ffcc00", "#34c759", "#e11d2a", "#0a84ff", "#5e5ce6", "#ff2d92", "#ffffff", "#111111"];

let seq = 0;
export const annoId = () => `a${Date.now().toString(36)}${(seq++).toString(36)}`;

export function textFont(size: number, weight = 700) {
  const fam = typeof document !== "undefined" ? getComputedStyle(document.documentElement).getPropertyValue("--font-schibsted").trim() : "";
  return `${weight} ${size}px ${fam || "system-ui"}, "Segoe UI", sans-serif`;
}

function luminance(hex: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex);
  if (!m) return 0.5;
  const n = parseInt(m[1], 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
export const contrastInk = (hex: string) => (luminance(hex) > 0.4 ? "#111111" : "#ffffff");

function textLines(a: Anno) {
  return (a.text ?? "").split("\n");
}
export function textBox(ctx: CanvasRenderingContext2D, a: Anno) {
  const size = a.size ?? 32;
  ctx.font = textFont(size);
  const lines = textLines(a);
  const w = Math.max(...lines.map((l) => ctx.measureText(l || " ").width));
  const lh = size * 1.22;
  const pad = a.fill ? size * 0.45 : 0;
  return { x: a.x1 - pad, y: a.y1 - pad, w: w + pad * 2, h: lines.length * lh + pad * 2, lh, pad, size };
}

/**
 * Draw one annotation. `base` is the canvas holding the pixels underneath
 * (needed for pixelate redaction), in the SAME coordinate space as ctx.
 */
export function drawAnno(ctx: CanvasRenderingContext2D, a: Anno, base?: HTMLCanvasElement | null, baseScale = 1, off: [number, number] = [0, 0]) {
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = a.color;
  ctx.fillStyle = a.color;
  ctx.lineWidth = a.w;
  const x = Math.min(a.x1, a.x2);
  const y = Math.min(a.y1, a.y2);
  const w = Math.abs(a.x2 - a.x1);
  const h = Math.abs(a.y2 - a.y1);
  switch (a.kind) {
    case "line":
    case "arrow": {
      const ang = Math.atan2(a.y2 - a.y1, a.x2 - a.x1);
      const head = Math.max(10, a.w * 4.2);
      const len = Math.hypot(a.x2 - a.x1, a.y2 - a.y1);
      const ex = a.kind === "arrow" && len > head ? a.x2 - Math.cos(ang) * head * 0.7 : a.x2;
      const ey = a.kind === "arrow" && len > head ? a.y2 - Math.sin(ang) * head * 0.7 : a.y2;
      if (a.dash) ctx.setLineDash([a.w * 2.4, a.w * 2]);
      ctx.beginPath();
      ctx.moveTo(a.x1, a.y1);
      ctx.lineTo(ex, ey);
      ctx.stroke();
      ctx.setLineDash([]);
      if (a.kind === "arrow") {
        ctx.beginPath();
        ctx.moveTo(a.x2, a.y2);
        ctx.lineTo(a.x2 - Math.cos(ang - 0.42) * head, a.y2 - Math.sin(ang - 0.42) * head);
        ctx.lineTo(a.x2 - Math.cos(ang + 0.42) * head, a.y2 - Math.sin(ang + 0.42) * head);
        ctx.closePath();
        ctx.fill();
      }
      break;
    }
    case "rect": {
      const r = Math.min(a.w * 1.5, w / 2, h / 2);
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
      if (a.fill) {
        ctx.globalAlpha = 0.22;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      if (a.dash) ctx.setLineDash([a.w * 2.4, a.w * 2]);
      ctx.stroke();
      break;
    }
    case "ellipse": {
      ctx.beginPath();
      ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
      if (a.fill) {
        ctx.globalAlpha = 0.22;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      if (a.dash) ctx.setLineDash([a.w * 2.4, a.w * 2]);
      ctx.stroke();
      break;
    }
    case "highlight": {
      ctx.globalCompositeOperation = "multiply";
      ctx.globalAlpha = 0.45;
      ctx.fillRect(x, y, w, h);
      break;
    }
    case "blur": {
      if (base && w > 1 && h > 1) {
        const block = Math.max(2, a.size ?? 14);
        const tw = Math.max(1, Math.round(w / block));
        const th = Math.max(1, Math.round(h / block));
        const tmp = document.createElement("canvas");
        tmp.width = tw;
        tmp.height = th;
        const t = tmp.getContext("2d")!;
        t.imageSmoothingEnabled = true;
        t.imageSmoothingQuality = "medium";
        t.drawImage(base, (x + off[0]) * baseScale, (y + off[1]) * baseScale, w * baseScale, h * baseScale, 0, 0, tw, th);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(tmp, 0, 0, tw, th, x, y, w, h);
      } else {
        ctx.fillStyle = "#777";
        ctx.fillRect(x, y, w, h);
      }
      break;
    }
    case "step": {
      const r = (a.size ?? 22) * 1;
      ctx.beginPath();
      ctx.arc(a.x1, a.y1, r, 0, Math.PI * 2);
      ctx.shadowColor = "rgba(0,0,0,.28)";
      ctx.shadowBlur = r * 0.5;
      ctx.shadowOffsetY = r * 0.12;
      ctx.fill();
      ctx.shadowColor = "transparent";
      ctx.fillStyle = contrastInk(a.color);
      ctx.font = textFont(Math.round(r * 1.1), 800);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(a.n ?? 1), a.x1, a.y1 + r * 0.06);
      break;
    }
    case "pen": {
      const p = a.pts ?? [];
      if (p.length >= 4) {
        ctx.beginPath();
        ctx.moveTo(p[0], p[1]);
        for (let i = 2; i < p.length - 2; i += 2) {
          const mx = (p[i] + p[i + 2]) / 2;
          const my = (p[i + 1] + p[i + 3]) / 2;
          ctx.quadraticCurveTo(p[i], p[i + 1], mx, my);
        }
        ctx.lineTo(p[p.length - 2], p[p.length - 1]);
        ctx.stroke();
      }
      break;
    }
    case "text": {
      const b = textBox(ctx, a);
      if (a.fill) {
        ctx.beginPath();
        ctx.roundRect(b.x, b.y, b.w, b.h, b.size * 0.3);
        ctx.fill();
        ctx.fillStyle = contrastInk(a.color);
      }
      ctx.font = textFont(b.size);
      ctx.textBaseline = "top";
      textLines(a).forEach((l, i) => ctx.fillText(l, a.x1, a.y1 + i * b.lh + b.size * 0.08));
      break;
    }
  }
  ctx.restore();
}

/** Axis-aligned bounds (image px). */
export function annoBounds(a: Anno, ctx?: CanvasRenderingContext2D | null) {
  if (a.kind === "text") {
    const c = ctx ?? document.createElement("canvas").getContext("2d")!;
    const b = textBox(c, a);
    return { x: b.x, y: b.y, w: b.w, h: b.h };
  }
  if (a.kind === "step") {
    const r = a.size ?? 22;
    return { x: a.x1 - r, y: a.y1 - r, w: r * 2, h: r * 2 };
  }
  if (a.kind === "pen" && a.pts?.length) {
    const xs = a.pts.filter((_, i) => i % 2 === 0);
    const ys = a.pts.filter((_, i) => i % 2 === 1);
    const x = Math.min(...xs);
    const y = Math.min(...ys);
    return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y };
  }
  const x = Math.min(a.x1, a.x2);
  const y = Math.min(a.y1, a.y2);
  return { x, y, w: Math.abs(a.x2 - a.x1), h: Math.abs(a.y2 - a.y1) };
}

function segDist(px: number, py: number, x1: number, y1: number, x2: number, y2: number) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const l = dx * dx + dy * dy;
  const t = l ? Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / l)) : 0;
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

export function hitAnno(a: Anno, x: number, y: number, tol: number): boolean {
  switch (a.kind) {
    case "arrow":
    case "line":
      return segDist(x, y, a.x1, a.y1, a.x2, a.y2) <= tol + a.w / 2;
    case "pen": {
      const p = a.pts ?? [];
      for (let i = 0; i < p.length - 2; i += 2) if (segDist(x, y, p[i], p[i + 1], p[i + 2], p[i + 3]) <= tol + a.w / 2) return true;
      return false;
    }
    case "rect":
    case "ellipse": {
      const b = annoBounds(a);
      if (a.fill) return x >= b.x - tol && x <= b.x + b.w + tol && y >= b.y - tol && y <= b.y + b.h + tol;
      const inOuter = x >= b.x - tol && x <= b.x + b.w + tol && y >= b.y - tol && y <= b.y + b.h + tol;
      const inInner = x > b.x + tol + a.w && x < b.x + b.w - tol - a.w && y > b.y + tol + a.w && y < b.y + b.h - tol - a.w;
      return inOuter && !inInner;
    }
    default: {
      const b = annoBounds(a);
      return x >= b.x - tol && x <= b.x + b.w + tol && y >= b.y - tol && y <= b.y + b.h + tol;
    }
  }
}

export function moveAnno(a: Anno, dx: number, dy: number): Anno {
  return { ...a, x1: a.x1 + dx, y1: a.y1 + dy, x2: a.x2 + dx, y2: a.y2 + dy, pts: a.pts?.map((v, i) => v + (i % 2 ? dy : dx)) };
}

/**
 * Erase at (x, y) with radius r (image px). Pen strokes are cut: the points
 * under the eraser go and the stroke splits into the runs that remain. Any
 * other shape the eraser touches is removed whole. Returns the same array
 * when nothing changed, so callers can skip no-op history steps.
 */
export function eraseAt(annos: Anno[], x: number, y: number, r: number): Anno[] {
  let changed = false;
  const out: Anno[] = [];
  for (const a of annos) {
    if (a.kind === "pen" && a.pts && a.pts.length >= 4) {
      const p = a.pts;
      const R = r + a.w / 2;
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
        out.push(a);
        continue;
      }
      changed = true;
      runs.forEach((pts, k) => out.push({ ...a, id: k ? annoId() : a.id, pts, x1: pts[0], y1: pts[1], x2: pts[pts.length - 2], y2: pts[pts.length - 1] }));
      continue;
    }
    if (hitAnno(a, x, y, r)) {
      changed = true;
      continue;
    }
    out.push(a);
  }
  return changed ? out : annos;
}

/** Which kinds have two draggable endpoints. */
export const TWO_POINT: AnnoKind[] = ["arrow", "line", "rect", "ellipse", "highlight", "blur"];

export const ANNO_TOOLS: { kind: AnnoKind; label: string; key: string; icon: "arrow" | "line" | "rect" | "ellipse" | "highlight" | "text" | "blur" | "step" | "pen" }[] = [
  { kind: "arrow", label: "Arrow", key: "a", icon: "arrow" },
  { kind: "line", label: "Line", key: "l", icon: "line" },
  { kind: "rect", label: "Rectangle", key: "r", icon: "rect" },
  { kind: "ellipse", label: "Ellipse", key: "o", icon: "ellipse" },
  { kind: "highlight", label: "Highlight", key: "h", icon: "highlight" },
  { kind: "text", label: "Text", key: "t", icon: "text" },
  { kind: "blur", label: "Pixelate / redact", key: "b", icon: "blur" },
  { kind: "step", label: "Numbered step", key: "n", icon: "step" },
  { kind: "pen", label: "Pen", key: "p", icon: "pen" },
];
