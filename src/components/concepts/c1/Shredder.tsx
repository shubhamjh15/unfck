"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * The Paywall Shredder. A drawn machine eats a paywall card; what goes into
 * the slot comes out underneath as strips (the same artwork, clipped into
 * bands), the strips fall away and real tools are left. Drag the card down,
 * or let it run.
 */
const CARDS = [
  { tag: "PRO PLAN", title: "Unlock this file", price: "$12", per: "/ month", cta: "Upgrade now", fine: "Billed yearly. Cancels never." },
  { tag: "ACCOUNT REQUIRED", title: "Sign up to download", price: "Free*", per: "", cta: "Create account", fine: "*with your email, phone and soul." },
  { tag: "DAILY LIMIT", title: "2 of 2 files used", price: "0", per: " left today", cta: "Go unlimited", fine: "Resets in 23:59:12." },
  { tag: "WATERMARK", title: "Remove watermark?", price: "$4.99", per: " / file", cta: "Pay to remove", fine: "Your own file. Your money." },
];
const TOOLS_OUT = [
  ["merge-pdf", "Merge PDF"],
  ["compress-pdf", "Compress PDF"],
  ["png-to-webp", "PNG → WebP"],
  ["json-formatter", "Format JSON"],
  ["qr-code-generator", "QR Code"],
  ["word-counter", "Word Count"],
];
const CARD_W = 260, CARD_H = 168, CARD_X = 90, START_Y = 52, SLOT_Y = 268, OUT_Y = 404, STRIPS = 10;
const TRAVEL = SLOT_Y - (START_Y + CARD_H) + CARD_H; // until the card is fully inside

