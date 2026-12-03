"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Matrix } from "./Matrix";

/**
 * [FIG. 01] The Paywall Tax. Pick the single-purpose "Pro" plans you'd pay
 * for basic tasks; the yearly total rolls up in dot-matrix digits next to
 * UNFCK's $0. Prices are typical list prices and fully editable.
 */
const PLANS = [
  { id: "pdf", name: "PDF editor & converter", price: 12, tools: "merge-pdf" },
  { id: "img", name: "Image compressor / converter", price: 8, tools: "image-compressor" },
  { id: "conv", name: "File converter", price: 10, tools: "image-converter" },
  { id: "video", name: "Video converter", price: 15, tools: "categories/video" },
  { id: "qr", name: "QR code generator", price: 10, tools: "qr-code-generator" },
  { id: "dev", name: "Dev / text utilities", price: 6, tools: "categories/developer" },
];

export function PaywallTax() {
  const [on, setOn] = useState<Record<string, boolean>>({ pdf: true, img: true, conv: true });
  const [prices, setPrices] = useState<Record<string, number>>(() => Object.fromEntries(PLANS.map((p) => [p.id, p.price])));
  const target = PLANS.reduce((s, p) => s + (on[p.id] ? (Number(prices[p.id]) || 0) * 12 : 0), 0);
  const [shown, setShown] = useState(target);
  const from = useRef(target);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(target);
      return;
    }
    const a = from.current, t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 900);
      const v = Math.round(a + (target - a) * (1 - Math.pow(1 - k, 4)));
      setShown(v);
      from.current = v;
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  const count = PLANS.filter((p) => on[p.id]).length;
  return (
    <div className="tax">
      <fieldset className="tax__plans">
        <legend className="mono-label">What you&apos;ve been paying for</legend>
        {PLANS.map((p) => (
          <div key={p.id} className="tax__row" data-on={!!on[p.id]}>
            <label className="tax__toggle">
              <input type="checkbox" checked={!!on[p.id]} onChange={(e) => setOn((o) => ({ ...o, [p.id]: e.target.checked }))} />
              <span className="tax__switch" aria-hidden="true" />
              <span className="tax__name">{p.name}</span>
            </label>
            <label className="tax__price">
              <span>$</span>
              <input type="number" min={0} max={999} step={1} value={prices[p.id]} onChange={(e) => setPrices((o) => ({ ...o, [p.id]: Math.max(0, Math.min(999, Number(e.target.value))) }))} aria-label={`${p.name} monthly price in dollars`} />
              <span>/mo</span>
            </label>
          </div>
        ))}
        <p className="tax__fine">Typical monthly list prices for single-purpose Pro plans. Change them to match yours.</p>
      </fieldset>

      <div className="tax__out" aria-live="polite">
        <div className="tax__them">
          <p className="mono-label">You pay elsewhere, per year</p>
          <Matrix text={`$${shown.toLocaleString("en-US")}`} cell={9} className="mx--bone" label={`$${target.toLocaleString("en-US")} per year`} />
          <p className="tax__sub">
            {count ? `${count} subscription${count > 1 ? "s" : ""}, plus sign-ups, uploads and daily limits.` : "Nothing selected. Lucky you."}
          </p>
        </div>
        <div className="tax__vs" aria-hidden="true">
          <span>vs</span>
        </div>
        <div className="tax__us">
          <p className="mono-label">UNFCK, per year</p>
          <Matrix text="$0" cell={9} className="mx--mint" label="$0 per year" />
          <p className="tax__sub">For the same everyday tasks. No account, no upload, no limit.</p>
        </div>
        <Link href="/tools" className="btn-mint">
          Keep the ${target.toLocaleString("en-US")}. Open the toolbox
        </Link>
      </div>
    </div>
  );
}
