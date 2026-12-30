import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { I } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { AdPop, AdSlot } from "@/components/v2/AdSlot";
import { AppShell } from "@/components/shell/AppShell";
import { ORG_ID } from "@/config/schema";
import { fitDescription, fitTitle, pageMeta } from "@/config/seo";
import { SITE } from "@/config/site";
import { TOOL_MAP } from "@/registry";
import { COMPETITORS, COMPETITOR_MAP, FACTS_CHECKED, FACTS_CHECKED_LABEL, UNFCK_FACTS } from "@/registry/compare";
import "@/app/v2/compare-pages.css";

export const dynamicParams = false;
export function generateStaticParams() {
  return COMPETITORS.map((c) => ({ slug: c.slug }));
}
const year = FACTS_CHECKED.slice(0, 4);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = COMPETITOR_MAP[(await params).slug];
  if (!c) return {};
  return pageMeta({
    title: fitTitle([`Best ${c.name} Alternatives (${year}): Free, No Upload`, `Best ${c.name} Alternatives in ${year}`, `${c.name} Alternatives (${year})`]),
    description: fitDescription(`The best ${c.name} alternatives in ${year}, compared on limits, sign-up and privacy. UNFCK is free with no daily cap, no account and no uploads. Facts checked ${year}.`),
    path: `/alternatives/${c.slug}`,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const c = COMPETITOR_MAP[(await params).slug];
  if (!c) notFound();
  // the other real options for the same job (same kind first), each with its checked limits
  const rivals = [...COMPETITORS.filter((x) => x.slug !== c.slug && x.kind === c.kind), ...COMPETITORS.filter((x) => x.slug !== c.slug && x.kind !== c.kind && c.kind === "convert")].slice(0, 5);
  const url = `${SITE.url}/alternatives/${c.slug}`;
  const faq = [
    { q: `What is the best free ${c.name} alternative?`, a: `UNFCK: ${UNFCK_FACTS.free} ${UNFCK_FACTS.account} Files are processed in your browser and never uploaded.` },
    { q: `Is there a ${c.name} alternative that doesn't upload files?`, a: `Yes. UNFCK runs every tool inside your browser, so your files never leave your device.${c.desktop.text.startsWith("Not stated") ? "" : ` ${c.name}'s own option: ${c.desktop.text}`}` },
    { q: `Why do people look for ${c.name} alternatives?`, a: `Usually because of the free limits (${c.free.text.replace(/\.$/, "")}) or because files are uploaded (${c.uploads.text.charAt(0).toLowerCase() + c.uploads.text.slice(1).replace(/\.$/, "")}).` },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `${url}#page`, url, name: `Best ${c.name} alternatives`, dateModified: FACTS_CHECKED, about: { "@type": "Brand", name: c.name, url: c.url }, publisher: { "@id": ORG_ID }, inLanguage: "en" },
      { "@type": "ItemList", name: `${c.name} alternatives`, itemListElement: [{ "@type": "ListItem", position: 1, name: "UNFCK", url: SITE.url }, ...rivals.map((r, k) => ({ "@type": "ListItem", position: k + 2, name: r.name, url: r.url }))] },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Compare", item: `${SITE.url}/compare` }, { "@type": "ListItem", position: 2, name: `${c.name} alternatives`, item: url }] },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <AppShell crumb={<ol className="crumbs"><li><a href="/compare">Compare</a></li><li aria-current="page">{c.name} alternatives</li></ol>}>
      <main id="main" className="vspage">
        <JsonLd data={jsonLd} />
        <article className="vs">
          <header className="vs__head">
            <p className="label vs__kick">Alternatives · Checked {FACTS_CHECKED_LABEL}</p>
            <h1 className="vs__h1">The best {c.name} alternatives</h1>
            <p className="vs__lede">
              <strong>Short answer:</strong> UNFCK is the best free {c.name} alternative if you want no daily limits, no account and no uploads: every tool runs in your browser. Below, every option with its real limits, from each site&rsquo;s own pages.
            </p>
          </header>

          <section className="vs__sec" aria-labelledby="why">
            <h2 id="why">Why people switch from {c.name}</h2>
            <ul className="vs__cards">
              <li>
                <b>Free limits.</b> {c.free.text}
              </li>
              <li>
                <b>Uploads.</b> {c.uploads.text}
              </li>
              <li>
                <b>Account.</b> {c.account.text}
              </li>
            </ul>
          </section>

          <section className="vs__sec" aria-labelledby="ranked">
            <h2 id="ranked">{c.name} alternatives, ranked for free and private use</h2>
            <ol className="alt">
              <li className="alt__item alt__item--us">
                <div className="alt__head">
                  <span className="alt__n num">1</span>
                  <h3>UNFCK</h3>
                  <span className="label alt__tag">Free · No sign-up · No upload</span>
                </div>
                <p>{UNFCK_FACTS.free} {UNFCK_FACTS.account} Files are processed in your browser and never uploaded.</p>
                <ul className="alt__tools">
                  {c.tools
                    .map((id) => TOOL_MAP[id])
                    .filter(Boolean)
                    .slice(0, 6)
                    .map((t) => (
                      <li key={t.id}>
                        <Link href={`/tools/${t.id}`}>
                          {t.name} <I.arrow size={14} />
                        </Link>
                      </li>
                    ))}
                </ul>
              </li>
              {rivals.map((r, k) => (
                <li key={r.slug} className="alt__item">
                  <div className="alt__head">
                    <span className="alt__n num">{k + 2}</span>
                    <h3>{r.name}</h3>
                  </div>
                  <p>
                    {r.summary} <b>Free:</b> {r.free.text}{" "}
                    <a className="vs__src" href={r.free.src} target="_blank" rel="nofollow noopener">
                      source
                    </a>
                  </p>
                  <p>
                    <b>Best for:</b> {r.bestFor}
                  </p>
                  <p>
                    <Link className="ulink" href={`/compare/unfck-vs-${r.slug}`}>
                      UNFCK vs {r.name}
                    </Link>
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section className="vs__sec" aria-labelledby="stay">
            <h2 id="stay">When to stay with {c.name}</h2>
            <p>{c.chooseThem}</p>
            <p>
              <Link className="ulink" href={`/compare/unfck-vs-${c.slug}`}>
                Full comparison: UNFCK vs {c.name}
              </Link>
            </p>
          </section>

          <section className="vs__sec" aria-labelledby="faq">
            <h2 id="faq">Questions</h2>
            <dl className="vs__faq">
              {faq.map((f) => (
                <div key={f.q}>
                  <dt>{f.q}</dt>
                  <dd>{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          <p className="vs__note">
            Facts about each service come from its own website, checked in {FACTS_CHECKED_LABEL}. Plans change; follow the source links to confirm. Spotted something out of date? <Link href="/contact">Tell us</Link>.
          </p>
        </article>
        <AdSlot kind="banner" flush />
      </main>
      <AdPop />
    </AppShell>
  );
}
