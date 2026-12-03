"use client";

import { useEffect, useRef, useState } from "react";
import { Chip, Note, Panel, Row, Stat, Stats } from "./kit";

const BTN = ["Left", "Middle", "Right", "Back", "Forward"];

export default function MouseTester() {
  const [counts, setCounts] = useState([0, 0, 0, 0, 0]);
  const [held, setHeld] = useState<Set<number>>(new Set());
  const [dbl, setDbl] = useState<number | null>(null);
  const [dblCount, setDblCount] = useState(0);
  const [wheel, setWheel] = useState({ up: 0, down: 0, left: 0, right: 0 });
  const [hz, setHz] = useState(0);
  const [peakHz, setPeakHz] = useState(0);
  const lastDown = useRef(0);
  const samples = useRef<number[]>([]);
  const zone = useRef<HTMLDivElement>(null);

  // CPS test
  const [dur, setDur] = useState(5);
  const [cps, setCps] = useState<{ state: "idle" | "run" | "done"; clicks: number; start: number; result: number; best: number }>({ state: "idle", clicks: 0, start: 0, result: 0, best: 0 });
  const [now, setNow] = useState(0);
  useEffect(() => {
    if (cps.state !== "run") return;
    const id = setInterval(() => {
      const t = performance.now();
      setNow(t);
      if (t - cps.start >= dur * 1000) setCps((c) => (c.state === "run" ? { ...c, state: "done", result: c.clicks / dur, best: Math.max(c.best, c.clicks / dur) } : c));
    }, 50);
    return () => clearInterval(id);
  }, [cps.state, cps.start, dur]);

  useEffect(() => {
    const el = zone.current;
    if (!el) return;
    const ctx = (e: Event) => e.preventDefault();
    const aux = (e: MouseEvent) => e.button >= 3 && e.preventDefault();
    const wh = (e: WheelEvent) => {
      e.preventDefault();
      setWheel((w) => ({ up: w.up + (e.deltaY < 0 ? 1 : 0), down: w.down + (e.deltaY > 0 ? 1 : 0), left: w.left + (e.deltaX < 0 ? 1 : 0), right: w.right + (e.deltaX > 0 ? 1 : 0) }));
    };
    el.addEventListener("contextmenu", ctx);
    el.addEventListener("mouseup", aux);
    el.addEventListener("wheel", wh, { passive: false });
    return () => {
      el.removeEventListener("contextmenu", ctx);
      el.removeEventListener("mouseup", aux);
      el.removeEventListener("wheel", wh);
    };
  }, []);

  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" && e.button !== 0) return;
    e.preventDefault();
    const b = e.button;
    setCounts((c) => c.map((v, i) => (i === b ? v + 1 : v)));
    setHeld((s) => new Set(s).add(b));
    if (b === 0) {
      const t = performance.now();
      if (t - lastDown.current < 600) {
        setDbl(t - lastDown.current);
        setDblCount((n) => n + 1);
      }
      lastDown.current = t;
    }
  };
  const onUp = (e: React.PointerEvent) =>
    setHeld((s) => {
      const n = new Set(s);
      n.delete(e.button);
      return n;
    });
  const onMove = (e: React.PointerEvent) => {
    const evs = (e.nativeEvent as PointerEvent).getCoalescedEvents?.() ?? [e.nativeEvent];
    for (const ev of evs) samples.current.push(ev.timeStamp);
    const s = samples.current;
    const cutoff = e.timeStamp - 500;
    while (s.length && s[0] < cutoff) s.shift();
    if (s.length > 10) {
      const rate = (s.length - 1) / ((s[s.length - 1] - s[0]) / 1000);
      setHz(Math.round(rate));
      setPeakHz((p) => Math.max(p, Math.round(rate)));
    }
  };

  const left = cps.state === "run" ? Math.max(0, dur - (now - cps.start) / 1000) : dur;
  return (
    <div className="ms">
      <Panel label="Buttons and wheel">
        <div ref={zone} className="ms-zone" onPointerDown={onDown} onPointerUp={onUp} onPointerMove={onMove} onPointerLeave={() => setHeld(new Set())}>
          <svg viewBox="0 0 120 190" className="ms-mouse" aria-hidden="true">
            <path d="M60 6c30 0 52 22 52 58v58c0 36-22 62-52 62S8 158 8 122V64C8 28 30 6 60 6z" className="ms-body" />
            <path d="M60 8v62M8 70h104" className="ms-line" />
            <path d="M60 8C30 8 10 28 10 64v6h50z" className="ms-btn" data-on={held.has(0)} data-done={counts[0] > 0} />
            <path d="M60 8c30 0 50 20 50 56v6H60z" className="ms-btn" data-on={held.has(2)} data-done={counts[2] > 0} />
            <rect x="53" y="22" width="14" height="30" rx="7" className="ms-btn" data-on={held.has(1)} data-done={counts[1] > 0} />
            <rect x="2" y="86" width="9" height="22" rx="3" className="ms-btn" data-on={held.has(4)} data-done={counts[4] > 0} />
            <rect x="2" y="112" width="9" height="22" rx="3" className="ms-btn" data-on={held.has(3)} data-done={counts[3] > 0} />
          </svg>
          <span className="ms-hint">Click, right-click, scroll and use the side buttons here</span>
        </div>
        <Stats>
          {BTN.map((b, i) => (
            <Stat key={b} label={b} value={counts[i]} unit="clicks" />
          ))}
          <Stat label="Wheel up / down" value={`${wheel.up} / ${wheel.down}`} />
          <Stat label="Tilt left / right" value={`${wheel.left} / ${wheel.right}`} />
          <Stat label="Double-click gap" value={dbl ? dbl.toFixed(0) : "–"} unit="ms" />
          <Stat label="Double-clicks" value={dblCount} />
          <Stat label="Polling rate" value={hz || "–"} unit="Hz" />
          <Stat label="Peak polling" value={peakHz || "–"} unit="Hz" />
        </Stats>
        <Note>
          Polling rate is estimated from how often your browser reports movement while you move the mouse quickly in the box; browsers cap this (often at your screen&apos;s refresh rate unless they support high-rate events), so treat it as a lower bound. A double-click registered when you clicked once suggests a worn switch.
        </Note>
        <button type="button" className="btn btn--ghost btn--sm" onClick={() => { setCounts([0, 0, 0, 0, 0]); setWheel({ up: 0, down: 0, left: 0, right: 0 }); setDbl(null); setDblCount(0); setPeakHz(0); }}>
          Reset counters
        </button>
      </Panel>
      <Panel label="Click speed test">
        <Row>
          <h2 className="rl-h" style={{ margin: 0 }}>
            Clicks per second
          </h2>
          <Chip label="Duration" value={dur} onChange={(v) => { setDur(v); setCps((c) => ({ ...c, state: "idle", clicks: 0 })); }} options={[1, 5, 10, 30, 60].map((s) => ({ value: s, label: `${s}s` }))} />
        </Row>
        <button
          type="button"
          className="ms-cps"
          data-state={cps.state}
          onPointerDown={(e) => {
            if (e.button !== 0) return;
            if (cps.state === "run") setCps((c) => ({ ...c, clicks: c.clicks + 1 }));
            else if (cps.state === "idle") {
              const t = performance.now();
              setNow(t);
              setCps((c) => ({ ...c, state: "run", clicks: 1, start: t }));
            }
          }}
        >
          {cps.state === "idle" && "Click to start"}
          {cps.state === "run" && (
            <>
              <b>{cps.clicks}</b>
              <span>{left.toFixed(1)}s left</span>
            </>
          )}
          {cps.state === "done" && (
            <>
              <b>{cps.result.toFixed(2)} CPS</b>
              <span>{cps.clicks} clicks in {dur}s</span>
            </>
          )}
        </button>
        <Row>
          {cps.state === "done" && (
            <button type="button" className="btn btn--primary btn--sm" onClick={() => setCps((c) => ({ ...c, state: "idle", clicks: 0 }))}>
              Try again
            </button>
          )}
          {cps.best > 0 && <span className="rl-p">Best this session: {cps.best.toFixed(2)} CPS</span>}
        </Row>
      </Panel>
    </div>
  );
}
