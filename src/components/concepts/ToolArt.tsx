import type { SVGProps } from "react";

/**
 * UNFCK tool art: 18 hand-built illustrations on a 120 grid.
 * Stroke = currentColor, accent = var(--art-accent), fill = var(--art-fill).
 * Parts carry class names (a-*) so each concept can animate them its own way.
 */
type P = SVGProps<SVGSVGElement> & { size?: number };
const svg = ({ size = 120, ...p }: P) => ({ width: size, height: size, viewBox: "0 0 120 120", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true, focusable: false, ...p });
const A = "var(--art-accent, #d4ff3a)";
const F = "var(--art-fill, transparent)";

// deterministic QR-like pattern (finder squares + data modules)
const QR_MODS = (() => {
  const out: [number, number][] = [];
  let s = 7;
  for (let y = 0; y < 13; y++) for (let x = 0; x < 13; x++) {
    const finder = (x < 4 && y < 4) || (x > 8 && y < 4) || (x < 4 && y > 8);
    if (finder) continue;
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    if (s % 5 < 2) out.push([x, y]);
  }
  return out;
})();

export const ART: Record<string, (p: P) => React.ReactElement> = {
  pdf: (p) => (
    <svg {...svg(p)}>
      <g className="a-back">
        <path d="M30 22h40l14 14v62H30z" fill={F} opacity=".55" />
      </g>
      <g className="a-front">
        <path d="M38 30h38l14 14v62H38z" fill={F} />
        <path d="M76 30v14h14" />
        <path d="M48 58h32M48 66h32M48 74h24M48 82h28" opacity=".7" />
        <rect x="47" y="40" width="20" height="9" rx="1.5" fill={A} stroke="none" />
        <text x="57" y="47.2" textAnchor="middle" fontSize="6.4" fontWeight="800" fill="#0b0b0b" stroke="none" fontFamily="sans-serif">PDF</text>
      </g>
      <path className="a-clip" d="M64 24v-6a5 5 0 0 1 10 0v22a3 3 0 0 1-6 0V22" stroke={A} strokeWidth="2" />
    </svg>
  ),
  image: (p) => (
    <svg {...svg(p)}>
      <rect x="22" y="28" width="76" height="60" rx="3" fill={F} />
      <path className="a-hill" d="M22 78l22-22 16 16 10-10 28 26" />
      <circle className="a-sun" cx="78" cy="46" r="7" fill={A} stroke="none" />
      <g className="a-crop" stroke={A} strokeWidth="2.2">
        <path d="M14 36V20h16M106 36V20H90M14 80v16h16M106 80v16H90" />
      </g>
    </svg>
  ),
  document: (p) => (
    <svg {...svg(p)}>
      <rect x="30" y="16" width="60" height="88" rx="3" fill={F} />
      <rect x="40" y="28" width="32" height="7" rx="1" fill={A} stroke="none" />
      <path className="a-lines" d="M40 46h40M40 54h40M40 62h32M40 74h40M40 82h36M40 90h22" opacity=".75" />
      <path className="a-caret" d="M64 88v8" stroke={A} strokeWidth="2.2" />
    </svg>
  ),
  audio: (p) => (
    <svg {...svg(p)}>
      <g className="a-wave" strokeWidth="3.2">
        {[18, 30, 22, 44, 60, 38, 70, 52, 30, 46, 24, 36, 16].map((h, k) => (
          <path key={k} d={`M${18 + k * 7} ${60 - h / 2}v${h}`} />
        ))}
      </g>
      <path className="a-head" d="M64 18v84" stroke={A} strokeWidth="2" />
      <circle className="a-head" cx="64" cy="18" r="4" fill={A} stroke="none" />
    </svg>
  ),
  video: (p) => (
    <svg {...svg(p)}>
      <rect x="16" y="30" width="88" height="60" rx="4" fill={F} />
      <g className="a-perf" opacity=".7">
        {[0, 1, 2, 3, 4, 5, 6].map((k) => (
          <rect key={k} x={22 + k * 12} y="34" width="6" height="5" rx="1" />
        ))}
        {[0, 1, 2, 3, 4, 5, 6].map((k) => (
          <rect key={`b${k}`} x={22 + k * 12} y="81" width="6" height="5" rx="1" />
        ))}
      </g>
      <path className="a-play" d="M52 49l20 11-20 11z" fill={A} stroke="none" />
    </svg>
  ),
  developer: (p) => (
    <svg {...svg(p)}>
      <rect x="14" y="24" width="92" height="72" rx="5" fill={F} />
      <path d="M14 36h92" />
      <circle cx="22" cy="30" r="1.6" fill="currentColor" />
      <circle cx="28" cy="30" r="1.6" fill="currentColor" />
      <circle cx="34" cy="30" r="1.6" fill="currentColor" />
      <path className="a-code" d="M26 50l8 6-8 6M42 62h18" stroke={A} strokeWidth="2.2" />
      <path d="M26 74h44M26 82h30" opacity=".55" />
      <path className="a-cursor" d="M62 59v8" stroke={A} strokeWidth="2.4" />
    </svg>
  ),
  text: (p) => (
    <svg {...svg(p)}>
      <path className="a-glyph" d="M22 88l20-56h4l20 56M30 68h28" strokeWidth="2.4" />
      <path className="a-glyph2" d="M86 62c-10 0-14 6-14 13s4 13 13 13c6 0 9-3 11-6M98 60v28" strokeWidth="2.4" />
      <path d="M16 96h88" opacity=".4" />
      <path className="a-cursor" d="M106 54v40" stroke={A} strokeWidth="2.4" />
    </svg>
  ),
  data: (p) => (
    <svg {...svg(p)}>
      <rect x="16" y="22" width="88" height="76" rx="3" fill={F} />
      <rect className="a-col" x="50" y="22" width="18" height="76" fill={A} opacity=".9" stroke="none" />
      <path d="M16 38h88M16 54h88M16 70h88M16 86h88M34 22v76M50 22v76M68 22v76M86 22v76" opacity=".6" />
      <rect x="16" y="22" width="88" height="76" rx="3" />
    </svg>
  ),
  generators: (p) => (
    <svg {...svg(p)}>
      <g transform="translate(21 21)">
        {[[0, 0], [9 * 6, 0], [0, 9 * 6]].map(([x, y], k) => (
          <g key={k}>
            <rect x={x} y={y} width="24" height="24" rx="2" strokeWidth="3" />
            <rect x={x + 7} y={y + 7} width="10" height="10" fill={A} stroke="none" />
          </g>
        ))}
        <g className="a-mods" fill="currentColor" stroke="none">
          {QR_MODS.map(([x, y], k) => (
            <rect key={k} x={x * 6} y={y * 6} width="5" height="5" />
          ))}
        </g>
      </g>
    </svg>
  ),
  calculators: (p) => (
    <svg {...svg(p)}>
      <rect x="30" y="14" width="60" height="92" rx="6" fill={F} />
      <rect x="38" y="22" width="44" height="18" rx="2" />
      <text className="a-num" x="78" y="35.5" textAnchor="end" fontSize="11" fontWeight="700" fill={A} stroke="none" fontFamily="monospace">42%</text>
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={38 + c * 11.5} y={48 + r * 13} width="8.5" height="9" rx="1.5" fill={r === 2 && c === 3 ? A : "none"} stroke={r === 2 && c === 3 ? "none" : "currentColor"} />))}
      <rect x="38" y="88" width="44" height="9" rx="1.5" opacity=".6" />
    </svg>
  ),
  units: (p) => (
    <svg {...svg(p)}>
      <g className="a-ruler" transform="rotate(-30 60 60)">
        <rect x="8" y="48" width="104" height="26" rx="2" fill={F} />
        {Array.from({ length: 21 }, (_x, k) => (
          <path key={k} d={`M${14 + k * 4.6} 48v${k % 5 === 0 ? 12 : k % 5 === 2 ? 5 : 7}`} />
        ))}
        <circle cx="96" cy="64" r="4" fill={A} stroke="none" />
      </g>
    </svg>
  ),
  web: (p) => (
    <svg {...svg(p)}>
      <rect x="12" y="20" width="96" height="78" rx="5" fill={F} />
      <path d="M12 34h96" />
      <rect x="40" y="24.5" width="52" height="6" rx="3" opacity=".6" />
      <g className="a-globe">
        <circle cx="60" cy="66" r="20" />
        <path d="M40 66h40M60 46c8 8 8 32 0 40M60 46c-8 8-8 32 0 40" />
      </g>
      <circle cx="60" cy="66" r="20" stroke={A} strokeWidth="2.2" strokeDasharray="12 114" className="a-orbit" />
    </svg>
  ),
  files: (p) => (
    <svg {...svg(p)}>
      <path d="M14 34h32l8 8h52v54H14z" fill={F} />
      <g className="a-zip">
        <path d="M60 42v54" strokeDasharray="3 3" opacity=".8" />
        <rect x="55" y="60" width="10" height="16" rx="2" fill={A} stroke="none" />
        <path d="M58 70h4" stroke="#0b0b0b" />
      </g>
    </svg>
  ),
  security: (p) => (
    <svg {...svg(p)}>
      <path className="a-shackle" d="M40 54V40a20 20 0 0 1 40 0v14" strokeWidth="3" />
      <rect x="28" y="54" width="64" height="50" rx="6" fill={F} />
      <circle cx="60" cy="74" r="6" fill={A} stroke="none" />
      <path d="M60 78v12" stroke={A} strokeWidth="3" />
      <path className="a-hash" d="M18 22h10M22 18v10M98 98h10M102 94v10" opacity=".5" />
    </svg>
  ),
  color: (p) => (
    <svg {...svg(p)}>
      <circle cx="46" cy="48" r="24" fill={F} />
      <circle cx="74" cy="48" r="24" />
      <circle className="a-dot" cx="60" cy="72" r="24" fill={A} opacity=".9" stroke="none" />
      <path className="a-drop" d="M92 92l14-14 4 4-14 14-6 2z" fill={F} />
    </svg>
  ),
  datetime: (p) => (
    <svg {...svg(p)}>
      <circle cx="60" cy="60" r="42" fill={F} />
      {Array.from({ length: 12 }, (_x, k) => {
        const a = (k * Math.PI) / 6;
        return <path key={k} d={`M${60 + Math.sin(a) * 36} ${60 - Math.cos(a) * 36}L${60 + Math.sin(a) * (k % 3 ? 33 : 30)} ${60 - Math.cos(a) * (k % 3 ? 33 : 30)}`} />;
      })}
      <path className="a-hour" d="M60 60V38" strokeWidth="3" />
      <path className="a-min" d="M60 60l18 12" stroke={A} strokeWidth="2.4" />
      <circle cx="60" cy="60" r="3" fill={A} stroke="none" />
    </svg>
  ),
  math: (p) => (
    <svg {...svg(p)}>
      <path d="M16 100h90M20 104V18" opacity=".55" />
      <path className="a-curve" d="M20 92c16 0 22-60 40-60s22 44 44 44" stroke={A} strokeWidth="2.4" />
      <path d="M62 54h26M75 41v26" opacity=".0" />
      <text x="88" y="34" fontSize="22" fontWeight="700" fill="currentColor" stroke="none" fontFamily="serif">Σ</text>
    </svg>
  ),
  productivity: (p) => (
    <svg {...svg(p)}>
      <rect x="22" y="16" width="62" height="88" rx="4" fill={F} />
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <rect x="32" y={32 + k * 20} width="10" height="10" rx="2" />
          <path d={`M50 ${37 + k * 20}h24`} opacity=".7" />
        </g>
      ))}
      <path className="a-check" d="M33 37l3 3 6-7" stroke={A} strokeWidth="2.4" />
      <circle cx="88" cy="88" r="16" fill="#0b0b0b" />
      <path d="M88 80v8l5 4" stroke={A} strokeWidth="2" />
    </svg>
  ),
};

export function ToolArt({ name, ...p }: P & { name: string }) {
  const C = ART[name] ?? ART.pdf;
  return <C {...p} />;
}
