/**
 * Sponsor slots shown on the tools dashboard and tool pages.
 * Sponsors are clearly labelled, never interrupt a tool, and never receive user data.
 * Add a real sponsor by filling a slot; leave `name` empty for an open slot.
 */
export interface Sponsor {
  name: string;
  tagline: string;
  url: string;
  /** optional square logo, served from /public/sponsors/... */
  logo?: string;
}

/** Premium: the big poster slots in the first fold of the dashboard. */
export const SPONSOR_SLOTS: (Sponsor | null)[] = [null, null, null];
/** Standard: the row of ticket slots under the premium wall. */
export const STANDARD_SLOTS: (Sponsor | null)[] = [null, null, null, null, null, null];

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
