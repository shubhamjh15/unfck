import type { ToolDef } from "../types";
import { dataTools } from "./data";
import { calculatorTools } from "./calculators";
import { unitTools } from "./units";
import { mathTools } from "./math";
import { imageTools } from "./image";
import { pdfTools } from "./pdf";
import { generatorTools } from "./generators";
import { studioTools } from "./studio";
import { deviceTools } from "./device";
import { audioTools } from "./audio";
import { videoTools } from "./video";
import { colorTools } from "./color";
import { datetimeTools } from "./datetime";
import { archiveTools } from "./archive";
import { documentTools } from "./document";
import { webTools } from "./web";
import { plan2026Tools } from "./plan2026";

/** Remaining categories are appended here as their engines land. */
export const extraTools: ToolDef[] = [...studioTools, ...deviceTools, ...audioTools, ...videoTools, ...colorTools, ...datetimeTools, ...archiveTools, ...documentTools, ...webTools, ...pdfTools, ...imageTools, ...dataTools, ...calculatorTools, ...unitTools, ...mathTools, ...generatorTools, ...plan2026Tools];
