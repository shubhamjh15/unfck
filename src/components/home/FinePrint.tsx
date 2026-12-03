"use client";

import { useEffect, useRef } from "react";

/**
 * Chapter 5: "The fine print." The usual terms of a freemium tool site, set
 * as a contract, struck through in red marker as you read, with what UNFCK
 * does instead written in the margin. Footnotes answer the real questions.
 */
const CLAUSES = [
  { law: "Your free trial converts to a paid plan of $12.99 per month after 7 days unless cancelled.", ours: "free. that's the whole plan." },
  { law: "Files you process are uploaded to our servers and may be retained for up to 24 hours.", ours: "never uploaded. at all." },
  { law: "Free accounts are limited to 2 tasks per day and files up to 10 MB.", ours: "no daily limits." },
  { law: "Output files created on the free plan include a watermark.", ours: "no watermarks." },
  { law: "You must create an account and verify your email to download your file.", ours: "no account. ever." },
];

const NOTES = [
  { q: "Why is it free?", a: "The work happens on your device, so there are no servers processing files and almost nothing to pay for. Static hosting is cheap; donations and a few clearly marked sponsors cover it." },
  { q: "What if a tool fails?", a: "It says why in plain words and what to try instead. Every tool is tested in a real browser before it ships." },
  { q: "Is there a size limit?", a: "Only your device's memory. Tools warn you before a file is too big to handle." },
];

export function FinePrint() {
  const sheet = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = sheet.current;
    if (!el) return;
    const rows = [...el.querySelectorAll<HTMLElement>(".fp__clause")];
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      rows.forEach((r) => (r.dataset.in = "true"));
      return;
    }
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.in = "true";
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -30% 0px" },
    );
    rows.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <div className="fp">
      <header className="fp__head">
        <h2 id="c5" className="fp__h">
          We read <em>the fine print.</em>
        </h2>
        <p className="fp__lede">Then we took a red pen to it.</p>
      </header>
      <div className="fp__sheet paper torn-b" ref={sheet}>
        <p className="fp__title">Terms of Service</p>
        <p className="fp__sub">(the usual ones, from the usual tool sites)</p>
        <ol className="fp__list">
          {CLAUSES.map((c, i) => (
            <li key={i} className="fp__clause" style={{ ["--tilt" as string]: `${i % 2 ? 1.2 : -1.6}deg` }}>
              <span className="fp__num">§{i + 1}</span>
              <p className="fp__law">
                <s>{c.law}</s>
              </p>
              <p className="fp__ours marker">{c.ours}</p>
            </li>
          ))}
        </ol>
        <div className="fp__sign">
          <div>
            <span className="fp__sig marker">unfck</span>
            <span className="fp__line">Signed, on your device</span>
          </div>
          <span className="stamp fp__stamp">Unfcked</span>
        </div>
        <dl className="fp__notes">
          {NOTES.map((n, i) => (
            <div key={n.q}>
              <dt>
                <sup>{i + 1}</sup> {n.q}
              </dt>
              <dd>{n.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
