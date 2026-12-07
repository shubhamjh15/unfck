import type { SVGProps } from "react";

/**
 * UNFCK glyphs. Drawn by hand for this site on a 24px grid: 1.75 stroke,
 * round joins, 2px corner radii, and a soft duotone fill on the shape that
 * carries the meaning. No third-party icon set.
 */
type P = SVGProps<SVGSVGElement> & { size?: number };
const base = ({ size = 20, ...p }: P) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
  ...p,
});
/** duotone body: same shape as the outline, filled softly */
const tone = { fill: "currentColor", fillOpacity: 0.16, stroke: "none" } as const;

export const I = {
  search: (p: P) => (
    <svg {...base(p)}>
      <circle cx="10.5" cy="10.5" r="6.25" {...tone} />
      <circle cx="10.5" cy="10.5" r="6.25" />
      <path d="M15.25 15.25 20 20" />
    </svg>
  ),
  arrow: (p: P) => (
    <svg {...base(p)}>
      <path d="M4.5 12h14.5M13.5 6.5 19 12l-5.5 5.5" />
    </svg>
  ),
  arrowUpRight: (p: P) => (
    <svg {...base(p)}>
      <path d="M7 17 17 7M9.5 7H17v7.5" />
    </svg>
  ),
  arrowDown: (p: P) => (
    <svg {...base(p)}>
      <path d="M12 4.5V19M6.5 13.5 12 19l5.5-5.5" />
    </svg>
  ),
  close: (p: P) => (
    <svg {...base(p)}>
      <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
    </svg>
  ),
  copy: (p: P) => (
    <svg {...base(p)}>
      <rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2.5" {...tone} />
      <rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2.5" />
      <path d="M15.5 5.5V5a1.5 1.5 0 0 0-1.5-1.5H5.5A1.5 1.5 0 0 0 4 5v8.5A1.5 1.5 0 0 0 5.5 15h.5" />
    </svg>
  ),
  check: (p: P) => (
    <svg {...base(p)}>
      <path d="M5 12.5 9.75 17 19 7.5" />
    </svg>
  ),
  download: (p: P) => (
    <svg {...base(p)}>
      <path d="M4 15.5v2A2.5 2.5 0 0 0 6.5 20h11a2.5 2.5 0 0 0 2.5-2.5v-2" />
      <path d="M12 4v11M7.5 10.5 12 15l4.5-4.5" />
    </svg>
  ),
  upload: (p: P) => (
    <svg {...base(p)}>
      <path d="M4 15.5v2A2.5 2.5 0 0 0 6.5 20h11a2.5 2.5 0 0 0 2.5-2.5v-2" />
      <path d="M12 15V4M7.5 8.5 12 4l4.5 4.5" />
    </svg>
  ),
  plus: (p: P) => (
    <svg {...base(p)}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  ),
  reset: (p: P) => (
    <svg {...base(p)}>
      <path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9" />
      <path d="M4.5 4.5V9H9" />
    </svg>
  ),
  swap: (p: P) => (
    <svg {...base(p)}>
      <path d="M4.5 8h14M15 4.5 18.5 8 15 11.5M19.5 16h-14M9 12.5 5.5 16 9 19.5" />
    </svg>
  ),
  coffee: (p: P) => (
    <svg {...base(p)}>
      <path d="M4.5 9.5h11.5v4.25A5.25 5.25 0 0 1 10.75 19h-1A5.25 5.25 0 0 1 4.5 13.75z" {...tone} />
      <path d="M4.5 9.5h11.5v4.25A5.25 5.25 0 0 1 10.75 19h-1A5.25 5.25 0 0 1 4.5 13.75z" />
      <path d="M16 11h1.25a2.5 2.5 0 0 1 0 5H16M8.5 3.5c-.8.9-.8 2 0 3M12 3.5c-.8.9-.8 2 0 3" />
    </svg>
  ),
  shield: (p: P) => (
    <svg {...base(p)}>
      <path d="M12 3.25 19 6v5.5c0 4.4-2.9 7.8-7 9.25-4.1-1.45-7-4.85-7-9.25V6z" {...tone} />
      <path d="M12 3.25 19 6v5.5c0 4.4-2.9 7.8-7 9.25-4.1-1.45-7-4.85-7-9.25V6z" />
      <path d="m9 12 2.25 2.25L15.5 10" />
    </svg>
  ),
  device: (p: P) => (
    <svg {...base(p)}>
      <rect x="3" y="4.5" width="18" height="12" rx="2.5" {...tone} />
      <rect x="3" y="4.5" width="18" height="12" rx="2.5" />
      <path d="M8.5 20h7M12 16.5V20" />
    </svg>
  ),
  /** home: four tiles, the UNFCK mark */
  spark: (p: P) => (
    <svg {...base(p)}>
      <rect x="4" y="4" width="6.75" height="6.75" rx="2" {...tone} />
      <rect x="4" y="4" width="6.75" height="6.75" rx="2" />
      <rect x="13.25" y="4" width="6.75" height="6.75" rx="2" />
      <rect x="4" y="13.25" width="6.75" height="6.75" rx="2" />
      <rect x="13.25" y="13.25" width="6.75" height="6.75" rx="2" />
    </svg>
  ),
  menu: (p: P) => (
    <svg {...base(p)}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
      <path d="M9.5 4.5v15" />
      <path d="M3.5 4.5h6v15h-6z" {...tone} />
    </svg>
  ),
  file: (p: P) => (
    <svg {...base(p)}>
      <path d="M6.5 3.5h7l4.5 4.5v11A1.5 1.5 0 0 1 16.5 20.5h-10A1.5 1.5 0 0 1 5 19V5a1.5 1.5 0 0 1 1.5-1.5z" {...tone} />
      <path d="M6.5 3.5h7l4.5 4.5v11A1.5 1.5 0 0 1 16.5 20.5h-10A1.5 1.5 0 0 1 5 19V5a1.5 1.5 0 0 1 1.5-1.5z" />
      <path d="M13.5 3.5V8H18" />
    </svg>
  ),
  stop: (p: P) => (
    <svg {...base(p)}>
      <rect x="6.5" y="6.5" width="11" height="11" rx="2" fill="currentColor" />
    </svg>
  ),
  warn: (p: P) => (
    <svg {...base(p)}>
      <path d="M10.3 4.6a2 2 0 0 1 3.4 0l7 12.1a2 2 0 0 1-1.7 3H5a2 2 0 0 1-1.7-3z" {...tone} />
      <path d="M10.3 4.6a2 2 0 0 1 3.4 0l7 12.1a2 2 0 0 1-1.7 3H5a2 2 0 0 1-1.7-3z" />
      <path d="M12 9.5v4M12 16.6v.01" />
    </svg>
  ),
  grip: (p: P) => (
    <svg {...base(p)}>
      <path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01" strokeWidth={3} />
    </svg>
  ),
  up: (p: P) => (
    <svg {...base(p)}>
      <path d="m6.5 14.5 5.5-5.5 5.5 5.5" />
    </svg>
  ),
  down: (p: P) => (
    <svg {...base(p)}>
      <path d="m6.5 9.5 5.5 5.5 5.5-5.5" />
    </svg>
  ),
  star: (p: P & { on?: boolean }) => {
    const { on, ...rest } = p;
    return (
      <svg {...base(rest)}>
        <path d="m12 3.75 2.5 5.1 5.6.8-4.05 3.95.95 5.6L12 16.55 7 19.2l.95-5.6L3.9 9.65l5.6-.8z" fill={on ? "currentColor" : "currentColor"} fillOpacity={on ? 1 : 0.12} />
      </svg>
    );
  },
  heart: (p: P) => (
    <svg {...base(p)}>
      <path d="M12 19.5s-7.5-4.4-7.5-10A4.25 4.25 0 0 1 12 6.8a4.25 4.25 0 0 1 7.5 2.7c0 5.6-7.5 10-7.5 10z" {...tone} />
      <path d="M12 19.5s-7.5-4.4-7.5-10A4.25 4.25 0 0 1 12 6.8a4.25 4.25 0 0 1 7.5 2.7c0 5.6-7.5 10-7.5 10z" />
    </svg>
  ),
  clock: (p: P) => (
    <svg {...base(p)}>
      <circle cx="12" cy="12" r="8.25" {...tone} />
      <circle cx="12" cy="12" r="8.25" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  ),
  chevRight: (p: P) => (
    <svg {...base(p)}>
      <path d="m9.5 6.5 5.5 5.5-5.5 5.5" />
    </svg>
  ),
  play: (p: P) => (
    <svg {...base(p)}>
      <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" fill="currentColor" />
    </svg>
  ),
  pause: (p: P) => (
    <svg {...base(p)}>
      <rect x="6.5" y="5" width="3.75" height="14" rx="1.25" fill="currentColor" />
      <rect x="13.75" y="5" width="3.75" height="14" rx="1.25" fill="currentColor" />
    </svg>
  ),
  mail: (p: P) => (
    <svg {...base(p)}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" {...tone} />
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  ),
};

