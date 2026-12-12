import { execSync } from "node:child_process";
import type { MetadataRoute } from "next";
import { SITE } from "@/config/site";
import { ACTIVE_CATEGORIES, TOOLS } from "@/registry";

export const dynamic = "force-static";

/**
 * lastmod must be honest or Google ignores it: use the date of the last commit
 * (when the content really changed), not the build time, which would mark every
 * URL as changed on every deploy. Google ignores changefreq and priority.
 */
function lastCommit(): Date {
  try {
    return new Date(execSync("git log -1 --format=%cI", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim());
  } catch {
    return new Date();
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = lastCommit();
  const page = (path: string) => ({ url: `${SITE.url}${path}`, lastModified });
  return [
    page("/"),
    page("/tools"),
    page("/categories"),
    ...ACTIVE_CATEGORIES.map((c) => page(`/categories/${c.id}`)),
    ...TOOLS.map((t) => page(`/tools/${t.id}`)),
    ...["/about", "/privacy", "/terms", "/contact", "/support", "/sponsor"].map((p) => page(p)),
  ];
}
