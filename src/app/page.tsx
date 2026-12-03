import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/app/Footer";
import { DrawOnView } from "@/components/concepts/DrawOnView";
import { Blueprint } from "@/components/home/Blueprint";
import { DashPreview } from "@/components/home/DashPreview";
import { Hero } from "@/components/home/Hero";
import { HomeNav } from "@/components/home/HomeNav";
import { Matrix } from "@/components/home/Matrix";
import { PaywallTax } from "@/components/home/PaywallTax";
import { ToolRail } from "@/components/home/ToolRail";
import { ProofBox } from "@/components/landing/ProofBox";
import { SITE, supportExternal, supportHref } from "@/config/site";
import { ACTIVE_CATEGORIES, CATEGORY_MAP, TOOLS, toolsByCategory } from "@/registry";
import "./app.css";
import "./home.css";

export const metadata: Metadata = {
  title: { absolute: `${SITE.name}: The internet, unfcked. Stop paying for basic tools.` },
  description: `${TOOLS.length} free tools for PDFs, images, text, code, data and more. No accounts, no paywalls, no uploads: everything runs in your browser.`,
  alternates: { canonical: "/" },
};

const CATCH = [
  { q: "Why is it free?", a: "Because the work happens on your device, there are no servers processing files and almost nothing to pay for. Hosting static pages is cheap; donations and a few clearly marked sponsors cover it." },
  { q: "Do you see my files?", a: "No. Files are opened by your browser and processed in the tab. Nothing is uploaded, stored or logged. You can check: open your browser's network panel while a tool runs." },
  { q: "Is there a daily limit?", a: "No limits, no queues, no watermarks. The only limit is your device's memory, and tools warn you before a file is too big for it." },
  { q: "What if a tool fails?", a: "It tells you why in plain words and what to try. Every tool is tested in a real browser before it goes live, and broken ones are pulled rather than left up." },
];

function Fig({ n, title, children, className = "" }: { n: string; title: string; children: React.ReactNode; className?: string }) {
  return (
    <figure className={`fig ${className}`}>
      <figcaption className="fig__bar">
        <span className="mono-label">[ FIG. {n} ]</span>
        <span className="mono-label fig__title">{title}</span>
        <span className="fig__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </figcaption>
      <div className="fig__body">{children}</div>
      <span className="fig__plus fig__plus--tl" aria-hidden="true" />
      <span className="fig__plus fig__plus--br" aria-hidden="true" />
    </figure>
  );
}

export default function Home() {
  const total = TOOLS.length;
  const items = TOOLS.filter((t) => ["pdf", "image", "developer", "data", "generators", "text", "security"].includes(t.category)).map((t) => ({ id: t.id, name: t.name, cat: CATEGORY_MAP[t.category].nav }));
  const cats = ACTIVE_CATEGORIES.map((c) => ({ name: c.nav, count: toolsByCategory(c.id).length })).sort((a, b) => b.count - a.count);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    potentialAction: { "@type": "SearchAction", target: `${SITE.url}/tools?q={search_term_string}`, "query-input": "required name=search_term_string" },
  };
  return (
    <div className="hm">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="hm-grain" aria-hidden="true" />
      <DrawOnView />
      <HomeNav />
      <main id="main">
        <Hero total={total} />

        <section className="ch" aria-labelledby="c1">
          <header className="ch__head">
            <h2 id="c1">
              Stop paying for <em>basic tools.</em>
            </h2>
            <p className="ch__lede">Converting a file shouldn&apos;t need a subscription. Add up what the internet charges you for things your own computer can do.</p>
          </header>
          <Fig n="01" title="Paywall tax calculator">
            <PaywallTax />
          </Fig>
        </section>

        <section className="ch" aria-labelledby="c2">
          <header className="ch__head">
            <h2 id="c2">
              Your device <em>does the work.</em>
            </h2>
            <p className="ch__lede">Every tool runs inside your browser tab. Files are never uploaded, stored or seen, because there&apos;s no server to send them to.</p>
          </header>
          <div className="ch2">
            <Fig n="02" title="Where your file goes" className="ch2__bp">
              <Blueprint />
            </Fig>
            <div className="ch2__proof">
              <ProofBox imageCount={toolsByCategory("image").length} />
              <p className="ch2__wifi">
                <span className="mono-label">Try this</span>
                Open a tool, switch off your Wi-Fi, and it keeps working.
              </p>
            </div>
          </div>
        </section>

        <section className="ch ch--wide" aria-labelledby="c3">
          <header className="ch__head ch__head--row">
            <div>
              <h2 id="c3">
                {total} tools. <em>Zero catches.</em>
              </h2>
            </div>
            <Link href="/tools" className="btn-line">
              See all {total} →
            </Link>
          </header>
          <ToolRail />
        </section>

        <section className="ch" aria-labelledby="c4">
          <header className="ch__head">
            <h2 id="c4">
              Find anything <em>in a keystroke.</em>
            </h2>
            <p className="ch__lede">One search for every tool. Type what you want to do in your own words: “make pdf smaller”, “iphone photo to jpg”, “format json”.</p>
          </header>
          <Fig n="04" title="unfck.site/tools">
            <DashPreview items={items} cats={cats} total={total} />
          </Fig>
        </section>

        <section className="ch" aria-labelledby="c5">
          <header className="ch__head">
            <h2 id="c5">
              So what&apos;s <em>the catch?</em>
            </h2>
          </header>
          <dl className="catch">
            {CATCH.map((c, k) => (
              <div key={c.q}>
                <dt>
                  <span className="mono-label">Q{k + 1}</span>
                  {c.q}
                </dt>
                <dd>{c.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="fin" aria-labelledby="c6">
          <Matrix text="STOP PAYING." cell={12} className="mx--mint fin__mx" label="Stop paying." />
          <h2 id="c6">Start unfcking.</h2>
          <p>Free forever. Built for everyone. No account to make, nothing to install.</p>
          <div className="fin__ctas">
            <Link href="/tools" className="btn-mint btn-mint--lg">
              Open the toolbox
            </Link>
            <a className="btn-line" href={supportHref()} {...(supportExternal() ? { target: "_blank", rel: "noopener" } : {})}>
              {SITE.supportLabel}
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
