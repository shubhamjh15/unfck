import type { ToolDef } from "../types";
import { dataTools } from "./data";
import { calculatorTools } from "./calculators";
import { unitTools } from "./units";
import { mathTools } from "./math";
import { imageTools } from "./image";

/** Remaining categories are appended here as their engines land. */
export const extraTools: ToolDef[] = [...dataTools, ...calculatorTools, ...unitTools, ...mathTools, ...imageTools];