/** Category glyphs: each one a small diagram of what the category does. */
export const CAT_ICON: Record<string, (p: P) => React.ReactElement> = {
  pdf: (p) => (
    <svg {...base(p)}>
      <path d="M6.5 3.5h7l4.5 4.5v11A1.5 1.5 0 0 1 16.5 20.5h-10A1.5 1.5 0 0 1 5 19V5a1.5 1.5 0 0 1 1.5-1.5z" {...tone} />
      <path d="M6.5 3.5h7l4.5 4.5v11A1.5 1.5 0 0 1 16.5 20.5h-10A1.5 1.5 0 0 1 5 19V5a1.5 1.5 0 0 1 1.5-1.5z" />
      <path d="M13.5 3.5V8H18M8.5 12.5h7M8.5 16h4.5" />
    </svg>
  ),
  image: (p) => (
    <svg {...base(p)}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
      <path d="m3.5 16.5 4.75-4.75a1.5 1.5 0 0 1 2.1 0L14.5 16l1.75-1.75a1.5 1.5 0 0 1 2.1 0l2.15 2.15V17A2.5 2.5 0 0 1 18 19.5H6A2.5 2.5 0 0 1 3.5 17z" {...tone} />
      <circle cx="15.75" cy="9" r="1.5" />
    </svg>
  ),
  document: (p) => (
    <svg {...base(p)}>
      <rect x="5" y="3.5" width="14" height="17" rx="2" {...tone} />
      <rect x="5" y="3.5" width="14" height="17" rx="2" />
      <path d="M8.5 8h7M8.5 11.5h7M8.5 15h4" />
    </svg>
  ),
  audio: (p) => (
    <svg {...base(p)}>
      <path d="M3.5 12h1.5M7.5 8.5v7M11 5v14M14.5 8v8M18 10v4M20.5 12h.01" />
    </svg>
  ),
  video: (p) => (
    <svg {...base(p)}>
      <rect x="3" y="6" width="13" height="12" rx="2.5" {...tone} />
      <rect x="3" y="6" width="13" height="12" rx="2.5" />
      <path d="m16 10.25 4.1-2.45a.6.6 0 0 1 .9.5v7.4a.6.6 0 0 1-.9.5L16 13.75" />
    </svg>
  ),
  developer: (p) => (
    <svg {...base(p)}>
      <rect x="3" y="4.5" width="18" height="15" rx="2.5" {...tone} />
      <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
      <path d="m7.5 10 2.5 2.25-2.5 2.25M12.5 15h4" />
    </svg>
  ),
  text: (p) => (
    <svg {...base(p)}>
      <path d="M5 6.5V5h14v1.5M12 5v14M9.5 19h5" />
    </svg>
  ),
  data: (p) => (
    <svg {...base(p)}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
      <path d="M3.5 7A2.5 2.5 0 0 1 6 4.5h12A2.5 2.5 0 0 1 20.5 7v2.5h-17z" {...tone} />
      <path d="M3.5 9.5h17M3.5 14.5h17M9.5 9.5v10" />
    </svg>
  ),
  generators: (p) => (
    <svg {...base(p)}>
      <path d="m12 3.5 1.7 4.3 4.3 1.7-4.3 1.7L12 15.5l-1.7-4.3L6 9.5l4.3-1.7z" {...tone} />
      <path d="m12 3.5 1.7 4.3 4.3 1.7-4.3 1.7L12 15.5l-1.7-4.3L6 9.5l4.3-1.7z" />
      <path d="m18 15 .8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8zM5.5 16.5v3M4 18h3" />
    </svg>
  ),
  calculators: (p) => (
    <svg {...base(p)}>
      <rect x="5" y="3" width="14" height="18" rx="2.5" />
      <rect x="7.75" y="5.75" width="8.5" height="3.75" rx="1" {...tone} />
      <rect x="7.75" y="5.75" width="8.5" height="3.75" rx="1" />
      <path d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16.75h.01M12 16.75h.01M15.5 16.75h.01" strokeWidth={2.4} />
    </svg>
  ),
  units: (p) => (
    <svg {...base(p)}>
      <rect x="2.75" y="8" width="18.5" height="8" rx="2" {...tone} />
      <rect x="2.75" y="8" width="18.5" height="8" rx="2" />
      <path d="M7 8v3M10.5 8v4.5M14 8v3M17.5 8v4.5" />
    </svg>
  ),
  web: (p) => (
    <svg {...base(p)}>
      <circle cx="12" cy="12" r="8.5" {...tone} />
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.1 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.1-3.6-8.5S9.6 5.8 12 3.5z" />
    </svg>
  ),
  files: (p) => (
    <svg {...base(p)}>
      <path d="M3.5 7.5A2 2 0 0 1 5.5 5.5h3.6l2 2.25h7.4a2 2 0 0 1 2 2v7.75a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" {...tone} />
      <path d="M3.5 7.5A2 2 0 0 1 5.5 5.5h3.6l2 2.25h7.4a2 2 0 0 1 2 2v7.75a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" />
      <path d="M12 11v5M9.75 13.75 12 16l2.25-2.25" />
    </svg>
  ),
  security: (p) => (
    <svg {...base(p)}>
      <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" {...tone} />
      <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2" />
    </svg>
  ),
  color: (p) => (
    <svg {...base(p)}>
      <path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.3 0 1.9-.9 1.6-2-.3-1.3.5-2.5 1.9-2.5H18a2.5 2.5 0 0 0 2.5-2.5A8.5 8.5 0 0 0 12 3.5z" {...tone} />
      <path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.3 0 1.9-.9 1.6-2-.3-1.3.5-2.5 1.9-2.5H18a2.5 2.5 0 0 0 2.5-2.5A8.5 8.5 0 0 0 12 3.5z" />
      <path d="M7.75 12h.01M9.5 8h.01M14 7.25h.01M17 10h.01" strokeWidth={2.6} />
    </svg>
  ),
  datetime: (p) => (
    <svg {...base(p)}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 7.5A2.5 2.5 0 0 1 6 5h12a2.5 2.5 0 0 1 2.5 2.5V10h-17z" {...tone} />
      <path d="M3.5 10h17M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" />
    </svg>
  ),
  math: (p) => (
    <svg {...base(p)}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" {...tone} />
      <path d="M6.5 8h4M8.5 6v4M13.5 8h4M6.75 14.25l3.5 3.5M10.25 14.25l-3.5 3.5M13.5 15h4M13.5 17.5h4" />
    </svg>
  ),
  productivity: (p) => (
    <svg {...base(p)}>
      <rect x="4" y="4" width="16" height="16" rx="3" {...tone} />
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="m8.5 12.25 2.5 2.5 4.75-5" />
    </svg>
  ),
  device: (p) => (
    <svg {...base(p)}>
      <rect x="2.5" y="6" width="19" height="12" rx="2.5" {...tone} />
      <rect x="2.5" y="6" width="19" height="12" rx="2.5" />
      <path d="M6 9.75h.01M9 9.75h.01M12 9.75h.01M15 9.75h.01M18 9.75h.01M8.5 14h7" />
    </svg>
  ),
};
