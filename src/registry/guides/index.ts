import { MATH_GUIDES } from "./math";
import type { Guide } from "./types";

export type { Block, Guide } from "./types";

/** Hand-written guides by tool id. Tools without one fall back to generated copy. */
export const GUIDES: Record<string, Guide> = { ...MATH_GUIDES };
