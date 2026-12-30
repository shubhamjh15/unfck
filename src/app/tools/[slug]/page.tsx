import type { Metadata } from "next";
import { fitDescription, fitTitle, pageMeta } from "@/config/seo";
import Link from "next/link";
import { AdPop, AdSlot } from "@/components/v2/AdSlot";
import { notFound } from "next/navigation";
import { I } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { PrimeTiles } from "@/components/tool/PrimeTiles";
import { GuideBlocks } from "@/components/tool/GuideBlocks";
import { makeLinkify } from "@/components/tool/linkify";
import { mentionedTools, plainText } from "@/registry/linker";
import { AppShell } from "@/components/shell/AppShell";
import { TaskLinks } from "@/components/tool/TaskLinks";
import { ToolHeader } from "@/components/shell/ToolHeader";
import { fileOutcome } from "@/registry/file-outcome";
import { WORKED_CASES } from "@/registry/worked-cases";
import ToolRunner from "@/components/tool/ToolRunner";
import { holdStyle } from "@/components/tool/custom/hold";
import { ContinueWith } from "@/components/tool/ContinueWith";
import { Toc } from "@/components/tool/Toc";
import { SAMPLE_EXERCISES } from "@/registry/sample-exercises";
import { methodSources } from "@/registry/method-sources";
import { howToForTool } from "@/registry/howto";
import { SponsorNote } from "@/components/v2/SponsorWall";
import { LinkThis } from "@/components/tool/LinkThis";
import { ORG_ID, WEBSITE_ID } from "@/config/schema";
import { SITE } from "@/config/site";
import { CATEGORY_MAP, TOOLS, TOOL_MAP, continueWith, relatedTools } from "@/registry";
import type { ToolDef } from "@/registry/types";
import { toolContent } from "@/registry/content";
import { GUIDES } from "@/registry/guides";
import { seoFor } from "@/registry/seo";
import { copyV2, linkedFrom } from "@/registry/copy-v2";
import { toolUpdated } from "@/registry/dates";
import "../../v2/tool.css";

export const dynamicParams = false;

