"use client";

import { useEffect, useRef, useState } from "react";
import { Clock, Note, Panel, Row } from "./kit";
import { alarm, fmt, notify, useTicker, useTitle } from "./time";

const PRESETS = [1, 3, 5, 10, 15, 25, 30, 45, 60, 90];

export default function CountdownTimer() {
  const [h, setH] = useState(0);
  const [m, setM] = useState(5);
  const [s, setS] = useState(0);
  const [label, setLabel] = useState("");
  const [dur, setDur] = useState(0);
  const [end, setEnd] = useState<number | null>(null);
  const [pausedLeft, setPausedLeft] = useState<number | null>(null);
  const [ringing, setRinging] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const stopAlarm = useRef<() => void>(() => {});
  const now = useTicker(end !== null, 20);
  const left = end !== null ? Math.max(0, end - now) : (pausedLeft ?? h * 3600000 + m * 60000 + s * 1000);
  useTitle(end !== null || pausedLeft !== null ? `${fmt(left, false)} · ${label || "Timer"}` : ringing ? `⏰ ${label || "Time's up"}` : null);

  const startT = (ms?: number) => {
    const total = ms ?? (pausedLeft ?? h * 3600000 + m * 60000 + s * 1000);
    if (total <= 0) return;
    if (typeof Notification !== "undefined" && Notification.permission === "default") void Notification.requestPermission();
    if (pausedLeft === null) setDur(total);
    setEnd(performance.now() + total);
    setPausedLeft(null);
    setRinging(false);
    stopAlarm.current();
  };
  const pause = () => {
    if (end === null) return;
    setPausedLeft(Math.max(0, end - performance.now()));
    setEnd(null);
  };
  const reset = () => {
    setEnd(null);
    setPausedLeft(null);
    setRinging(false);
    stopAlarm.current();
  };
  useEffect(() => {
    if (end !== null && left <= 0) {
      setEnd(null);
      setRinging(true);
      stopAlarm.current = alarm(8);
      notify(label || "Time's up", `Your ${fmt(dur, false)} timer has finished.`);
      if (repeat) setTimeout(() => startT(dur), 1200);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left, end]);
  useEffect(() => () => stopAlarm.current(), []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === "INPUT") return;
      if (e.code === "Space") {
        e.preventDefault();
        if (end !== null) pause();
        else startT();
      } else if (e.key === "Escape" || e.key.toLowerCase() === "r") reset();
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  });

  const progress = dur ? 1 - left / dur : 0;
  const idle = end === null && pausedLeft === null;
  const num = (v: number, set: (n: number) => void, max: number, lab: string) => (
    <label className="ct-field">
      <input type="number" className="tk-input" min={0} max={max} value={v} disabled={!idle} onChange={(e) => set(Math.max(0, Math.min(max, Math.floor(+e.target.value || 0))))} aria-label={lab} />
      <span>{lab}</span>
    </label>
  );
  return (
    <div className="ct">
      <div className="tk-panel">
        <div className="ct-ring" data-ringing={ringing}>
          <svg viewBox="0 0 200 200" aria-hidden="true">
            <circle cx={100} cy={100} r={90} className="ct-track" />
            <circle cx={100} cy={100} r={90} className="ct-bar" style={{ strokeDasharray: 565.5, strokeDashoffset: 565.5 * (1 - (idle ? 0 : progress)) }} />
          </svg>
          <div>
            <b className="ct-time"><Clock>{fmt(left, false)}</Clock></b>
            <span>{ringing ? "Time's up!" : label || (idle ? "Set a time" : pausedLeft !== null ? "Paused" : "Running")}</span>
          </div>
        </div>
        {idle && (
          <>
            <Row>
              {num(h, setH, 99, "hours")}
              {num(m, setM, 59, "minutes")}
              {num(s, setS, 59, "seconds")}
              <input className="tk-input" value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Label (optional)" aria-label="Timer label" />
            </Row>
            <div className="tg-presets">
              {PRESETS.map((p) => (
                <button key={p} type="button" className="btn btn--ghost btn--sm" onClick={() => { setH(Math.floor(p / 60)); setM(p % 60); setS(0); startT(p * 60000); }}>
                  {p < 60 ? `${p} min` : `${p / 60} h${p % 60 ? ` ${p % 60}m` : ""}`}
                </button>
              ))}
            </div>
          </>
        )}
        <Row>
          {end !== null ? (
            <button type="button" className="tg-play" aria-pressed onClick={pause}>
              Pause
            </button>
          ) : (
            <button type="button" className="tg-play" onClick={() => startT()}>
              {pausedLeft !== null ? "Resume" : "Start"}
            </button>
          )}
          {end !== null && (
            <button type="button" className="btn btn--ghost" onClick={() => setEnd((e) => (e === null ? e : e + 60000))}>
              +1 min
            </button>
          )}
          <button type="button" className="btn btn--ghost" onClick={reset}>
            {ringing ? "Stop alarm" : "Reset"}
          </button>
          <label className="kb-cap">
            <input type="checkbox" checked={repeat} onChange={(e) => setRepeat(e.target.checked)} /> Repeat
          </label>
        </Row>
        <Note>The countdown keeps time in the background and shows in the tab title. Allow notifications to get an alert even when this tab is hidden. Space starts/pauses, Esc resets.</Note>
      </div>
    </div>
  );
}
