import type { Metadata } from "next";
import { fitDescription, fitTitle, pageMeta } from "@/config/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ToolCard } from "@/components/app/ToolCard";
import { I } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { GuideBlocks } from "@/components/tool/GuideBlocks";
import { makeLinkify } from "@/components/tool/linkify";
import { mentionedTools, plainText } from "@/registry/linker";
import { AppShell } from "@/components/shell/AppShell";
import { ToolHeader } from "@/components/shell/ToolHeader";
import ToolRunner from "@/components/tool/ToolRunner";
import { ORG_ID, WEBSITE_ID, founderPerson } from "@/config/schema";
import { SITE } from "@/config/site";
import { CATEGORY_MAP, TOOLS, TOOL_MAP, relatedTools } from "@/registry";
import { toolContent } from "@/registry/content";
import { GUIDES } from "@/registry/guides";
import "../../tool.css";
import "../../tool-refine.css";

export const dynamicParams = false;
export function generateStaticParams() {
  return TOOLS.map((t) => ({ slug: t.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = TOOL_MAP[slug];
  if (!t) return {};
  const g = GUIDES[t.id];
  // "no upload" only means something for tools that take a file
  const title =
    g?.title ??
    (t.kind === "file"
      ? fitTitle([`${t.name}: free, online, no upload`, `${t.name}: free, no upload`, `${t.name}, free online`, t.name])
      : fitTitle([`${t.name}: free online, instant results`, `${t.name}: free, instant`, `${t.name}, free online`, t.name]));
  const description =
    g?.description ??
    fitDescription(t.kind === "file" ? `${t.description} Free, no sign-up, and it runs in your browser so your files never leave your device.` : `${t.description} Free and instant, no sign-up. Works in any browser, and what you type never leaves your device.`);
  const meta = pageMeta({ title, description, path: `/tools/${t.id}`, image: `/og/${t.category}.png`, imageAlt: `${t.name} on UNFCK` });
  return {
    ...meta,
    // plain-Markdown twin for AI assistants and agents (built by src/app/md)
    alternates: { ...meta.alternates, types: { "text/markdown": `/tools/${t.id}.md` } },
    keywords: [...t.keywords, ...t.aliases].slice(0, 20),
  };
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = TOOL_MAP[slug];
  if (!t) notFound();
  const cat = CATEGORY_MAP[t.category];
  const c = toolContent(t);
  const guide = GUIDES[t.id];
  const rel = relatedTools(t, 6, guide ? mentionedTools(guide, t.id) : []);
  const lk = makeLinkify(t.id);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "@id": `${SITE.url}/tools/${t.id}#app`,
      name: t.name,
      description: t.description,
      url: `${SITE.url}/tools/${t.id}`,
      applicationCategory: t.category === "developer" ? "DeveloperApplication" : "UtilitiesApplication",
      operatingSystem: "Any (runs in the browser)",
      browserRequirements: "Requires a modern browser with JavaScript",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      image: `${SITE.url}/og/${t.category}.png`,
      inLanguage: "en",
      ...(c.uses.length ? { featureList: c.uses } : {}),
      publisher: { "@id": ORG_ID },
      isPartOf: { "@id": WEBSITE_ID },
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

  const studio = t.layout === "studio";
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
        <>
          <Link href={`/categories/${cat.id}`}>{cat.nav}</Link>
          <I.chevRight size={14} aria-hidden="true" />
          <span>{t.name}</span>
        </>
      }
    >
      <JsonLd data={jsonLd} />
      {studio && (
        <div className="studio-host" id="main">
          {/* studios render client-side; the page heading must exist in the static HTML */}
          <h1 className="sr-only">{t.name}</h1>
          <ToolRunner tool={t} />
        </div>
      )}
      <div className={`tool tool--shell${studio ? " tool--after" : ""}`} data-cat={cat.id}>
        <main id={studio ? undefined : "main"} className="tool__main">
          {!studio && (
            <>
              <ToolHeader id={t.id} name={t.name} description={t.description} cat={cat.id} catName={cat.name} local={t.kind === "file" ? "Files never leave this device" : "Nothing is sent anywhere"} />
              <ToolRunner tool={t} />
            </>
          )}
          <div className="tread">
          <nav className="toc" aria-label="On this page">
            <p className="toc__title">On this page</p>
            <ol>
              {toc.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`}>{label}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="tool__content">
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
                <p key={k}>{lk(p)}</p>
              ))}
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
                    <span className="ex__label">Input</span>
                    {c.example.input.text !== undefined && <pre className="ex__pre">{c.example.input.text}</pre>}
                    {c.example.input.text2 !== undefined && <pre className="ex__pre">{c.example.input.text2}</pre>}
                    {c.exampleInputs.length > 0 && (
                      <dl className="facts">
                        {c.exampleInputs.map(([k, v]) => (
                          <div key={k} style={{ display: "contents" }}>
                            <dt>{k}</dt>
                            <dd>{v}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>
                  <div className="ex__side">
                    <span className="ex__label">Result</span>
                    {c.example.text && <pre className="ex__pre">{c.example.text}</pre>}
                    {c.example.stats && c.example.stats.length > 0 && (
                      <dl className="facts">
                        {c.example.stats.map((st) => (
                          <div key={st.label} style={{ display: "contents" }}>
                            <dt>{st.label}</dt>
                            <dd>{st.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    {c.example.table && (
                      <div className="ex__table">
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
              <div className="faqx">
                {c.faq.map((f, k) => (
                  <details key={f.q} open={k < 2}>
                    <summary>{f.q}</summary>
                    <p>{lk(f.a)}</p>
                  </details>
                ))}
              </div>
            </section>
            {rel.length > 0 && (
              <section aria-labelledby="related">
                <h2 id="related">Related tools</h2>
                <div className="grid">
                  {rel.map((r) => (
                    <ToolCard key={r.id} t={r} />
                  ))}
                </div>
              </section>
            )}
          </div>
          </div>
        </main>
      </div>
    </AppShell>
  );
}
