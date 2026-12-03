import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/archivo/wdth.css";
import { Shredder } from "@/components/concepts/c1/Shredder";
import { landingData } from "@/components/concepts/data";
import { Switcher } from "@/components/concepts/Switcher";
import { ToolArt } from "@/components/concepts/ToolArt";
import "../concepts.css";
import "./c1.css";

export const metadata: Metadata = { title: "Concept 1 · Paywall Shredder", robots: { index: false } };

const THEIRS: [string, string][] = [
  ["Account", "required"],
  ["Your file", "uploaded to us"],
  ["Daily limit", "2 files"],
  ["Watermark", "yes, unless"],
  ["Pro plan", "$12.00 / mo"],
];
const OURS: [string, string][] = [
  ["Account", "none"],
  ["Your file", "stays on your device"],
  ["Daily limit", "none"],
  ["Watermark", "never"],
  ["Pro plan", "doesn't exist"],
];

function Receipt({ title, rows, total, ours = false }: { title: string; rows: [string, string][]; total: string; ours?: boolean }) {
  return (
    <figure className={`c1-receipt ${ours ? "c1-receipt--ours" : ""}`}>
      <svg className="c1-receipt__edge" viewBox="0 0 320 14" preserveAspectRatio="none" aria-hidden="true">
        <path d={`M0 14 ${Array.from({ length: 21 }, (_x, k) => `L${k * 16 + 8} 2 L${k * 16 + 16} 14`).join(" ")}`} fill="currentColor" />
      </svg>
      <div className="c1-receipt__body">
        <p className="c1-receipt__title">{title}</p>
        <dl>
          {rows.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <p className="c1-receipt__total">
          <span>Total</span>
          <span>{total}</span>
        </p>
        {ours && (
          <svg className="c1-stamp" viewBox="0 0 160 160" aria-hidden="true">
            <circle cx="80" cy="80" r="70" fill="none" stroke="currentColor" strokeWidth="4" />
            <circle cx="80" cy="80" r="58" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path id="c1-arc" d="M80 80m-49 0a49 49 0 1 1 98 0a49 49 0 1 1-98 0" fill="none" />
            <text fontSize="13" fontWeight="800" letterSpacing="3" fill="currentColor">
              <textPath href="#c1-arc">FREE FOREVER · FREE FOREVER ·</textPath>
            </text>
            <text x="80" y="88" textAnchor="middle" fontSize="26" fontWeight="900" fill="currentColor">
              $0
            </text>
          </svg>
        )}
      </div>
      <svg className="c1-receipt__edge c1-receipt__edge--bottom" viewBox="0 0 320 14" preserveAspectRatio="none" aria-hidden="true">
        <path d={`M0 0 ${Array.from({ length: 21 }, (_x, k) => `L${k * 16 + 8} 12 L${k * 16 + 16} 0`).join(" ")}`} fill="currentColor" />
      </svg>
    </figure>
  );
}

export default function Concept1() {
  const d = landingData();
  const board = ["pdf", "image", "developer", "audio", "video", "data", "generators", "security", "calculators"].map((id) => d.cats.find((c) => c.id === id)).filter(Boolean) as typeof d.cats;
  return (
    <div className="cx c1">
      <div className="cx-vignette" />
      <header className="c1-nav">
        <Link href="/concepts/1" className="c1-logo">
          UN<s>F</s>CK
        </Link>
        <Link href="/tools" className="c1-btn c1-btn--ghost">
          Open the toolbox
        </Link>
      </header>

      <main>
        <section className="c1-hero">
          <div className="c1-hero__copy">
            <h1>
              Paywalls in.
              <br />
              <span>Tools out.</span>
            </h1>
            <p>{d.total} free tools that run in your browser. No accounts. No paywalls. No bullshit.</p>
            <div className="c1-hero__cta">
              <Link href="/tools" className="c1-btn">
                Open the toolbox
              </Link>
              <span>Nothing to sign up for.</span>
            </div>
          </div>
          <Shredder />
        </section>

        <section className="c1-receipts" aria-labelledby="c1-r">
          <h2 id="c1-r" className="c1-h2">
            Compare the receipts.
          </h2>
          <div className="c1-receipts__pair">
            <Receipt title="A typical tool site" rows={THEIRS} total="$144 / year" />
            <Receipt title="UNFCK" rows={OURS} total="$0.00" ours />
          </div>
        </section>

        <section className="c1-board" aria-labelledby="c1-b">
          <div className="c1-board__head">
            <h2 id="c1-b" className="c1-h2">
              {d.total} tools on the wall.
            </h2>
            <Link href="/categories" className="c1-link">
              All categories →
            </Link>
          </div>
          <ul className="c1-peg">
            {board.map((c, k) => (
              <li key={c.id} style={{ ["--tilt" as string]: `${((k * 7) % 9) - 4}deg` }}>
                <Link href={`/categories/${c.id}`}>
                  <span className="c1-peg__hook" aria-hidden="true" />
                  <span className="c1-peg__art">
                    <ToolArt name={c.id} size={112} />
                  </span>
                  <span className="c1-peg__tag">
                    {c.name} <b>{c.count}</b>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="c1-end">
          <Link href="/tools" className="c1-end__cta">
            Open the toolbox <span aria-hidden="true">↘</span>
          </Link>
          <p>Free forever. Built for everyone. Kept alive by people who chip in, never by your data.</p>
        </section>
      </main>
      <Switcher current={1} />
    </div>
  );
}
