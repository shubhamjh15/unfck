/**
 * Hand-written page copy per tool: a specific intro (used when the tool has no
 * `about` in the registry) and concrete situations it is used in. Kept apart
 * from the registry so tool definitions stay light for the client bundle; only
 * the static tool pages import this.
 */
export type Copy = { intro?: string; uses: string[] };
type Raw = Record<string, [intro: string | null, uses: string[]]>;

import { text } from "./text";
import { developer } from "./developer";
import { security } from "./security";
import { web } from "./web";
import { media } from "./media";
import { image } from "./image";
import { pdf } from "./pdf";
import { data } from "./data";
import { calculators } from "./calculators";
import { math } from "./math";
import { units } from "./units";
import { misc } from "./misc";

const ALL: Raw = { ...text, ...developer, ...security, ...web, ...media, ...image, ...pdf, ...data, ...calculators, ...math, ...units, ...misc };

export const COPY: Record<string, Copy> = Object.fromEntries(Object.entries(ALL).map(([id, [intro, uses]]) => [id, { intro: intro ?? undefined, uses }]));
export type { Raw };
