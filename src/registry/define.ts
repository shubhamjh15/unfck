import { movingDefault, type MovingDefault } from "@/runtime/moving";
import type { CategoryId, EngineId, OptionSpec, ToolDef, ToolKind } from "./types";

type Req = Pick<ToolDef, "id" | "name" | "description" | "category" | "kind" | "engine">;
export type ToolSpec = Req & Partial<Omit<ToolDef, keyof Req>>;

const DEFAULT_ADDED = "2026-12-03";

export function tool(s: ToolSpec): ToolDef {
  const kindFormats: Record<ToolKind, string[]> = {
    text: ["text"],
    text2: ["text"],
    file: [],
    form: ["values"],
    generate: [],
    custom: [],
  };
  return {
    keywords: [],
    aliases: [],
    inputFormats: kindFormats[s.kind],
    outputFormats: s.kind === "text" || s.kind === "text2" ? ["text"] : [],
    processingMode: "main-thread",
    capabilities: [],
    limitations: [],
    related: [],
    isPublished: true,
    isFeatured: false,
    addedAt: DEFAULT_ADDED,
    testSuiteId: `${s.engine}:${s.id}`,
    ...s,
  };
}

/** Compact factory bound to a category + engine + kind. */
export function family(category: CategoryId, engine: EngineId, kind: ToolKind, base: Partial<ToolDef> = {}) {
  return (id: string, name: string, description: string, extra: Partial<ToolDef> = {}): ToolDef =>
    tool({ id, name, description, category, engine, kind, ...base, ...extra });
}

/** A field whose default follows the calendar (see runtime/moving.ts). */
const moving = (type: "date" | "datetime" | "number") => (id: string, label: string, now: MovingDefault, extra: Partial<OptionSpec> = {}): OptionSpec => ({ id, label, type, default: movingDefault(now), now, ...extra });

export const opt = {
  num: (id: string, label: string, def: number, extra: Partial<OptionSpec> = {}): OptionSpec => ({ id, label, type: "number", default: def, ...extra }),
  text: (id: string, label: string, def = "", extra: Partial<OptionSpec> = {}): OptionSpec => ({ id, label, type: "text", default: def, ...extra }),
  check: (id: string, label: string, def = false, extra: Partial<OptionSpec> = {}): OptionSpec => ({ id, label, type: "checkbox", default: def, ...extra }),
  select: (id: string, label: string, options: [string, string][], def?: string, extra: Partial<OptionSpec> = {}): OptionSpec => ({
    id,
    label,
    type: "select",
    options: options.map(([value, l]) => ({ value, label: l })),
    default: def ?? options[0][0],
    ...extra,
  }),
  range: (id: string, label: string, def: number, min: number, max: number, step = 1, extra: Partial<OptionSpec> = {}): OptionSpec => ({
    id,
    label,
    type: "range",
    default: def,
    min,
    max,
    step,
    ...extra,
  }),
  color: (id: string, label: string, def: string, extra: Partial<OptionSpec> = {}): OptionSpec => ({ id, label, type: "color", default: def, ...extra }),
  area: (id: string, label: string, def = "", extra: Partial<OptionSpec> = {}): OptionSpec => ({ id, label, type: "textarea", default: def, ...extra }),
  date: (id: string, label: string, def = "", extra: Partial<OptionSpec> = {}): OptionSpec => ({ id, label, type: "date", default: def, ...extra }),
  dateNow: moving("date"),
  datetimeNow: moving("datetime"),
  numNow: moving("number"),
  time: (id: string, label: string, def = "", extra: Partial<OptionSpec> = {}): OptionSpec => ({ id, label, type: "time", default: def, ...extra }),
  datetime: (id: string, label: string, def = "", extra: Partial<OptionSpec> = {}): OptionSpec => ({ id, label, type: "datetime", default: def, ...extra }),
};
