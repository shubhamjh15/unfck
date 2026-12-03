"use client";

import { useEffect, useRef, useState } from "react";
import { audioCtx, Note, Panel, Range, Row } from "./kit";
import { noiseBuffer } from "./ToneGenerator";

type Test = "left" | "right" | "center" | "alternate" | "bass" | "sweep" | "phase-in" | "phase-out" | null;

/** Speaker / headphone checks with spoken-free cues: chime per channel, bass, sweep, phase. */
export default function SpeakerTest() {
  const [vol, setVol] = useState(40);
  const [playing, setPlaying] = useState<Test>(null);
  const [lit, setLit] = useState<"L" | "R" | "C" | null>(null);
  const stopFn = useRef<() => void>(() => {});

  const stop = () => {
    stopFn.current();
    stopFn.current = () => {};
    setPlaying(null);
    setLit(null);
  };
  useEffect(() => () => stopFn.current(), []);

  /** short pleasant chime on a channel (-1 left, 1 right, 0 both) */
  const chime = (ctx: AudioContext, at: number, pan: number, g: GainNode) => {
    const p = ctx.createStereoPanner();
    p.pan.value = pan;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(1, at + 0.01);
    env.gain.exponentialRampToValueAtTime(0.001, at + 0.9);
    for (const [f, a] of [[660, 0.6], [990, 0.25], [1320, 0.12]] as const) {
      const o = ctx.createOscillator();
      o.frequency.value = f;
      const og = ctx.createGain();
      og.gain.value = a;
      o.connect(og).connect(env);
      o.start(at);
      o.stop(at + 1);
    }
    env.connect(p).connect(g);
  };

  const run = (t: Test) => {
    stop();
    if (!t) return;
    const ctx = audioCtx();
    const g = ctx.createGain();
    g.gain.value = (vol / 100) ** 2;
    g.connect(ctx.destination);
    const timers: ReturnType<typeof setTimeout>[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const now = ctx.currentTime + 0.05;
    setPlaying(t);
    if (t === "left" || t === "right" || t === "center") {
      const pan = t === "left" ? -1 : t === "right" ? 1 : 0;
      for (let i = 0; i < 3; i++) chime(ctx, now + i * 1.1, pan, g);
      setLit(t === "left" ? "L" : t === "right" ? "R" : "C");
      timers.push(setTimeout(stop, 3400));
    } else if (t === "alternate") {
      for (let i = 0; i < 8; i++) {
        chime(ctx, now + i * 0.9, i % 2 ? 1 : -1, g);
        timers.push(setTimeout(() => setLit(i % 2 ? "R" : "L"), i * 900 + 50));
      }
      timers.push(setTimeout(stop, 8 * 900 + 600));
    } else if (t === "bass") {
      // stepped low tones 30 → 120 Hz to check subwoofer / bass response
      [30, 40, 50, 60, 80, 100, 120].forEach((f, i) => {
        const o = ctx.createOscillator();
        o.frequency.value = f;
        const e = ctx.createGain();
        e.gain.setValueAtTime(0, now + i * 1.2);
        e.gain.linearRampToValueAtTime(1, now + i * 1.2 + 0.05);
        e.gain.setValueAtTime(1, now + i * 1.2 + 1.0);
        e.gain.linearRampToValueAtTime(0, now + i * 1.2 + 1.15);
        o.connect(e).connect(g);
        o.start(now + i * 1.2);
        o.stop(now + i * 1.2 + 1.2);
        sources.push(o);
      });
      setLit("C");
      timers.push(setTimeout(stop, 7 * 1200 + 300));
    } else if (t === "sweep") {
      const o = ctx.createOscillator();
      o.frequency.setValueAtTime(20, now);
      o.frequency.exponentialRampToValueAtTime(20000, now + 15);
      const e = ctx.createGain();
      e.gain.setValueAtTime(0, now);
      e.gain.linearRampToValueAtTime(0.7, now + 0.2);
      e.gain.setValueAtTime(0.7, now + 14.8);
      e.gain.linearRampToValueAtTime(0, now + 15);
      o.connect(e).connect(g);
      o.start(now);
      o.stop(now + 15.1);
      sources.push(o);
      setLit("C");
      timers.push(setTimeout(stop, 15300));
    } else {
      // phase: pink noise, in-phase (centred, full) vs one channel inverted (diffuse, thin)
      const s = ctx.createBufferSource();
      s.buffer = noiseBuffer(ctx, "pink");
      s.loop = true;
      const split = ctx.createChannelSplitter(2);
      const merge = ctx.createChannelMerger(2);
      const inv = ctx.createGain();
      inv.gain.value = t === "phase-out" ? -1 : 1;
      s.connect(split);
      split.connect(merge, 0, 0);
      split.connect(inv, 0).connect(merge, 0, 1);
      merge.connect(g);
      s.start(now);
      sources.push(s);
      setLit("C");
      timers.push(setTimeout(stop, 6000));
    }
    stopFn.current = () => {
      timers.forEach(clearTimeout);
      g.gain.setTargetAtTime(0, ctx.currentTime, 0.02);
      setTimeout(() => {
        sources.forEach((s) => { try { s.stop(); } catch { /* done */ } });
        g.disconnect();
      }, 150);
    };
  };

  const B = ({ t, label, sub }: { t: Test; label: string; sub: string }) => (
    <button type="button" className="sp-btn" aria-pressed={playing === t} onClick={() => (playing === t ? stop() : run(t))}>
      <b>{label}</b>
      <span>{sub}</span>
    </button>
  );
  return (
    <div className="sp">
      <Panel label="Speaker test">
        <div className="sp-stage" aria-hidden="true">
          <i className="sp-spk" data-on={lit === "L" || lit === "C"}>
            L
          </i>
          <span className="sp-you">You</span>
          <i className="sp-spk" data-on={lit === "R" || lit === "C"}>
            R
          </i>
        </div>
        <Row>
          <Range label="Volume" value={vol} min={0} max={100} unit="%" onChange={setVol} />
          {playing && (
            <button type="button" className="btn btn--ghost btn--sm" onClick={stop}>
              Stop
            </button>
          )}
        </Row>
        <div className="sp-grid">
          <B t="left" label="Left" sub="Chime from the left only" />
          <B t="right" label="Right" sub="Chime from the right only" />
          <B t="center" label="Both" sub="Should sound centred" />
          <B t="alternate" label="Ping-pong" sub="Alternates L / R" />
          <B t="bass" label="Bass" sub="30–120 Hz steps" />
          <B t="sweep" label="Sweep" sub="20 Hz → 20 kHz in 15 s" />
          <B t="phase-in" label="In phase" sub="Noise, focused centre" />
          <B t="phase-out" label="Out of phase" sub="Should sound hollow, wide" />
        </div>
        <Note>
          If Left plays on the right, your channels are swapped. If &ldquo;In phase&rdquo; and &ldquo;Out of phase&rdquo; sound the same, one speaker may be wired with reversed polarity. Rattles during the sweep or bass steps point to loose parts.
        </Note>
      </Panel>
    </div>
  );
}
