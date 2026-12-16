import type { Metadata } from "next";
import { pageMeta } from "@/config/seo";
import { Footer } from "@/components/app/Footer";
import { ListedOn } from "@/components/home/ListedOn";
import { Misprint } from "@/components/brand/Misprint";
import { Ink } from "@/components/brand/Ink";
import { Evidence } from "@/components/home/Evidence";
import { FinePrint } from "@/components/home/FinePrint";
import { Hero } from "@/components/home/Hero";
import { Popular } from "@/components/home/Popular";
import { HomeNav } from "@/components/home/HomeNav";
import { Index, type IndexRow } from "@/components/home/Index";
import { Receipt } from "@/components/home/Receipt";
import { Studios } from "@/components/home/Studios";
import { JsonLd } from "@/components/JsonLd";
import { ORG_ID, WEBSITE_ID , FOUNDER_ID, founderPerson } from "@/config/schema";
import { SITE, supportExternal, supportHref } from "@/config/site";
import { ACTIVE_CATEGORIES, TOOLS, toolsByCategory } from "@/registry";
import "./app.css";
import "./home.css";

export const metadata: Metadata = pageMeta({
  title: `${SITE.name}: ${TOOLS.length} free online tools. No uploads, no paywalls.`,
  absoluteTitle: true,
  description: `${TOOLS.length} free tools for PDFs, images, video, audio, text, code and data. No accounts, no paywalls, no uploads: everything runs in your browser.`,
  path: "/",
});

export default function Home() {
  const total = TOOLS.length;
  const IMG: Record<string, string> = { pdf: "pdf-organizer", image: "photo", audio: "audio", developer: "code", productivity: "invoice", color: "color" };
  const rows: IndexRow[] = ACTIVE_CATEGORIES.map((c) => {
    const list = toolsByCategory(c.id);
    const top = [...list].sort((a, b) => Number(!!b.isFeatured) - Number(!!a.isFeatured)).slice(0, 5).map((t) => t.name);
    return { id: c.id, nav: c.nav, description: c.description, count: list.length, top, img: IMG[c.id] };
  }).sort((a, b) => b.count - a.count);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: SITE.name,
        url: SITE.url,
        logo: { "@type": "ImageObject", url: `${SITE.url}/icon-512.png`, width: 512, height: 512 },
        email: SITE.email,
        founder: { "@id": FOUNDER_ID },
        ...(SITE.repoUrl ? { sameAs: [SITE.repoUrl] } : {}),
      },
      founderPerson(),
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: SITE.name,
        url: SITE.url,
        description: SITE.description,
        publisher: { "@id": ORG_ID },
        potentialAction: { "@type": "SearchAction", target: `${SITE.url}/tools?q={search_term_string}`, "query-input": "required name=search_term_string" },
      },
    ],
  };
  return (
    <div className="hm">
      <JsonLd data={jsonLd} />
      <div className="hm-grain" aria-hidden="true" />
      <HomeNav />
      <main id="main">
        <Hero total={total} />

        <section className="ch ch--pop" aria-labelledby="c0">
          <Popular />
        </section>

        <section className="ch ch--rc" aria-labelledby="c1">
          <Receipt />
        </section>

        <section className="ch ch--ev" aria-labelledby="c2">
          <Evidence />
        </section>

        <section className="ch ch--sd" aria-labelledby="c3">
          <Studios />
        </section>

        <section className="ch ch--ix" aria-labelledby="c4">
          <Index rows={rows} total={total} />
        </section>

        <section className="ch ch--fp" aria-labelledby="c5">
          <FinePrint />
        </section>

        <section className="fin" aria-labelledby="c6">
          <h2 id="c6" className="fin__h">
            <Misprint text="Stop paying." />
          </h2>
          <p className="fin__sub">Start unfcking. Free forever, for everyone. No account to make, nothing to install.</p>
          <div className="fin__ctas">
            <Ink href="/tools" size="lg">
              Open the toolbox
            </Ink>
            <Ink href={supportHref()} external={supportExternal()} variant="ghost" size="lg">
              {SITE.supportLabel}
            </Ink>
          </div>
        </section>
        <ListedOn />
      </main>
      <Footer />
    </div>
  );
}
