import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/fraunces/full-italic.css";
import "@fontsource/ibm-plex-mono/400.css";
import { SHELF } from "@/components/concepts/c3/Objects";
import { DrawOnView } from "@/components/concepts/DrawOnView";
import { landingData } from "@/components/concepts/data";
import { Switcher } from "@/components/concepts/Switcher";
import "../concepts.css";
import "./c3.css";

export const metadata: Metadata = { title: "Concept 3 · The Objects", robots: { index: false } };

function DeskScene() {
  return (
    <svg viewBox="0 0 900 460" className="o-desk" role="img" aria-label="A desk lamp lights a file on your desk. Far away, a crossed-out cloud: our servers never get it.">
      <defs>
        <radialGradient id="o-light" cx="0.5" cy="0" r="1">
          <stop offset="0" stopColor="#fff3d6" stopOpacity=".32" />
          <stop offset=".55" stopColor="#fff3d6" stopOpacity=".06" />
          <stop offset="1" stopColor="#fff3d6" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* light cone */}
      <path className="o-cone" d="M300 120L120 420h420z" fill="url(#o-light)" />
      {/* desk */}
      <path d="M40 400h820" stroke="#2c2a27" strokeWidth="2" />
      <rect x="40" y="402" width="820" height="40" fill="#121110" />
      {/* lamp */}
      <g>
        <path d="M520 400h80" stroke="#2c2a27" strokeWidth="10" strokeLinecap="round" />
        <path d="M560 400L520 230L330 150" stroke="#3a3835" strokeWidth="8" strokeLinecap="round" fill="none" />
        <circle cx="520" cy="230" r="9" fill="#3a3835" />
        <path d="M352 100l-74 52c-8 6-6 18 4 20l70 0z" fill="#2a2927" transform="rotate(-24 330 150)" />
        <path d="M300 128a26 10 -24 0 0 46 -14" fill="#fff6dc" opacity=".9" />
      </g>
      {/* the file, lit */}
      <g className="o-litfile">
        <path d="M250 330h100l28 28v42H250z" fill="#f6f2ea" />
        <path d="M350 330v28h28" fill="#e2dccf" />
        <rect x="266" y="346" width="42" height="11" rx="2" fill="var(--red)" />
        <path d="M266 372h90M266 384h70" stroke="#c9c2b4" strokeWidth="3" />
      </g>
      <text x="314" y="440" textAnchor="middle" className="o-cap">your-file.pdf · stays here</text>
      {/* far away cloud, crossed */}
      <g opacity=".55">
        <path d="M750 150c-24 0-38-16-38-34 0-20 16-34 36-34 8-22 28-36 52-36 30 0 54 22 56 50 18 2 32 16 32 32 0 12-12 22-28 22z" fill="none" stroke="#4a4744" strokeWidth="2" />
        <path d="M770 70l80 90M850 70l-80 90" stroke="var(--red)" strokeWidth="4" strokeLinecap="round" />
      </g>
      <text x="810" y="200" textAnchor="middle" className="o-cap">our servers</text>
    </svg>
  );
}

export default function Concept3() {
  const d = landingData();
  return (
    <div className="cx c3">
      <DrawOnView />
      <div className="cx-vignette" />
      <header className="c3-nav">
        <Link href="/concepts/3" className="c3-logo">
          unfck<span>.</span>
        </Link>
        <Link href="/tools" className="c3-link">
          The toolbox →
        </Link>
      </header>
      <main>
        <section className="c3-hero">
          <h1>
            Tools,
            <br />
            <em>not traps.</em>
          </h1>
          <p>
            {d.total} free tools that work right here in your browser. No accounts. No paywalls. No bullshit.
          </p>
          <ul className="c3-shelf" aria-label="Featured tools">
            {SHELF.map(({ id, label, C, verb }) => (
              <li key={id}>
                <Link href={`/tools/${id}`} className="c3-obj" aria-label={`${label}: open the tool`}>
                  <C />
                  <span className="c3-obj__label">{label}</span>
                  <span className="c3-obj__verb" aria-hidden="true">
                    {verb}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="c3-plank" aria-hidden="true" />
          <Link href="/tools" className="c3-btn">
            Open the toolbox
          </Link>
        </section>

        <section className="c3-sec c3-desk" data-reveal>
          <div className="c3-sec__text">
            <h2>
              Your desk,
              <br />
              <em>not our server.</em>
            </h2>
            <p>Every tool runs on your own device. Your files are never uploaded, stored or seen. Close the tab and they were never anywhere else.</p>
          </div>
          <DeskScene />
        </section>

        <section className="c3-sec">
          <h2 className="c3-center">
            {d.total} tools, <em>neatly filed.</em>
          </h2>
          <ul className="c3-cabinet">
            {d.cats.slice(0, 12).map((c) => (
              <li key={c.id}>
                <Link href={`/categories/${c.id}`} className="c3-drawer">
                  <span className="c3-drawer__inside" aria-hidden="true">
                    {c.examples.slice(0, 3).map((e) => (
                      <span key={e.id}>{e.name}</span>
                    ))}
                  </span>
                  <span className="c3-drawer__front">
                    <span className="c3-drawer__card">
                      <span className="c3-drawer__name">{c.name}</span>
                      <span className="c3-drawer__n">{c.count} tools</span>
                    </span>
                    <span className="c3-drawer__pull" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="c3-end">
          <p className="c3-end__k">Free forever. Built for everyone.</p>
          <Link href="/tools" className="c3-end__cta">
            Open the <em>toolbox</em>
          </Link>
        </section>
      </main>
      <Switcher current={3} />
    </div>
  );
}
