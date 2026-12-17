/**
 * Stands in for the site's src/processors/index.ts in the Node build (build.mjs aliases it), so the
 * Node bundle contains only the engines that run without a browser. Tools of other engines are
 * routed to the Chromium runtime before they get here.
 */
import type { EngineId, EngineModule, Processor, ToolDef } from "@/registry/types";

const LOADERS: Partial<Record<EngineId, () => Promise<{ processors: EngineModule }>>> = {
  text: () => import("@/processors/text"),
  encode: () => import("@/processors/encode"),
  hash: () => import("@/processors/hash"),
  dev: () => import("@/processors/dev"),
  data: () => import("@/processors/data"),
  calc: () => import("@/processors/calc"),
  units: () => import("@/processors/units"),
  math: () => import("@/processors/math"),
  datetime: () => import("@/processors/datetime"),
  generate: () => import("@/processors/generate"),
  color: () => import("@/processors/color"),
  web: () => import("@/processors/web"),
  archive: () => import("@/processors/archive"),
};

export const NODE_ENGINES = Object.keys(LOADERS) as EngineId[];

export async function loadProcessor(tool: ToolDef): Promise<Processor> {
  const load = LOADERS[tool.engine];
  if (!load) throw new Error(`Engine “${tool.engine}” isn't part of the Node runtime.`);
  const mod = await load();
  const key = tool.processor ?? tool.id;
  const p = mod.processors[key];
  if (!p) throw new Error(`Processor “${key}” is missing from engine “${tool.engine}”.`);
  return p;
}

export async function engineKeys(engine: EngineId): Promise<string[]> {
  const load = LOADERS[engine];
  return load ? Object.keys((await load()).processors) : [];
}
