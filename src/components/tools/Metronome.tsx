"use client";

import { useEffect, useRef, useState } from "react";
import { audioCtx, Chip, Note, Panel, Range, Row, Stat, Stats } from "./kit";

const TEMPO = (b: number) => (b < 60 ? "Largo" : b < 76 ? "Adagio" : b < 108 ? "Andante" : b < 120 ? "Moderato" : b < 156 ? "Allegro" : b < 176 ? "Vivace" : "Presto");

export default function Metronome() {
  const [bpm, setBpm] = useState(100);
  const [beats, setBeats] = useState(4);
  const [sub, setSub] = useState(1);
  const [accent, setAccent] = useState(true);
  const [sound, setSound] = useState<"click" | "wood" | "beep">("click");
  const [vol, setVol] = useState(70);
  const [on, setOn] = useState(false);
  const [beat, setBeat] = useState(-1);
  const [trainer, setTrainer] = useState({ on: false, step: 5, every: 4, max: 180 });
  const bars = useRef(0);
  const taps = useRef<number[]>([]);
  const st = useRef({ next: 0, n: 0, timer: 0 as ReturnType<typeof setInterval> | 0 });
  const cfg = useRef({ bpm, beats, sub, accent, sound, vol, trainer });
  cfg.current = { bpm, beats, sub, accent, sound, vol, trainer };

  const click = (ctx: AudioContext, t: number, kind: "accent" | "beat" | "sub") => {
    const c = cfg.current;
    const g = ctx.createGain();
    const lvl = ((c.vol / 100) ** 2) * (kind === "sub" ? 0.45 : 1);
    g.connect(ctx.destination);
    if (c.sound === "wood") {
      const s = ctx.createBufferSource();
      const len = Math.floor(ctx.sampleRate * 0.04);
      const b = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = b.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.12));
      s.buffer = b;
      const f = ctx.createBiquadFilter();
      f.type = "bandpass";
      f.frequency.value = kind === "accent" ? 2400 : 1700;
      f.Q.value = 6;
      g.gain.value = lvl * 3;
      s.connect(f).connect(g);
      s.start(t);
      return;
    }
    const o = ctx.createOscillator();
    o.type = c.sound === "beep" ? "sine" : "square";
    o.frequency.value = kind === "accent" ? 1600 : kind === "beat" ? 1000 : 800;
    const len = c.sound === "beep" ? 0.08 : 0.03;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(lvl * (c.sound === "beep" ? 0.6 : 0.35), t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g);
    o.start(t);
    o.stop(t + len + 0.01);
  };

  useEffect(() => {
    if (!on) return;
    const ctx = audioCtx();
    const s = st.current;
    s.next = ctx.currentTime + 0.08;
    s.n = 0;
    bars.current = 0;
    // lookahead scheduler: wakes every 25 ms, schedules notes 100 ms ahead on the audio clock
    s.timer = setInterval(() => {
      const c = cfg.current;
      while (s.next < ctx.currentTime + 0.1) {
        const perBeat = 60 / c.bpm;
        const step = s.n % (c.beats * c.sub);
        const isBeat = step % c.sub === 0;
        const beatIdx = Math.floor(step / c.sub);
        click(ctx, s.next, isBeat ? (beatIdx === 0 && c.accent ? "accent" : "beat") : "sub");
        if (isBeat) {
          const delay = Math.max(0, (s.next - ctx.currentTime) * 1000);
          setTimeout(() => setBeat(beatIdx), delay);
          if (beatIdx === 0 && s.n > 0) {
            bars.current++;
            if (c.trainer.on && bars.current % c.trainer.every === 0) setBpm((b) => Math.min(c.trainer.max, b + c.trainer.step));
          }
        }
        s.next += perBeat / c.sub;
        s.n++;
      }
    }, 25);
    return () => {
      clearInterval(s.timer);
      setBeat(-1);
    };
  }, [on]);

  const tap = () => {
    const t = performance.now();
    const arr = taps.current.filter((x) => t - x < 3000);
    arr.push(t);
    taps.current = arr;
    if (arr.length >= 2) {
      const iv = arr.slice(1).map((x, i) => x - arr[i]);
      setBpm(Math.max(20, Math.min(300, Math.round(60000 / (iv.reduce((a, b) => a + b, 0) / iv.length)))));
    }
  };
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === "INPUT") return;
      if (e.code === "Space") {
        e.preventDefault();
        setOn((v) => !v);
      } else if (e.key.toLowerCase() === "t") tap();
      else if (e.key === "ArrowUp") setBpm((b) => Math.min(300, b + (e.shiftKey ? 10 : 1)));
      else if (e.key === "ArrowDown") setBpm((b) => Math.max(20, b - (e.shiftKey ? 10 : 1)));
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, []);

  return (
    <div className="mn">
      <Panel label="Metronome">
        <div className="mn-beats" aria-hidden="true">
          {Array.from({ length: beats }, (_, i) => (
            <i key={i} data-on={beat === i} data-accent={i === 0 && accent} />
          ))}
        </div>
        <div className="mn-bpm">
          <button type="button" className="mn-step" onClick={() => setBpm((b) => Math.max(20, b - 1))} aria-label="Slower">
            −
          </button>
          <div>
            <input type="number" className="mn-num" min={20} max={300} value={bpm} onChange={(e) => setBpm(Math.max(20, Math.min(300, +e.target.value || 20)))} aria-label="Beats per minute" />
            <span>BPM · {TEMPO(bpm)}</span>
          </div>
          <button type="button" className="mn-step" onClick={() => setBpm((b) => Math.min(300, b + 1))} aria-label="Faster">
            +
          </button>
        </div>
        <input type="range" className="tg-slider" min={20} max={300} value={bpm} onChange={(e) => setBpm(+e.target.value)} aria-label="Tempo" />
        <Row>
          <button type="button" className="tg-play" aria-pressed={on} onClick={() => setOn(!on)}>
            {on ? "Stop" : "Start"}
          </button>
          <button type="button" className="btn btn--ghost" onClick={tap}>
            Tap tempo (T)
          </button>
        </Row>
        <Row>
          <Chip label="Beats per bar" value={beats} onChange={setBeats} options={[2, 3, 4, 5, 6, 7, 9, 12].map((b) => ({ value: b, label: `${b}/${b === 6 || b === 9 || b === 12 ? 8 : 4}` }))} />
          <Chip label="Subdivision" value={sub} onChange={setSub} options={[{ value: 1, label: "Quarters" }, { value: 2, label: "Eighths" }, { value: 3, label: "Triplets" }, { value: 4, label: "16ths" }]} />
        </Row>
        <Row>
          <Chip label="Sound" value={sound} onChange={setSound} options={[{ value: "click", label: "Click" }, { value: "wood", label: "Woodblock" }, { value: "beep", label: "Beep" }]} />
          <label className="kb-cap">
            <input type="checkbox" checked={accent} onChange={(e) => setAccent(e.target.checked)} /> Accent first beat
          </label>
          <Range label="Volume" value={vol} min={0} max={100} unit="%" onChange={setVol} />
        </Row>
      </Panel>
      <Panel label="Speed trainer">
        <Row>
          <label className="kb-cap">
            <input type="checkbox" checked={trainer.on} onChange={(e) => setTrainer({ ...trainer, on: e.target.checked })} /> Speed up automatically
          </label>
          <label className="rl-diag">
            +<input type="number" className="tk-input" aria-label="Tempo increase (BPM)" min={1} max={30} value={trainer.step} onChange={(e) => setTrainer({ ...trainer, step: +e.target.value })} /> BPM every
            <input type="number" className="tk-input" aria-label="Bars between increases" min={1} max={32} value={trainer.every} onChange={(e) => setTrainer({ ...trainer, every: +e.target.value })} /> bars, up to
            <input type="number" className="tk-input" aria-label="Maximum tempo (BPM)" min={30} max={300} value={trainer.max} onChange={(e) => setTrainer({ ...trainer, max: +e.target.value })} />
          </label>
        </Row>
        <Stats>
          <Stat big label="Tempo" value={bpm} unit="BPM" />
          <Stat label="Beat length" value={(60000 / bpm).toFixed(1)} unit="ms" />
          <Stat label="Bar length" value={((60 / bpm) * beats).toFixed(2)} unit="s" />
        </Stats>
        <Note>Timing runs on the audio clock with a lookahead scheduler, so it stays steady even when the tab is busy. Keyboard: Space start/stop, T tap, ↑/↓ tempo.</Note>
      </Panel>
    </div>
  );
}
