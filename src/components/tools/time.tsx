"use client";

import { useEffect, useRef, useState } from "react";
import { audioCtx } from "./kit";

/** mm:ss.cc or h:mm:ss.cc */
export function fmt(ms: number, cs = true) {
  const neg = ms < 0;
  ms = Math.abs(ms);
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const c = Math.floor((ms % 1000) / 10);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${neg ? "-" : ""}${h ? `${h}:${p(m)}` : p(m)}:${p(s)}${cs ? `.${p(c)}` : ""}`;
}

/** A clock that survives tab throttling: derives elapsed time from timestamps, ticks with rAF. */
export function useTicker(running: boolean, hz = 30) {
  const [now, setNow] = useState(() => (typeof performance !== "undefined" ? performance.now() : 0));
  useEffect(() => {
    if (!running) return;
    let raf = 0,
      last = 0;
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (t - last >= 1000 / hz) {
        last = t;
        setNow(performance.now());
      }
    };
    raf = requestAnimationFrame(loop);
    // background tabs pause rAF: keep a coarse interval too
    const iv = setInterval(() => setNow(performance.now()), 500);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(iv);
    };
  }, [running, hz]);
  return now;
}

/** Gentle repeating alarm (no audio files). Returns a stop function. */
export function alarm(times = 6) {
  const ctx = audioCtx();
  const g = ctx.createGain();
  g.gain.value = 0.25;
  g.connect(ctx.destination);
  const t0 = ctx.currentTime + 0.05;
  const oscs: OscillatorNode[] = [];
  for (let i = 0; i < times; i++)
    for (const [k, f] of [880, 1318.5].entries()) {
      const o = ctx.createOscillator();
      o.frequency.value = f;
      const e = ctx.createGain();
      const at = t0 + i * 0.9 + k * 0.18;
      e.gain.setValueAtTime(0, at);
      e.gain.linearRampToValueAtTime(1, at + 0.01);
      e.gain.exponentialRampToValueAtTime(0.001, at + 0.5);
      o.connect(e).connect(g);
      o.start(at);
      o.stop(at + 0.55);
      oscs.push(o);
    }
  return () => {
    g.gain.setTargetAtTime(0, ctx.currentTime, 0.02);
    setTimeout(() => oscs.forEach((o) => { try { o.stop(); } catch { /* done */ } }), 100);
  };
}

export function notify(title: string, body: string) {
  try {
    if (typeof Notification !== "undefined" && Notification.permission === "granted") new Notification(title, { body, silent: true });
  } catch {
    /* ignore */
  }
}

/** Keep the document title in sync while a timer runs, restore after. */
export function useTitle(t: string | null) {
  const orig = useRef<string | null>(null);
  useEffect(() => {
    if (orig.current === null) orig.current = document.title;
    if (t) document.title = t;
    else if (orig.current) document.title = orig.current;
  }, [t]);
  useEffect(
    () => () => {
      if (orig.current) document.title = orig.current;
    },
    [],
  );
}
