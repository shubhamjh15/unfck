import { AUDIO_GUIDES } from "./audio";
import { DEV_GUIDES } from "./dev";
import { EVERYDAY_GUIDES } from "./everyday";
import { WORK_GUIDES } from "./work";
import { CONVERTER_GUIDES } from "./converters";
import { CONVERTER_GUIDES_2 } from "./converters2";
import { HASH_GUIDES } from "./hashes";
import { HASH_GUIDES_2 } from "./hashes2";
import { UNIT_GUIDES } from "./units";
import { MONEY_GUIDES } from "./money";
import { TEXT_GUIDES_2 } from "./text2";
import { PDF_GUIDES_2 } from "./pdf2";
import { IMAGE_GUIDES_2 } from "./image2";
import { VIDEO_GUIDES_2 } from "./video2";
import { AUDIO_GUIDES_2 } from "./audio2";
import { IMAGE_GUIDES } from "./image";
import { MATH_GUIDES } from "./math";
import { MEDIA_GUIDES } from "./media";
import { PDF_GUIDES } from "./pdf";
import { TEXT_GUIDES } from "./text";
import type { Guide } from "./types";

export type { Block, Guide } from "./types";

/** Stamp every guide in a file with the date that file was last revised. */
const dated = (g: Record<string, Guide>, updated: string) => Object.fromEntries(Object.entries(g).map(([k, v]) => [k, { updated, ...v }]));

/** Hand-written guides by tool id. Tools without one fall back to generated copy. Update a file's date when you revise it. */
export const GUIDES: Record<string, Guide> = {
  ...dated(MATH_GUIDES, "2026-12-08"),
  ...dated(TEXT_GUIDES, "2026-12-08"),
  ...dated(AUDIO_GUIDES, "2026-12-08"),
  ...dated(PDF_GUIDES, "2026-12-08"),
  ...dated(IMAGE_GUIDES, "2026-12-08"),
  ...dated(MEDIA_GUIDES, "2026-12-08"),
  ...dated(DEV_GUIDES, "2026-12-08"),
  ...dated(EVERYDAY_GUIDES, "2026-12-08"),
  ...dated(WORK_GUIDES, "2026-12-08"),
  ...dated(CONVERTER_GUIDES, "2026-12-08"),
  ...dated(CONVERTER_GUIDES_2, "2026-12-08"), ...dated(HASH_GUIDES, "2026-12-08"), ...dated(HASH_GUIDES_2, "2026-12-09"), ...dated(UNIT_GUIDES, "2026-12-09"), ...dated(MONEY_GUIDES, "2026-12-09"), ...dated(TEXT_GUIDES_2, "2026-12-09"), ...dated(PDF_GUIDES_2, "2026-12-09"), ...dated(IMAGE_GUIDES_2, "2026-12-09"), ...dated(VIDEO_GUIDES_2, "2026-12-09"), ...dated(AUDIO_GUIDES_2, "2026-12-09"),
};
