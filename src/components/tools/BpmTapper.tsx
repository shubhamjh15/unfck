"use client";

import { useCallback, useEffect, useState } from "react";
import { Note, Panel, Row, Stat, Stats } from "./kit";

export default function BpmTapper() {
  const [taps, setTaps] = useState<number[]>([]);
  const [flash, setFlash] = useState(false);
  const tap = useCallback(() => {
    const t = performance.now();
    setTaps((a) => {
      // a pause longer than 2.5 s starts a new measurement
      const keep = a.length && t - a[a.length - 1] > 2500 ? [] : a;
      return [...keep, t].slice(-64);
    });
    setFlash(true);
    setTimeout(() => setFlash(false), 90);
  }, []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === "INPUT" || e.repeat) return;
      if (e.key === "Escape" || e.key.toLowerCase() === "r") return setTaps([]);
      if (e.key.length === 1 || e.code === "Space" || e.key === "Enter") {
        e.preventDefault();
        tap();
      }
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [tap]);

  const iv = taps.slice(1).map((x, i) => x - taps[i]);
  const avg = iv.length ? 60000 / (iv.reduce((a, b) => a + b, 0) / iv.length) : 0;
  const sorted = [...iv].sort((a, b) => a - b);
  const med = iv.length ? 60000 / sorted[Math.floor(sorted.length / 2)] : 0;
  const recent = iv.slice(-4);
  const last4 = recent.length ? 60000 / (recent.reduce((a, b) => a + b, 0) / recent.length) : 0;
  const sd = iv.length > 1 ? Math.sqrt(iv.reduce((s, v) => s + (v - 60000 / avg) ** 2, 0) / iv.length) : 0;
  return (
    <div className="bt">
      <Panel label="Tap tempo">
        <button type="button" className="bt-pad" data-flash={flash} onPointerDown={(e) => { e.preventDefault(); tap(); }}>
          <b>{avg ? Math.round(avg) : "Tap"}</b>
          <span>{avg ? "BPM" : "Tap here, or press any key, in time with the beat"}</span>
        </button>
        <Stats>
          <Stat big label="Average" value={avg ? avg.toFixed(1) : "–"} unit="BPM" />
          <Stat label="Median" value={med ? med.toFixed(1) : "–"} unit="BPM" />
          <Stat label="Last 4 taps" value={last4 ? last4.toFixed(1) : "–"} unit="BPM" />
          <Stat label="Taps" value={taps.length} />
          <Stat label="Timing spread" value={sd ? `±${sd.toFixed(0)}` : "–"} unit="ms" />
          <Stat label="Half / double" value={avg ? `${(avg / 2).toFixed(0)} / ${(avg * 2).toFixed(0)}` : "–"} />
        </Stats>
        <Row>
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => setTaps([])}>
            Reset (R)
          </button>
        </Row>
        <Note>Tap at least 8 times for a steady reading. Pausing for more than 2.5 seconds starts over automatically.</Note>
      </Panel>
    </div>
  );
}
