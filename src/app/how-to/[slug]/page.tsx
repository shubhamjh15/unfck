import type { Metadata } from "next";
import Link from "next/link";
import { AdPop, AdSlot } from "@/components/v2/AdSlot";
import { notFound } from "next/navigation";
import { I } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { AppShell } from "@/components/shell/AppShell";
import { GuideBlocks } from "@/components/tool/GuideBlocks";
import { ORG_ID, founderPerson } from "@/config/schema";
import { pageMeta } from "@/config/seo";
import { SITE } from "@/config/site";
import { TOOL_MAP } from "@/registry";
import { HOWTOS, HOWTO_MAP, HOWTO_UPDATED } from "@/registry/howto";
import "@/app/v2/compare-pages.css";
import "@/app/v2/howto.css";

export const dynamicParams = false;
export function generateStaticParams() {
  return HOWTOS.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const h = HOWTO_MAP[(await params).slug];
  if (!h) return {};
  return pageMeta({ title: h.metaTitle, description: h.description, path: `/how-to/${h.slug}`, image: `/og/t/${h.tool}.jpg`, imageAlt: h.h1 });
}

const dateLabel = new Date(`${HOWTO_UPDATED}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const h = HOWTO_MAP[(await params).slug];
  if (!h) notFound();
  const tool = TOOL_MAP[h.tool];
  const related = h.related.map((id) => TOOL_MAP[id]).filter(Boolean);
  const url = `${SITE.url}/how-to/${h.slug}`;
  const others = HOWTOS.filter((x) => x.slug !== h.slug);
  const cites = [...h.sources, ...h.methods.filter((m) => m.src).map((m) => ({ ...m.src!, publisher: "" }))].filter((x, k, a) => a.findIndex((y) => y.url === x.url) === k);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: h.h1,
        description: h.description,
        abstract: h.answer,
        url,
        mainEntityOfPage: url,
        datePublished: HOWTO_UPDATED,
        dateModified: HOWTO_UPDATED,
        author: founderPerson(),
        publisher: { "@id": ORG_ID },
        image: `${SITE.url}/og/t/${h.tool}.jpg`,
        inLanguage: "en",
        keywords: h.searched.join(", "),
        about: { "@id": `${SITE.url}/tools/${h.tool}#tool` },
        citation: cites.map((c) => ({ "@type": "CreativeWork", name: c.title, url: c.url })),
      },
      { "@type": "FAQPage", mainEntity: h.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "How-to guides", item: `${SITE.url}/how-to` }, { "@type": "ListItem", position: 2, name: h.h1, item: url }] },
    ],
  };
  const cta = (
    <Link href={`/tools/${h.tool}`} className="btn btn--primary btn--lg ht__cta">
      Open {tool?.name ?? "the tool"}, free <I.arrow size={18} className="arrow" />
    </Link>
  );
  return (
    <AppShell crumb={<ol className="crumbs"><li><Link href="/how-to">How-to</Link></li><li aria-current="page">{h.h1}</li></ol>}>
      <main id="main" className="htpage">
        <JsonLd data={jsonLd} />
        <article className="ht">
          <header className="ht__head">
            <p className="label">How-to · Updated {dateLabel}</p>
            <h1 className="ht__h1">{h.h1}</h1>
          </header>
          <section className="ht__answer" aria-labelledby="answer">
            <h2 id="answer" className="sr-only">
              Short answer
            </h2>
            <p>{h.answer}</p>
            <div className="ht__ctarow">
              {cta}
              <span className="ht__trust">No sign-up · Nothing uploaded · Works on any device</span>
            </div>
          </section>
          <ul className="ht__take" aria-label="Key points">
            {h.takeaways.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <nav className="ht__toc" aria-label="On this page">
            <p className="label">On this page</p>
            <ol>
              {h.methods.map((m) => (
                <li key={m.id}>
                  <a href={`#${m.id}`}>{m.h}</a>
                </li>
              ))}
              {(h.extra ?? []).map((e, k) => (
                <li key={k}>
                  <a href={`#x${k}`}>{e.h}</a>
                </li>
              ))}
              <li>
                <a href="#faq">Questions</a>
              </li>
            </ol>
          </nav>
          {h.methods.map((m, k) => (
            <section key={m.id} className="ht__sec" aria-labelledby={m.id}>
              <h2 id={m.id}>{m.h}</h2>
              {m.intro && <p>{m.intro}</p>}
              <ol className="ht__steps">
                {m.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
              {m.note && <p className="ht__note">{m.note}</p>}
              {m.src && (
                <p className="ht__src">
                  Steps from{" "}
                  <a href={m.src.url} target="_blank" rel="noopener">
                    {m.src.title}
                  </a>
                </p>
              )}
              {m.id === "any" && <div className="ht__inline">{cta}</div>}
              {k === 0 && <AdSlot kind="banner" />}
            </section>
          ))}
          {(h.extra ?? []).length > 0 && <AdSlot kind="box" more />}
          {(h.extra ?? []).map((e, k) => (
            <section key={k} className="ht__sec" aria-labelledby={`x${k}`}>
              <h2 id={`x${k}`}>{e.h}</h2>
              {GuideBlocks({ body: e.body })}
            </section>
          ))}
          <AdSlot kind="box" />
          <section className="ht__sec" aria-labelledby="faq">
            <h2 id="faq">Questions</h2>
            <dl className="ht__faq">
              {h.faq.map((f) => (
                <div key={f.q}>
                  <dt>{f.q}</dt>
                  <dd>{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section className="ht__sec" aria-labelledby="src">
            <h2 id="src">Sources</h2>
            <ul className="ht__sources">
              {h.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener">
                    {s.title}
                  </a>{" "}
                  <span>· {s.publisher}</span>
                </li>
              ))}
            </ul>
          </section>
          <AdSlot kind="banner" more flush />
          <section className="ht__sec" aria-labelledby="tools">
            <h2 id="tools">Related free tools</h2>
            <ul className="vs__tools">
              {[tool, ...related].filter(Boolean).map((t) => (
                <li key={t!.id}>
                  <Link href={`/tools/${t!.id}`}>
                    <b>{t!.name}</b>
                    <span>{t!.description}</span>
                    <I.arrow size={18} />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <section className="ht__sec" aria-labelledby="more">
            <h2 id="more">More how-to guides</h2>
            <ul className="vs__pills">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/how-to/${o.slug}`}>{o.h1.replace(/ \(.*\)$/, "")}</Link>
                </li>
              ))}
            </ul>
          </section>
          <div className="ht__end">
            <p className="ht__endh">Do it now, free.</p>
            {cta}
          </div>
        </article>
      </main>
      <AdPop />
    </AppShell>
  );
}
