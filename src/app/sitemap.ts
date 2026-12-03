import type { MetadataRoute } from "next";
import { SITE } from "@/config/site";
import { ACTIVE_CATEGORIES, TOOLS } from "@/registry";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly") => ({ url: `${SITE.url}${path}`, lastModified: now, changeFrequency, priority });
  return [
    page("/", 1, "weekly"),
    page("/tools", 0.9, "weekly"),
    page("/categories", 0.8, "weekly"),
    ...ACTIVE_CATEGORIES.map((c) => page(`/categories/${c.id}`, 0.8, "weekly")),
    ...TOOLS.map((t) => page(`/tools/${t.id}`, t.isFeatured ? 0.8 : 0.6)),
    ...["/about", "/privacy", "/terms", "/contact", "/support"].map((p) => page(p, 0.3, "yearly")),
  ];
}
