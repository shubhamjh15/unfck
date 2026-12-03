import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/app/Footer";
import { I } from "@/components/icons";
import { BullshitStack } from "@/components/landing/BullshitStack";
import { HeroSearch } from "@/components/landing/HeroSearch";
import { INTRO_SCRIPT, IntroMotion } from "@/components/landing/IntroMotion";
import { LandingNav } from "@/components/landing/LandingNav";
import { ProofBox } from "@/components/landing/ProofBox";
import { StrikeFallback } from "@/components/landing/StrikeFallback";
import { SITE, supportExternal, supportHref } from "@/config/site";
import { MOST_NEEDED } from "@/config/sponsors";
import { ACTIVE_CATEGORIES, TOOLS, TOOL_MAP, toolsByCategory } from "@/registry";
import "./app.css";
import "./landing.css";

export const metadata: Metadata = {
  title: { absolute: `${SITE.name}: The internet, unfcked. ${TOOLS.length} free tools, no accounts.` },
  description: `${TOOLS.length} free tools for PDFs, images, text, code, data and more. No accounts, no paywalls, no uploads: everything runs in your browser.`,
  alternates: { canonical: "/" },
};

const DARK_PATTERNS = ["Create an account.", "Verify your email.", "Free plan: 2 files a day.", "Watermark added.", "Wait 60 seconds.", "Upgrade to Pro."];

export default function Home() {
  const total = TOOLS.length;
  const most = MOST_NEEDED.map((id) => TOOL_MAP[id]).filter(Boolean).slice(0, 12);
  const rows = ACTIVE_CATEGORIES.map((c) => ({ c, list: toolsByCategory(c.id) })).sort((a, b) => b.list.length - a.list.length);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    potentialAction: { "@type": "SearchAction", target: `${SITE.url}/tools?q={search_term_string}`, "query-input": "required name=search_term_string" },
  };
  return (
    <div className="L">
      <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <span id="top-probe" aria-hidden="true" style={{ position: "absolute", top: 0, height: 8 }} />
      <LandingNav />
      <IntroMotion />
      <StrikeFallback />

      <main id="main">
        {/* ---------- 1. Setup ---------- */}
        <section className="hero" aria-labelledby="hero-h">
          <div className="hero__copy">
            <h1 id="hero-h" className="mega" aria-label="The internet, unfcked.">
              <span className="line-mask">
                <span className="js-rise">The internet,</span>
              </span>
              <span className="line-mask">
                <span className="js-rise">
                  Un
                  <span className="fstrike">
                    f<span className="fstrike__bar" />
                  </span>
                  cked.
                </span>
              </span>
            </h1>
            <p className="hero__tag js-fade">
              Every tool you need.<span>No accounts. No paywalls. No bullshit.</span>
            </p>
            <p className="lede js-fade">
              {total} free tools for PDFs, images, text, code, data and more. <strong>They run inside your browser</strong>, so your files never leave your device.
            </p>
            <HeroSearch total={total} />
            <div className="hero__ctas js-fade">
              <Link className="btn btn--primary btn--lg" href="/tools">
                <span className="roll">
                  <span>Open the toolbox</span>
                  <span aria-hidden="true">Open the toolbox</span>
                </span>
                <I.arrow size={18} />
              </Link>
              <span className="hint">
                or press <kbd>/</kbd> to search
              </span>
            </div>
          </div>
          <BullshitStack />
        </section>

        {/* ---------- 2. Tension ---------- */}
        <section className="ch" aria-labelledby="ch2-h">
          <h2 id="ch2-h" className="xl ch2__head">
            You just wanted to merge two PDFs.
          </h2>
          <ul className="strikes" aria-label="What other tool sites make you do">
            {DARK_PATTERNS.map((d) => (
              <li key={d}>
                <span className="strike-text">
                  <span className="t">{d}</span>
                  <span className="bar" aria-hidden="true" />
                </span>
              </li>
            ))}
          </ul>
          <p className="xl ch2__end">
            None of that <em>here.</em>
          </p>
        </section>

        {/* ---------- 3. Reveal ---------- */}
        <section className="ch proof" aria-labelledby="ch3-h">
          <div className="proof__copy">
            <h2 id="ch3-h" className="xl">
              Your device does the work.
            </h2>
            <p className="lede">
              Every tool runs inside this browser tab. Your files aren't uploaded, stored or seen by anyone, <strong>including us</strong>. No server is involved, so there's nothing to leak and nothing to sell.
            </p>
            <p className="flow" aria-label="How it works: pick a tool, add a file, get it back.">
              <span>Pick a tool</span>
              <I.arrow size={20} />
              <span>Add a file</span>
              <I.arrow size={20} />
              <span>Get it back</span>
            </p>
            <p style={{ color: "var(--bone-3)", fontSize: "0.92rem" }}>
              <Link className="ulink" href="/privacy">
                How we handle privacy, in plain words
              </Link>
            </p>
          </div>
          <ProofBox imageCount={toolsByCategory("image").length} />
        </section>

        {/* ---------- 4. The toolbox ---------- */}
        <section className="ch" aria-labelledby="ch4-h">
          <div className="idx__head">
            <h2 id="ch4-h" className="xl">
              {total} tools. One search away.
            </h2>
            <Link className="btn btn--ghost" href="/tools">
              Browse everything <I.arrow size={16} />
            </Link>
          </div>
          <ul className="idx__list">
            {rows.map(({ c, list }) => (
              <li key={c.id}>
                <Link className="row" href={`/categories/${c.id}`}>
                  <span className="row__name">{c.nav}</span>
                  <span className="row__count">{list.length}</span>
                  <span className="row__ex">{list.slice(0, 4).map((t) => t.name).join(" · ")}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="needed">
            <span className="label">Most needed</span>
            {most.map((t) => (
              <Link key={t.id} className="ulink" href={`/tools/${t.id}`}>
                {t.name}
              </Link>
            ))}
          </p>
        </section>

        {/* ---------- 5. Resolution ---------- */}
        <section className="ch fin" aria-labelledby="ch5-h">
          <p className="fin__kicker">Free forever. Built for everyone.</p>
          <h2 id="ch5-h">
            <Link className="fin__cta" href="/tools">
              <span className="mega">Open the toolbox</span>
              <I.arrowUpRight />
            </Link>
          </h2>
          <div className="fin__row">
            <p>
              UNFCK is independent. It's paid for by people who chip in and a few clearly marked sponsors, <strong>never by your data</strong>. If it saved you a subscription, a coffee keeps it free for the next person.
            </p>
            <div className="fin__support">
              <a className="btn btn--ghost btn--lg" href={supportHref()} {...(supportExternal() ? { target: "_blank", rel: "noopener" } : {})}>
                <I.coffee size={18} /> {SITE.supportLabel}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
