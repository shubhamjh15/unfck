import type { EngineId, EngineModule, Processor, ToolDef } from "@/registry/types";

/**
 * Lazy engine loaders. Each engine is its own chunk, so opening the JSON
 * formatter never downloads pdf.js or FFmpeg (PRD \u00a715.1).
 */
const LOADERS: Record<EngineId, () => Promise<{ processors: EngineModule }>> = {
  text: () => import("./text"),
  encode: () => import("./encode"),
  hash: () => import("./hash"),
  dev: () => import("./dev"),
  data: () => import("./data"),
  calc: () => import("./calc"),
  units: () => import("./units"),
  math: () => import("./math"),
  datetime: () => import("./datetime"),
  generate: () => import("./generate"),
  color: () => import("./color"),
  web: () => import("./web"),
  image: () => import("./image"),
  pdf: () => import("./pdf"),
  doc: () => import("./doc"),
  archive: () => import("./archive"),
  media: () => import("./media"),
  video: () => import("./video"),
  studio: () => import("./studio"),
};

export async function loadProcessor(tool: ToolDef): Promise<Processor> {
  const mod = await LOADERS[tool.engine]();
  const key = tool.processor ?? tool.id;
  const p = mod.processors[key];
  if (!p) throw new Error(`Processor \u201c${key}\u201d is missing from engine \u201c${tool.engine}\u201d.`);
  return p;
}

export async function engineKeys(engine: EngineId): Promise<string[]> {
  return Object.keys((await LOADERS[engine]()).processors);
}
