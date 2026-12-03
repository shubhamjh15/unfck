import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CategoryRail, MobileCategories } from "@/components/app/CategoryRail";
import { DashboardSearch } from "@/components/app/DashboardSearch";
import { Footer } from "@/components/app/Footer";
import { SponsorRail } from "@/components/app/SponsorRail";
import { ToolCard } from "@/components/app/ToolCard";
import { Topbar } from "@/components/app/Topbar";
import { ACTIVE_CATEGORIES, CATEGORY_MAP, toolsByCategory } from "@/registry";
import type { CategoryId } from "@/registry/types";
import "../../app.css";

export const dynamicParams = false;
export function generateStaticParams() {
  return ACTIVE_CATEGORIES.map((c) => ({ category: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const c = CATEGORY_MAP[category as CategoryId];
  if (!c) return {};
  const n = toolsByCategory(c.id).length;
  return { title: `${c.name}: ${n} free tools`, description: `${c.description} ${n} tools, free, no account, nothing uploaded.`, alternates: { canonical: `/categories/${c.id}` } };
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const c = CATEGORY_MAP[category as CategoryId];
  if (!c || !ACTIVE_CATEGORIES.includes(c)) notFound();
  const list = toolsByCategory(c.id);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Tools", item: "https://unfck.site/tools" },
      { "@type": "ListItem", position: 2, name: c.name, item: `https://unfck.site/categories/${c.id}` },
    ],
  };
  return (
    <>
      <Topbar current="tools" />
      <div className="dash">
        <CategoryRail current={c.id} />
        <main id="main" className="dash__main">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
          <ol className="crumbs" aria-label="Breadcrumb">
            <li>
              <Link href="/tools">Tools</Link>
            </li>
            <li aria-current="page">{c.name}</li>
          </ol>
          <header className="dash__head" style={{ marginTop: 12 }}>
            <h1>{c.name}</h1>
            <p style={{ maxWidth: "70ch" }}>{c.intro}</p>
          </header>
          <MobileCategories current={c.id} />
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
        <SponsorRail />
      </div>
      <Footer />
    </>
  );
}
