/**
 * Blueprint diagrams: isometric, hand-built SVG explanations of four tools.
 * Every stroke uses pathLength=1 so CSS can "draw" it (stroke-dashoffset 1 → 0).
 */
const L = { pathLength: 1 } as const;

/** isometric page (parallelogram) at x,y with width w, depth d */
function Page({ x, y, w = 120, d = 70, fill = "#101214", k = 0 }: { x: number; y: number; w?: number; d?: number; fill?: string; k?: number }) {
  const p = `M${x} ${y} l${w * 0.866} ${w * 0.5} l${-d * 0.866} ${d * 0.5} l${-w * 0.866} ${-w * 0.5} z`;
  return (
    <g className="b-draw" style={{ ["--i" as string]: k }}>
      <path d={p} fill={fill} {...L} />
      {[0.25, 0.42, 0.59].map((t, j) => (
        <path key={j} d={`M${x - d * 0.866 * t + 14} ${y + d * 0.5 * t + 7} l${(w - 40) * 0.866} ${(w - 40) * 0.5}`} opacity=".5" {...L} />
      ))}
    </g>
  );
}
function Dim({ x1, y1, x2, y2, label, k = 0, lx, ly }: { x1: number; y1: number; x2: number; y2: number; label: string; k?: number; lx?: number; ly?: number }) {
  return (
    <g className="b-draw b-dim" style={{ ["--i" as string]: k }}>
      <path d={`M${x1} ${y1}L${x2} ${y2}`} {...L} />
      <path d={`M${x1 - 4} ${y1}h8M${x2 - 4} ${y2}h8`} {...L} />
      <text x={lx ?? (x1 + x2) / 2 + 8} y={ly ?? (y1 + y2) / 2 + 4} className="b-label">
        {label}
      </text>
    </g>
  );
}
function Arrow({ x, y, len = 70, k = 0 }: { x: number; y: number; len?: number; k?: number }) {
  return (
    <g className="b-draw b-amber" style={{ ["--i" as string]: k }}>
      <path d={`M${x} ${y}h${len}`} {...L} />
      <path d={`M${x + len - 9} ${y - 7}l9 7-9 7`} {...L} />
    </g>
  );
}
function Callout({ x, y, tx, ty, text, k = 0 }: { x: number; y: number; tx: number; ty: number; text: string; k?: number }) {
  return (
    <g className="b-draw b-call" style={{ ["--i" as string]: k }}>
      <circle cx={x} cy={y} r="3" />
      <path d={`M${x} ${y}L${tx} ${ty}h40`} {...L} />
      <text x={tx + 46} y={ty + 4} className="b-label b-label--amber">
        {text}
      </text>
    </g>
  );
}

export function CompressPdf() {
  return (
    <svg viewBox="0 0 760 360" className="b-svg" aria-label="Diagram: a 4.2 MB PDF stack compressed to 1.1 MB on your device">
      {[0, 1, 2, 3, 4, 5].map((j) => (
        <Page key={j} x={150} y={60 + j * 16} k={j} />
      ))}
      <Dim x1={40} y1={95} x2={40} y2={175} label="" k={6} />
      <text x={20} y={140} className="b-label" transform="rotate(-90 20 140)">4.2 MB</text>
      <Arrow x={320} y={170} len={90} k={7} />
      <text x={330} y={156} className="b-label">compress · on device</text>
      {[0, 1].map((j) => (
        <Page key={j} x={560} y={130 + j * 14} k={8 + j} fill="#16181a" />
      ))}
      <Dim x1={720} y1={160} x2={720} y2={196} label="1.1 MB" k={10} lx={728} ly={182} />
      <Callout x={560} y={130} tx={600} ty={60} text="−74% · 0 bytes uploaded" k={11} />
    </svg>
  );
}

