/**
 * The Objects: six hand-built SVG desk objects. Each part that moves has a
 * class (o-*) so CSS can make the object do its job on hover/focus.
 * Palette: matte charcoal planes, bone edges, one signal-red accent.
 */
const TOP = "#2a2927", SIDE = "#1c1b1a", FRONT = "#151413", EDGE = "#3a3835", BONE = "#e9e4da", RED = "var(--red, #ff4632)";

export function Stapler() {
  return (
    <svg viewBox="0 0 240 200" className="o-svg" aria-hidden="true">
      <ellipse cx="120" cy="178" rx="96" ry="9" fill="#000" opacity=".5" />
      {/* paper */}
      <g className="o-paper">
        <path d="M58 150l84-30 60 22-84 30z" fill={BONE} />
        <path d="M54 146l84-30 60 22-84 30z" fill="#f6f2ea" />
        <path d="M80 148l50-18M88 154l50-18" stroke="#c9c2b4" strokeWidth="1.5" />
      </g>
      {/* base */}
      <path d="M40 150l120-44 46 16-120 44z" fill={TOP} />
      <path d="M86 166l120-44v10l-120 44z" fill={FRONT} />
      <path d="M40 150v10l46 16v-10z" fill={SIDE} />
      {/* arm (presses down) */}
      <g className="o-arm">
        <path d="M46 132l118-46 34 12c6 2 6 8 0 10l-116 44z" fill={RED} />
        <path d="M82 152l116-44v8l-116 44z" fill="#b8301f" />
        <path d="M46 132v8l36 20v-8z" fill="#c93a27" />
        <path d="M58 132l110-42" stroke="#ff7a68" strokeWidth="2" opacity=".6" />
      </g>
      <circle cx="160" cy="98" r="5" fill={EDGE} />
      <g className="o-staple">
        <path d="M118 140l14-5" stroke={BONE} strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function Scissors() {
  return (
    <svg viewBox="0 0 240 200" className="o-svg" aria-hidden="true">
      <ellipse cx="120" cy="178" rx="90" ry="9" fill="#000" opacity=".5" />
      <path d="M28 160l140-50 46 18-140 50z" fill="#f6f2ea" />
      <path className="o-cutline" d="M74 174l118-43" stroke="#bdb6a8" strokeWidth="1.6" strokeDasharray="5 5" />
      <g transform="translate(116 104)">
        <g className="o-blade-a">
          <path d="M0 0l78-30c4-1 6 3 3 5L4 6z" fill="#d9d4ca" />
          <circle cx="-26" cy="16" r="17" fill="none" stroke={RED} strokeWidth="9" />
          <path d="M0 0l-14 9" stroke={RED} strokeWidth="9" strokeLinecap="round" />
        </g>
        <g className="o-blade-b">
          <path d="M0 0l80 -8c4 0 5 4 1 6L2 7z" fill="#bfb9ae" />
          <circle cx="-30" cy="-12" r="17" fill="none" stroke={RED} strokeWidth="9" />
          <path d="M0 0l-15-6" stroke={RED} strokeWidth="9" strokeLinecap="round" />
        </g>
        <circle r="5" fill={EDGE} />
        <circle r="2" fill={BONE} />
      </g>
    </svg>
  );
}

export function Vise() {
  return (
    <svg viewBox="0 0 240 200" className="o-svg" aria-hidden="true">
      <ellipse cx="120" cy="180" rx="104" ry="9" fill="#000" opacity=".5" />
      <rect x="24" y="150" width="192" height="24" rx="4" fill={SIDE} />
      <rect x="24" y="146" width="192" height="8" rx="3" fill={TOP} />
      {/* fixed jaw */}
      <rect x="30" y="74" width="34" height="76" rx="4" fill={TOP} />
      <rect x="58" y="80" width="8" height="64" fill={EDGE} />
      {/* file being squeezed */}
      <g className="o-file">
        <rect x="70" y="84" width="96" height="60" rx="4" fill="#f6f2ea" />
        <rect x="80" y="94" width="30" height="10" rx="2" fill={RED} />
        <path d="M80 114h76M80 124h76M80 134h50" stroke="#c9c2b4" strokeWidth="2" />
      </g>
      {/* moving jaw + screw */}
      <g className="o-jaw">
        <rect x="168" y="80" width="8" height="64" fill={EDGE} />
        <rect x="174" y="74" width="34" height="76" rx="4" fill={TOP} />
        <rect x="206" y="104" width="30" height="12" rx="3" fill={EDGE} />
        <rect x="230" y="86" width="8" height="48" rx="4" fill={RED} />
      </g>
      <text className="o-mb" x="118" y="66" textAnchor="middle" fill={BONE} fontSize="13" fontFamily="var(--o-mono, monospace)">
        4.2 MB
      </text>
    </svg>
  );
}

export function Loupe() {
  const px = Array.from({ length: 64 }, (_x, k) => k);
  return (
    <svg viewBox="0 0 240 200" className="o-svg" aria-hidden="true">
      <ellipse cx="120" cy="180" rx="96" ry="9" fill="#000" opacity=".5" />
      <rect x="30" y="40" width="150" height="120" rx="6" fill="#1d2a2f" />
      <path d="M30 140l40-40 30 30 22-22 58 52v6H30z" fill="#2f4a52" />
      <circle cx="140" cy="72" r="13" fill={RED} />
      <defs>
        <clipPath id="o-lens">
          <circle cx="0" cy="0" r="38" />
        </clipPath>
      </defs>
      <g className="o-loupe">
        <g clipPath="url(#o-lens)">
          <rect x="-40" y="-40" width="80" height="80" fill="#2f4a52" />
          {px.map((k) => (
            <rect key={k} x={-40 + (k % 8) * 10} y={-40 + Math.floor(k / 8) * 10} width="9.4" height="9.4" fill={(k * 7) % 5 < 2 ? RED : (k * 3) % 4 === 0 ? "#3d606a" : "#24383e"} />
          ))}
        </g>
        <circle r="38" fill="none" stroke={BONE} strokeWidth="6" />
        <path d="M27 27l34 34" stroke={BONE} strokeWidth="12" strokeLinecap="round" />
        <path d="M27 27l34 34" stroke={EDGE} strokeWidth="5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function Cassette() {
  return (
    <svg viewBox="0 0 240 200" className="o-svg" aria-hidden="true">
      <ellipse cx="120" cy="178" rx="100" ry="9" fill="#000" opacity=".5" />
      <rect x="22" y="44" width="196" height="124" rx="10" fill={TOP} />
      <rect x="22" y="160" width="196" height="8" rx="4" fill={SIDE} />
      <rect x="38" y="56" width="164" height="38" rx="4" fill="#f6f2ea" />
      <rect x="38" y="56" width="164" height="10" fill={RED} />
      <path d="M50 80h80M50 88h50" stroke="#9e9686" strokeWidth="2" />
      <rect x="54" y="102" width="132" height="44" rx="22" fill={FRONT} />
      {[86, 154].map((cx, k) => (
        <g key={k} className="o-reel" style={{ transformOrigin: `${cx}px 124px` }}>
          <circle cx={cx} cy="124" r="17" fill={BONE} />
          <circle cx={cx} cy="124" r="6" fill={FRONT} />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <rect key={a} x={cx - 1.5} y="108" width="3" height="7" fill={FRONT} transform={`rotate(${a} ${cx} 124)`} />
          ))}
        </g>
      ))}
      <path d="M104 124h32" stroke="#5a4a3a" strokeWidth="6" />
      <path d="M70 156l-8 12M170 156l8 12" stroke={SIDE} strokeWidth="4" />
    </svg>
  );
}

