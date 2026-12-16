/**
 * Audio to MIDI (Dec 2026 growth plan): monophonic pitch tracking with the YIN algorithm (de Cheveigné & Kawahara,
 * 2002), note segmentation, and a Standard MIDI File (format 0) writer. One melody line only: chords and full mixes
 * need polyphonic transcription, which this doesn't attempt.
 */
import * as A from "@/components/studio/audio/engine";
import { ToolError, type EngineModule } from "@/registry/types";
import { baseName } from "@/runtime/download";

/** YIN fundamental frequency for one frame; returns [hz, aperiodicity] or null. */
function yin(buf: Float32Array, start: number, W: number, sr: number, minHz: number, maxHz: number): [number, number] | null {
  const tauMin = Math.floor(sr / maxHz), tauMax = Math.min(Math.floor(sr / minHz), W - 1);
  const d = new Float32Array(tauMax + 1);
  for (let tau = 1; tau <= tauMax; tau++) {
    let s = 0;
    for (let j = 0; j < W; j++) {
      const x = buf[start + j] - buf[start + j + tau];
      s += x * x;
    }
    d[tau] = s;
  }
  // cumulative mean normalised difference
  let run = 0;
  const cm = new Float32Array(tauMax + 1);
  cm[0] = 1;
  for (let tau = 1; tau <= tauMax; tau++) {
    run += d[tau];
    cm[tau] = run ? (d[tau] * tau) / run : 1;
  }
  let tau = -1;
  for (let t = tauMin; t <= tauMax; t++)
    if (cm[t] < 0.15) {
      while (t + 1 <= tauMax && cm[t + 1] < cm[t]) t++;
      tau = t;
      break;
    }
  if (tau < 0) return null;
  // parabolic interpolation for sub-sample accuracy
  const a = cm[tau - 1] ?? cm[tau], b = cm[tau], c = cm[tau + 1] ?? cm[tau];
  const den = a - 2 * b + c;
  const t = den ? tau + (a - c) / (2 * den) : tau;
  return [sr / t, b];
}

const vlq = (n: number) => {
  const out = [n & 0x7f];
  while ((n >>= 7)) out.unshift((n & 0x7f) | 0x80);
  return out;
};

export const MEDIA_2026: EngineModule = {
  "audio-to-midi": async (i, o, ctx) => {
    const f = (i.files ?? [])[0];
    if (!f) throw new ToolError("Choose an audio file first.");
    let clip: A.Clip;
    try {
      clip = await A.decode(f);
    } catch {
      throw new ToolError(`“${f.name}” couldn't be decoded as audio. Try MP3, WAV, M4A, OGG or FLAC.`);
    }
    // mono mix, downsampled 2x when the rate is high, to keep YIN fast
    const step = clip.sr > 32000 ? 2 : 1;
    const sr = clip.sr / step;
    const n = Math.floor(clip.ch[0].length / step);
    if (n / sr > 600) throw new ToolError("Keep it under 10 minutes; melody transcription is slow in the browser.");
    const mono = new Float32Array(n);
    for (let k = 0; k < n; k++) {
      let s = 0;
      for (const c of clip.ch) s += c[k * step];
      mono[k] = s / clip.ch.length;
    }
    const W = 1024, hop = Math.round(sr * 0.01); // 10 ms frames
    const minHz = Number(o.minHz ?? 65), maxHz = Number(o.maxHz ?? 1050);
    const frames: (number | null)[] = [];
    let peak = 0;
    for (let k = 0; k < n; k++) peak = Math.max(peak, Math.abs(mono[k]));
    const gate = peak * 0.05;
    for (let s = 0; s + W * 2 < n; s += hop) {
      if (frames.length % 200 === 0) {
        ctx.progress(s / n, "Listening for the melody");
        await new Promise((r) => setTimeout(r));
        if (ctx.signal.aborted) throw new DOMException("Cancelled", "AbortError");
      }
      let rms = 0;
      for (let j = 0; j < W; j++) rms += mono[s + j] * mono[s + j];
      rms = Math.sqrt(rms / W);
      if (rms < gate) {
        frames.push(null);
        continue;
      }
      const r = yin(mono, s, W, sr, minHz, maxHz);
      frames.push(r ? 69 + 12 * Math.log2(r[0] / 440) : null);
    }
    // median-smooth then cut into notes (a note = a run of frames within half a semitone, at least 60 ms)
    const sm = frames.map((v, k) => {
      if (v === null) return null;
      const w = frames.slice(Math.max(0, k - 2), k + 3).filter((x): x is number => x !== null).sort((a, b) => a - b);
      return w[Math.floor(w.length / 2)];
    });
    const notes: { pitch: number; start: number; end: number }[] = [];
    let cur: { pitch: number; start: number; sum: number; count: number } | null = null;
    const close = (end: number) => {
      if (cur && (end - cur.start) * 0.01 >= 0.06) notes.push({ pitch: Math.round(cur.sum / cur.count), start: cur.start, end });
      cur = null;
    };
    sm.forEach((v, k) => {
      if (v === null) return close(k);
      if (cur && Math.abs(v - cur.sum / cur.count) < 0.5) {
        cur.sum += v;
        cur.count++;
      } else {
        close(k);
        cur = { pitch: v, start: k, sum: v, count: 1 };
      }
    });
    close(sm.length);
    if (!notes.length) throw new ToolError("No clear melody was found. This works with one voice or instrument at a time (singing, whistling, a solo flute or guitar line), not full songs or chords.");
    // Standard MIDI File, format 0, 480 ticks per quarter at 120 bpm: 1 frame (10 ms) = 9.6 ticks
    const tpf = 9.6;
    const ev: number[] = [0x00, 0xff, 0x51, 0x03, 0x07, 0xa1, 0x20]; // tempo 500,000 us/quarter
    let last = 0;
    for (const nt of notes) {
      const on = Math.round(nt.start * tpf), off = Math.round(nt.end * tpf);
      const p = Math.max(0, Math.min(127, nt.pitch));
      ev.push(...vlq(on - last), 0x90, p, 90, ...vlq(off - on), 0x80, p, 0);
      last = off;
    }
    ev.push(0x00, 0xff, 0x2f, 0x00);
    const hdr = [0x4d, 0x54, 0x68, 0x64, 0, 0, 0, 6, 0, 0, 0, 1, 0x01, 0xe0];
    const len = ev.length;
    const trk = [0x4d, 0x54, 0x72, 0x6b, (len >>> 24) & 255, (len >>> 16) & 255, (len >>> 8) & 255, len & 255, ...ev];
    const NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
    const nm = (p: number) => `${NAMES[p % 12]}${Math.floor(p / 12) - 1}`;
    return {
      files: [{ name: `${baseName(f.name)}.mid`, blob: new Blob([new Uint8Array([...hdr, ...trk])], { type: "audio/midi" }) }],
      stats: [
        { label: "Notes found", value: String(notes.length) },
        { label: "Range", value: `${nm(Math.min(...notes.map((x) => x.pitch)))} to ${nm(Math.max(...notes.map((x) => x.pitch)))}` },
        { label: "Length", value: `${((notes[notes.length - 1].end * 10) / 1000).toFixed(1)} s` },
      ],
      notes: ["Transcribes one melody line: singing, humming, whistling or a solo instrument. Chords, drums and full mixes won't come out right.", "Timing is real time at 120 bpm, so notes line up with the audio but aren't snapped to a grid; quantise in your music app if you need to."],
    };
  },
};
