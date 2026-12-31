"use client";

import { useEffect, useRef, useState } from "react";
import { Ink } from "@/components/brand/Ink";

/**
 * Chapter 1: the paywall tax, printed as a thermal receipt. Tick what you pay
 * for, edit the prices, and the yearly total rolls up, then gets stamped VOID.
 * Prices are typical single-purpose "Pro" plan list prices, editable.
 */
const PLANS = [
  { id: "pdf", name: "PDF editor + converter", price: 12 },
  { id: "img", name: "Image compressor", price: 8 },
  { id: "conv", name: "File converter", price: 10 },
  { id: "video", name: "Video converter", price: 15 },
  { id: "qr", name: "QR code generator", price: 10 },
  { id: "dev", name: "Dev + text utilities", price: 6 },
];

const money = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export function Receipt() {
  const [on, setOn] = useState<Record<string, boolean>>({ pdf: true, img: true, conv: true });
  const [prices, setPrices] = useState<Record<string, number>>(() => Object.fromEntries(PLANS.map((p) => [p.id, p.price])));
  const monthly = PLANS.reduce((s, p) => s + (on[p.id] ? Number(prices[p.id]) || 0 : 0), 0);
  const target = monthly * 12;
  const [shown, setShown] = useState(target);
  const from = useRef(target);
  const paper = useRef<HTMLDivElement>(null);
  const [stamped, setStamped] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(target);
      from.current = target;
      return;
    }
    const a = from.current;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 800);
      const v = Math.round(a + (target - a) * (1 - Math.pow(1 - k, 4)));
      setShown(v);
      from.current = v;
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  // stamp VOID once the receipt is mostly on screen
  useEffect(() => {
    const el = paper.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setStamped(true), { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const count = PLANS.filter((p) => on[p.id]).length;
  return (
    <div className="rcpt">
      <div className="rc__copy">
        <h2 id="c1" className="rc__h">
          You&apos;ve been paying rent on <em>basic&nbsp;tools.</em>
        </h2>
        <p className="rc__lede">Converting a file shouldn&apos;t need a subscription. Tick what you pay for on the receipt. Change the prices to match yours.</p>
        <p className="rc__note marker" aria-hidden="true">
          tick what you pay for
          <svg viewBox="0 0 120 60" width="120" height="60">
            <path d="M4 10c30 2 62 10 84 30" />
            <path d="M74 40l15 2-3-15" />
          </svg>
        </p>
        <div className="rc__cta">
          <Ink href="/tools" size="lg">
            Keep the {money(target).replace(/\.00$/, "")}
          </Ink>
        </div>
      </div>

      <div className="rc__stage">
        <div className="rc__paper" ref={paper} data-stamped={stamped}>
          <header className="rc__head">
            <b>THE INTERNET, INC.</b>
            <span>Subscription receipt</span>
            <span>Acct 000-PAYWALL · Billed monthly</span>
          </header>
          <p className="rc__rule" aria-hidden="true" />
          <fieldset className="rc__lines">
            <legend className="sr-only">Plans you pay for</legend>
            {PLANS.map((p) => (
              <div key={p.id} className="rc__line" data-on={!!on[p.id]}>
                <label className="rc__item">
                  <input type="checkbox" checked={!!on[p.id]} onChange={(e) => setOn((o) => ({ ...o, [p.id]: e.target.checked }))} />
                  <span className="rc__box" aria-hidden="true">
                    <svg viewBox="0 0 20 20">
                      <path d="M4 4l12 12M16 4L4 16" />
                    </svg>
                  </span>
                  <span className="rc__name">{p.name}</span>
                </label>
                <span className="rc__dots" aria-hidden="true" />
                <label className="rc__price">
                  $
                  <input
                    type="number"
                    inputMode="decimal"
                    min={0}
                    max={999}
                    step={1}
                    value={prices[p.id]}
                    onChange={(e) => setPrices((o) => ({ ...o, [p.id]: Math.max(0, Math.min(999, Number(e.target.value) || 0)) }))}
                    aria-label={`${p.name}: monthly price in dollars`}
                  />
                  /mo
                </label>
              </div>
            ))}
          </fieldset>
          <p className="rc__rule" aria-hidden="true" />
          <dl className="rc__sum">
            <div>
              <dt>Monthly</dt>
              <dd>{money(monthly)}</dd>
            </div>
            <div>
              <dt>× 12 months</dt>
              <dd>{count ? `${count} plan${count > 1 ? "s" : ""}` : "nothing"}</dd>
            </div>
            <div className="rc__total" aria-live="polite">
              <dt>Total per year</dt>
              <dd>{money(shown)}</dd>
            </div>
          </dl>
          <div className="rc__void" aria-hidden="true">
            <span className="stamp">VOID</span>
          </div>
          <div className="rc__ours">
            <span>UNFCK, same tools, per year</span>
            <b>$0.00</b>
          </div>
          <p className="rc__rule" aria-hidden="true" />
          <div className="rc__barcode" aria-hidden="true" />
          <p className="rc__thanks">Thank you for not paying.</p>
        </div>
      </div>
    </div>
  );
}
