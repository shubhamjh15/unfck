import type { ToolDef } from "../types";
import { dataTools } from "./data";
import { calculatorTools } from "./calculators";
import { unitTools } from "./units";

/** Remaining categories are appended here as their engines land. */
export const extraTools: ToolDef[] = [...dataTools, ...calculatorTools, ...unitTools];
