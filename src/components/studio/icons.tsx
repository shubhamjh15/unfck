/* Studio glyphs: hand-drawn for UNFCK. 24px grid, 1.75 stroke, round joins,
   duotone fill on the shape that carries the meaning (matches the site set). */
type P = { size?: number };
const s = (size = 18) => ({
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
});
const tone = { fill: "currentColor", fillOpacity: 0.18, stroke: "none" } as const;

export const SI = {
  select: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M5.5 4.2 18.6 9.4a.6.6 0 0 1-.05 1.13l-5.3 1.6a1.4 1.4 0 0 0-.94.93l-1.6 5.3a.6.6 0 0 1-1.13.05L4.2 5.5a1 1 0 0 1 1.3-1.3z" {...tone} />
      <path d="M5.5 4.2 18.6 9.4a.6.6 0 0 1-.05 1.13l-5.3 1.6a1.4 1.4 0 0 0-.94.93l-1.6 5.3a.6.6 0 0 1-1.13.05L4.2 5.5a1 1 0 0 1 1.3-1.3z" />
    </svg>
  ),
  hand: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M8 13V6a1.5 1.5 0 0 1 3 0v5m0-.5V4.75a1.5 1.5 0 0 1 3 0V11m0-4.25a1.5 1.5 0 0 1 3 0V12m0-2.75a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.6a6 6 0 0 1-4.9-2.55L4.3 14.2a1.55 1.55 0 0 1 2.5-1.85L8 14" {...tone} />
      <path d="M8 13V6a1.5 1.5 0 0 1 3 0v5m0-.5V4.75a1.5 1.5 0 0 1 3 0V11m0-4.25a1.5 1.5 0 0 1 3 0V12m0-2.75a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.6a6 6 0 0 1-4.9-2.55L4.3 14.2a1.55 1.55 0 0 1 2.5-1.85L8 14" />
    </svg>
  ),
  arrow: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M5 19 18.5 5.5M10 5.5h8.5V14" />
    </svg>
  ),
  line: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M5 19 19 5" />
      <circle cx="5" cy="19" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="19" cy="5" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  ),
  rect: ({ size }: P) => (
    <svg {...s(size)}>
      <rect x="4" y="5.5" width="16" height="13" rx="2.5" {...tone} />
      <rect x="4" y="5.5" width="16" height="13" rx="2.5" />
    </svg>
  ),
  /** whiteout: a solid patch covering lines of text */
  whiteout: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M4 7h16M4 12h5M4 17h16" />
      <rect x="10" y="9" width="10" height="6" rx="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  ellipse: ({ size }: P) => (
    <svg {...s(size)}>
      <ellipse cx="12" cy="12" rx="8.5" ry="6.75" {...tone} />
      <ellipse cx="12" cy="12" rx="8.5" ry="6.75" />
    </svg>
  ),
  text: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M5.5 7V5h13v2M12 5v14M9.5 19h5" />
    </svg>
  ),
  highlight: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M3.5 20.5h17" strokeWidth={2.5} strokeOpacity={0.45} />
      <path d="m14.5 4.5 5 5-7.75 7.75H6.75v-5z" {...tone} />
      <path d="m14.5 4.5 5 5-7.75 7.75H6.75v-5zM11 8l5 5" />
    </svg>
  ),
  blur: ({ size }: P) => (
    <svg {...s(size)}>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M4 7a3 3 0 0 1 3-3h5v16H7a3 3 0 0 1-3-3z" {...tone} />
      <path d="M8 8h.01M8 12h.01M8 16h.01M12 10h.01M12 14h.01M16 8h.01M16 12h.01M16 16h.01" strokeWidth={2.4} />
    </svg>
  ),
  step: ({ size }: P) => (
    <svg {...s(size)}>
      <circle cx="12" cy="12" r="8.25" {...tone} />
      <circle cx="12" cy="12" r="8.25" />
      <path d="M10.5 9.25 12.25 8v8" />
    </svg>
  ),
  pen: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M15.6 4.9a2.1 2.1 0 0 1 3 3L8.25 18.25 4 19.5l1.25-4.25z" {...tone} />
      <path d="M15.6 4.9a2.1 2.1 0 0 1 3 3L8.25 18.25 4 19.5l1.25-4.25zM13.75 6.75l3 3" />
    </svg>
  ),
  crop: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M7 3.5V15a2 2 0 0 0 2 2h11.5M3.5 7H15a2 2 0 0 1 2 2v11.5" />
      <path d="M7 7h8a2 2 0 0 1 2 2v8H9a2 2 0 0 1-2-2z" {...tone} />
    </svg>
  ),
  eraser: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M9.5 19.5 4.4 14.4a1.6 1.6 0 0 1 0-2.25l7.75-7.75a1.6 1.6 0 0 1 2.25 0l5.1 5.1a1.6 1.6 0 0 1 0 2.25l-8 7.75z" />
      <path d="M9.5 19.5 4.4 14.4a1.6 1.6 0 0 1 0-2.25L8 8.55l7.5 7.5-3 3.45z" {...tone} />
      <path d="M8 8.55 15.5 16M9.5 19.5h10" />
    </svg>
  ),
  brush: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M19.75 4.25c-3.4 1.2-7.1 4.6-9 7.45l1.55 1.55c2.85-1.9 6.25-5.6 7.45-9z" {...tone} />
      <path d="M19.75 4.25c-3.4 1.2-7.1 4.6-9 7.45l1.55 1.55c2.85-1.9 6.25-5.6 7.45-9zM9.4 13.1c-2 0-3.4 1.5-3.4 3.4 0 1.1-.7 2.2-2 2.75 3.6 1.3 7.5.3 7.5-3.4 0-1.5-.8-2.75-2.1-2.75z" />
    </svg>
  ),
  picker: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="m13 7.5 3.5 3.5-8.5 8.5H4.5V16z" {...tone} />
      <path d="m13 7.5 3.5 3.5-8.5 8.5H4.5V16zM11.5 6l6.5 6.5M15 6.5l1.75-1.75a2.1 2.1 0 0 1 3 3L18 9.5" />
    </svg>
  ),
  undo: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M9 14.5 4.5 10 9 5.5" />
      <path d="M4.5 10H15a4.75 4.75 0 0 1 0 9.5h-3" />
    </svg>
  ),
  redo: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="m15 14.5 4.5-4.5L15 5.5" />
      <path d="M19.5 10H9a4.75 4.75 0 0 0 0 9.5h3" />
    </svg>
  ),
  zoomIn: ({ size }: P) => (
    <svg {...s(size)}>
      <circle cx="10.75" cy="10.75" r="6.5" />
      <path d="m15.5 15.5 4.5 4.5M10.75 8v5.5M8 10.75h5.5" />
    </svg>
  ),
  zoomOut: ({ size }: P) => (
    <svg {...s(size)}>
      <circle cx="10.75" cy="10.75" r="6.5" />
      <path d="m15.5 15.5 4.5 4.5M8 10.75h5.5" />
    </svg>
  ),
  fit: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M4.5 9V6.5a2 2 0 0 1 2-2H9M15 4.5h2.5a2 2 0 0 1 2 2V9M19.5 15v2.5a2 2 0 0 1-2 2H15M9 19.5H6.5a2 2 0 0 1-2-2V15" />
      <rect x="8.5" y="8.5" width="7" height="7" rx="1.5" {...tone} />
    </svg>
  ),
  plus: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  ),
  image: ({ size }: P) => (
    <svg {...s(size)}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
      <path d="m3.5 16.5 4.75-4.75a1.5 1.5 0 0 1 2.1 0L14.5 16l1.75-1.75a1.5 1.5 0 0 1 2.1 0l2.15 2.15V17A2.5 2.5 0 0 1 18 19.5H6A2.5 2.5 0 0 1 3.5 17z" {...tone} />
      <circle cx="15.75" cy="9" r="1.5" />
    </svg>
  ),
  download: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M4 15.5v2A2.5 2.5 0 0 0 6.5 20h11a2.5 2.5 0 0 0 2.5-2.5v-2" />
      <path d="M12 4v11M7.5 10.5 12 15l4.5-4.5" />
    </svg>
  ),
  upload: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M7.5 17.5H7a4 4 0 0 1-.6-7.95A5.5 5.5 0 0 1 17 8.1a4.5 4.5 0 0 1 .5 8.98V17.5H16.5" {...tone} />
      <path d="M7.5 17.5H7a4 4 0 0 1-.6-7.95A5.5 5.5 0 0 1 17 8.1a4.5 4.5 0 0 1 .5 8.98" />
      <path d="M12 20.5v-8M8.75 15.25 12 12l3.25 3.25" />
    </svg>
  ),
  shield: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M12 3.5 5 6.25v5.1c0 4.3 2.9 7.9 7 9.15 4.1-1.25 7-4.85 7-9.15v-5.1z" {...tone} />
      <path d="M12 3.5 5 6.25v5.1c0 4.3 2.9 7.9 7 9.15 4.1-1.25 7-4.85 7-9.15v-5.1z" />
      <path d="m9 12 2.1 2.1L15.25 10" />
    </svg>
  ),
  copy: ({ size }: P) => (
    <svg {...s(size)}>
      <rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2.5" {...tone} />
      <rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2.5" />
      <path d="M15.5 5.5V5a1.5 1.5 0 0 0-1.5-1.5H5.5A1.5 1.5 0 0 0 4 5v8.5A1.5 1.5 0 0 0 5.5 15h.5" />
    </svg>
  ),
  trash: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M6 7.5h12l-.85 11.1a2 2 0 0 1-2 1.9h-6.3a2 2 0 0 1-2-1.9z" {...tone} />
      <path d="M4.5 7.5h15M9.5 7.5V5.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2M6 7.5l.85 11.1a2 2 0 0 0 2 1.9h6.3a2 2 0 0 0 2-1.9L18 7.5M10.25 11v5.5M13.75 11v5.5" />
    </svg>
  ),
  chev: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="m6.5 9.5 5.5 5.5 5.5-5.5" />
    </svg>
  ),
  rotate: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3L19.5 9" />
      <path d="M19.5 4.5V9H15" />
    </svg>
  ),
  flipH: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M12 3.5v17" strokeDasharray="2 2.5" />
      <path d="M9 7 3.5 17H9z" {...tone} />
      <path d="M9 7 3.5 17H9zM15 7l5.5 10H15z" />
    </svg>
  ),
  flipV: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M3.5 12h17" strokeDasharray="2 2.5" />
      <path d="M7 9 17 3.5V9z" {...tone} />
      <path d="M7 9 17 3.5V9zM7 15l10 5.5V15z" />
    </svg>
  ),
  layers: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="m12 3.75 8.25 4.5L12 12.75l-8.25-4.5z" {...tone} />
      <path d="m12 3.75 8.25 4.5L12 12.75l-8.25-4.5zM3.75 12.25 12 16.75l8.25-4.5M3.75 16.25 12 20.75l8.25-4.5" />
    </svg>
  ),
  eye: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M2.75 12S6 5.75 12 5.75 21.25 12 21.25 12 18 18.25 12 18.25 2.75 12 2.75 12z" {...tone} />
      <path d="M2.75 12S6 5.75 12 5.75 21.25 12 21.25 12 18 18.25 12 18.25 2.75 12 2.75 12z" />
      <circle cx="12" cy="12" r="2.75" />
    </svg>
  ),
  eyeOff: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M10.2 6a8.7 8.7 0 0 1 1.8-.2c6 0 9.25 6.25 9.25 6.25a15 15 0 0 1-2.35 3.1M6.4 7.65A14.6 14.6 0 0 0 2.75 12S6 18.25 12 18.25a8.9 8.9 0 0 0 4.65-1.3M9.9 9.95a2.75 2.75 0 0 0 3.95 3.85M4 4l16 16" />
    </svg>
  ),
  up: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="m6.5 14.5 5.5-5.5 5.5 5.5" />
    </svg>
  ),
  down: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="m6.5 9.5 5.5 5.5 5.5-5.5" />
    </svg>
  ),
  page: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M6.5 3.5h7l4.5 4.5v11A1.5 1.5 0 0 1 16.5 20.5h-10A1.5 1.5 0 0 1 5 19V5a1.5 1.5 0 0 1 1.5-1.5z" {...tone} />
      <path d="M6.5 3.5h7l4.5 4.5v11A1.5 1.5 0 0 1 16.5 20.5h-10A1.5 1.5 0 0 1 5 19V5a1.5 1.5 0 0 1 1.5-1.5z" />
      <path d="M13.5 3.5V8H18" />
    </svg>
  ),
  sign: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M3.5 15.5c1.6-3.7 3.2-8.75 5-8.75 2.4 0 .1 9.25 2 9.25 1.4 0 2.1-3.5 3.4-3.5 1.1 0 1 2.5 2.3 2.5 1 0 1.8-1 3-1.5" />
      <path d="M3.5 20h17" strokeOpacity={0.5} />
    </svg>
  ),
  check: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M5 12.5 9.75 17 19 7.5" />
    </svg>
  ),
  x: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
    </svg>
  ),
  date: ({ size }: P) => (
    <svg {...s(size)}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 7.5A2.5 2.5 0 0 1 6 5h12a2.5 2.5 0 0 1 2.5 2.5V10h-17z" {...tone} />
      <path d="M3.5 10h17M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" />
    </svg>
  ),
  ruler: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M15.3 3.6a1.6 1.6 0 0 1 2.25 0l2.85 2.85a1.6 1.6 0 0 1 0 2.25L8.7 20.4a1.6 1.6 0 0 1-2.25 0L3.6 17.55a1.6 1.6 0 0 1 0-2.25z" {...tone} />
      <path d="M15.3 3.6a1.6 1.6 0 0 1 2.25 0l2.85 2.85a1.6 1.6 0 0 1 0 2.25L8.7 20.4a1.6 1.6 0 0 1-2.25 0L3.6 17.55a1.6 1.6 0 0 1 0-2.25zM7.5 11.5l2 2M10.5 8.5l2 2M13.5 5.5l2 2" />
    </svg>
  ),
  grid: ({ size }: P) => (
    <svg {...s(size)}>
      <rect x="4" y="4" width="16" height="16" rx="2.5" {...tone} />
      <rect x="4" y="4" width="16" height="16" rx="2.5" />
      <path d="M9.33 4v16M14.67 4v16M4 9.33h16M4 14.67h16" />
    </svg>
  ),
  sliders: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
      <circle cx="15" cy="7" r="2.25" {...tone} />
      <circle cx="15" cy="7" r="2.25" />
      <circle cx="9" cy="17" r="2.25" {...tone} />
      <circle cx="9" cy="17" r="2.25" />
    </svg>
  ),
  wand: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="m4 20 11-11M13 7l4 4" />
      <path d="M17 3.5v2.5M20.5 7H18M19.5 4.5l-1.5 1.5M8 3.5l.6 1.4 1.4.6-1.4.6L8 7.5l-.6-1.4L6 5.5l1.4-.6zM19 14l.6 1.4 1.4.6-1.4.6L19 18l-.6-1.4-1.4-.6 1.4-.6z" />
    </svg>
  ),
  sticker: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="M20 12.5V7a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h5.5z" {...tone} />
      <path d="M20 12.5V7a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h5.5zM12.5 20v-4.5a3 3 0 0 1 3-3H20" />
    </svg>
  ),
  search: ({ size }: P) => (
    <svg {...s(size)}>
      <circle cx="10.5" cy="10.5" r="6.25" />
      <path d="M15.25 15.25 20 20" />
    </svg>
  ),
  home: ({ size }: P) => (
    <svg {...s(size)}>
      <path d="m15 6-6 6 6 6" />
    </svg>
  ),
};
export type SIName = keyof typeof SI;