export function KeyCap() {
  return (
    <svg viewBox="0 0 240 200" className="o-svg" aria-hidden="true">
      <ellipse cx="120" cy="180" rx="84" ry="10" fill="#000" opacity=".5" />
      <path d="M44 150l76-34 76 34-76 34z" fill={FRONT} />
      <g className="o-key">
        <path d="M120 50l72 32v40l-72 32-72-32V82z" fill={SIDE} />
        <path d="M120 50l72 32-72 32-72-32z" fill={TOP} />
        <path d="M120 58l60 27-60 27-60-27z" fill="#33312e" />
        <g transform="translate(120 85) matrix(0.866 0.5 -0.866 0.5 0 0)">
          <text x="0" y="0" textAnchor="middle" dominantBaseline="central" fill={RED} fontSize="30" fontWeight="700" fontFamily="var(--o-mono, monospace)">{"{ }"}</text>
        </g>
        <path d="M48 82v40l72 32v-40z" fill="#161514" />
      </g>
    </svg>
  );
}

export const SHELF = [
  { id: "merge-pdf", label: "Merge PDF", C: Stapler, verb: "staple" },
  { id: "split-pdf", label: "Split PDF", C: Scissors, verb: "snip" },
  { id: "compress-pdf", label: "Compress", C: Vise, verb: "squeeze" },
  { id: "image-resizer", label: "Images", C: Loupe, verb: "inspect" },
  { id: "audio-converter", label: "Audio", C: Cassette, verb: "play" },
  { id: "json-formatter", label: "Code", C: KeyCap, verb: "press" },
];
