/**
 * Sponsor slots. Sponsors are clearly labelled, never sit inside a tool, and never receive user
 * data: plain links, no scripts. Fill a slot with a real sponsor; leave it null for an open slot
 * (open slots invite sponsors, they are never filled with placeholders).
 */
export interface Sponsor {
  name: string;
  /** one line */
  tagline: string;
  url: string;
  /** optional square logo, served from /public/sponsors/... */
  logo?: string;
}

/** Premium: the three slots at the top of the dashboard, on the home page and beside tool guides. */
export const SPONSOR_SLOTS: (Sponsor | null)[] = [null, null, null];
/** Standard: one-line slots in a row under the premium ones on the dashboard. */
export const STANDARD_SLOTS: (Sponsor | null)[] = [null, null, null, null, null, null];
/** Every real sponsor, premium first (footer credits, /sponsor). */
export const SPONSORS: Sponsor[] = [...SPONSOR_SLOTS, ...STANDARD_SLOTS].filter((s): s is Sponsor => !!s);

/** Featured tools on the dashboard (PRD 2.3: curated, never fake usage numbers). */
export const MOST_NEEDED = [
  "merge-pdf",
  "compress-pdf",
  "split-pdf",
  "jpg-to-png",
  "image-compressor",
  "image-resizer",
  "pdf-to-jpg",
  "docx-to-pdf",
  "video-compressor",
  "audio-converter",
  "json-formatter",
  "qr-code-generator",
  "word-counter",
  "password-generator",
  "make-background-transparent",
  "percentage-calculator",
];
