"use client";

import { useEffect, useState } from "react";
import { Clock, download, Note, Panel, Row } from "./kit";
import { fmt, useTicker, useTitle } from "./time";

export default function Stopwatch() {
  const [acc, setAcc] = useState(0); // ms accumulated before the current run
  const [since, setSince] = useState<number | null>(null);
  const [laps, setLaps] = useState<number[]>([]); // cumulative times
  const now = useTicker(since !== null, 30);
  const total = acc + (since !== null ? now - since : 0);
  useTitle(since !== null ? `${fmt(total, false)} · Stopwatch` : null);

  const toggle = () => {
    if (since === null) setSince(performance.now());
    else {
      setAcc(acc + performance.now() - since);
      setSince(null);
    }
  };
  const lap = () => since !== null && setLaps((l) => [...l, acc + performance.now() - since]);
  const reset = () => {
    setAcc(0);
    setSince(null);
    setLaps([]);
  };
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === "INPUT") return;
      if (e.code === "Space") {
        e.preventDefault();
        toggle();
      } else if (e.key.toLowerCase() === "l" || e.key === "Enter") lap();
      else if (e.key.toLowerCase() === "r" && since === null) reset();
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  });

  const splits = laps.map((t, i) => t - (laps[i - 1] ?? 0));
  const best = splits.length > 1 ? Math.min(...splits) : -1;
  const worst = splits.length > 1 ? Math.max(...splits) : -1;
  const current = total - (laps[laps.length - 1] ?? 0);
  return (
    <div className="sw">
      <Panel label="Stopwatch">
        <div className="tk-big sw-time" aria-live="off">
          <Clock>{fmt(total)}</Clock>
        </div>
        {laps.length > 0 && <p className="sw-cur">Lap {laps.length + 1}: <Clock>{fmt(current)}</Clock></p>}
        <Row>
          <button type="button" className="tg-play" aria-pressed={since !== null} onClick={toggle}>
            {since !== null ? "Pause" : total ? "Resume" : "Start"}
          </button>
          <button type="button" className="btn btn--ghost" onClick={lap} disabled={since === null}>
            Lap (L)
          </button>
          <button type="button" className="btn btn--ghost" onClick={reset} disabled={since !== null || !total}>
            Reset (R)
          </button>
          {laps.length > 0 && (
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => download(new Blob([["Lap,Split,Total", ...laps.map((t, i) => `${i + 1},${fmt(splits[i])},${fmt(t)}`)].join("\n")], { type: "text/csv" }), "laps.csv")}>
              Export CSV
            </button>
          )}
        </Row>
        {laps.length > 0 && (
          <table className="kb-log sw-laps">
            <thead>
              <tr>
                <th>Lap</th>
                <th>Split</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {laps
                .map((t, i) => (
                  <tr key={i} data-best={splits[i] === best} data-worst={splits[i] === worst}>
                    <td>{i + 1}</td>
                    <td><Clock>{fmt(splits[i])}</Clock></td>
                    <td><Clock>{fmt(t)}</Clock></td>
                  </tr>
                ))
                .reverse()}
            </tbody>
          </table>
        )}
        <Note>Space starts and pauses, L records a lap, R resets. Timing uses the high-resolution clock, so it stays accurate even if this tab is in the background.</Note>
      </Panel>
    </div>
  );
}
