import type { Metadata } from "next";
import { fitDescription, fitTitle, pageMeta } from "@/config/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DashboardSearch } from "@/components/app/DashboardSearch";
import { ToolCard } from "@/components/app/ToolCard";
import { CAT_ICON } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumb, collectionPage, graph } from "@/config/schema";
import { AppShell } from "@/components/shell/AppShell";
import { ACTIVE_CATEGORIES, CATEGORY_MAP, toolsByCategory } from "@/registry";
import type { CategoryId } from "@/registry/types";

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
  const Icon = CAT_ICON[c.id];
  const jsonLd = graph(
    collectionPage({ name: c.name, description: c.description, path: `/categories/${c.id}`, items: list.map((t) => ({ name: t.name, path: `/tools/${t.id}` })) }),
    breadcrumb([["Tools", "/tools"], [c.name, `/categories/${c.id}`]]),
    ...(c.faq.length ? [{ "@type": "FAQPage", mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }] : []),
  );
  return (
    <AppShell crumb={c.name}>
        <main id="main" className="dash2 dash2--cat">
          <JsonLd data={jsonLd} />
          <header className="dhero dhero--sm dhero--cat">
            <span className="qa__icon" data-cat={c.id}>
              <Icon size={22} />
            </span>
            <div>
              <h1>{c.name}</h1>
              <p>{c.intro}</p>
            </div>
          </header>
          <DashboardSearch category={c.id} placeholder={`Search ${list.length} ${c.short.toLowerCase()} tools…`} categories={[]}>
            <section className="section" aria-label={`${c.name} list`}>
              <div className="section__head">
                <h2>
                  {list.length} {list.length === 1 ? "tool" : "tools"}
                </h2>
              </div>
              <div className="grid">
                {list.map((t) => (
                  <ToolCard key={t.id} t={t} />
                ))}
              </div>
            </section>
          </DashboardSearch>
          {c.faq.length > 0 && (
            <section className="section prose" aria-labelledby="faq">
              <div className="section__head">
                <h2 id="faq">Questions</h2>
              </div>
              <dl className="faq">
                {c.faq.map((f) => (
                  <div key={f.q}>
                    <dt>{f.q}</dt>
                    <dd>{f.a}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
          <section className="section" aria-labelledby="rel">
            <div className="section__head">
              <h2 id="rel">Related categories</h2>
            </div>
            <div className="chips">
              {c.related.filter((r) => ACTIVE_CATEGORIES.some((a) => a.id === r)).map((r) => (
                <Link key={r} className="chip" href={`/categories/${r}`}>
                  {CATEGORY_MAP[r].name}
                </Link>
              ))}
            </div>
          </section>
        </main>
    </AppShell>
  );
}
