import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/familjen-grotesk";
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/unbounded";
import "@fontsource-variable/big-shoulders-display/wght";
import "@fontsource-variable/syne";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/funnel-display";
import "@fontsource-variable/host-grotesk";
import "@fontsource/anton/400.css";
import "@fontsource-variable/onest";
import "../concepts.css";
import "./type.css";

export const metadata: Metadata = { title: "Type specimens", robots: { index: false } };

const FACES: { n: number; name: string; family: string; style?: React.CSSProperties; upper?: boolean; note: string }[] = [
  { n: 1, name: "Clash Display", family: "'Clash Display'", style: { fontWeight: 600 }, note: "Sharp, confident, modern SaaS with an edge." },
  { n: 2, name: "Cabinet Grotesk", family: "'Cabinet Grotesk'", style: { fontWeight: 800 }, note: "Chunky, friendly-bold. Big headlines with character." },
  { n: 3, name: "Satoshi", family: "'Satoshi'", style: { fontWeight: 700 }, note: "Clean geometric. Calm, premium product feel." },
  { n: 4, name: "General Sans", family: "'General Sans'", style: { fontWeight: 600 }, note: "Neutral but crafted. Very sleek." },
  { n: 5, name: "Archivo Expanded", family: "'Archivo Variable'", style: { fontWeight: 900, fontStretch: "125%" }, upper: true, note: "Wide and loud. Rebellious poster energy." },
  { n: 6, name: "Anton", family: "'Anton'", style: { fontWeight: 400 }, upper: true, note: "Tall condensed. Protest-sign punch." },
  { n: 7, name: "Big Shoulders", family: "'Big Shoulders Display Variable'", style: { fontWeight: 800 }, upper: true, note: "Industrial condensed. Signage, utility." },
  { n: 8, name: "Funnel Display", family: "'Funnel Display Variable'", style: { fontWeight: 700 }, note: "Fresh, slightly quirky geometric." },
  { n: 9, name: "Syne", family: "'Syne Variable'", style: { fontWeight: 800 }, note: "Art-school wide. Distinctive, weird in a good way." },
  { n: 10, name: "Unbounded", family: "'Unbounded Variable'", style: { fontWeight: 700 }, note: "Round and wide. Playful-tech." },
  { n: 11, name: "Instrument Serif", family: "'Instrument Serif'", style: { fontWeight: 400 }, note: "Editorial, elegant contrast to a black UI." },
  { n: 12, name: "Fraunces", family: "'Fraunces Variable'", style: { fontWeight: 400, fontVariationSettings: "'SOFT' 50, 'opsz' 144" }, note: "Warm soft serif. Crafted, human." },
];

export default function TypePage() {
  return (
    <div className="cx ts">
      <style>{`
        @font-face{font-family:'Clash Display';src:url('/fonts/specimen/ClashDisplay-Variable.woff2') format('woff2');font-weight:200 700;font-display:swap}
        @font-face{font-family:'Cabinet Grotesk';src:url('/fonts/specimen/CabinetGrotesk-Variable.woff2') format('woff2');font-weight:100 900;font-display:swap}
        @font-face{font-family:'Satoshi';src:url('/fonts/specimen/Satoshi-Variable.woff2') format('woff2');font-weight:300 900;font-display:swap}
        @font-face{font-family:'General Sans';src:url('/fonts/specimen/GeneralSans-Variable.woff2') format('woff2');font-weight:200 700;font-display:swap}
      `}</style>
      <header className="ts-head">
        <h1>Pick the voice.</h1>
        <p>Same words, twelve faces, on the matte black. Tell me a number (or two you like).</p>
        <Link href="/concepts/1">← back to concepts</Link>
      </header>
      <ul className="ts-grid">
        {FACES.map((f) => (
          <li key={f.n} style={{ ["--ff" as string]: f.family }}>
            <span className="ts-n">{String(f.n).padStart(2, "0")}</span>
            <p className="ts-big" style={{ fontFamily: f.family, ...f.style, textTransform: f.upper ? "uppercase" : "none" }}>
              The internet, <span>unfcked.</span>
            </p>
            <p className="ts-mid" style={{ fontFamily: f.family, ...f.style, fontWeight: undefined }}>
              Every tool you need. No accounts. No paywalls. No bullshit.
            </p>
            <p className="ts-meta">
              <b>{f.name}</b> · {f.note}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
