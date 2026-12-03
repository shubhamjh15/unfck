import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/unbounded";
import "@fontsource-variable/hanken-grotesk";
import { DotField } from "@/components/concepts/c4/DotField";
import { landingData } from "@/components/concepts/data";
import { Switcher } from "@/components/concepts/Switcher";
import { ToolArt } from "@/components/concepts/ToolArt";
import "../concepts.css";
import "./c4.css";

export const metadata: Metadata = { title: "Concept 4 · Drop Anything", robots: { index: false } };

/* 5×7 dot-matrix font for the few glyphs we need */
const FONT: Record<string, string[]> = {
  "0": ["01110", "10001", "10011", "10101", "11001", "10001", "01110"],
  B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
  Y: ["10001", "10001", "01010", "00100", "00100", "00100", "00100"],
  T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
  U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],
  P: ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
  L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
  " ": ["00000", "00000", "00000", "00000", "00000", "00000", "00000"],
};
function Matrix({ text, cell = 9 }: { text: string; cell?: number }) {
  const cols = text.length * 6 - 1;
  const dots: { x: number; y: number; on: boolean }[] = [];
  [...text].forEach((ch, i) => {
    const g = FONT[ch] ?? FONT[" "];
    for (let r = 0; r < 7; r++) for (let c = 0; c < 6; c++) dots.push({ x: (i * 6 + c) * cell, y: r * cell, on: c < 5 && g[r][c] === "1" });
  });
  return (
    <svg viewBox={`-${cell / 2} -${cell / 2} ${cols * cell + cell} ${7 * cell + cell}`} className="d-matrix" role="img" aria-label={text}>
      {dots.map((d, k) => (
        <circle key={k} cx={d.x} cy={d.y} r={d.on ? cell * 0.36 : cell * 0.16} className={d.on ? "on" : ""} style={d.on ? { animationDelay: `${(d.x / cell) * 18}ms` } : undefined} />
      ))}
    </svg>
  );
}

export default function Concept4() {
  const d = landingData();
  return (
    <div className="cx c4">
      <header className="d-nav">
        <Link href="/concepts/4" className="d-logo">
          UNFCK
        </Link>
        <Link href="/tools" className="d-navlink">
          Toolbox
        </Link>
      </header>
      <main>
        <DotField total={d.total} />

        <section className="d-sec d-zero">
          <Matrix text="0 BYTES UPLOADED" />
          <p>
            Every tool runs inside your browser. No accounts, no paywalls, no bullshit. Your files stay on your device, start to finish.
          </p>
        </section>

        <section className="d-sec">
          <div className="d-sec__head">
            <h2>{d.total} tools.</h2>
            <p>Grouped the way you&apos;d look for them.</p>
          </div>
          <ul className="d-grid">
            {d.cats.slice(0, 8).map((c) => (
              <li key={c.id}>
                <Link href={`/categories/${c.id}`}>
                  <ToolArt name={c.id} size={96} />
                  <span className="d-grid__name">{c.name}</span>
                  <span className="d-grid__n">{c.count}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="d-end">
          <h2>
            Free forever.
            <br />
            Built for everyone.
          </h2>
          <Link href="/tools" className="d-btn">
            Open the toolbox
          </Link>
        </section>
      </main>
      <Switcher current={4} />
    </div>
  );
}
