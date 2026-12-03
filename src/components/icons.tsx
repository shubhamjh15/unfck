import type { SVGProps } from "react";

/**
 * UNFCK glyph set. Drawn on a 24px grid with a single 1.6 stroke, square caps,
 * so every icon has the same weight. No third-party icon font.
 */
type P = SVGProps<SVGSVGElement> & { size?: number };
const base = ({ size = 20, ...p }: P) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "square" as const,
  strokeLinejoin: "miter" as const,
  "aria-hidden": true,
  focusable: false,
  ...p,
});

export const I = {
  search: (p: P) => (
    <svg {...base(p)}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5L20 20" />
    </svg>
  ),
  arrow: (p: P) => (
    <svg {...base(p)}>
      <path d="M5 12h13M13 7l5 5-5 5" />
    </svg>
  ),
  arrowUpRight: (p: P) => (
    <svg {...base(p)}>
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  ),
  arrowDown: (p: P) => (
    <svg {...base(p)}>
      <path d="M12 4v15M7 14l5 5 5-5" />
    </svg>
  ),
  close: (p: P) => (
    <svg {...base(p)}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  ),
  copy: (p: P) => (
    <svg {...base(p)}>
      <rect x="8" y="8" width="12" height="12" />
      <path d="M16 8V4H4v12h4" />
    </svg>
  ),
  check: (p: P) => (
    <svg {...base(p)}>
      <path d="M4.5 12.5l5 5L20 7" />
    </svg>
  ),
  download: (p: P) => (
    <svg {...base(p)}>
      <path d="M12 3v12M7 10l5 5 5-5M4 20h16" />
    </svg>
  ),
  upload: (p: P) => (
    <svg {...base(p)}>
      <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
    </svg>
  ),
  plus: (p: P) => (
    <svg {...base(p)}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  ),
  reset: (p: P) => (
    <svg {...base(p)}>
      <path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" />
    </svg>
  ),
  swap: (p: P) => (
    <svg {...base(p)}>
      <path d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4" />
    </svg>
  ),
  coffee: (p: P) => (
    <svg {...base(p)}>
      <path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9zM17 11h1.5a2.5 2.5 0 0 1 0 5H16.5M8 3.5c0 1.5-1 1.5-1 3M12 3.5c0 1.5-1 1.5-1 3" />
    </svg>
  ),
  shield: (p: P) => (
    <svg {...base(p)}>
      <path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6l8-3z" />
      <path d="M8.5 12l2.5 2.5 4.5-5" />
    </svg>
  ),
  device: (p: P) => (
    <svg {...base(p)}>
      <rect x="3" y="4" width="18" height="12" />
      <path d="M8 20h8M12 16v4" />
    </svg>
  ),
  spark: (p: P) => (
    <svg {...base(p)}>
      <path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3" />
    </svg>
  ),
  menu: (p: P) => (
    <svg {...base(p)}>
      <path d="M4 7h16M4 12h16M4 17h10" />
    </svg>
  ),
  file: (p: P) => (
    <svg {...base(p)}>
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M14 3v4h4" />
    </svg>
  ),
  stop: (p: P) => (
    <svg {...base(p)}>
      <rect x="6" y="6" width="12" height="12" />
    </svg>
  ),
  warn: (p: P) => (
    <svg {...base(p)}>
      <path d="M12 4l9 16H3z" />
      <path d="M12 10v4M12 17v.5" />
    </svg>
  ),
  grip: (p: P) => (
    <svg {...base(p)}>
      <path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01" strokeWidth={3} strokeLinecap="round" />
    </svg>
  ),
  up: (p: P) => (
    <svg {...base(p)}>
      <path d="M6 15l6-6 6 6" />
    </svg>
  ),
  down: (p: P) => (
    <svg {...base(p)}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  ),
};

/** Category glyphs: each one a tiny diagram of what the category does. */
export const CAT_ICON: Record<string, (p: P) => React.ReactElement> = {
  pdf: (p) => (
    <svg {...base(p)}>
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M9 12h6M9 15.5h6M9 8.5h3" />
    </svg>
  ),
  image: (p) => (
    <svg {...base(p)}>
      <rect x="3" y="5" width="18" height="14" />
      <path d="M3 16l5-5 4 4 3-3 6 6" />
      <circle cx="16" cy="9" r="1.4" />
    </svg>
  ),
  document: (p) => (
    <svg {...base(p)}>
      <path d="M5 4h14v16H5z" />
      <path d="M8 8h8M8 11.5h8M8 15h5" />
    </svg>
  ),
  audio: (p) => (
    <svg {...base(p)}>
      <path d="M3 12h2M7 8v8M11 5v14M15 9v6M19 7v10M21 12h0" />
    </svg>
  ),
  video: (p) => (
    <svg {...base(p)}>
      <rect x="3" y="6" width="13" height="12" />
      <path d="M16 10l5-3v10l-5-3" />
    </svg>
  ),
  developer: (p) => (
    <svg {...base(p)}>
      <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
    </svg>
  ),
  text: (p) => (
    <svg {...base(p)}>
      <path d="M4 6V4h16v2M12 4v16M9 20h6" />
    </svg>
  ),
  data: (p) => (
    <svg {...base(p)}>
      <rect x="3" y="4" width="18" height="16" />
      <path d="M3 9.5h18M3 15h18M9 4v16" />
    </svg>
  ),
  generators: (p) => (
    <svg {...base(p)}>
      <rect x="4" y="4" width="6" height="6" />
      <rect x="14" y="4" width="6" height="6" />
      <rect x="4" y="14" width="6" height="6" />
      <path d="M14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2" />
    </svg>
  ),
  calculators: (p) => (
    <svg {...base(p)}>
      <rect x="5" y="3" width="14" height="18" />
      <path d="M8 7h8M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01" />
    </svg>
  ),
  units: (p) => (
    <svg {...base(p)}>
      <path d="M3 9h18v6H3z" />
      <path d="M7 9v3M11 9v4M15 9v3M19 9v4" />
    </svg>
  ),
  web: (p) => (
    <svg {...base(p)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
    </svg>
  ),
  files: (p) => (
    <svg {...base(p)}>
      <path d="M3 6h7l2 2h9v12H3z" />
      <path d="M12 11v6M9.5 14.5L12 17l2.5-2.5" />
    </svg>
  ),
  security: (p) => (
    <svg {...base(p)}>
      <rect x="5" y="10" width="14" height="10" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v2" />
    </svg>
  ),
  color: (p) => (
    <svg {...base(p)}>
      <circle cx="9" cy="10" r="5" />
      <circle cx="15" cy="10" r="5" />
      <circle cx="12" cy="15" r="5" />
    </svg>
  ),
  datetime: (p) => (
    <svg {...base(p)}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  ),
  math: (p) => (
    <svg {...base(p)}>
      <path d="M5 7h5M7.5 4.5v5M14 7h5M5 17l4-4M9 17l-4-4M14 15h5M14 18h5" />
    </svg>
  ),
  productivity: (p) => (
    <svg {...base(p)}>
      <path d="M5 5h14v14H5z" />
      <path d="M8.5 12l2.5 2.5L16 9" />
    </svg>
  ),
  device: (p) => (
    <svg {...base(p)}>
      <path d="M3 5h18v11H3zM8 20h8M12 16v4" />
      <path d="M7 9h2M11 9h2M15 9h2M8 12h8" />
    </svg>
  ),
};
