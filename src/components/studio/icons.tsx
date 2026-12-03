/* Studio icon set: 24px grid, 1.6 stroke, square caps (matches the site set). */
type P = { size?: number };
const s = (size = 18) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
});
export const SI = {
  select: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M5 3l14 8-6 1.5L10 19 5 3z" />
    </svg>
  ),
  hand: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M8 13V5.5a1.5 1.5 0 013 0V11m0-1.5v-6a1.5 1.5 0 013 0V11m0-4.5a1.5 1.5 0 013 0V13m0-3.5a1.5 1.5 0 013 0V15a6 6 0 01-6 6h-1.5a6 6 0 01-4.9-2.6L4.3 14a1.6 1.6 0 012.6-1.8L8 13.5" />
    </svg>
  ),
  arrow: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M5 19L19 5M10 5h9v9" />
    </svg>
  ),
  line: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M5 19L19 5" />
    </svg>
  ),
  rect: ({ size }: P) => (
    <svg {...s(size)}>
      <rect x="4" y="6" width="16" height="12" rx="1.5" />
    </svg>
  ),
  ellipse: ({ size }: P) => (
    <svg {...s(size)}>
      <ellipse cx="12" cy="12" rx="8.5" ry="6.5" />
    </svg>
  ),
  text: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M5 6V4h14v2M12 4v16M9 20h6" />
    </svg>
  ),
  highlight: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M9 15l-4 4h6l1.5-1.5M9 15l7.5-7.5 3 3L12 18M9 15l3 3M14 5l5 5" />
    </svg>
  ),
  blur: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M4 4h4v4H4zM12 4h4v4h-4zM8 8h4v4H8zM16 8h4v4h-4zM4 12h4v4H4zM12 12h4v4h-4zM8 16h4v4H8zM16 16h4v4h-4z" />
    </svg>
  ),
  step: ({ size }: P) => (
    <svg {...s(size)}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M10.5 9.5L12.5 8v8" />
    </svg>
  ),
  pen: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M4 20l1-4L16 5l3 3L8 19l-4 1zM14 7l3 3" />
    </svg>
  ),
  crop: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M6 2v16h16M2 6h16v16" />
    </svg>
  ),
  eraser: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M8 20h12M5.5 15.5l9-9 4 4-9 9H8l-2.5-2.5a1 1 0 010-1.5z" />
    </svg>
  ),
  brush: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M14 4l6 6-8 8-6-6 8-8zM6 12l-2 6 2 2 6-2" />
    </svg>
  ),
  picker: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M15 4l5 5-2 2-5-5 2-2zM13 6l-8 8-1 6 6-1 8-8" />
    </svg>
  ),
  undo: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M9 14L4 9l5-5M4 9h10a6 6 0 010 12h-3" />
    </svg>
  ),
  redo: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M15 14l5-5-5-5M20 9H10a6 6 0 000 12h3" />
    </svg>
  ),
  zoomIn: ({ size }: P) => (
    <svg {...s(size)}>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-4-4M8 11h6M11 8v6" />
    </svg>
  ),
  zoomOut: ({ size }: P) => (
    <svg {...s(size)}>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-4-4M8 11h6" />
    </svg>
  ),
  fit: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
    </svg>
  ),
  plus: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  ),
  image: ({ size }: P) => (
    <svg {...s(size)}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="10" r="2" />
      <path d="M21 16l-5-5-9 9" />
    </svg>
  ),
  download: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
    </svg>
  ),
  copy: ({ size }: P) => (
    <svg {...s(size)}>
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2" />
    </svg>
  ),
  trash: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
    </svg>
  ),
  chev: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  ),
  rotate: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M20 12a8 8 0 11-2.3-5.6M20 4v5h-5" />
    </svg>
  ),
  flipH: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M12 3v18M9 7L4 17h5V7zM15 7l5 10h-5V7z" />
    </svg>
  ),
  flipV: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M3 12h18M7 9L17 4v5H7zM7 15l10 5v-5H7z" />
    </svg>
  ),
  layers: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5" />
    </svg>
  ),
  eye: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  eyeOff: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M3 3l18 18M10.6 5.1A10 10 0 0112 5c6.5 0 10 7 10 7a17 17 0 01-3.2 4M6.5 6.6A17 17 0 002 12s3.5 7 10 7a10 10 0 005.4-1.6" />
    </svg>
  ),
  up: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M12 19V5M6 11l6-6 6 6" />
    </svg>
  ),
  down: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M12 5v14M6 13l6 6 6-6" />
    </svg>
  ),
  page: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M6 3h8l4 4v14H6V3zM14 3v4h4" />
    </svg>
  ),
  sign: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M3 17c3-6 5-9 6-8s-2 7 0 7 3-4 4-4 0 3 1.5 3S17 13 21 13M3 21h18" />
    </svg>
  ),
  check: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M5 12l5 5L20 7" />
    </svg>
  ),
  x: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  ),
  date: ({ size }: P) => (
    <svg {...s(size)}>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M4 10h16M9 3v4M15 3v4" />
    </svg>
  ),
  ruler: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M3 17L17 3l4 4L7 21l-4-4zM7 13l2 2M10 10l2 2M13 7l2 2" />
    </svg>
  ),
  grid: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M4 4h16v16H4zM4 12h16M12 4v16" />
    </svg>
  ),
  sliders: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0" />
      <circle cx="16" cy="6" r="2" />
      <circle cx="10" cy="12" r="2" />
      <circle cx="18" cy="18" r="2" />
    </svg>
  ),
  wand: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M4 20L16 8M14 4v2M20 10h-2M18 4l-1.5 1.5M10 4l.5 1.5M20 14l-1.5-.5" />
    </svg>
  ),
  sticker: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M20 12a8 8 0 11-8-8h8v8z" />
      <path d="M14 4v6h6" />
    </svg>
  ),
};
export type SIName = keyof typeof SI;
