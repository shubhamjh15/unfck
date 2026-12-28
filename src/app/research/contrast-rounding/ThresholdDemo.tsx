"use client";

import { useState } from "react";
import { contrast, parseColor } from "@/processors/colorlib";
import s from "./article.module.css";

// Each pair differs by 1 in a single 8-bit channel. Both values round to the cutoff.
const pairs = [
  ["#8c988f", "#8c988e"], ["#6c7a73", "#6c7a72"], ["#555b51", "#555b50"],
  ["#535b55", "#545b55"], ["#747475", "#747476"], ["#8c988e", "#8c988f"],
];
const limits = [3, 4.5, 7];
export function ThresholdDemo() {
  const [cutoff, setCutoff] = useState(1);
  const [dark, setDark] = useState(false);
  const [digits, setDigits] = useState(2);
  const bg = dark ? "#000000" : "#ffffff";
  const threshold = limits[cutoff];
  return (
    <section aria-label="Compare contrast near a WCAG threshold" className={s.demo}>
      <div className={s.knobs}>
        <label>Threshold
          <select value={cutoff} onChange={e => setCutoff(Number(e.target.value))}>
            {limits.map((v, i) => <option key={v} value={i}>{v}:1</option>)}
          </select>
        </label>
        <label>Background
          <select value={Number(dark)} onChange={e => setDark(e.target.value === "1")}>
            <option value="0">White</option>
            <option value="1">Black</option>
          </select>
        </label>
        <label>Decimal places
          <select value={digits} onChange={e => setDigits(Number(e.target.value))}>
            {[1, 2, 3, 4, 5, 6].map(n => <option value={n} key={n}>{n}</option>)}
          </select>
        </label>
      </div>
      <div className={s.cards} aria-live="polite" aria-atomic="true">
        {pairs[cutoff + (dark ? 3 : 0)].map(fg => {
          const value = contrast(parseColor(fg)!, parseColor(bg)!);
          const ok = value >= threshold;
          return <div key={fg}>
            <div aria-hidden="true" className={s.specimen} style={{ background: bg, color: fg }}>Aa</div>
            <div className={s.readout}>
              <span>{fg} on {bg}</span>
              <strong>{value.toFixed(digits)}:1</strong>
              <small>≈ {value.toFixed(8)}:1</small>
              <b className={ok ? s.pass : s.fail}>{ok ? "Pass" : "Fail"} at {threshold}:1</b>
            </div>
          </div>;
        })}
      </div>
    </section>
  );
}
