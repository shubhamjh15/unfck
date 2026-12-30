import type { Metadata } from "next";
import { pageMeta } from "@/config/seo";
import { Footer } from "@/components/app/Footer";
import { ListedOn } from "@/components/home/ListedOn";
import { Misprint } from "@/components/brand/Misprint";
import { Ink } from "@/components/brand/Ink";
import { Evidence } from "@/components/home/Evidence";
import { FinePrint } from "@/components/home/FinePrint";
import { Guide } from "@/components/home/Guide";
import { Hero } from "@/components/home/Hero";
import { Popular } from "@/components/home/Popular";
import { HomeNav } from "@/components/home/HomeNav";
import { Index, type IndexRow } from "@/components/home/Index";
import { Receipt } from "@/components/home/Receipt";
import { Studios } from "@/components/home/Studios";
import { JsonLd } from "@/components/JsonLd";
import { ORG_ID, WEBSITE_ID , FOUNDER_ID, founderPerson } from "@/config/schema";
import { AdSlot } from "@/components/v2/AdSlot";
import { SITE, supportExternal, supportHref } from "@/config/site";
import { ACTIVE_CATEGORIES, TOOLS, toolsByCategory } from "@/registry";
import { hubV2 } from "@/registry/copy-v2";
import "./app.css";
import "./home.css";

export const metadata: Metadata = {
  ...pageMeta({
    title: `${SITE.name} | Free Online Tools for PDF, Images, Text and Video`,
    absoluteTitle: true,
    description: `${TOOLS.length} free online tools for PDFs, images, video, audio, text, code and data. They run in your browser, so there is no sign-up, no paywall and no upload.`,
    path: "/",
  }),
  // ownership checks for directory listings (homepage only)
  other: { "toolfound-verify": "d5f5611c032349fcbf7a3b8b4943642938e084e8c4917d01" },
};

const FAQ = [
  { q: "Do I need to install anything?", a: "No. Every tool runs in your web browser on a phone, tablet or computer. Open the page and use it." },
  { q: "How do I find a tool fast?", a: "Press Ctrl K (Cmd K on a Mac) anywhere on the site and type what you need, like \u201ccompress pdf\u201d or \u201c20 kb\u201d. Or open a shelf such as PDF Tools or Image Tools." },
  { q: "Who makes UNFCK?", a: "UNFCK is built by Shubham, the founder. The About page has the full story, and the source code is public on GitHub." },
  { q: "Are my files uploaded anywhere?", a: "No. The tool runs in your browser and your file never leaves your device. You can confirm it in your browser\u2019s Network tab while a tool runs." },
  { q: "Can I use UNFCK from code or the command line?", a: "Yes. The tools are on npm as unfck-tools, free and MIT licensed, with a command-line tool and a library. See the developer page for the install steps." },
  { q: "How do I report a bug or ask for a tool?", a: "Email hello@unfck.site with the tool name and what happened, or open an issue on the GitHub repository. Requests for new tools are welcome." },
  { q: "Can I use the tools on my phone?", a: "Yes. They work in the phone browser like any web page. Big videos and large PDFs take longer, because your phone does the work." },
];

export default function Home() {
  const total = TOOLS.length;
  const IMG: Record<string, string> = { pdf: "pdf-organizer", image: "photo", audio: "audio", developer: "code", productivity: "invoice", color: "color" };
  const rows: IndexRow[] = ACTIVE_CATEGORIES.map((c) => {
    const list = toolsByCategory(c.id);
    const top = [...list].sort((a, b) => Number(!!b.isFeatured) - Number(!!a.isFeatured)).slice(0, 5).map((t) => t.name);
    // the shelf's one-line summary: the first sentence of its hand-written intro
    const line = hubV2(c.id)?.intro.match(/^.+?[.!?](\s|$)/)?.[0].trim();
    return { id: c.id, nav: c.nav, description: line ?? c.description, count: list.length, top, img: IMG[c.id] };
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
        sameAs: [...(SITE.repoUrl ? [SITE.repoUrl] : []), "https://www.npmjs.com/package/unfck-tools"],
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
      { "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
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

        <AdSlot kind="banner" />

        <section className="ch ch--sd" aria-labelledby="c3">
          <Studios />
        </section>

        <section className="ch ch--ix" aria-labelledby="c4">
          <Index rows={rows} total={total} />
        </section>

        <AdSlot kind="banner" more />

        <section className="ch ch--gd" aria-labelledby="cg">
          <Guide total={total} shelves={rows.length} />
        </section>

        <section className="ch hm-faq" aria-labelledby="cq">
          <h2 id="cq" className="ix__h">
            Questions
          </h2>
          <div className="hm-side">
            <dl>
              {FAQ.map((f) => (
                <div key={f.q}>
                  <dt>
                    <h3>{f.q}</h3>
                  </dt>
                  <dd>{f.a}</dd>
                </div>
              ))}
            </dl>
            <div className="hm-side__ad">
              <AdSlot kind="box" more />
            </div>
          </div>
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
