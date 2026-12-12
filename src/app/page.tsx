import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/config/seo";
import { Command } from "@/components/home/Command";
import { CatIndex, type CatRow } from "@/components/home/CatIndex";
import { Proof } from "@/components/home/Proof";
import { StrikeFeed } from "@/components/home/StrikeFeed";
import { Receipt } from "@/components/home/Receipt";
import { FinePrint } from "@/components/home/FinePrint";
import { Marquee } from "@/components/home/Marquee";
import { SponsorWall } from "@/components/v2/SponsorWall";
import { I } from "@/components/icons";
import { AppShell } from "@/components/shell/AppShell";
import { LocalMeter } from "@/components/v2/LocalMeter";
import { JsonLd } from "@/components/JsonLd";
import { ORG_ID, WEBSITE_ID, FOUNDER_ID, founderPerson } from "@/config/schema";
import { SITE, supportExternal, supportHref } from "@/config/site";
import { ACTIVE_CATEGORIES, TOOLS, TOOL_MAP, toolsByCategory } from "@/registry";
import { MOST_NEEDED } from "@/config/sponsors";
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
  const river = [...MOST_NEEDED.map((id) => TOOL_MAP[id]).filter(Boolean), ...TOOLS.filter((t) => t.isFeatured)]
    .filter((t, k, a) => a.indexOf(t) === k)
    .slice(0, 36)
    .map((t) => ({ id: t.id, name: t.name }));
  return (
    <AppShell>
      <JsonLd data={jsonLd} />
      <main id="main" className="hm2">
        {/* 1 · Hero: the internet, unfcked */}
        <section className="h1c" aria-labelledby="h-hero">
          <div className="h1c__grid hairgrid" aria-hidden="true" />
          <div className="hm2__wrap h1c__in">
            <div className="h1c__copy">
              <div className="h1c__meter">
                <LocalMeter variant="line" />
              </div>
              <h1 className="h1c__title" id="h-hero">
                <span className="h1c__line">The internet,</span>
                <span className="h1c__line">
                  un<span className="h1c__f">f<i aria-hidden="true" /></span>cked.
                </span>
              </h1>
              <p className="h1c__sub">
                {total} free tools for PDFs, images, video, audio, text and code. No paywalls, no sign-ups, no uploads: everything runs in this tab.
              </p>
              <Command total={total} shortcuts={shortcuts} />
            </div>
            <StrikeFeed />
          </div>
        </section>

        <Marquee tools={river} />

        {/* 2 · The paywall tax */}
        <section className="h5c" aria-labelledby="c1">
          <div className="hm2__wrap">
            <Receipt />
          </div>
        </section>

        {/* 3 · Proof: show, don't claim */}
        <section className="h2c" aria-labelledby="h-proof">
          <div className="hm2__wrap">
            <header className="hm2__head">
              <h2 className="hm2__h" id="h-proof">
                Your device does <span className="hl">the work.</span>
              </h2>
              <p className="hm2__lede">This section compresses a real image the moment you reach it, right here in your browser. Watch the upload counter: it stays at zero.</p>
            </header>
            <Proof tool={TOOL_MAP["image-compressor"]} />
          </div>
        </section>

        {/* 4 · Kept free by */}
        <section className="h6c" aria-label="Sponsors">
          <div className="hm2__wrap">
            <SponsorWall total={total} variant="band" headingId="home-sponsors" />
          </div>
        </section>

        {/* 5 · The fine print, on paper */}
        <section className="h4c" aria-labelledby="h-free">
          <div className="hm2__wrap h4c__in">
            <header className="h4c__head">
              <h2 className="h4c__h" id="h-free">
                We read the fine print.
              </h2>
              <p className="h4c__lede">Then we took a red pen to it.</p>
            </header>
            <div className="h4c__sheet">
              <p className="h4c__title">Terms of Service</p>
              <p className="h4c__sub">The usual ones, from the usual tool sites.</p>
              <FinePrint />
              <p className="h4c__sign">
                <span>Signed, on your device.</span>
                <span className="h4c__stamp">Unfcked</span>
              </p>
            </div>
            <div className="h4c__cols">
              <div className="h4c__item">
                <h3>Why is it free?</h3>
                <p>The work happens on your device, so there are no servers processing files and almost nothing to pay for. Tips and a few clearly labelled sponsors cover the rest.</p>
              </div>
              <div className="h4c__item">
                <h3>What if a tool fails?</h3>
                <p>It tells you why in plain words and what to try instead. Every one of the {total} tools is tested against real files in a real browser before it ships.</p>
              </div>
              <div className="h4c__item">
                <h3>Is there a size limit?</h3>
                <p>Only your device&rsquo;s memory. Tools warn you before a file is too big to handle. <Link href="/privacy">Read the privacy page</Link>.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 6 · Index: everything, one keystroke away */}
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
          </div>
        </section>

        {/* 7 · The last word */}
        <section className="h7c" aria-labelledby="h-end">
          <div className="hm2__wrap h7c__in">
            <h2 className="h7c__h" id="h-end">
              Stop <span className="h7c__strike">paying<i aria-hidden="true" /></span>.
            </h2>
            <p className="h7c__sub">Start unfcking. Free for everyone, with nothing to install and no account to make.</p>
            <div className="h7c__acts">
              <Link href="/tools" className="btn btn--primary btn--lg">
                Open the toolbox <I.arrow size={18} className="arrow" />
              </Link>
              <a className="btn btn--ghost btn--lg" href={supportHref()} {...(supportExternal() ? { target: "_blank", rel: "noopener" } : {})}>
                {SITE.supportLabel}
              </a>
            </div>
          </div>
        </section>
      </main>
    </AppShell>
  );
}
