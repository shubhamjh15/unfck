import type { MetadataRoute } from "next";
import { SITE } from "@/config/site";

export const dynamic = "force-static";

/**
 * Nothing is disallowed. Pages that must stay out of search (/selftest,
 * /tools/recent, /tools/favorites) carry <meta name="robots" content="noindex">.
 * Blocking them here would hide that tag from Google, which then indexes the
 * bare URL anyway ("Indexed, though blocked by robots.txt").
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
