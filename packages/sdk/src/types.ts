/**
 * Public types of the `unfck-tools` package. Self-contained on purpose: this file is what ships as the
 * package's type definitions, so it imports nothing from the site.
 */

export type ToolKind = "text" | "text2" | "file" | "form" | "generate";

/** Where a tool runs: in this Node process, or in a local headless Chromium (same engine as unfck.site). */
export type Runtime = "node" | "browser";

export type OptionType = "number" | "password" | "text" | "select" | "checkbox" | "color" | "range" | "textarea" | "date" | "time" | "datetime";

export interface ToolOption {
  id: string;
  label: string;
  type: OptionType;
  default?: string | number | boolean;
  /** select options: the allowed values */
  choices?: { value: string; label: string }[];
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  help?: string;
  /** form fields: a value is needed for a result */
  required?: boolean;
  /** only used while another option has one of these values */
  showIf?: { id: string; is: string | string[] };
}

export interface Tool {
  /** permanent id, same as the slug on unfck.site */
  id: string;
  name: string;
  description: string;
  category: string;
  kind: ToolKind;
  /** where `run` executes this tool when `runtime` is "auto" */
  runtime: Runtime;
  /** settings passed as `options` */
  options: ToolOption[];
  /** form tools: the input fields, also passed as `options` */
  fields: ToolOption[];
  /** file tools: accepted types (extensions and MIME types), as the site's file picker uses them */
  accept?: string;
  multiple: boolean;
  minFiles: number;
  inputFormats: string[];
  outputFormats: string[];
  /** text tools: what the first and second inputs are */
  inputLabel?: string;
  input2Label?: string;
  limitations: string[];
  /** the tool's page on unfck.site */
  url: string;
}

/** A file given to `run`: a path (Node), bytes with a name, or a Blob/File. */
export type FileInput = string | Blob | { name: string; data: Uint8Array | ArrayBuffer | Blob; type?: string };

export interface RunInput {
  /** text tools: the input text */
  text?: string;
  /** text2 tools (diff, compare): the second text */
  text2?: string;
  /** file tools: the files, in order */
  files?: FileInput[];
  /** settings and form fields by id; missing ones take the tool's defaults */
  options?: Record<string, unknown>;
}

export interface RunOptions {
  /** "auto" (default) uses the tool's own runtime. "browser" forces Chromium for any tool. "node" only works for Node tools. */
  runtime?: "auto" | Runtime;
  signal?: AbortSignal;
  /** fraction is 0..1, or null while the amount of work is unknown */
  onProgress?: (fraction: number | null, label?: string) => void;
  /** milliseconds; default 10 minutes */
  timeout?: number;
}

export interface OutputFile {
  name: string;
  type: string;
  data: Uint8Array;
}

export interface RunResult {
  tool: string;
  runtime: Runtime;
  ms: number;
  text?: string;
  /** language of `text` when it is code, e.g. "json" */
  lang?: string;
  /** HTML the tool produced (previews, rich output) */
  html?: string;
  files: OutputFile[];
  table?: { columns: string[]; rows: (string | number)[][] };
  stats?: { label: string; value: string }[];
  diff?: { type: "add" | "del" | "same"; value: string }[];
  notes?: string[];
  warnings?: string[];
}

export interface ClientOptions {
  /** pages run in parallel by the browser runtime; default min(4, CPU cores) */
  concurrency?: number;
  /** a Chromium/Chrome/Edge executable; default: Playwright's Chromium, then Chrome, then Edge */
  executablePath?: string;
  /** browser profile directory, keeps the downloaded video engine and AI model between runs; default ~/.cache/unfck */
  cacheDir?: string;
}

export interface Client {
  run(tool: string, input?: RunInput, options?: RunOptions): Promise<RunResult>;
  /** shut the browser runtime down (no-op if it never started) */
  close(): Promise<void>;
}
