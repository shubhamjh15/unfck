import type { OutputFile } from "../types";

export interface RawResult {
  text?: string;
  lang?: string;
  html?: string;
  table?: { columns: string[]; rows: (string | number)[][] };
  stats?: { label: string; value: string }[];
  diff?: { type: "add" | "del" | "same"; value: string }[];
  notes?: string[];
  warnings?: string[];
  files: OutputFile[];
}
