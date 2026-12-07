import { AUDIO_GUIDES } from "./audio";
import { DEV_GUIDES } from "./dev";
import { IMAGE_GUIDES } from "./image";
import { MATH_GUIDES } from "./math";
import { MEDIA_GUIDES } from "./media";
import { PDF_GUIDES } from "./pdf";
import { TEXT_GUIDES } from "./text";
import type { Guide } from "./types";

export type { Block, Guide } from "./types";

/** Hand-written guides by tool id. Tools without one fall back to generated copy. */
export const GUIDES: Record<string, Guide> = { ...MATH_GUIDES, ...TEXT_GUIDES, ...AUDIO_GUIDES, ...PDF_GUIDES, ...IMAGE_GUIDES, ...MEDIA_GUIDES, ...DEV_GUIDES };
