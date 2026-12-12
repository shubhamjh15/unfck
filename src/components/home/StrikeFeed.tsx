"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The hero's signature: the internet's usual nonsense, set in the bland UI of "everyone else",
 * struck through one by one by UNFCK's red censor bar. Loops while on screen; point at a card to
 * strike it yourself. Reduced motion: every card is shown already struck, no loop.
 */
type Card =
  | { kind: "modal"; title: string; body: string; btn: string }
  | { kind: "progress"; title: string; pct: number }
  | { kind: "toast"; title: string; body: string }
  | { kind: "check"; title: string }
  | { kind: "banner"; title: string; btn: string };

const CARDS: Card[] = [
  { kind: "modal", title: "Upgrade to Pro", body: "Download is a Pro feature. Plans from $12.99/month.", btn: "Start free trial" },
  { kind: "progress", title: "Uploading contract.pdf to our servers…", pct: 34 },
  { kind: "toast", title: "Daily limit reached", body: "Free accounts get 2 tasks per day. Come back tomorrow." },
  { kind: "check", title: "I'm not a robot" },
  { kind: "banner", title: "We value your privacy. We and our 847 partners use cookies.", btn: "Accept all" },
  { kind: "toast", title: "You're in the queue", body: "Position 212. Estimated wait: 4 minutes." },
  { kind: "modal", title: "Create an account to continue", body: "Verify your email to get your converted file.", btn: "Sign up" },
  { kind: "toast", title: "Watermark added", body: "Remove it with Pro." },
];

const REPLY = ["no paywall", "never uploaded", "no limits", "no captcha", "no trackers", "no queue", "no account", "no watermark"];

function Face({ c }: { c: Card }) {
  if (c.kind === "progress")
    return (
      <>
        <span className="sf__t">{c.title}</span>
        <span className="sf__bar">
          <i style={{ width: `${c.pct}%` }} />
        </span>
        <span className="sf__s">{c.pct}% · 2.4 MB of 7.1 MB</span>
      </>
    );
  if (c.kind === "check")
    return (
      <span className="sf__cap">
        <span className="sf__box" />
        <span className="sf__t">{c.title}</span>
        <span className="sf__s">reCAPTCHA</span>
      </span>
    );
  if (c.kind === "banner")
    return (
      <>
        <span className="sf__s sf__s--b">{c.title}</span>
        <span className="sf__btn">{c.btn}</span>
      </>
    );
  return (
    <>
      <span className="sf__t">{c.title}</span>
      <span className="sf__s">{c.body}</span>
      {c.kind === "modal" && <span className="sf__btn">{c.btn}</span>}
    </>
  );
}

export function StrikeFeed() {
  const [hit, setHit] = useState<boolean[]>(() => CARDS.map(() => false));
  const [round, setRound] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const visible = useRef(true);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setHit(CARDS.map(() => true));
      return;
    }
    const el = root.current;
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting));
    if (el) io.observe(el);
    let k = 0;
    const t = setInterval(() => {
      if (!visible.current || document.hidden) return;
      if (k < CARDS.length) {
        const order = [0, 2, 1, 4, 3, 6, 5, 7];
        const i = order[k++];
        setHit((h) => h.map((v, j) => (j === i ? true : v)));
      } else if (k++ > CARDS.length + 2) {
        k = 0;
        setHit(CARDS.map(() => false));
        setRound((r) => r + 1);
      }
    }, 850);
    return () => {
      clearInterval(t);
      io.disconnect();
    };
  }, []);

  return (
    <div className="sf" ref={root} aria-hidden="true" data-round={round % 2}>
      {CARDS.map((c, i) => (
        <div key={i} className={`sf__card sf__card--${c.kind}`} data-hit={hit[i] || undefined} onPointerEnter={() => setHit((h) => h.map((v, j) => (j === i ? true : v)))} style={{ ["--d" as string]: `${(i % 4) * 40}ms` }}>
          <span className="sf__face">
            <Face c={c} />
          </span>
          <span className="sf__strike" />
          <span className="sf__reply">{REPLY[i]}</span>
        </div>
      ))}
    </div>
  );
}
