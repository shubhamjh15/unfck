import type { ToolDef } from "../types";
import { dataTools } from "./data";
import { calculatorTools } from "./calculators";
import { unitTools } from "./units";
import { mathTools } from "./math";
import { imageTools } from "./image";
import { pdfTools } from "./pdf";
import { generatorTools } from "./generators";
import { studioTools } from "./studio";

/** Remaining categories are appended here as their engines land. */
export const extraTools: ToolDef[] = [...studioTools, ...pdfTools, ...imageTools, ...dataTools, ...calculatorTools, ...unitTools, ...mathTools, ...generatorTools];
