"use client";

import { useEffect, useRef, useState } from "react";
import { audioCtx, Chip, Note, Panel, Range, Row, Stat, Stats } from "./kit";

type Wave = OscillatorType | "white" | "pink" | "brown";
const NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
export const noteOf = (f: number, a4 = 440) => {
  const n = 12 * Math.log2(f / a4) + 57;
  const r = Math.round(n);
  return { name: `${NOTES[((r % 12) + 12) % 12]}${Math.floor(r / 12)}`, cents: Math.round((n - r) * 100) };
};

/** Build a looping noise buffer (white, pink via Voss-McCartney filter, brown via integration). */
export function noiseBuffer(ctx: AudioContext, kind: "white" | "pink" | "brown") {
  const len = ctx.sampleRate * 4;
  const b = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch);
    let b0 = 0,
      b1 = 0,
      b2 = 0,
      b3 = 0,
      b4 = 0,
      b5 = 0,
      b6 = 0,
      last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      if (kind === "white") d[i] = w * 0.5;
      else if (kind === "pink") {
        b0 = 0.99886 * b0 + w * 0.0555179;
        b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.969 * b2 + w * 0.153852;
        b3 = 0.8665 * b3 + w * 0.3104856;
        b4 = 0.55 * b4 + w * 0.5329522;
        b5 = -0.7616 * b5 - w * 0.016898;
        d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11;
        b6 = w * 0.115926;
      } else {
        last = (last + 0.02 * w) / 1.02;
        d[i] = last * 3.5;
      }
    }
  }
  return b;
}

const PRESETS = [
  { f: 440, n: "A4 · 440 Hz" },
  { f: 1000, n: "1 kHz test" },
  { f: 60, n: "60 Hz hum" },
  { f: 50, n: "50 Hz hum" },
  { f: 100, n: "100 Hz bass" },
  { f: 8000, n: "8 kHz" },
  { f: 15000, n: "15 kHz" },
  { f: 17400, n: "17.4 kHz (mosquito)" },
];

