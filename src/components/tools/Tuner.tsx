"use client";

import { useEffect, useRef, useState } from "react";
import { audioCtx, Chip, Note, Panel, Range, Row, Stat, Stats, useMedia } from "./kit";
import { noteOf } from "./ToneGenerator";

const INSTR: Record<string, { label: string; strings: string[] }> = {
  chromatic: { label: "Chromatic", strings: [] },
  guitar: { label: "Guitar (EADGBE)", strings: ["E2", "A2", "D3", "G3", "B3", "E4"] },
  bass: { label: "Bass (EADG)", strings: ["E1", "A1", "D2", "G2"] },
  ukulele: { label: "Ukulele (GCEA)", strings: ["G4", "C4", "E4", "A4"] },
  violin: { label: "Violin (GDAE)", strings: ["G3", "D4", "A4", "E5"] },
  cello: { label: "Cello (CGDA)", strings: ["C2", "G2", "D3", "A3"] },
};
const NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const freqOf = (note: string, a4: number) => {
  const m = /^([A-G]#?)(-?\d)$/.exec(note)!;
  const n = NAMES.indexOf(m[1]) + (+m[2] + 1) * 12 - 69;
  return a4 * Math.pow(2, n / 12);
};

/** Autocorrelation pitch detector with parabolic interpolation (robust for voice and strings). */
function detect(buf: Float32Array, sr: number): { f: number; clarity: number } {
  const n = buf.length;
  let rms = 0;
  for (const v of buf) rms += v * v;
  rms = Math.sqrt(rms / n);
  if (rms < 0.008) return { f: -1, clarity: 0 };
  // trim to the region above threshold to reduce edge effects
  let a = 0,
    b = n - 1;
  const th = 0.2;
  for (let i = 0; i < n / 2; i++) if (Math.abs(buf[i]) < th) { a = i; break; }
  for (let i = 1; i < n / 2; i++) if (Math.abs(buf[n - i]) < th) { b = n - i; break; }
  const x = buf.subarray(a, b);
  const m = x.length;
  const c = new Float32Array(m);
  for (let lag = 0; lag < m; lag++) {
    let s = 0;
    for (let i = 0; i < m - lag; i++) s += x[i] * x[i + lag];
    c[lag] = s;
  }
  let d = 0;
  while (d < m - 1 && c[d] > c[d + 1]) d++;
  let maxV = -1,
    maxP = -1;
  for (let i = d; i < m; i++)
    if (c[i] > maxV) {
      maxV = c[i];
      maxP = i;
    }
  if (maxP <= 0 || maxP >= m - 1) return { f: -1, clarity: 0 };
  const x1 = c[maxP - 1],
    x2 = c[maxP],
    x3 = c[maxP + 1];
  const A = (x1 + x3 - 2 * x2) / 2,
    B = (x3 - x1) / 2;
  const T = A ? maxP - B / (2 * A) : maxP;
  return { f: sr / T, clarity: c[0] ? maxV / c[0] : 0 };
}

export default function Tuner() {
  const { stream, error, start, stop } = useMedia();
  const [a4, setA4] = useState(440);
  const [inst, setInst] = useState("chromatic");
  const [read, setRead] = useState<{ f: number; name: string; cents: number; target?: string } | null>(null);
  const hist = useRef<number[]>([]);

  useEffect(() => {
    if (!stream) return;
    const ctx = audioCtx();
    const src = ctx.createMediaStreamSource(stream);
    const an = ctx.createAnalyser();
    an.fftSize = 4096;
    src.connect(an);
    const buf = new Float32Array(an.fftSize);
    let raf = 0,
      last = 0;
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (t - last < 45) return;
      last = t;
      an.getFloatTimeDomainData(buf);
      const { f, clarity } = detect(buf, ctx.sampleRate);
      if (f < 25 || f > 4200 || clarity < 0.85) return;
      const h = hist.current;
      h.push(f);
      if (h.length > 5) h.shift();
      const med = [...h].sort((p, q) => p - q)[Math.floor(h.length / 2)];
      const strings = INSTR[inst].strings;
      if (strings.length) {
        const nearest = strings.map((s) => ({ s, f: freqOf(s, a4) })).sort((p, q) => Math.abs(Math.log2(p.f / med)) - Math.abs(Math.log2(q.f / med)))[0];
        setRead({ f: med, name: nearest.s, cents: Math.round(1200 * Math.log2(med / nearest.f)), target: nearest.s });
      } else {
        const n = noteOf(med, a4);
        setRead({ f: med, name: n.name, cents: n.cents });
      }
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      src.disconnect();
    };
  }, [stream, a4, inst]);

  const cents = read ? Math.max(-50, Math.min(50, read.cents)) : 0;
  const inTune = read && Math.abs(read.cents) <= 5;
  return (
    <div className="tn">
      <Panel label="Tuner">
        <Row>
          {!stream ? (
            <button type="button" className="btn btn--primary" onClick={() => start({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } })}>
              Start tuner (microphone)
            </button>
          ) : (
            <button type="button" className="btn btn--ghost" onClick={() => { stop(); setRead(null); }}>
              Stop
            </button>
          )}
          <Chip label="Instrument" value={inst} onChange={setInst} options={Object.entries(INSTR).map(([k, v]) => ({ value: k, label: v.label }))} />
        </Row>
        {error && <Note tone="warn">{error}</Note>}
        <div className="tn-dial" data-tune={inTune ? "yes" : "no"}>
          <svg viewBox="0 0 300 170" aria-hidden="true">
            {Array.from({ length: 21 }, (_, i) => {
              const a = Math.PI - (i / 20) * Math.PI;
              const big = i % 5 === 0;
              return <line key={i} x1={150 + Math.cos(a) * 130} y1={155 - Math.sin(a) * 130} x2={150 + Math.cos(a) * (big ? 112 : 120)} y2={155 - Math.sin(a) * (big ? 112 : 120)} className={i === 10 ? "tn-zero" : "tn-tick"} />;
            })}
            <line x1={150} y1={155} x2={150 + Math.cos(Math.PI / 2 - (cents / 50) * (Math.PI / 2)) * 118} y2={155 - Math.sin(Math.PI / 2 - (cents / 50) * (Math.PI / 2)) * 118} className="tn-needle" />
            <circle cx={150} cy={155} r={6} className="tn-pivot" />
            <text x={18} y={165} className="rl-num">-50</text>
            <text x={262} y={165} className="rl-num">+50</text>
          </svg>
          <div className="tn-note">
            <b>{read ? read.name.replace(/-?\d$/, "") : "–"}</b>
            <sub>{read ? read.name.match(/-?\d$/)?.[0] : ""}</sub>
          </div>
          <p className="tn-say">{!stream ? "Press start and play a single note" : !read ? "Listening…" : inTune ? "In tune" : read.cents < 0 ? `Too low: tune up ${-read.cents}¢` : `Too high: tune down ${read.cents}¢`}</p>
        </div>
        {INSTR[inst].strings.length > 0 && (
          <div className="tn-strings">
            {INSTR[inst].strings.map((s) => (
              <span key={s} data-on={read?.target === s}>
                {s}
                <em>{freqOf(s, a4).toFixed(1)} Hz</em>
              </span>
            ))}
          </div>
        )}
        <Stats>
          <Stat label="Frequency" value={read ? read.f.toFixed(2) : "–"} unit="Hz" />
          <Stat label="Deviation" value={read ? `${read.cents > 0 ? "+" : ""}${read.cents}` : "–"} unit="cents" />
          <Stat label="Reference" value={a4} unit="Hz (A4)" />
        </Stats>
        <Range label="Reference pitch (A4)" value={a4} min={415} max={466} onChange={setA4} unit=" Hz" />
        <Note>Play one string at a time and let it ring. Audio is analysed live in this tab and never recorded.</Note>
      </Panel>
    </div>
  );
}
