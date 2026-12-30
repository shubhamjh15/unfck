import type { Metadata } from "next";
import { fitDescription, fitTitle, pageMeta } from "@/config/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Catalog } from "@/components/catalog/Catalog";
import { ToolRows } from "@/components/catalog/ToolIndex";
import { JsonLd } from "@/components/JsonLd";
import { AdPop, AdSlot } from "@/components/v2/AdSlot";
import { breadcrumb, collectionPage, graph } from "@/config/schema";
import { AppShell } from "@/components/shell/AppShell";
import { ACTIVE_CATEGORIES, CATEGORIES, CATEGORY_MAP, TOOL_MAP, toolsByCategory } from "@/registry";
import { hubV2 } from "@/registry/copy-v2";
import { CATEGORY_JOBS } from "@/registry/category-jobs";
import { HOWTOS } from "@/registry/howto";
import type { ToolDef } from "@/registry/types";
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
  const h = hubV2(c.id);
  if (h) return pageMeta({ title: h.title, description: h.description, path: `/categories/${c.id}`, image: `/og/${c.id}.png` });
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
  const h = hubV2(c.id);
  const get = (ids: string[]) => ids.map((id) => TOOL_MAP[id]).filter((x): x is ToolDef => !!x);
  const job = CATEGORY_JOBS[c.id];
  const guides = HOWTOS.filter(g => TOOL_MAP[g.tool]?.category === c.id);
  const groups = h ? h.groups.map((g) => ({ h: g.h, tools: get(g.tools) })) : [];
  // any tool on the shelf the written groups miss still gets listed
  const grouped = new Set(groups.flatMap((g) => g.tools.map((t) => t.id)));
  const rest = list.filter((t) => !grouped.has(t.id));
  if (rest.length) groups.push({ h: "More tools", tools: rest });
  const faq = [...(h?.faq ?? []), ...c.faq.filter((f) => !h?.faq.some((x) => x.q === f.q))];
  const shelves = h ? h.relatedShelves.map((n) => CATEGORIES.find((x) => x.name === n)?.id).filter((x): x is CategoryId => !!x) : c.related;
  const jsonLd = graph(
    collectionPage({ name: c.name, description: h?.description ?? c.description, path: `/categories/${c.id}`, items: list.map((t) => ({ name: t.name, path: `/tools/${t.id}` })) }),
    breadcrumb([["Home", "/"], [c.name, `/categories/${c.id}`]]),
    ...(faq.length ? [{ "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }] : []),
  );
  const related = shelves.filter((r) => ACTIVE_CATEGORIES.some((a) => a.id === r));
  return (
    <AppShell
      crumb={
        <ol className="crumbs">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li aria-current="page">{c.nav}</li>
        </ol>
      }
    >
      <main id="main" className="cpage">
        <JsonLd data={jsonLd} />
        <header className="cpage__head">
          <h1 className="cpage__h1">{c.name}</h1>
          <p className="cpage__lede">{h?.intro ?? c.intro}</p>
        </header>
        {h && (
          <section className="cpage__start" aria-labelledby="start">
            <h2 className="cpage__h2" id="start">
              Start here
            </h2>
            <ul className="cpage__rel">
              {get(h.start).map((t) => (
                <li key={t.id}>
                  <Link prefetch={false} href={`/tools/${t.id}`} className="ulink">
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        <Catalog total={list.length} cats={[{ id: c.id, name: c.nav, count: list.length }]} scope={c.id} scopeName={c.short.toLowerCase()}>
          {groups.length ? (
            groups.map((g) => (
              <section key={g.h} className="cpage__grp" aria-label={g.h}>
                <h2 className="cpage__gh label">{g.h}</h2>
                <ToolRows tools={g.tools} />
              </section>
            ))
          ) : (
            <ToolRows tools={list} />
          )}
        </Catalog>
        <AdSlot kind="banner" flush />
        {job && (
          <section className="cpage__sec" aria-labelledby="project">
            <h2 className="cpage__h2" id="project">{job[0]}</h2>
            <p className="cpage__lede">{job[1]}</p>
            <ul className="cpage__rel cpage__job">
              {get(job.slice(2)).map(t => <li key={t.id}><Link prefetch={false} className="ulink" href={`/tools/${t.id}`}>{t.name}</Link></li>)}
            </ul>
          </section>
        )}
        {guides.length > 0 && (
          <section className="cpage__sec" aria-labelledby="walkthroughs">
            <h2 className="cpage__h2" id="walkthroughs">Step-by-step guides</h2>
            <ul className="cpage__guides">
              {guides.map(g => <li key={g.slug}><Link prefetch={false} className="ulink" href={`/how-to/${g.slug}`}>{g.h1}</Link></li>)}
            </ul>
          </section>
        )}
        {faq.length > 0 && (
          <section className="cpage__sec" aria-labelledby="faq">
            <h2 className="cpage__h2" id="faq">
              Questions
            </h2>
            <dl className="faq">
              {faq.map((f) => (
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
                  <Link prefetch={false} href={`/categories/${r}`} className="ulink">
                    {CATEGORY_MAP[r].name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        <AdSlot kind="banner" more flush />
      </main>
      <AdPop />
    </AppShell>
  );
}
