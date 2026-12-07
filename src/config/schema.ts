import { SITE } from "./site";

/**
 * Shared schema.org builders. Every page links back to the same Organization
 * and WebSite nodes (declared in full on the home page) by @id, so search
 * engines and AI crawlers resolve one entity instead of many anonymous ones.
 */
export const ORG_ID = `${SITE.url}/#org`;
export const WEBSITE_ID = `${SITE.url}/#website`;
export const FOUNDER_ID = `${SITE.url}/about#founder`;

/** The founder as a schema.org Person; referenced as author of hand-written guides. */
export const founderPerson = () => ({
  "@type": "Person",
  "@id": FOUNDER_ID,
  name: SITE.founder.name,
  jobTitle: "Founder",
  description: SITE.founder.role,
  url: `${SITE.url}/about#founder`,
  worksFor: { "@id": ORG_ID },
  sameAs: SITE.founder.profiles,
});
const abs = (path: string) => (path.startsWith("http") ? path : `${SITE.url}${path === "/" ? "" : path}`);

export function breadcrumb(items: [name: string, path: string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
  };
}

type PageType = "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";

/** A page node, tied to the site and publisher. */
export function webPage({ type = "WebPage", name, description, path, extra }: { type?: PageType; name: string; description: string; path: string; extra?: Record<string, unknown> }) {
  return {
    "@type": type,
    "@id": `${abs(path)}#page`,
    url: abs(path),
    name,
    description,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
    ...extra,
  };
}

/** CollectionPage whose main entity is an ItemList of links. */
export function collectionPage({ name, description, path, items }: { name: string; description: string; path: string; items: { name: string; path: string }[] }) {
  return webPage({
    type: "CollectionPage",
    name,
    description,
    path,
    extra: {
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: items.length,
        itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, url: abs(it.path) })),
      },
    },
  });
}

export const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });
