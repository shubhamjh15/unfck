import type { OptionSpec, ToolDef } from "@/registry/types";
import type { ToolEntry } from "../manifest";
import type { ToolOption } from "../types";

const spec = (o: ToolOption): OptionSpec => {
  const { choices, ...rest } = o;
  return { ...rest, ...(choices && { options: choices }) } as OptionSpec;
};

/** Rebuilds the registry shape the site's runner (src/runtime/run.ts) expects. */
export function toDef(t: ToolEntry): ToolDef {
  return {
    id: t.id,
    name: t.name,
    description: t.description,
    category: t.category,
    kind: t.kind,
    engine: t._engine,
    processor: t._processor,
    params: t._params,
    options: t.options.map(spec),
    fields: t.fields.map(spec),
    accept: t.accept,
    multiple: t.multiple,
    minFiles: t.minFiles || undefined,
  } as unknown as ToolDef;
}
