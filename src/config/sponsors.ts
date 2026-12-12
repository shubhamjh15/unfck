/**
 * Sponsors (V2). There are no ad slots: a sponsor is credited as a plain, labelled link in the
 * footer of every page and on /sponsor. Sponsors never receive visitor data. Empty until a real
 * sponsor signs up; never fill this with placeholders.
 */
export interface Sponsor {
  name: string;
  /** one line, shown on /sponsor */
  tagline: string;
  url: string;
}

export const SPONSORS: Sponsor[] = [];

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
