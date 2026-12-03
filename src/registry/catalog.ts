import { CATEGORY_MAP, TOOLS } from "./index";
import type { CatalogItem } from "./search";
import type { ToolDef } from "./types";

export const toCatalogItem = (t: ToolDef): CatalogItem => ({
  id: t.id,
  name: t.name,
  description: t.description,
  category: t.category,
  categoryName: CATEGORY_MAP[t.category].name,
  keywords: t.keywords,
  aliases: t.aliases,
  formats: [...new Set([...t.inputFormats, ...t.outputFormats].filter((f) => !["text", "values", "any"].includes(f)))],
  featured: t.isFeatured,
  addedAt: t.addedAt,
});

export const CATALOG: CatalogItem[] = TOOLS.map(toCatalogItem);
