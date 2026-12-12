import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/config/seo";
import { Command } from "@/components/home/Command";
import { CatIndex, type CatRow } from "@/components/home/CatIndex";
import { Proof } from "@/components/home/Proof";
import { AppShell } from "@/components/shell/AppShell";
import { LocalMeter } from "@/components/v2/LocalMeter";
import { JsonLd } from "@/components/JsonLd";
import { ORG_ID, WEBSITE_ID, FOUNDER_ID, founderPerson } from "@/config/schema";
import { SITE, supportExternal, supportHref } from "@/config/site";
import { ACTIVE_CATEGORIES, TOOLS, TOOL_MAP, toolsByCategory } from "@/registry";
import "./v2/home.css";

export const metadata: Metadata = pageMeta({
  title: `${SITE.name}: ${TOOLS.length} free online tools. No uploads, no paywalls.`,
  absoluteTitle: true,
  description: `${TOOLS.length} free tools for PDFs, images, video, audio, text, code and data. No accounts, no paywalls, no uploads: everything runs in your browser.`,
  path: "/",
});

const SHORTCUTS = ["compress-pdf", "merge-pdf", "heic-to-jpg", "pdf-to-word", "image-compressor", "json-formatter"];

export default function Home() {
  const total = TOOLS.length;
  const rows: CatRow[] = ACTIVE_CATEGORIES.map((c) => {
    const list = toolsByCategory(c.id);
    const top = [...list.filter((t) => t.isFeatured), ...list].filter((t, k, a) => a.indexOf(t) === k).slice(0, 8);
    return { id: c.id, name: c.nav, count: list.length, blurb: c.description, top: top.map((t) => ({ id: t.id, name: t.name })) };
  }).sort((a, b) => b.count - a.count);
  const shortcuts = SHORTCUTS.map((id) => TOOL_MAP[id]).filter(Boolean).map((t) => ({ id: t.id, name: t.name }));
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
  const cats = ACTIVE_CATEGORIES.length;
  return (
    <AppShell>
      <JsonLd data={jsonLd} />
      <main id="main" className="hm2">
        {/* 1 · Hero: the immediate start */}
        <section className="h1c" aria-labelledby="h-hero">
          <div className="h1c__grid hairgrid" aria-hidden="true" />
          <div className="hm2__wrap h1c__in">
            <div className="h1c__meter">
              <LocalMeter variant="line" />
            </div>
            <h1 className="h1c__title" id="h-hero">
              <span className="h1c__line">Every tool.</span>
              <span className="h1c__line">Zero uploads.</span>
            </h1>
            <p className="h1c__sub">
              {total} tools for PDFs, images, video, audio, text and code. They run in this tab, so your files never leave your device.
            </p>
            <Command total={total} shortcuts={shortcuts} />
          </div>
        </section>

        {/* 2 · Proof: show, don't claim */}
        <section className="h2c" aria-labelledby="h-proof">
          <div className="hm2__wrap">
            <header className="hm2__head">
              <h2 className="hm2__h" id="h-proof">
                Watch the meter.
              </h2>
              <p className="hm2__lede">This section compresses a real image the moment you reach it. The work happens in your browser, and the upload counter stays at zero.</p>
            </header>
            <Proof tool={TOOL_MAP["image-compressor"]} />
          </div>
        </section>

        {/* 3 · Index: breadth without clutter */}
        <section className="h3c" aria-labelledby="h-index">
          <div className="hm2__wrap">
            <header className="hm2__head hm2__head--row">
              <h2 className="hm2__h" id="h-index">
                Everything, one keystroke away.
              </h2>
              <p className="hm2__lede">
                {cats} shelves, {total} tools. Press <kbd>Ctrl</kbd> <kbd>K</kbd> anywhere to search them all.
              </p>
            </header>
            <CatIndex rows={rows} />
            <p className="h3c__all">
              <Link href="/tools" className="btn btn--ghost btn--lg">
                Browse all {total} tools
              </Link>
            </p>
          </div>
        </section>

        {/* 4 · Why it's free: the paper chapter */}
        <section className="h4c" aria-labelledby="h-free">
          <div className="hm2__wrap h4c__in">
            <h2 className="h4c__h" id="h-free">
              No catch, written down.
            </h2>
            <div className="h4c__cols">
              <div className="h4c__item">
                <h3>No accounts.</h3>
                <p>There is nothing to sign up for and no email to give. Open a tool and use it. Your recent tools are remembered in this browser only, and you can clear them on the privacy page.</p>
              </div>
              <div className="h4c__item">
                <h3>No uploads.</h3>
                <p>Files are read and processed by code running in this tab. A few tools fetch a decoder the first time you use them; your files themselves never travel. The meter at the top of every page counts what this tab sends.</p>
              </div>
              <div className="h4c__item">
                <h3>Paid for by sponsors and tips.</h3>
                <p>
                  Running static pages costs little, so UNFCK stays free with a few sponsors and people who chip in. <Link href="/sponsor">Sponsor UNFCK</Link> or{" "}
                  <a href={supportHref()} {...(supportExternal() ? { target: "_blank", rel: "noopener" } : {})}>
                    {SITE.supportLabel.toLowerCase()}
                  </a>
                  .
                </p>
              </div>
            </div>
            <p className="h4c__link">
              <Link href="/privacy" className="ulink">
                Read the privacy page
              </Link>
            </p>
          </div>
        </section>
      </main>
    </AppShell>
  );
}
