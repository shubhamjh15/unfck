import type { Metadata } from "next";
import { SITE } from "./site";

/**
 * One place that builds complete page metadata. Next.js replaces (does not
 * merge) `openGraph`/`twitter` per page, so every page gets the full set here:
 * canonical, og:type/url/title/description/image, twitter card.
 */
/**
 * Titles are absolute: no " · UNFCK" suffix. The suffix spent characters Google truncates and a
 * brand nobody searches yet; the page's own query goes first and stands alone (Orlume B2).
 */
export function pageMeta({ title, description, path, image = "/og.png", imageAlt, noindex = false }: { title: string; description: string; path: string; image?: string; imageAlt?: string; absoluteTitle?: boolean; noindex?: boolean }): Metadata {
  const full = title;
  const images = [{ url: image, width: 1200, height: 630, alt: imageAlt ?? full }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: SITE.name, locale: "en_US", url: path, title: full, description, images },
    twitter: { card: "summary_large_image", title: full, description, images: images.map((i) => i.url) },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** Longest title variant that fits in `max` characters (titles carry no brand suffix). */
export function fitTitle(variants: string[], max = 60) {
  return variants.find((v) => v.length <= max) ?? variants[variants.length - 1];
}

/** Trim a description to <= max chars at a sentence (or word) boundary. */
export function fitDescription(text: string, max = 158) {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const sentence = cut.lastIndexOf(". ");
  if (sentence > max * 0.55) return cut.slice(0, sentence + 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:\s]+$/, "") + "…";
}
