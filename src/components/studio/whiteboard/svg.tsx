/**
 * Whiteboard elements as SVG: shared by the Whiteboard studio (on screen and export) and the
 * unfck-tools package, which renders a board from JSON.
 */
export type Kind = "path" | "hl" | "rect" | "ellipse" | "line" | "arrow" | "text" | "note" | "image";
export interface El {
  id: string;
  k: Kind;
  x: number;
  y: number;
  w: number;
  h: number;
  pts?: number[];
  stroke: string;
  fill: string | null;
  sw: number;
  text?: string;
  fs?: number;
  src?: string;
}

export const NOTES = ["#fff3a3", "#ffd6e0", "#cdeffd", "#d7f8d0", "#e9ddff", "#ffe2c4"];

export function bounds(e: El) {
  if (e.pts?.length) {
    const xs = e.pts.filter((_, i) => i % 2 === 0),
      ys = e.pts.filter((_, i) => i % 2 === 1);
    const x = Math.min(...xs),
      y = Math.min(...ys);
    return { x: x - e.sw, y: y - e.sw, w: Math.max(...xs) - x + e.sw * 2, h: Math.max(...ys) - y + e.sw * 2 };
  }
  if (e.k === "line" || e.k === "arrow") return { x: Math.min(e.x, e.x + e.w) - e.sw, y: Math.min(e.y, e.y + e.h) - e.sw, w: Math.abs(e.w) + e.sw * 2, h: Math.abs(e.h) + e.sw * 2 };
  return { x: e.x, y: e.y, w: e.w, h: e.h };
}
export function smooth(p: number[]) {
  if (p.length < 4) return "";
  let d = `M${p[0]},${p[1]}`;
  for (let i = 2; i < p.length - 2; i += 2) d += ` Q${p[i]},${p[i + 1]} ${(p[i] + p[i + 2]) / 2},${(p[i + 1] + p[i + 3]) / 2}`;
  return d + ` L${p[p.length - 2]},${p[p.length - 1]}`;
}
export const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** One element as SVG markup (used for both on-screen and export). */
export function ElSvg({ e, font }: { e: El; font: string }) {
  const common = { "data-id": e.id };
  switch (e.k) {
    case "path":
    case "hl":
      return <path {...common} d={smooth(e.pts ?? [])} stroke={e.stroke} strokeWidth={e.sw} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={e.k === "hl" ? 0.38 : 1} />;
    case "rect":
      return <rect {...common} x={e.x} y={e.y} width={e.w} height={e.h} rx={Math.min(10, e.w / 6, e.h / 6)} stroke={e.stroke} strokeWidth={e.sw} fill={e.fill ?? "transparent"} />;
    case "ellipse":
      return <ellipse {...common} cx={e.x + e.w / 2} cy={e.y + e.h / 2} rx={e.w / 2} ry={e.h / 2} stroke={e.stroke} strokeWidth={e.sw} fill={e.fill ?? "transparent"} />;
    case "line":
    case "arrow": {
      const x2 = e.x + e.w,
        y2 = e.y + e.h;
      const a = Math.atan2(e.h, e.w);
      const hl = Math.max(12, e.sw * 4);
      return (
        <g {...common}>
          <line x1={e.x} y1={e.y} x2={x2} y2={y2} stroke={e.stroke} strokeWidth={e.sw} strokeLinecap="round" />
          {e.k === "arrow" && <path d={`M${x2 - Math.cos(a - 0.45) * hl},${y2 - Math.sin(a - 0.45) * hl} L${x2},${y2} L${x2 - Math.cos(a + 0.45) * hl},${y2 - Math.sin(a + 0.45) * hl}`} stroke={e.stroke} strokeWidth={e.sw} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
          <line x1={e.x} y1={e.y} x2={x2} y2={y2} stroke="transparent" strokeWidth={Math.max(16, e.sw + 12)} />
        </g>
      );
    }
    case "note":
      return (
        <g {...common}>
          <rect x={e.x + 3} y={e.y + 5} width={e.w} height={e.h} rx={6} fill="rgba(0,0,0,.18)" />
          <rect x={e.x} y={e.y} width={e.w} height={e.h} rx={6} fill={e.fill ?? NOTES[0]} />
          <TextBlock e={e} font={font} color="#1d1b16" pad={14} />
        </g>
      );
    case "text":
      return (
        <g {...common}>
          <rect x={e.x} y={e.y} width={e.w} height={e.h} fill="transparent" />
          <TextBlock e={e} font={font} color={e.stroke} pad={0} />
        </g>
      );
    case "image":
      return <image {...common} href={e.src} x={e.x} y={e.y} width={e.w} height={e.h} preserveAspectRatio="none" />;
  }
}

/** Wrapped text in SVG (word wrap measured with a canvas). */
let mctx: CanvasRenderingContext2D | null = null;
export function wrapLines(text: string, maxW: number, fs: number, font: string) {
  mctx ??= document.createElement("canvas").getContext("2d")!;
  mctx.font = `600 ${fs}px ${font}`;
  const out: string[] = [];
  for (const para of text.split("\n")) {
    let line = "";
    for (const w of para.split(" ")) {
      const t = line ? `${line} ${w}` : w;
      if (mctx.measureText(t).width > maxW && line) {
        out.push(line);
        line = w;
      } else line = t;
    }
    out.push(line);
  }
  return out;
}
export function TextBlock({ e, font, color, pad }: { e: El; font: string; color: string; pad: number }) {
  const fs = e.fs ?? 22;
  const lines = typeof document === "undefined" ? [e.text ?? ""] : wrapLines(e.text ?? "", Math.max(20, e.w - pad * 2), fs, font);
  return (
    <text x={e.x + pad} y={e.y + pad + fs} fontFamily={font} fontSize={fs} fontWeight={600} fill={color}>
      {lines.map((l, i) => (
        <tspan key={i} x={e.x + pad} dy={i ? fs * 1.25 : 0}>
          {l || " "}
        </tspan>
      ))}
    </text>
  );
}
