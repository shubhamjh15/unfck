import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Versus, versusFaq } from "@/components/compare/Versus";
import { JsonLd } from "@/components/JsonLd";
import { AdPop, AdSlot } from "@/components/v2/AdSlot";
import { AppShell } from "@/components/shell/AppShell";
import { ORG_ID } from "@/config/schema";
import { fitDescription, fitTitle, pageMeta } from "@/config/seo";
import { SITE } from "@/config/site";
import { COMPETITORS, COMPETITOR_MAP, FACTS_CHECKED } from "@/registry/compare";

export const dynamicParams = false;
export function generateStaticParams() {
  return COMPETITORS.map((c) => ({ slug: `unfck-vs-${c.slug}` }));
}
const year = FACTS_CHECKED.slice(0, 4);
const pick = (slug: string) => COMPETITOR_MAP[slug.replace(/^unfck-vs-/, "")];

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = pick((await params).slug);
  if (!c) return {};
  return pageMeta({
    title: fitTitle([`UNFCK vs ${c.name} (${year}): Free, No Upload, No Limits`, `UNFCK vs ${c.name} (${year}): Which Is Better?`, `UNFCK vs ${c.name} (${year})`, `UNFCK vs ${c.name}`]),
    description: fitDescription(`UNFCK vs ${c.name} compared on price, limits, sign-up and where your files go. UNFCK is a free ${c.name} alternative that never uploads your files. Checked ${year}.`),
    path: `/compare/unfck-vs-${c.slug}`,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const c = pick((await params).slug);
  if (!c) notFound();
  const url = `${SITE.url}/compare/unfck-vs-${c.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `${url}#page`, url, name: `UNFCK vs ${c.name}`, dateModified: FACTS_CHECKED, about: [{ "@id": ORG_ID }, { "@type": "Brand", name: c.name, url: c.url }], publisher: { "@id": ORG_ID }, inLanguage: "en" },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Compare", item: `${SITE.url}/compare` }, { "@type": "ListItem", position: 2, name: `UNFCK vs ${c.name}`, item: url }] },
      { "@type": "FAQPage", mainEntity: versusFaq(c).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <AppShell crumb={<ol className="crumbs"><li><a href="/compare">Compare</a></li><li aria-current="page">UNFCK vs {c.name}</li></ol>}>
      <main id="main" className="vspage">
        <JsonLd data={jsonLd} />
        <Versus c={c} />
        <AdSlot kind="banner" flush />
      </main>
      <AdPop />
    </AppShell>
  );
}
