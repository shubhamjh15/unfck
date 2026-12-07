/**
 * A hand-written guide for one tool. Where a guide exists it replaces the
 * generated boilerplate on the tool page (intro, steps, FAQ) and adds
 * explainer sections: the method, worked examples, reference tables.
 * Every sentence must be specific to the tool and checkable.
 */
export type Block = string | { list: string[]; ordered?: boolean } | { table: { columns: string[]; rows: (string | number)[][]; caption?: string } } | { code: string };

export interface Guide {
  /** <title> without the " · UNFCK" suffix; at most 52 characters */
  title?: string;
  /** meta description; 120 to 158 characters, promises the answer */
  description?: string;
  /** replaces the generated "About this tool" opening */
  intro: string[];
  /** tool-specific how-to steps (replace the generic ones) */
  steps?: string[];
  /** explainer sections, rendered after the example */
  sections: { h: string; body: Block[] }[];
  /** ISO date the guide was last revised (set per file in index.ts) */
  updated?: string;
  /** the questions people actually search, answered directly */
  faq: { q: string; a: string }[];
}