/** The quiet line under the tool name: what goes in, what comes out, where it runs. */
function metaLine(t: ToolDef) {
  if (t.kind === "file") {
    const { input, output } = fileOutcome(t, true);
    return `${input} → ${output} · runs in this tab`;
  }
  if (t.kind === "form") return t.live === false ? "Press Calculate · runs in this tab" : "Answers as you type · runs in this tab";
  if (t.kind === "generate") return "Generated in this tab";
  if (t.kind === "text" || t.kind === "text2") return `${t.live ? "Live as you type" : "Run with Ctrl + Enter"} · runs in this tab`;
  return "Runs in this tab · nothing uploaded";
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
  const v2 = copyV2(t.id);
  // "no upload" only means something for tools that take a file
  const title =
    v2?.title ??
    seo?.title ??
    g?.title ??
    (t.kind === "file"
      ? fitTitle([`${t.name}: free, online, no upload`, `${t.name}: free, no upload`, `${t.name}, free online`, t.name])
      : fitTitle([`${t.name}: free online, instant results`, `${t.name}: free, instant`, `${t.name}, free online`, t.name]));
  const description =
    v2?.description ??
    seo?.description ??
    g?.description ??
    fitDescription(t.kind === "file" ? `${t.description} Free, no sign-up, and it runs in your browser so your files never leave your device.` : `${t.description} Free and instant, no sign-up. Works in any browser, and what you type never leaves your device.`);
  // The agent map in llms.txt documents the Markdown endpoint. Keep search
  // links on the usable HTML page instead of advertising a noindex twin.
  return pageMeta({ title, description, path: `/tools/${t.id}`, image: `/og/t/${t.id}.jpg`, imageAlt: `${t.name} on UNFCK` });
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = TOOL_MAP[slug];
  if (!t) notFound();
  const cat = CATEGORY_MAP[t.category];
  const raw = toolContent(t);
  const c = { ...raw, faq: raw.faq.filter((f, k, a) => a.findIndex((x) => x.q === f.q) === k) };
  const guide = GUIDES[t.id];
  const v2 = copyV2(t.id);
  const pick = (ids: string[]) => ids.map((id) => TOOL_MAP[id]).filter((x): x is ToolDef => !!x && x.id !== t.id);
  // hand-picked by what people do next; the computed lists only fill in for a tool without written copy
  const next = v2?.next.length ? pick(v2.next) : continueWith(t, 4);
  const own = v2?.related.length ? pick(v2.related).filter((r) => !next.includes(r)) : relatedTools(t, 8, guide ? mentionedTools(guide, t.id) : []).filter((r) => !next.includes(r)).slice(0, 6);
  // plus the tools that link here, so links between tools run both ways (up to 6 more)
  const back = pick(linkedFrom(t.id)).filter((r) => !next.includes(r) && !own.includes(r)).slice(0, 6);
  const rel = [...own, ...back];
  const h1 = v2?.name ?? seoFor(t.id)?.h1 ?? t.name;
  const lead = v2?.lead ?? seoFor(t.id)?.lead ?? t.description;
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
      name: h1,
      description: lead,
      url: `${SITE.url}/tools/${t.id}`,
      serviceType: t.name,
      category: cat.name,
      ...(t.aliases.length ? { alternateName: t.aliases.slice(0, 2) } : {}),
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
      name: h1,
      description: lead,
      inLanguage: "en",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": `${SITE.url}/tools/${t.id}#tool` },
      primaryImageOfPage: `${SITE.url}/og/t/${t.id}.jpg`,
      author: { "@id": ORG_ID }, dateModified: toolUpdated(t.id),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
        { "@type": "ListItem", position: 2, name: cat.name, item: `${SITE.url}/categories/${cat.id}` },
        { "@type": "ListItem", position: 3, name: h1, item: `${SITE.url}/tools/${t.id}` },
      ],
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plainText(f.a) } })) },
  ];

  const studio = t.layout === "studio";
  // a studio page's landmark is the studio itself; the guide below it is a plain region
  const Wrap = studio ? "div" : "main";
  const MainOrFragment = ({ studio: s, children }: { studio: boolean; children: React.ReactNode }) =>
    s ? (
      <main id="main" className="studio-main">
        {children}
      </main>
    ) : (
      <>{children}</>
    );
  const sources = methodSources(t.id);
  const toc: [string, string][] = [
    ["about", "About this tool"],
    ...(t.id === "prime-checker" ? [["prime-activity", "The seating challenge"] as [string, string]] : []),
    ...(c.uses.length ? [["uses", "When you’d use it"] as [string, string]] : []),
    ...(c.example ? [["example", "Example"] as [string, string]] : []),
    ...c.sections.map((sec, k) => [`g${k}`, sec.h] as [string, string]),
    ["how", "How to use it"],
    ...(c.tips.length ? [["tips", "Tips and common mistakes"] as [string, string]] : []),
    ["facts", "At a glance"],
    ...(c.limitations.length ? [["limits", "Limitations"] as [string, string]] : []),
    ...(sources.length ? [["sources", "Sources"] as [string,string]] : []),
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
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href={`/categories/${cat.id}`}>{cat.nav}</Link>
          </li>
          <li aria-current="page">{h1}</li>
        </ol>
      }
    >
      <JsonLd data={jsonLd} />
      {/* a studio page: one <main> holds the studio and its guide, so the guide counts as the page's content */}
      <MainOrFragment studio={studio}>
      {studio && (
        <div className="studio-host">
          {/* studios render client-side; the page heading must exist in the static HTML */}
          <h1 className="sr-only">{h1}</h1>
          <ToolRunner tool={t} />
        </div>
      )}
      <Wrap id={studio ? undefined : "main"} className={`tp${studio ? " tp--after" : ""}`} data-kind={t.kind}>
        {!studio && (
          <div className="tp__work" style={holdStyle(t.id)}>
            <ToolHeader id={t.id} name={h1} description={lead} meta={metaLine(t)} />
            <TaskLinks id={t.id} />
            <ToolRunner tool={t} cases={WORKED_CASES[t.id]} example={c.example ? { input: c.example.input, opts: c.example.opts } : undefined} />
          </div>
        )}
        {!studio && <AdSlot kind="banner" />}
        {!studio && next.length > 0 && (
          <div className="tp__next">
            <ContinueWith tools={next.map((x) => ({ id: x.id, name: x.name, description: x.description, accept: x.kind === "file" && !x.component ? x.accept ?? "*/*" : undefined, maxFiles: x.multiple ? x.maxFiles : 1 }))} />
          </div>
        )}
        {studio && <AdSlot kind="banner" />}
        <div className="guide">
          <Toc items={toc} />
          <article className="guide__body">
            <section aria-labelledby="about">
              <h2 id="about">About this tool</h2>
              <p className="byline">
                <Link href="/about" rel="author">{SITE.name}</Link>
                {" · Updated "}<time dateTime={toolUpdated(t.id)}>{new Date(`${toolUpdated(t.id)}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time>
              </p>
              {studio && <p className="lede">{lead}</p>}
              {c.about.map((p, k) => (
                <p key={k} className={!studio && k === 0 ? "lede" : undefined}>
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
            </section>
            <AdSlot kind="box" more />
            {t.id === "prime-checker" && <PrimeTiles />}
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
                <p className="ex__note">Sample input and output checked against the tool. Long results are shortened.</p>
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
                {k === 0 && SAMPLE_EXERCISES[t.id] && <p className="label">Try the sample</p>}
                <h2 id={`g${k}`}>{sec.h}</h2>
                {GuideBlocks({ body: sec.body, lk })}
              </section>
            ))}
            <AdSlot kind="box" more />
            <section aria-labelledby="how">
              <h2 id="how">How to use it</h2>
              <ol className="steps">
                {c.steps.map((s, k) => (
                  <li key={k}>{lk(s)}</li>
                ))}
              </ol>
            </section>
            {c.tips.length > 0 && (
              <section aria-labelledby="tips">
                <h2 id="tips">Tips and common mistakes</h2>
                <ul className="bullets">
                  {c.tips.map((u) => (
                    <li key={u}>{lk(u)}</li>
                  ))}
                </ul>
              </section>
            )}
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
            {sources.length > 0 && (
              <section aria-labelledby="sources">
                <h2 id="sources">Sources</h2>
                {t.id === "color-contrast-checker" && (
                  <p><Link className="ulink" href="/research/contrast-rounding">Compare near-identical colours and download 100,719 WCAG contrast test pairs</Link></p>
                )}
                <ul>
                  {sources.map(s => <li key={s.url}><a className="ulink" href={s.url}>{s.name}</a></li>)}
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
            <AdSlot kind="box" />
            <section aria-labelledby="faq">
              <h2 id="faq">Questions</h2>
              <dl className="faq">
                {c.faq.map((f) => (
                  <div key={f.q} className="faq__item">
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
            <LinkThis url={`${SITE.url}/tools/${t.id}`} name={h1} />
          </article>
          <SponsorNote seed={TOOLS.indexOf(t)} total={TOOLS.length} />
        </div>
        <AdSlot kind="banner" more />
      </Wrap>
      </MainOrFragment>
      {/* not in a studio: its tools fill the whole window */}
      {!studio && <AdPop />}
    </AppShell>
  );
}