export function PngToWebp() {
  const grid = (ox: number, oy: number, k: number, filled = false) => (
    <g className="b-draw" style={{ ["--i" as string]: k }}>
      {Array.from({ length: 6 }, (_x, r) =>
        Array.from({ length: 6 }, (_y, c) => {
          const x = ox + (c - r) * 15.6, y = oy + (c + r) * 9;
          const on = filled ? (r + c) % 3 === 0 : (r * 7 + c * 3) % 5 < 2;
          return <path key={`${r}${c}`} d={`M${x} ${y}l15.6 9l-15.6 9l-15.6 -9z`} fill={on ? (filled ? "#ffb020" : "#2a2e32") : "#101214"} {...L} />;
        }),
      )}
    </g>
  );
  return (
    <svg viewBox="0 0 760 360" className="b-svg" aria-label="Diagram: a PNG image becomes a smaller WebP image">
      {grid(170, 80, 0)}
      <text x={110} y={300} className="b-label">image.png · 2.4 MB</text>
      <Arrow x={320} y={170} len={90} k={3} />
      <text x={330} y={156} className="b-label">re-encode</text>
      {grid(560, 80, 4, true)}
      <text x={510} y={300} className="b-label b-label--amber">image.webp · 1.6 MB</text>
      <Callout x={560} y={80} tx={610} ty={40} text="transparency kept" k={6} />
    </svg>
  );
}

export function FormatJson() {
  const messy = ['{"user":{"id":7,', '"name":"Ana","tags":', '["a","b"]},"ok":true}'];
  const clean = ["{", '  "user": {', '    "id": 7,', '    "name": "Ana",', '    "tags": ["a", "b"]', "  },", '  "ok": true', "}"];
  return (
    <svg viewBox="0 0 760 360" className="b-svg" aria-label="Diagram: one-line JSON becomes neatly indented JSON">
      <g className="b-draw" style={{ ["--i" as string]: 0 }}>
        <rect x="40" y="110" width="250" height="110" rx="8" fill="#101214" {...L} />
      </g>
      {messy.map((l, k) => (
        <text key={k} x="58" y={146 + k * 22} className="b-code b-fade" style={{ ["--i" as string]: 1 + k }}>
          {l}
        </text>
      ))}
      <Arrow x={320} y={168} len={90} k={3} />
      <text x={330} y={154} className="b-label">parse · indent</text>
      <g className="b-draw" style={{ ["--i" as string]: 4 }}>
        <rect x="450" y="40" width="270" height="260" rx="8" fill="#101214" {...L} />
      </g>
      {clean.map((l, k) => (
        <text key={k} x="470" y={74 + k * 28} className="b-code b-fade" style={{ ["--i" as string]: 4 + k * 0.4 }}>
          {l}
        </text>
      ))}
      <g className="b-draw b-amber" style={{ ["--i" as string]: 7 }}>
        <path d="M474 84V264M494 112V176" opacity=".6" {...L} />
      </g>
      <Callout x={720} y={60} tx={690} ty={22} text="valid JSON ✓" k={8} />
    </svg>
  );
}

export function MergePdf() {
  return (
    <svg viewBox="0 0 760 360" className="b-svg" aria-label="Diagram: two PDFs merge into one">
      {[0, 1, 2].map((j) => (
        <Page key={`a${j}`} x={140} y={30 + j * 14} w={100} d={60} k={j} />
      ))}
      {[0, 1].map((j) => (
        <Page key={`b${j}`} x={140} y={210 + j * 14} w={100} d={60} k={2 + j} />
      ))}
      <g className="b-draw b-amber" style={{ ["--i" as string]: 5 }}>
        <path d="M290 90C360 90 360 170 420 170M290 270C360 270 360 170 420 170h20" {...L} />
        <path d="M431 163l9 7-9 7" {...L} />
      </g>
      {[0, 1, 2, 3, 4].map((j) => (
        <Page key={`m${j}`} x={580} y={100 + j * 14} k={6 + j * 0.5} fill="#16181a" />
      ))}
      <Dim x1={730} y1={130} x2={730} y2={206} label="5 pages" k={9} lx={738} ly={172} />
      <Callout x={580} y={100} tx={620} ty={44} text="order you choose" k={9.5} />
    </svg>
  );
}

export const DIAGRAMS = [
  { q: "compress pdf", id: "compress-pdf", C: CompressPdf },
  { q: "png to webp", id: "png-to-webp", C: PngToWebp },
  { q: "format json", id: "json-formatter", C: FormatJson },
  { q: "merge pdf", id: "merge-pdf", C: MergePdf },
];
