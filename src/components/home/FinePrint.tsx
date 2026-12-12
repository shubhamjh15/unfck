"use client";

import { useEffect, useRef } from "react";

/**
 * The fine print: the usual terms of a freemium tool site, set as a contract on paper. As each
 * clause scrolls into view the red censor bar strikes it out, and UNFCK's answer appears beside it.
 */
const CLAUSES = [
  { law: "Your free trial converts to a paid plan of $12.99 per month after 7 days unless cancelled.", ours: "Free. That's the whole plan." },
  { law: "Files you process are uploaded to our servers and may be retained for up to 24 hours.", ours: "Never uploaded. At all." },
  { law: "Free accounts are limited to 2 tasks per day and files up to 10 MB.", ours: "No daily limits." },
  { law: "Output files created on the free plan include a watermark.", ours: "No watermarks." },
  { law: "You must create an account and verify your email to download your file.", ours: "No account. Ever." },
];

export function FinePrint() {
  const sheet = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const rows = [...(sheet.current?.querySelectorAll<HTMLElement>(".fp2__row") ?? [])];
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
      { rootMargin: "0px 0px -35% 0px" },
    );
    rows.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, []);
  return (
    <ol className="fp2" ref={sheet}>
      {CLAUSES.map((c, i) => (
        <li key={i} className="fp2__row">
          <span className="fp2__n num">§{i + 1}</span>
          <p className="fp2__law">
            <span className="fp2__txt">{c.law}</span>
            <span className="fp2__bar" aria-hidden="true" />
          </p>
          <p className="fp2__ours">{c.ours}</p>
        </li>
      ))}
    </ol>
  );
}