export default function ToneGenerator() {
  const [freq, setFreq] = useState(440);
  const [wave, setWave] = useState<Wave>("sine");
  const [vol, setVol] = useState(25);
  const [pan, setPan] = useState(0);
  const [on, setOn] = useState(false);
  const [binaural, setBinaural] = useState(0);
  const [sweep, setSweep] = useState({ from: 20, to: 20000, secs: 10, running: false, t0: 0 });
  const nodes = useRef<{ src: AudioScheduledSourceNode[]; gain: GainNode; pan: StereoPannerNode; oscs: OscillatorNode[] } | null>(null);
  const isNoise = wave === "white" || wave === "pink" || wave === "brown";

  const teardown = () => {
    const n = nodes.current;
    if (!n) return;
    const ctx = audioCtx();
    n.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.015);
    const src = n.src;
    setTimeout(() => src.forEach((s) => { try { s.stop(); } catch { /* already stopped */ } }), 120);
    nodes.current = null;
  };

  const build = () => {
    teardown();
    const ctx = audioCtx();
    const gain = ctx.createGain();
    gain.gain.value = 0;
    const p = ctx.createStereoPanner();
    p.pan.value = pan;
    gain.connect(p).connect(ctx.destination);
    const src: AudioScheduledSourceNode[] = [];
    const oscs: OscillatorNode[] = [];
    if (isNoise) {
      const s = ctx.createBufferSource();
      s.buffer = noiseBuffer(ctx, wave as "white");
      s.loop = true;
      s.connect(gain);
      s.start();
      src.push(s);
    } else if (binaural) {
      // two oscillators hard-panned: left = f, right = f + beat
      const merger = ctx.createChannelMerger(2);
      for (const [i, f] of [freq, freq + binaural].entries()) {
        const o = ctx.createOscillator();
        o.type = wave as OscillatorType;
        o.frequency.value = f;
        o.connect(merger, 0, i);
        o.start();
        src.push(o);
        oscs.push(o);
      }
      merger.connect(gain);
    } else {
      const o = ctx.createOscillator();
      o.type = wave as OscillatorType;
      o.frequency.value = freq;
      o.connect(gain);
      o.start();
      src.push(o);
      oscs.push(o);
    }
    gain.gain.setTargetAtTime((vol / 100) ** 2, ctx.currentTime, 0.02);
    nodes.current = { src, gain, pan: p, oscs };
  };

  useEffect(() => {
    if (on) build();
    else teardown();
    // rebuild when the source type changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on, wave, binaural > 0]);
  useEffect(() => {
    const n = nodes.current;
    if (!n) return;
    const ctx = audioCtx();
    n.oscs.forEach((o, i) => o.frequency.setTargetAtTime(freq + (i === 1 ? binaural : 0), ctx.currentTime, 0.01));
  }, [freq, binaural]);
  useEffect(() => {
    nodes.current?.gain.gain.setTargetAtTime(on ? (vol / 100) ** 2 : 0, audioCtx().currentTime, 0.02);
  }, [vol, on]);
  useEffect(() => {
    nodes.current?.pan.pan.setTargetAtTime(pan, audioCtx().currentTime, 0.02);
  }, [pan]);
  useEffect(() => () => teardown(), []);

  // sweep: exponential ramp, UI follows along
  useEffect(() => {
    if (!sweep.running) return;
    let raf = 0;
    const loop = () => {
      const t = (performance.now() - sweep.t0) / 1000 / sweep.secs;
      if (t >= 1) {
        setSweep((s) => ({ ...s, running: false }));
        setFreq(Math.round(sweep.to));
        return;
      }
      setFreq(Math.round(sweep.from * Math.pow(sweep.to / sweep.from, t)));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [sweep]);

  const logPos = Math.log(freq / 20) / Math.log(20000 / 20);
  const n = noteOf(freq);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === "INPUT") return;
      if (e.code === "Space") {
        e.preventDefault();
        setOn((v) => !v);
      }
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, []);

  return (
    <div className="tg">
      <Panel label="Tone generator">
        <div className="tg-head">
          <button type="button" className="tg-play" aria-pressed={on} onClick={() => setOn(!on)}>
            {on ? "Stop" : "Play"}
          </button>
          <div className="tg-freq">
            <input
              type="number"
              className="tk-input tg-num"
              min={1}
              max={24000}
              value={freq}
              disabled={isNoise}
              onChange={(e) => setFreq(Math.max(1, Math.min(24000, +e.target.value || 1)))}
              aria-label="Frequency in hertz"
            />
            <span>Hz</span>
            {!isNoise && (
              <em>
                {n.name} {n.cents >= 0 ? "+" : ""}
                {n.cents}¢
              </em>
            )}
          </div>
          <Row>
            <button type="button" className="btn btn--ghost btn--sm" disabled={isNoise} onClick={() => setFreq(Math.max(1, Math.round(freq / 2)))}>
              ÷2 octave
            </button>
            <button type="button" className="btn btn--ghost btn--sm" disabled={isNoise} onClick={() => setFreq(Math.min(24000, freq * 2))}>
              ×2 octave
            </button>
          </Row>
        </div>
        <input type="range" className="tg-slider" min={0} max={1} step={0.0005} value={logPos} disabled={isNoise} onChange={(e) => setFreq(Math.round(20 * Math.pow(1000, +e.target.value)))} aria-label="Frequency (logarithmic)" />
        <div className="tg-scale" aria-hidden="true">
          {[20, 50, 100, 200, 500, "1k", "2k", "5k", "10k", "20k"].map((v) => (
            <span key={v}>{v}</span>
          ))}
        </div>
        <Row>
          <Chip label="Waveform" value={wave} onChange={setWave} options={[{ value: "sine", label: "Sine" }, { value: "square", label: "Square" }, { value: "sawtooth", label: "Saw" }, { value: "triangle", label: "Triangle" }, { value: "white", label: "White noise" }, { value: "pink", label: "Pink noise" }, { value: "brown", label: "Brown noise" }]} />
        </Row>
        <Row>
          <Range label="Volume" value={vol} min={0} max={100} unit="%" onChange={setVol} />
          <Range label="Balance" value={pan} min={-1} max={1} step={0.05} onChange={setPan} fmt={(v) => (v === 0 ? "Center" : v < 0 ? `L ${Math.round(-v * 100)}%` : `R ${Math.round(v * 100)}%`)} />
          {!isNoise && <Range label="Binaural beat" value={binaural} min={0} max={40} step={0.5} unit=" Hz" onChange={setBinaural} />}
        </Row>
        <div className="tg-presets">
          {PRESETS.map((p) => (
            <button key={p.f} type="button" className="btn btn--ghost btn--sm" onClick={() => { if (isNoise) setWave("sine"); setFreq(p.f); setOn(true); }}>
              {p.n}
            </button>
          ))}
        </div>
        <Note tone="warn">Start with low volume. High frequencies at high volume can damage hearing and small speakers.</Note>
      </Panel>
      <Panel label="Frequency sweep">
        <Row>
          <label className="rl-diag">
            From <input type="number" className="tk-input" value={sweep.from} min={1} onChange={(e) => setSweep({ ...sweep, from: Math.max(1, +e.target.value) })} /> Hz
          </label>
          <label className="rl-diag">
            To <input type="number" className="tk-input" value={sweep.to} max={24000} onChange={(e) => setSweep({ ...sweep, to: Math.min(24000, +e.target.value) })} /> Hz
          </label>
          <label className="rl-diag">
            Over <input type="number" className="tk-input" value={sweep.secs} min={1} max={120} onChange={(e) => setSweep({ ...sweep, secs: Math.max(1, +e.target.value) })} /> s
          </label>
          <button type="button" className="btn btn--primary btn--sm" onClick={() => { if (isNoise) setWave("sine"); setFreq(sweep.from); setOn(true); setSweep({ ...sweep, running: !sweep.running, t0: performance.now() }); }}>
            {sweep.running ? "Stop sweep" : "Start sweep"}
          </button>
        </Row>
        <Stats>
          <Stat big label="Now playing" value={isNoise ? `${wave} noise` : `${freq.toLocaleString()} Hz`} />
          <Stat label="Note" value={isNoise ? "–" : n.name} />
          <Stat label="Wavelength (air)" value={isNoise ? "–" : (343 / freq >= 1 ? `${(343 / freq).toFixed(2)} m` : `${((343 / freq) * 100).toFixed(1)} cm`)} />
          <Stat label="Period" value={isNoise ? "–" : `${(1000 / freq).toFixed(3)} ms`} />
        </Stats>
        <Note>Use a slow sweep to find the highest frequency you can hear (most adults: 14–17 kHz) or rattles in speakers. Press Space to play/stop.</Note>
      </Panel>
    </div>
  );
}
