import type { Suite } from "./types";

/** Test suites per registry file. Every published tool must have an entry. */
export const SUITES: Record<string, () => Promise<{ suite: Suite }>> = {
  text: () => import("./cases/text"),
  security: () => import("./cases/security"),
  developer: () => import("./cases/developer"),
  data: () => import("./cases/data"),
  calculators: () => import("./cases/calculators"),
  units: () => import("./cases/units"),
  math: () => import("./cases/math"),
  image: () => import("./cases/image"),
  pdf: () => import("./cases/pdf"),
  generators: () => import("./cases/generators"),
  media: () => import("./cases/media"),
  video: () => import("./cases/video"),
  color: () => import("./cases/color"),
  datetime: () => import("./cases/datetime"),
  archive: () => import("./cases/archive"),
  document: () => import("./cases/document"),
  web: () => import("./cases/web"),
};

export async function allCases(): Promise<Suite> {
  const out: Suite = {};
  for (const load of Object.values(SUITES)) Object.assign(out, (await load()).suite);
  return out;
}
