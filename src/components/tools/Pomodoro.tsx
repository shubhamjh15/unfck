"use client";

import { useEffect, useRef, useState } from "react";
import { Clock, Chip, Note, Panel, Range, Row, Stat, Stats, useStored } from "./kit";
import { alarm, fmt, notify, useTicker, useTitle } from "./time";

type Phase = "focus" | "short" | "long";
const NAME: Record<Phase, string> = { focus: "Focus", short: "Short break", long: "Long break" };

export default function Pomodoro() {
  const [cfg, setCfg] = useStored("unfck:pomodoro", { focus: 25, short: 5, long: 15, every: 4, auto: true, sound: true });
  const [phase, setPhase] = useState<Phase>("focus");
  const [end, setEnd] = useState<number | null>(null);
  const [left, setLeftState] = useState<number | null>(null);
  const [done, setDone] = useState(0);
  const [log, setLog] = useState<{ phase: Phase; at: Date; mins: number }[]>([]);
  const [task, setTask] = useState("");
  const stopA = useRef<() => void>(() => {});
  const now = useTicker(end !== null, 10);
  const len = cfg[phase] * 60000;
  const remaining = end !== null ? Math.max(0, end - now) : (left ?? len);
  useTitle(end !== null ? `${fmt(remaining, false)} · ${NAME[phase]}` : null);

  const begin = (p: Phase = phase, ms?: number) => {
    stopA.current();
    if (typeof Notification !== "undefined" && Notification.permission === "default") void Notification.requestPermission();
    setPhase(p);
    setEnd(performance.now() + (ms ?? cfg[p] * 60000));
    setLeftState(null);
  };
  const pause = () => {
    if (end === null) return;
    setLeftState(Math.max(0, end - performance.now()));
    setEnd(null);
  };
  const skip = (finished: boolean) => {
    setEnd(null);
    setLeftState(null);
    let next: Phase;
    if (phase === "focus") {
      const n = done + (finished ? 1 : 0);
      if (finished) setDone(n);
      next = n > 0 && n % cfg.every === 0 && finished ? "long" : "short";
    } else next = "focus";
    if (finished) setLog((l) => [{ phase, at: new Date(), mins: cfg[phase] }, ...l].slice(0, 50));
    setPhase(next);
    if (finished && cfg.auto) setTimeout(() => begin(next), 600);
  };
  useEffect(() => {
    if (end !== null && remaining <= 0) {
      if (cfg.sound) stopA.current = alarm(3);
      notify(phase === "focus" ? "Focus session done" : "Break's over", phase === "focus" ? "Time for a break." : "Back to it.");
      skip(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining, end]);
  useEffect(() => () => stopA.current(), []);

  const pct = 1 - remaining / len;
  const focusMins = log.filter((l) => l.phase === "focus").reduce((s, l) => s + l.mins, 0);
  return (
    <div className="pm" data-phase={phase}>
      <Panel label="Pomodoro timer">
        <Chip label="Phase" value={phase} onChange={(p) => { setPhase(p); setEnd(null); setLeftState(null); }} options={(["focus", "short", "long"] as Phase[]).map((p) => ({ value: p, label: NAME[p] }))} />
        <div className="ct-ring pm-ring">
          <svg viewBox="0 0 200 200" aria-hidden="true">
            <circle cx={100} cy={100} r={90} className="ct-track" />
            <circle cx={100} cy={100} r={90} className="ct-bar" style={{ strokeDasharray: 565.5, strokeDashoffset: 565.5 * (1 - pct) }} />
          </svg>
          <div>
            <b className="ct-time"><Clock>{fmt(remaining, false)}</Clock></b>
            <span>{NAME[phase]}{task && phase === "focus" ? ` · ${task}` : ""}</span>
          </div>
        </div>
        <div className="pm-dots" role="img" aria-label={`${done % cfg.every} of ${cfg.every} sessions before a long break`}>
          {Array.from({ length: cfg.every }, (_, i) => (
            <i key={i} data-on={i < done % cfg.every || (done > 0 && done % cfg.every === 0 && phase === "long")} />
          ))}
        </div>
        <Row>
          {end !== null ? (
            <button type="button" className="tg-play" aria-pressed onClick={pause}>
              Pause
            </button>
          ) : (
            <button type="button" className="tg-play" onClick={() => begin(phase, left ?? undefined)}>
              {left !== null ? "Resume" : "Start"}
            </button>
          )}
          <button type="button" className="btn btn--ghost" onClick={() => skip(false)}>
            Skip
          </button>
          <input className="tk-input" value={task} onChange={(e) => setTask(e.target.value)} placeholder="What are you working on?" aria-label="Current task" />
        </Row>
      </Panel>
      <Panel label="Settings and stats">
        <Row>
          <Range label="Focus" value={cfg.focus} min={5} max={90} unit=" min" onChange={(v) => setCfg({ ...cfg, focus: v })} />
          <Range label="Short break" value={cfg.short} min={1} max={30} unit=" min" onChange={(v) => setCfg({ ...cfg, short: v })} />
          <Range label="Long break" value={cfg.long} min={5} max={60} unit=" min" onChange={(v) => setCfg({ ...cfg, long: v })} />
          <Range label="Long break every" value={cfg.every} min={2} max={8} unit=" sessions" onChange={(v) => setCfg({ ...cfg, every: v })} />
        </Row>
        <Row>
          <label className="kb-cap">
            <input type="checkbox" checked={cfg.auto} onChange={(e) => setCfg({ ...cfg, auto: e.target.checked })} /> Auto-start next phase
          </label>
          <label className="kb-cap">
            <input type="checkbox" checked={cfg.sound} onChange={(e) => setCfg({ ...cfg, sound: e.target.checked })} /> Sound
          </label>
        </Row>
        <Stats>
          <Stat big label="Sessions today" value={done} />
          <Stat label="Focus time" value={focusMins} unit="min" />
          <Stat label="Next long break" value={cfg.every - (done % cfg.every)} unit="sessions" />
        </Stats>
        {log.length > 0 && (
          <ul className="pm-log">
            {log.map((l, i) => (
              <li key={i}>
                <b>{NAME[l.phase]}</b> · {l.mins} min · {l.at.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </li>
            ))}
          </ul>
        )}
        <Note>Settings are remembered in this browser. The session log clears when you close the tab.</Note>
      </Panel>
    </div>
  );
}
