import type { Metadata } from "next";
import { fitDescription, fitTitle, pageMeta } from "@/config/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { I } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { GuideBlocks } from "@/components/tool/GuideBlocks";
import { makeLinkify } from "@/components/tool/linkify";
import { mentionedTools, plainText } from "@/registry/linker";
import { AppShell } from "@/components/shell/AppShell";
import { ToolHeader } from "@/components/shell/ToolHeader";
import ToolRunner from "@/components/tool/ToolRunner";
import { ContinueWith } from "@/components/tool/ContinueWith";
import { Toc } from "@/components/tool/Toc";
import { howToForTool } from "@/registry/howto";
import { SponsorNote } from "@/components/v2/SponsorWall";
import { LinkThis } from "@/components/tool/LinkThis";
import { ORG_ID, WEBSITE_ID, founderPerson } from "@/config/schema";
import { SITE } from "@/config/site";
import { CATEGORY_MAP, TOOLS, TOOL_MAP, continueWith, relatedTools } from "@/registry";
import type { ToolDef } from "@/registry/types";
import { toolContent } from "@/registry/content";
import { GUIDES } from "@/registry/guides";
import { seoFor } from "@/registry/seo";
import "../../v2/tool.css";

export const dynamicParams = false;

/** The label-style meta line under the tool name: what goes in, what comes out, where it runs. */
function metaLine(t: ToolDef) {
  const f = (a: string[]) => (a.length > 3 ? `${a.slice(0, 3).join(", ")} +${a.length - 3}` : a.join(", ")).toUpperCase();
  const outs = t.outputFormats.filter((x) => x !== "info");
  if (t.kind === "file") {
    const io = !t.outputFormats.length ? `${f(t.inputFormats)} in, same format out` : !outs.length ? `${f(t.inputFormats)} → Report` : `${f(t.inputFormats)} → ${f(outs)}`;
    return `${io} · Runs in this tab, nothing uploaded`;
  }
  if (t.kind === "form") return "Answers as you type · Nothing leaves this tab";
  if (t.kind === "generate") return "Made in this tab · Nothing leaves it";
  if (t.kind === "text" || t.kind === "text2") return `${t.live ? "Live as you type" : "Run with Ctrl + Enter"} · Nothing leaves this tab`;
  return "Runs in this tab · Nothing uploaded";
}
export function generateStaticParams() {
  return TOOLS.map((t) => ({ slug: t.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = TOOL_MAP[slug];
  if (!t) return {};
  const g = GUIDES[t.id];
  const seo = seoFor(t.id);
  // "no upload" only means something for tools that take a file
  const title =
    seo?.title ??
    g?.title ??
    (t.kind === "file"
      ? fitTitle([`${t.name}: free, online, no upload`, `${t.name}: free, no upload`, `${t.name}, free online`, t.name])
      : fitTitle([`${t.name}: free online, instant results`, `${t.name}: free, instant`, `${t.name}, free online`, t.name]));
  const description =
    seo?.description ??
    g?.description ??
    fitDescription(t.kind === "file" ? `${t.description} Free, no sign-up, and it runs in your browser so your files never leave your device.` : `${t.description} Free and instant, no sign-up. Works in any browser, and what you type never leaves your device.`);
  const meta = pageMeta({ title, description, path: `/tools/${t.id}`, image: `/og/t/${t.id}.jpg`, imageAlt: `${t.name} on UNFCK` });
  return {
    ...meta,
    // plain-Markdown twin for AI assistants and agents (built by src/app/md)
    alternates: { ...meta.alternates, types: { "text/markdown": `/tools/${t.id}.md` } },
    keywords: [...new Set([...(seo ? [seo.keyword, ...seo.also] : []), ...t.keywords, ...t.aliases])].slice(0, 20),
  };
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = TOOL_MAP[slug];
  if (!t) notFound();
  const cat = CATEGORY_MAP[t.category];
  const raw = toolContent(t);
  const c = { ...raw, faq: raw.faq.filter((f, k, a) => a.findIndex((x) => x.q === f.q) === k) };
  const guide = GUIDES[t.id];
  const next = continueWith(t, 4);
  const rel = relatedTools(t, 8, guide ? mentionedTools(guide, t.id) : []).filter((r) => !next.includes(r)).slice(0, 6);
  const lk = makeLinkify(t.id);
  const jsonLd = [
    {
      // Service + additionalType instead of WebApplication: a SoftwareApplication without an
      // aggregateRating fails rich-result validation, and an invented rating breaks Google's
      // spam policy (Orlume B3). The tool is free, so the offer is a single price-0 Offer.
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE.url}/tools/${t.id}#tool`,
      additionalType: "https://schema.org/SoftwareApplication",
      name: t.name,
      description: t.description,
      url: `${SITE.url}/tools/${t.id}`,
      serviceType: t.name,
      category: cat.name,
      ...(t.aliases.length ? { alternateName: t.aliases.slice(0, 5) } : {}),
      areaServed: "Worldwide",
      availableChannel: { "@type": "ServiceChannel", serviceUrl: `${SITE.url}/tools/${t.id}`, name: "Runs in the web browser" },
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock", url: `${SITE.url}/tools/${t.id}` },
      image: `${SITE.url}/og/t/${t.id}.jpg`,
      provider: { "@id": ORG_ID },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${SITE.url}/tools/${t.id}#page`,
      url: `${SITE.url}/tools/${t.id}`,
      name: t.name,
      description: t.description,
      inLanguage: "en",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": `${SITE.url}/tools/${t.id}#tool` },
      primaryImageOfPage: `${SITE.url}/og/t/${t.id}.jpg`,
      ...(guide ? { author: founderPerson(), ...(guide.updated ? { dateModified: guide.updated } : {}) } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Tools", item: `${SITE.url}/tools` },
        { "@type": "ListItem", position: 2, name: cat.name, item: `${SITE.url}/categories/${cat.id}` },
        { "@type": "ListItem", position: 3, name: t.name, item: `${SITE.url}/tools/${t.id}` },
      ],
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plainText(f.a) } })) },
  ];

  // the phrasings people really type, shown once so the page carries the words it answers to
  const aka = [...t.aliases, ...t.keywords]
    .map((x) => x.trim())
    .filter((x, k, a) => x && x.toLowerCase() !== t.name.toLowerCase() && a.findIndex((y) => y.toLowerCase() === x.toLowerCase()) === k)
    .slice(0, 8);
  const studio = t.layout === "studio";
  // a studio page's landmark is the studio itself; the guide below it is a plain region
  const Wrap = studio ? "div" : "main";
  const toc: [string, string][] = [
    ["about", "About this tool"],
    ...(c.uses.length ? [["uses", "When you’d use it"] as [string, string]] : []),
    ...(c.example ? [["example", "Example"] as [string, string]] : []),
    ...c.sections.map((sec, k) => [`g${k}`, sec.h] as [string, string]),
    ["how", "How to use it"],
    ["facts", "At a glance"],
    ...(c.limitations.length ? [["limits", "Limitations"] as [string, string]] : []),
    ["privacy", "Privacy"],
    ["faq", "Questions"],
    ...(rel.length ? [["related", "Related tools"] as [string, string]] : []),
  ];
  return (
    <AppShell
      studio={studio}
      crumb={
        <ol className="crumbs">
          <li>
            <Link href={`/categories/${cat.id}`}>{cat.nav}</Link>
          </li>
          <li aria-current="page">{t.name}</li>
        </ol>
      }
    >
      <JsonLd data={jsonLd} />
      {studio && (
        <main className="studio-host" id="main">
          {/* studios render client-side; the page heading must exist in the static HTML */}
          <h1 className="sr-only">{seoFor(t.id)?.h1 ?? t.name}</h1>
          <ToolRunner tool={t} />
        </main>
      )}
      <Wrap id={studio ? undefined : "main"} className={`tp${studio ? " tp--after" : ""}`} data-kind={t.kind}>
        {!studio && (
          <div className="tp__work">
            <ToolHeader id={t.id} name={seoFor(t.id)?.h1 ?? t.name} description={seoFor(t.id)?.lead ?? t.description} meta={metaLine(t)} />
            <ToolRunner tool={t} example={c.example ? { input: c.example.input, opts: c.example.opts } : undefined} />
          </div>
        )}
        {!studio && next.length > 0 && (
          <div className="tp__next">
            <ContinueWith tools={next.map((x) => ({ id: x.id, name: x.name, description: x.description, accept: x.kind === "file" ? x.accept : undefined }))} />
          </div>
        )}
        <div className="guide">
          <Toc items={toc} />
          <article className="guide__body">
            <section aria-labelledby="about">
              <h2 id="about">About this tool</h2>
              {guide && (
                <p className="byline">
                  By{" "}
                  <Link href="/about#founder" rel="author">
                    {SITE.founder.name}
                  </Link>
                  , founder of {SITE.name}
                  {guide.updated && (
                    <>
                      {" "}
                      · Updated <time dateTime={guide.updated}>{new Date(`${guide.updated}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time>
                    </>
                  )}
                </p>
              )}
              {c.about.map((p, k) => (
                <p key={k} className={k === 0 ? "lede" : undefined}>
                  {lk(p)}
                </p>
              ))}
              {howToForTool(t.id).slice(0, 2).map((h) => (
                <p key={h.slug} className="aka">
                  <span className="label">Step-by-step guide</span>{" "}
                  <Link href={`/how-to/${h.slug}`} className="ulink">
                    {h.h1}
                  </Link>
                </p>
              ))}
              {aka.length > 0 && (
                <p className="aka">
                  <span className="label">Also searched as</span> {aka.join(" · ")}
                </p>
              )}
            </section>
            {c.uses.length > 0 && (
              <section aria-labelledby="uses">
                <h2 id="uses">When you&rsquo;d use it</h2>
                <ul className="bullets">
                  {c.uses.map((u) => (
                    <li key={u}>{lk(u)}</li>
                  ))}
                </ul>
              </section>
            )}
            {c.example && (
              <section aria-labelledby="example">
                <h2 id="example">Example</h2>
                <p className="ex__note">A real run of this tool, recorded when the page was built.</p>
                <div className="ex">
                  <div className="ex__side">
                    <span className="label">Input</span>
                    {c.example.input.text !== undefined && <pre className="ex__pre" tabIndex={0}>{c.example.input.text}</pre>}
                    {c.example.input.text2 !== undefined && <pre className="ex__pre" tabIndex={0}>{c.example.input.text2}</pre>}
                    {c.exampleInputs.length > 0 && (
                      <dl className="facts">
                        {c.exampleInputs.map(([k, v]) => (
                          <div key={k}>
                            <dt>{k}</dt>
                            <dd>{v}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>
                  <div className="ex__side">
                    <span className="label">Result</span>
                    {c.example.text && <pre className="ex__pre" tabIndex={0}>{c.example.text}</pre>}
                    {c.example.stats && c.example.stats.length > 0 && (
                      <dl className="facts">
                        {c.example.stats.map((st) => (
                          <div key={st.label}>
                            <dt>{st.label}</dt>
                            <dd>{st.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    {c.example.table && (
                      <div className="ex__table" tabIndex={0} role="region" aria-label="Example result table">
                        <table>
                          <thead>
                            <tr>
                              {c.example.table.columns.map((col) => (
                                <th key={col}>{col}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {c.example.table.rows.map((r, k) => (
                              <tr key={k}>
                                {r.map((v, j) => (
                                  <td key={j}>{v}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              </section>
            )}
            {c.sections.map((sec, k) => (
              <section key={sec.h} aria-labelledby={`g${k}`}>
                <h2 id={`g${k}`}>{sec.h}</h2>
                {GuideBlocks({ body: sec.body, lk })}
              </section>
            ))}
            <section aria-labelledby="how">
              <h2 id="how">How to use it</h2>
              <ol className="steps">
                {c.steps.map((s, k) => (
                  <li key={k}>{lk(s)}</li>
                ))}
              </ol>
            </section>
            <section aria-labelledby="facts">
              <h2 id="facts">At a glance</h2>
              <dl className="glance">
                {c.facts.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </section>
            {c.limitations.length > 0 && (
              <section aria-labelledby="limits">
                <h2 id="limits">Limitations</h2>
                <ul className="bullets">
                  {c.limitations.map((l) => (
                    <li key={l}>{lk(l)}</li>
                  ))}
                </ul>
              </section>
            )}
            <section aria-labelledby="privacy">
              <h2 id="privacy">Privacy</h2>
              <p>{c.privacy}</p>
              <p>
                <Link className="ulink" href="/privacy">
                  How UNFCK handles privacy
                </Link>
              </p>
            </section>
            <section aria-labelledby="faq">
              <h2 id="faq">Questions</h2>
              <dl className="qa">
                {c.faq.map((f) => (
                  <div key={f.q} className="qa__item">
                    <dt>{f.q}</dt>
                    <dd>{lk(f.a)}</dd>
                  </div>
                ))}
              </dl>
            </section>
            {rel.length > 0 && (
              <section aria-labelledby="related">
                <h2 id="related">Related tools</h2>
                <ul className="idx">
                  {rel.map((r) => (
                    <li key={r.id}>
                      <Link href={`/tools/${r.id}`} prefetch={false} className="idx__row">
                        <span className="idx__name">{r.name}</span>
                        <span className="idx__desc">{r.description}</span>
                        <I.arrow size={18} className="idx__arrow" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <LinkThis url={`${SITE.url}/tools/${t.id}`} name={seoFor(t.id)?.h1 ?? t.name} />
          </article>
          <SponsorNote seed={TOOLS.indexOf(t)} total={TOOLS.length} />
        </div>
      </Wrap>
    </AppShell>
  );
}
