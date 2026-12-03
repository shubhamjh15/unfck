import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/familjen-grotesk";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import { CommandHero } from "@/components/concepts/c2/CommandHero";
import { GridLight } from "@/components/concepts/c2/GridLight";
import { DrawOnView } from "@/components/concepts/DrawOnView";
import { landingData } from "@/components/concepts/data";
import { Switcher } from "@/components/concepts/Switcher";
import { ToolArt } from "@/components/concepts/ToolArt";
import "../../app.css";
import "../concepts.css";
import "./c2.css";

export const metadata: Metadata = { title: "Concept 2 · Blueprint", robots: { index: false } };

const L = { pathLength: 1 } as const;

function WhereItGoes() {
  return (
    <svg viewBox="0 0 900 420" className="b-svg b-where" role="img" aria-label="Your file stays inside your browser tab, on your device. The path to our servers is cut.">
      <g className="b-draw" style={{ ["--i" as string]: 0 }}>
        <rect x="30" y="30" width="520" height="360" rx="22" fill="#0e1012" {...L} />
      </g>
      <text x="56" y="66" className="b-label">YOUR DEVICE</text>
      <g className="b-draw" style={{ ["--i" as string]: 1 }}>
        <rect x="80" y="96" width="420" height="250" rx="14" fill="#121416" {...L} />
        <path d="M80 130h420" {...L} />
      </g>
      <text x="104" y="118" className="b-label">BROWSER TAB · unfck.site</text>
      <g className="b-draw" style={{ ["--i" as string]: 2 }}>
        <path d="M140 170h70l26 26v110h-96z" fill="#16181a" {...L} />
        <path d="M210 170v26h26" {...L} />
      </g>
      <text x="152" y="330" className="b-label">your-file.pdf</text>
      <g className="b-draw b-amber" style={{ ["--i" as string]: 3 }}>
        <path d="M250 240h80" {...L} />
        <path d="M321 233l9 7-9 7" {...L} />
        <circle cx="390" cy="240" r="44" {...L} />
        <path d="M390 210v-8M390 278v-8M360 240h-8M428 240h-8M369 219l-6-6M417 267l-6-6M411 219l6-6M363 267l6-6" {...L} />
        <circle cx="390" cy="240" r="14" {...L} />
      </g>
      <text x="356" y="310" className="b-label b-label--amber">tool runs here</text>
      <g className="b-draw b-cut" style={{ ["--i" as string]: 4 }}>
        <path d="M550 210h170" strokeDasharray="6 8" {...L} />
      </g>
      <g className="b-draw b-cutx" style={{ ["--i" as string]: 5 }}>
        <path d="M620 190l40 40M660 190l-40 40" {...L} />
      </g>
      <g className="b-draw b-dim" style={{ ["--i" as string]: 6 }}>
        <path d="M760 240c-22 0-34-16-34-34 0-20 16-34 34-34 6-22 26-36 48-36 28 0 50 20 52 46 18 2 30 16 30 32 0 14-12 26-28 26z" {...L} />
      </g>
      <text x="770" y="290" className="b-label">our servers</text>
      <text x="770" y="308" className="b-label b-label--amber">never see it</text>
    </svg>
  );
}

export default function Concept2() {
  const d = landingData();
  return (
    <div className="cx c2">
      <GridLight />
      <DrawOnView />
      <div className="c2-grid" aria-hidden="true" />
      <div className="cx-vignette" />
      <header className="c2-nav">
        <Link href="/concepts/2" className="c2-logo">
          unfck<span>.site</span>
        </Link>
        <nav>
          <Link href="/categories">Categories</Link>
          <Link href="/tools" className="c2-btn c2-btn--sm">
            Open toolbox
          </Link>
        </nav>
      </header>
      <main>
        <section className="c2-hero">
          <p className="c2-eyebrow">
            <span className="c2-pulse" /> {d.total} tools · 0 uploads
          </p>
          <h1>
            Every tool.
            <br />
            <em>Zero uploads.</em>
          </h1>
          <p className="c2-sub">PDFs, images, code, data, audio. No accounts, no paywalls, no bullshit. It all runs on your device.</p>
          <CommandHero />
        </section>

        <section className="c2-sec">
          <div className="c2-sec__head">
            <h2>Where your file goes.</h2>
            <p>Nowhere. The tool comes to your file, not the other way round.</p>
          </div>
          <div className="b-frame">
            <WhereItGoes />
          </div>
        </section>

        <section className="c2-sec">
          <div className="c2-sec__head">
            <h2>Parts list.</h2>
            <p>
              {d.total} tools across {d.cats.length} categories.
            </p>
          </div>
          <ul className="c2-parts">
            {d.cats.slice(0, 12).map((c) => (
              <li key={c.id}>
                <Link href={`/categories/${c.id}`}>
                  <ToolArt name={c.id} size={88} />
                  <span className="c2-parts__name">{c.name}</span>
                  <span className="c2-parts__n">{String(c.count).padStart(3, "0")}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="c2-end">
          <h2>
            Free forever.
            <br />
            <em>Built for everyone.</em>
          </h2>
          <Link href="/tools" className="c2-btn">
            Open the toolbox
          </Link>
        </section>
      </main>
      <Switcher current={2} />
    </div>
  );
}
