"use client";

import { useEffect, useRef, useState } from "react";
import { Chip, Note, Panel, Row, Stat, Stats } from "./kit";

type S = "idle" | "wait" | "go" | "early" | "result";

export default function ReactionTime() {
  const [s, setS] = useState<S>("idle");
  const [times, setTimes] = useState<number[]>([]);
  const [last, setLast] = useState(0);
  const [rounds, setRounds] = useState(5);
  const t0 = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const done = times.length >= rounds;

  const begin = () => {
    setS("wait");
    timer.current = setTimeout(() => {
      t0.current = performance.now();
      setS("go");
    }, 1200 + Math.random() * 3300);
  };
  const press = () => {
    if (s === "idle" || s === "result" || s === "early") {
      if (done) setTimes([]);
      begin();
    } else if (s === "wait") {
      clearTimeout(timer.current);
      setS("early");
    } else if (s === "go") {
      const dt = performance.now() - t0.current;
      setLast(dt);
      setTimes((t) => [...t, dt]);
      setS("result");
    }
  };
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.key === "Enter") {
        e.preventDefault();
        if (!e.repeat) press();
      }
    };
    addEventListener("keydown", k);
    return () => {
      removeEventListener("keydown", k);
    };
  });
  useEffect(() => () => clearTimeout(timer.current), []);

  const avg = times.length ? times.reduce((a, b) => a + b, 0) / times.length : 0;
  const best = times.length ? Math.min(...times) : 0;
  const sorted = [...times].sort((a, b) => a - b);
  const med = times.length ? sorted[Math.floor(sorted.length / 2)] : 0;
  const label = (ms: number) => (ms < 180 ? "Elite" : ms < 220 ? "Very fast" : ms < 270 ? "Above average" : ms < 330 ? "Average" : "Keep practising");

  return (
    <div className="rt">
      <Panel label="Reaction time test">
        <Row>
          <Chip label="Rounds" value={rounds} onChange={(r) => { setRounds(r); setTimes([]); setS("idle"); }} options={[3, 5, 10].map((r) => ({ value: r, label: `${r} rounds` }))} />
          <span className="rl-p">
            Round {Math.min(times.length + (s === "wait" || s === "go" ? 1 : 0), rounds)} / {rounds}
          </span>
        </Row>
        <button type="button" className="rt-pad" data-state={s} onPointerDown={(e) => { e.preventDefault(); press(); }}>
          {s === "idle" && (
            <>
              <b>Click to start</b>
              <span>When the box turns green, click as fast as you can. Or use Space.</span>
            </>
          )}
          {s === "wait" && <b>Wait for green…</b>}
          {s === "go" && <b>CLICK!</b>}
          {s === "early" && (
            <>
              <b>Too soon!</b>
              <span>Wait for green. Click to try again.</span>
            </>
          )}
          {s === "result" && (
            <>
              <b>{Math.round(last)} ms</b>
              <span>{done ? `Done! Average ${Math.round(avg)} ms. Click to play again.` : "Click to keep going"}</span>
            </>
          )}
        </button>
        <Stats>
          <Stat big label="Average" value={avg ? Math.round(avg) : "–"} unit="ms" />
          <Stat label="Best" value={best ? Math.round(best) : "–"} unit="ms" />
          <Stat label="Median" value={med ? Math.round(med) : "–"} unit="ms" />
          <Stat label="Rating" value={avg ? label(avg) : "–"} />
        </Stats>
        {times.length > 0 && (
          <div className="rt-bars">
            {times.map((t, i) => (
              <span key={i} style={{ height: `${Math.min(100, (t / 500) * 100)}%` }} title={`${Math.round(t)} ms`}>
                <em>{Math.round(t)}</em>
              </span>
            ))}
          </div>
        )}
        <Note>Typical human visual reaction time is about 200–300 ms. Your result also includes your mouse, keyboard and screen latency (often 10–50 ms), so wired devices and high-refresh screens score better.</Note>
      </Panel>
    </div>
  );
}
