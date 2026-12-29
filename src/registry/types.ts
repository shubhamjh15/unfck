/**
 * UNFCK tool registry \u2014 type contracts.
 * The registry is LIGHT data (no processing code). Processing lives in
 * src/processors/<engine>.ts and is lazy-loaded when a tool runs.
 */

export type CategoryId =
  | "pdf"
  | "image"
  | "document"
  | "audio"
  | "video"
  | "developer"
  | "text"
  | "data"
  | "generators"
  | "calculators"
  | "web"
  | "files"
  | "security"
  | "color"
  | "productivity"
  | "device"
  | "datetime"
  | "math"
  | "units";

export type EngineId =
  | "text"
  | "encode"
  | "hash"
  | "dev"
  | "data"
  | "calc"
  | "units"
  | "math"
  | "datetime"
  | "generate"
  | "color"
  | "web"
  | "image"
  | "pdf"
  | "doc"
  | "archive"
  | "media"
  | "video"
  /** studio and interactive tools as functions (unfck-tools package only; see sdk-adapters.ts) */
  | "studio";

export type ProcessingMode =
  | "main-thread"
  | "worker"
  | "wasm-worker"
  | "browser-api"
  | "local-media"
  | "local-parser";

/** How the universal tool UI is assembled for this tool. */
export type ToolKind =
  | "text" // one text in -> output (live)
  | "text2" // two texts in -> output
  | "file" // file(s) in -> output
  | "form" // fields in -> results (calculators, converters)
  | "generate" // options only -> output
  | "custom"; // bespoke component in src/components/tool/custom

export type OptionType = "number" | "password" | "text" | "select" | "checkbox" | "color" | "range" | "textarea" | "date" | "time" | "datetime";

export interface OptionSpec {
  id: string;
  label: string;
  type: OptionType;
  default?: string | number | boolean;
  /** a default that follows the calendar; `default` is then only the prerendered stand-in */
  now?: import("@/runtime/moving").MovingDefault;
  options?: { value: string; label: string }[];
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  help?: string;
  placeholder?: string;
  /** form tools: field is required for a result */
  required?: boolean;
  /** only show this field while another option has one of these values */
  showIf?: { id: string; is: string | string[] };
}

/** Browser capabilities a tool needs; checked before the run button is enabled. */
export type Capability =
  | "canvas"
  | "webcrypto"
  | "webaudio"
  | "wasm"
  | "worker"
  | "ffmpeg"
  | "media-recorder"
  | "clipboard"
  | "compression-stream"
  | "avif-decode"
  | "webp-encode"
  | "microphone"
  | "barcode";

export interface ToolDef {
  id: string; // == slug, permanent
  name: string;
  description: string; // one line, shown in lists + meta description
  category: CategoryId;
  kind: ToolKind;
  engine: EngineId;
  /** processor key inside the engine module; defaults to id */
  processor?: string;
  /** static params passed to the processor (lets one processor power many tools honestly) */
  params?: Record<string, unknown>;
  options?: OptionSpec[];
  /** form tools */
  fields?: OptionSpec[];
  /** custom tools */
  component?: string;
  /** "studio": full-height editor layout (rail + canvas + inspector) */
  layout?: "studio" | "wide";

  keywords: string[];
  aliases: string[];
  inputFormats: string[];
  outputFormats: string[];
  accept?: string; // file input accept attr
  multiple?: boolean;
  minFiles?: number;
  maxFiles?: number;
  /** text kind: labels/placeholders */
  inputLabel?: string;
  input2Label?: string;
  placeholder?: string;
  placeholder2?: string;
  outputLabel?: string;
  /** output rendered as code with this language hint */
  outputLang?: string;
  /** extension used when downloading text output, e.g. "json" */
  outputExt?: string;
  /** file extension(s) the text input can be loaded from */
  textAccept?: string;
  /** text tools: process on every keystroke (cheap ops) */
  live?: boolean;
  /** text tools whose table is a list of label + value to copy one by one (font generator) */
  rowCopy?: boolean;

  processingMode: ProcessingMode;
  capabilities: Capability[];
  limitations: string[];
  /** unique explanation paragraph(s) for the tool page */
  about?: string;
  how?: string[];
  faq?: { q: string; a: string }[];
  related: string[];
  isPublished: boolean;
  isFeatured: boolean;
  addedAt: string; // ISO date
  testSuiteId: string;
}

export interface CategoryDef {
  id: CategoryId;
  name: string;
  short: string; // short label for chips
  nav: string; // sidebar label
  description: string;
  intro: string;
  faq: { q: string; a: string }[];
  related: CategoryId[];
}

/* ---------- runtime I/O contracts (shared by processors + UI) ---------- */

export interface ToolInput {
  text?: string;
  text2?: string;
  files?: File[];
  values?: Record<string, unknown>;
}

export interface OutFile {
  name: string;
  blob: Blob;
}

export interface ToolOutput {
  text?: string;
  /** language hint for the output code view */
  lang?: string;
  /** sanitized HTML for previews (always run through DOMPurify by the UI) */
  html?: string;
  /** HTML the tool itself built (never user markup): shown with its inline styles in a sandboxed frame and copied as rich text */
  richHtml?: string;
  /** label for the rich copy button, e.g. "Copy signature" */
  richLabel?: string;
  /** results are words (names, titles), not codes: list them in the text face instead of monospace */
  words?: boolean;
  files?: OutFile[];
  /** image previews (object URLs are created + revoked by the UI) */
  previews?: Blob[];
  table?: { columns: string[]; rows: (string | number)[][] };
  stats?: { label: string; value: string }[];
  /** structured diff for text2 diff tools */
  diff?: { type: "add" | "del" | "same"; value: string }[];
  notes?: string[];
  warnings?: string[];
}

export interface ProcessingContext {
  signal: AbortSignal;
  progress: (fraction: number | null, label?: string) => void;
  params: Record<string, unknown>;
}

export type Processor = (input: ToolInput, opts: Record<string, any>, ctx: ProcessingContext) => Promise<ToolOutput> | ToolOutput;

export type EngineModule = Record<string, Processor>;

/** User-facing error. Message must say the problem and the fix. */
export class ToolError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ToolError";
  }
}