export function Shredder() {
  const [variant, setVariant] = useState(0);
  const [d, setD] = useState(0); // fed distance in px
  const [phase, setPhase] = useState<"idle" | "feeding" | "falling" | "done">("idle");
  const [shake, setShake] = useState(false);
  const raf = useRef(0);
  const drag = useRef<{ y0: number; d0: number } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const reduce = useRef(false);

  const eaten = Math.max(0, START_Y + CARD_H + d - SLOT_Y);
  const card = CARDS[variant];

  const finish = useCallback(() => {
    setPhase("falling");
    setTimeout(() => setPhase("done"), 900);
  }, []);

  const feedTo = useCallback(
    (from: number, ms: number) => {
      cancelAnimationFrame(raf.current);
      setPhase("feeding");
      const t0 = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / ms);
        const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        setD(from + (TRAVEL - from) * e);
        setShake(k > 0.12 && k < 0.98);
        if (k < 1) raf.current = requestAnimationFrame(step);
        else {
          setShake(false);
          finish();
        }
      };
      raf.current = requestAnimationFrame(step);
    },
    [finish],
  );

  const reset = useCallback(
    (next = true) => {
      cancelAnimationFrame(raf.current);
      if (next) setVariant((v) => (v + 1) % CARDS.length);
      setD(0);
      setPhase("idle");
    },
    [],
  );

  useEffect(() => {
    reduce.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce.current) {
      setD(TRAVEL);
      setPhase("done");
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setTimeout(() => feedTo(0, 1900), 900);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    if (svgRef.current) io.observe(svgRef.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf.current);
    };
  }, [feedTo]);

  // drag to feed
  const toSvgY = (clientY: number) => {
    const r = svgRef.current!.getBoundingClientRect();
    return (clientY - r.top) * (600 / r.height);
  };
  const onDown = (e: React.PointerEvent) => {
    if (phase === "feeding" || phase === "falling") return;
    if (phase === "done") reset();
    cancelAnimationFrame(raf.current);
    (e.target as Element).setPointerCapture(e.pointerId);
    drag.current = { y0: toSvgY(e.clientY), d0: phase === "done" ? 0 : d };
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const nd = Math.max(0, Math.min(TRAVEL, drag.current.d0 + toSvgY(e.clientY) - drag.current.y0));
    setD(nd);
    setShake(nd > SLOT_Y - START_Y - CARD_H);
  };
  const onUp = () => {
    if (!drag.current) return;
    drag.current = null;
    setShake(false);
    if (d > TRAVEL * 0.35) feedTo(d, 700);
    else setD(0);
  };

  const stripW = CARD_W / STRIPS;
  const spread = Math.min(1, eaten / CARD_H);
  const falling = phase === "falling" || phase === "done";

  return (
    <div className="c1-shred" data-phase={phase}>
      <svg ref={svgRef} viewBox="0 0 440 600" className="c1-shred__svg" role="img" aria-label={`A paywall card saying “${card.title}” is fed into a shredder and comes out as strips.`}>
        <defs>
          <clipPath id="c1-above">
            <rect x="0" y="0" width="440" height={SLOT_Y + 4} />
          </clipPath>
          <clipPath id="c1-below">
            <rect x="0" y={OUT_Y} width="440" height={600 - OUT_Y} />
          </clipPath>
          {Array.from({ length: STRIPS }, (_x, k) => (
            <clipPath id={`c1-strip-${k}`} key={k}>
              <rect x={k * stripW + 0.6} y="0" width={stripW - 1.2} height={CARD_H} />
            </clipPath>
          ))}
          <g id="c1-card">
            <rect width={CARD_W} height={CARD_H} rx="14" fill="#f3f3ef" />
            <rect x="16" y="16" width={card.tag.length * 6.2 + 16} height="18" rx="9" fill="#e4e6ec" />
            <text x="24" y="28.5" fontSize="9" fontWeight="800" letterSpacing=".08em" fill="#5b6378" fontFamily="Arial, sans-serif">
              {card.tag}
            </text>
            <g transform={`translate(${CARD_W - 34} 16)`} fill="none" stroke="#9aa1b3" strokeWidth="1.8">
              <rect x="1" y="7" width="16" height="12" rx="2.5" />
              <path d="M4.5 7V4.5a4.5 4.5 0 0 1 9 0V7" />
            </g>
            <text x="16" y="62" fontSize="17" fontWeight="700" fill="#1b2130" fontFamily="Arial, sans-serif">
              {card.title}
            </text>
            <text x="16" y="98" fontSize="30" fontWeight="800" fill="#1b2130" fontFamily="Arial, sans-serif" letterSpacing="-.02em">
              {card.price}
              <tspan fontSize="12" fontWeight="500" fill="#69718a">
                {card.per}
              </tspan>
            </text>
            <rect x="16" y="112" width={CARD_W - 32} height="30" rx="8" fill="#2f6bff" />
            <text x={CARD_W / 2} y="131.5" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff" fontFamily="Arial, sans-serif">
              {card.cta}
            </text>
            <text x="16" y="157" fontSize="8.5" fill="#8a91a3" fontFamily="Arial, sans-serif">
              {card.fine}
            </text>
          </g>
        </defs>

        {/* the card, disappearing into the slot */}
        <g clipPath="url(#c1-above)">
          <g transform={`translate(${CARD_X} ${START_Y + d})`} className="c1-card" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} style={{ cursor: phase === "feeding" ? "default" : "grab", touchAction: "none" }}>
            <use href="#c1-card" />
          </g>
        </g>

        {/* machine */}
        <ellipse cx="220" cy={OUT_Y + 168} rx="190" ry="14" fill="#000" opacity=".45" />
        <g className={`c1-machine ${shake ? "is-shaking" : ""}`}>
          <defs>
            <linearGradient id="c1-body" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#222224" />
              <stop offset=".18" stopColor="#161617" />
              <stop offset="1" stopColor="#0f0f10" />
            </linearGradient>
            <linearGradient id="c1-lip" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5a5a5e" />
              <stop offset=".5" stopColor="#1a1a1c" />
              <stop offset="1" stopColor="#3c3c40" />
            </linearGradient>
            <linearGradient id="c1-side" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity=".06" />
              <stop offset=".08" stopColor="#fff" stopOpacity="0" />
              <stop offset=".92" stopColor="#fff" stopOpacity="0" />
              <stop offset="1" stopColor="#fff" stopOpacity=".05" />
            </linearGradient>
          </defs>
          {/* top cover */}
          <rect x="30" y={SLOT_Y - 30} width="380" height="54" rx="16" fill="#1d1d1f" stroke="#323235" />
          <path d={`M46 ${SLOT_Y - 29}h348`} stroke="#fff" strokeOpacity=".09" />
          <rect x="62" y={SLOT_Y - 7} width="316" height="16" rx="8" fill="url(#c1-lip)" />
          <rect x="70" y={SLOT_Y - 3} width="300" height="8" rx="4" fill="#030303" />
          <path d={`M80 ${SLOT_Y + 1}h280`} stroke="var(--c1-acid)" strokeWidth="1.4" opacity={shake ? 1 : 0.18} />
          {/* body */}
          <rect x="40" y={SLOT_Y + 22} width="360" height={OUT_Y - SLOT_Y - 18} rx="14" fill="url(#c1-body)" stroke="#2a2a2c" />
          <rect x="40" y={SLOT_Y + 22} width="360" height={OUT_Y - SLOT_Y - 18} rx="14" fill="url(#c1-side)" />
          <text x="64" y={SLOT_Y + 58} fontSize="10.5" fontWeight="800" letterSpacing=".24em" fill="#7a7a7e" fontFamily="var(--c1-font), sans-serif">NO.1 PAYWALL SHREDDER</text>
          <text x="64" y={SLOT_Y + 74} fontSize="8.5" fontWeight="600" letterSpacing=".18em" fill="#4a4a4e" fontFamily="var(--c1-font), sans-serif">CROSS-CUT · 600 TOOLS PER SHEET</text>
          {Array.from({ length: 6 }, (_x, k) => (
            <rect key={k} x="64" y={SLOT_Y + 88 + k * 6} width="180" height="2" rx="1" fill="#0a0a0b" />
          ))}
          <rect x="324" y={SLOT_Y + 44} width="52" height="26" rx="13" fill="#0a0a0b" stroke="#2a2a2c" />
          <circle cx={phase === "idle" ? 337 : 363} cy={SLOT_Y + 57} r="9" fill={phase === "idle" ? "#3a3a3c" : "var(--c1-acid)"} className="c1-led" />
          <text x="350" y={SLOT_Y + 86} textAnchor="middle" fontSize="7.5" fontWeight="800" letterSpacing=".2em" fill="#4a4a4e" fontFamily="var(--c1-font), sans-serif">{phase === "idle" ? "READY" : "ON"}</text>
          {/* output mouth with cutter teeth */}
          <rect x="60" y={OUT_Y - 8} width="320" height="12" rx="6" fill="#030303" />
          {Array.from({ length: 22 }, (_x, k) => (
            <path key={k} d={`M${74 + k * 13.5} ${OUT_Y - 2}l5 5l5 -5`} fill="#2e2e31" />
          ))}
          {[52, 388].map((x) => [SLOT_Y + 34, OUT_Y - 16].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r="2.6" fill="#2a2a2c" />))}
          <rect x="54" y={OUT_Y + 6} width="34" height="8" rx="3" fill="#0a0a0b" />
          <rect x="352" y={OUT_Y + 6} width="34" height="8" rx="3" fill="#0a0a0b" />
        </g>

        {/* strips coming out */}
        <g clipPath="url(#c1-below)">
          {Array.from({ length: STRIPS }, (_x, k) => {
            const dx = (k - (STRIPS - 1) / 2) * 5 * spread;
            const fallRot = ((k * 37) % 13) - 6;
            const fallY = falling ? 260 + ((k * 53) % 90) : 0;
            return (
              <g
                key={k}
                className="c1-strip"
                style={{
                  transform: `translate(${CARD_X + dx}px, ${OUT_Y + eaten - CARD_H + fallY}px) rotate(${falling ? fallRot : 0}deg)`,
                  opacity: phase === "done" ? 0 : 1,
                  transitionDelay: falling ? `${k * 35}ms` : "0ms",
                }}
              >
                <g clipPath={`url(#c1-strip-${k})`}>
                  <use href="#c1-card" />
                </g>
              </g>
            );
          })}
        </g>
      </svg>

      <div className="c1-out" aria-live="polite">
        <p className="c1-out__label" style={{ visibility: phase === "feeding" || phase === "falling" ? "hidden" : "visible" }}>{phase === "done" ? "What's left:" : "Drag the card into the slot ↓"}</p>
        <ul className="c1-out__tools">
          {TOOLS_OUT.map(([id, name], k) => (
            <li key={id} style={{ transitionDelay: `${k * 60}ms` }}>
              <Link href={`/tools/${id}`} tabIndex={phase === "done" ? 0 : -1}>
                {name}
              </Link>
            </li>
          ))}
        </ul>
        <button type="button" className="c1-again" onClick={() => { reset(); setTimeout(() => feedTo(0, 1600), 400); }} disabled={phase !== "done"}>
          Shred the next paywall
        </button>
      </div>
    </div>
  );
}
