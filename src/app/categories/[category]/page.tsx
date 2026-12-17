import type { Metadata } from "next";
import { fitDescription, fitTitle, pageMeta } from "@/config/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Catalog } from "@/components/catalog/Catalog";
import { ToolRows } from "@/components/catalog/ToolIndex";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumb, collectionPage, graph } from "@/config/schema";
import { AppShell } from "@/components/shell/AppShell";
import { ACTIVE_CATEGORIES, CATEGORY_MAP, toolsByCategory } from "@/registry";
import type { CategoryId } from "@/registry/types";
import "../../v2/catalog.css";

export const dynamicParams = false;
export function generateStaticParams() {
  return ACTIVE_CATEGORIES.map((c) => ({ category: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const c = CATEGORY_MAP[category as CategoryId];
  if (!c) return {};
  const n = toolsByCategory(c.id).length;
  return pageMeta({
    title: fitTitle([`${c.name}: ${n} free online tools, no upload`, `${c.name}: ${n} free tools, no upload`, `${c.name}: ${n} free tools`, c.name]),
    description: fitDescription(`${c.description} ${n} tools, free, no account, nothing uploaded.`),
    path: `/categories/${c.id}`,
    image: `/og/${c.id}.png`,
  });
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const c = CATEGORY_MAP[category as CategoryId];
  if (!c || !ACTIVE_CATEGORIES.includes(c)) notFound();
  const list = toolsByCategory(c.id);
  const jsonLd = graph(
    collectionPage({ name: c.name, description: c.description, path: `/categories/${c.id}`, items: list.map((t) => ({ name: t.name, path: `/tools/${t.id}` })) }),
    breadcrumb([["Tools", "/tools"], [c.name, `/categories/${c.id}`]]),
    ...(c.faq.length ? [{ "@type": "FAQPage", mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }] : []),
  );
  const related = c.related.filter((r) => ACTIVE_CATEGORIES.some((a) => a.id === r));
  return (
    <AppShell
      crumb={
        <ol className="crumbs">
          <li>
            <Link href="/categories">Categories</Link>
          </li>
          <li aria-current="page">{c.nav}</li>
        </ol>
      }
    >
      <main id="main" className="cpage">
        <JsonLd data={jsonLd} />
        <header className="cpage__head">
          <h1 className="cpage__h1">{c.name}</h1>
          <p className="cpage__lede">{c.intro}</p>
        </header>
        <Catalog total={list.length} cats={[{ id: c.id, name: c.nav, count: list.length }]} scope={c.id} scopeName={c.short.toLowerCase()}>
          <ToolRows tools={list} />
        </Catalog>
        {c.faq.length > 0 && (
          <section className="cpage__sec" aria-labelledby="faq">
            <h2 className="cpage__h2" id="faq">
              Questions
            </h2>
            <dl className="faq">
              {c.faq.map((f) => (
                <div key={f.q} className="faq__item">
                  <dt>{f.q}</dt>
                  <dd>{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
        {related.length > 0 && (
          <section className="cpage__sec" aria-labelledby="rel">
            <h2 className="cpage__h2" id="rel">
              Related shelves
            </h2>
            <ul className="cpage__rel">
              {related.map((r) => (
                <li key={r}>
                  <Link href={`/categories/${r}`} className="ulink">
                    {CATEGORY_MAP[r].name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </AppShell>
  );
}
