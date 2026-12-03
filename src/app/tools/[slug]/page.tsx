import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/app/Footer";
import { SponsorRail } from "@/components/app/SponsorRail";
import { ToolCard } from "@/components/app/ToolCard";
import { Topbar } from "@/components/app/Topbar";
import { I } from "@/components/icons";
import ToolRunner from "@/components/tool/ToolRunner";
import { SITE } from "@/config/site";
import { CATEGORY_MAP, TOOLS, TOOL_MAP, relatedTools } from "@/registry";
import { toolContent } from "@/registry/content";
import "../../app.css";
import "../../tool.css";

export const dynamicParams = false;
export function generateStaticParams() {
  return TOOLS.map((t) => ({ slug: t.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = TOOL_MAP[slug];
  if (!t) return {};
  const title = `${t.name}: free, online, no upload`;
  return {
    title,
    description: `${t.description} Free, no sign-up, runs in your browser so your ${t.kind === "file" ? "files never leave" : "data never leaves"} your device.`,
    alternates: { canonical: `/tools/${t.id}` },
    openGraph: { title: `${t.name} · ${SITE.name}`, description: t.description, url: `/tools/${t.id}` },
    keywords: [...t.keywords, ...t.aliases].slice(0, 20),
  };
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = TOOL_MAP[slug];
  if (!t) notFound();
  const cat = CATEGORY_MAP[t.category];
  const c = toolContent(t);
  const rel = relatedTools(t, 6);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: t.name,
      description: t.description,
      url: `${SITE.url}/tools/${t.id}`,
      applicationCategory: t.category === "developer" ? "DeveloperApplication" : "UtilitiesApplication",
      operatingSystem: "Any (runs in the browser)",
      browserRequirements: "Requires a modern browser with JavaScript",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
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
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];

  return (
    <>
      <Topbar current="tools" />
      <div className="tool">
        <main id="main" className="tool__main">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
          <ol className="crumbs" aria-label="Breadcrumb">
            <li>
              <Link href="/tools">Tools</Link>
            </li>
            <li>
              <Link href={`/categories/${cat.id}`}>{cat.name}</Link>
            </li>
            <li aria-current="page">{t.name}</li>
          </ol>
          <header className="tool__head">
            <h1>{t.name}</h1>
            <p>{t.description}</p>
            <div className="tool__trust">
              <span>
                <I.device size={15} /> Runs on your device
              </span>
              <span>
                <I.shield size={15} /> {t.kind === "file" ? "Files never uploaded" : "Nothing sent anywhere"}
              </span>
              <span>
                <I.check size={15} /> Free · no account · no limits
              </span>
            </div>
          </header>

          <ToolRunner tool={t} />

          <div className="tool__content">
            <section aria-labelledby="about">
              <h2 id="about">About this tool</h2>
              {c.about.map((p, k) => (
                <p key={k}>{p}</p>
              ))}
            </section>
            <section aria-labelledby="how">
              <h2 id="how">How to use it</h2>
              <ol className="steps">
                {c.steps.map((s, k) => (
                  <li key={k}>{s}</li>
                ))}
              </ol>
            </section>
            <section aria-labelledby="facts">
              <h2 id="facts">At a glance</h2>
              <dl className="facts">
                {c.facts.map(([k, v]) => (
                  <div key={k} style={{ display: "contents" }}>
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
                    <li key={l}>{l}</li>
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
              <dl className="faq">
                {c.faq.map((f) => (
                  <div key={f.q}>
                    <dt>{f.q}</dt>
                    <dd>{f.a}</dd>
                  </div>
                ))}
              </dl>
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
        </main>
        <SponsorRail compact />
      </div>
      <Footer />
    </>
  );
}
