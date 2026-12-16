import * as A from "@/components/studio/audio/engine";
import type { ToolOutput } from "@/registry/types";
import { wavFile } from "../fixtures";
import { err, fn, type Case, type Suite } from "../types";

const isMp3 = async (b: Blob) => {
  const h = new Uint8Array(await b.slice(0, 3).arrayBuffer());
  return (h[0] === 0x49 && h[1] === 0x44 && h[2] === 0x33) || (h[0] === 0xff && (h[1] & 0xe0) === 0xe0);
};
const isWav = async (b: Blob) => {
  const s = String.fromCharCode(...new Uint8Array(await b.slice(0, 12).arrayBuffer()));
  return s.startsWith("RIFF") && s.slice(8) === "WAVE";
};

/** Decode the produced file and check duration / channels / rate. */
const audioOut = (name: string, files: () => File[], expect: { fmt: "mp3" | "wav"; secs?: [number, number]; ch?: number; sr?: number; n?: number; peakDb?: [number, number] }, opts?: Record<string, unknown>): Case =>
  fn(name, () => ({ files: files() }), async (o: ToolOutput) => {
    const fs = o.files ?? [];
    if (fs.length !== (expect.n ?? 1)) return `expected ${expect.n ?? 1} files, got ${fs.length}`;
    const b = fs[0].blob;
    if (!(await (expect.fmt === "mp3" ? isMp3(b) : isWav(b)))) return `output is not ${expect.fmt}`;
    const c = await A.decode(b);
    const d = A.dur(c);
    if (expect.secs && (d < expect.secs[0] || d > expect.secs[1])) return `duration ${d.toFixed(3)}s not in ${expect.secs.join("\u2013")}`;
    if (expect.ch && c.ch.length !== expect.ch) return `expected ${expect.ch} channels, got ${c.ch.length}`;
    if (expect.sr && c.sr !== expect.sr) return `expected ${expect.sr} Hz, got ${c.sr}`;
    if (expect.peakDb) {
      const p = 20 * Math.log10(A.peak(c) || 1e-9);
      if (p < expect.peakDb[0] || p > expect.peakDb[1]) return `peak ${p.toFixed(2)} dB not in ${expect.peakDb.join("..")}`;
    }
  }, opts);

const w = (s = 1, r = 8000, ch = 1, f = 440, name?: string) => () => [wavFile(s, r, ch, f, name)];
const notAudio = () => [new File([new Uint8Array(400).map((_, i) => (i * 37) % 251)], "noise.mp3", { type: "audio/mpeg" })];

const convertCases = (to: "mp3" | "wav"): Case[] => [
  audioOut(`wav -> ${to}`, w(1, 8000, 2), { fmt: to, secs: [0.95, 1.2], ch: 2 }, { format: to }),
  err({ files: notAudio() }, undefined, "garbage is rejected"),
];

export const suite: Suite = {
  "mp3-to-midi": [
    fn("440 Hz tone is one A4 note", async () => ({ files: [wavFile(1, 8000, 1, 440, "a4.wav")] }), async (o) => {
      const r = o.stats?.find((s) => s.label === "Range")?.value;
      const m = o.files?.[0] ? new Uint8Array(await o.files[0].blob.slice(0, 4).arrayBuffer()) : null;
      return r === "A4 to A4" && m && String.fromCharCode(...m) === "MThd" ? undefined : `range ${r}`;
    }),
    { name: "silence has no melody", input: async () => ({ files: [wavFile(1, 8000, 1, 0, "silence.wav")] }), error: true },
  ],
  "audio-converter": [
    audioOut("wav to mp3 192k", w(1, 8000, 1), { fmt: "mp3", secs: [0.95, 1.2] }, { format: "mp3" }),
    audioOut("wav to wav 24-bit stereo 44.1k", w(1, 8000, 1), { fmt: "wav", secs: [0.99, 1.01], ch: 2, sr: 44100 }, { format: "wav", bits: "24", channels: "stereo", sampleRate: "44100" }),
    audioOut("to mono", w(1, 8000, 2), { fmt: "wav", ch: 1 }, { format: "wav", channels: "mono" }),
    audioOut("batch of two", () => [wavFile(1, 8000, 1, 440, "a.wav"), wavFile(0.5, 8000, 1, 660, "b.wav")], { fmt: "mp3", n: 2 }, { format: "mp3" }),
    err({ files: notAudio() }, undefined, "not audio"),
  ],
  "wav-to-mp3": convertCases("mp3"),
  "m4a-to-mp3": [err({ files: notAudio() }, undefined, "garbage is rejected")],
  "ogg-to-mp3": [err({ files: notAudio() }, undefined, "garbage is rejected")],
  "flac-to-mp3": [err({ files: notAudio() }, undefined, "garbage is rejected")],
  "webm-to-mp3": [err({ files: notAudio() }, undefined, "garbage is rejected")],
  "opus-to-mp3": [err({ files: notAudio() }, undefined, "garbage is rejected")],
  "aac-to-mp3": [err({ files: notAudio() }, undefined, "garbage is rejected")],
  "mp3-to-wav": [err({ files: notAudio() }, undefined, "garbage is rejected")],
  "m4a-to-wav": [err({ files: notAudio() }, undefined, "garbage is rejected")],
  "ogg-to-wav": [err({ files: notAudio() }, undefined, "garbage is rejected")],
  "flac-to-wav": [err({ files: notAudio() }, undefined, "garbage is rejected")],
  "extract-audio-from-video": [err({ files: [new File([new Uint8Array(300)], "x.mp4", { type: "video/mp4" })] }, undefined, "garbage is rejected")],
  "mp4-to-mp3": [err({ files: [new File([new Uint8Array(300)], "x.mp4", { type: "video/mp4" })] }, undefined, "garbage is rejected")],
  "mov-to-mp3": [err({ files: [new File([new Uint8Array(300)], "x.mov", { type: "video/quicktime" })] }, undefined, "garbage is rejected")],
  "mp3-cutter": [
    audioOut("cut 0:00.5 to 1.5", w(2, 8000, 1), { fmt: "wav", secs: [0.99, 1.01] }, { format: "wav", start: "0.5", end: "1.5" }),
    audioOut("cut with m:ss and to end", w(2, 8000, 1), { fmt: "wav", secs: [1.49, 1.51] }, { format: "wav", start: "0:00.5", end: "" }),
    err({ files: w(2)() }, { start: "1.5", end: "1" }, "end before start"),
    err({ files: w(1)() }, { start: "5" }, "start beyond length"),
    err({ files: w(1)() }, { start: "abc" }, "bad time text"),
  ],
  "audio-cutter": [audioOut("cut first half", w(2, 8000, 1), { fmt: "wav", secs: [0.99, 1.01] }, { format: "wav", start: "0", end: "1" })],
  "audio-joiner": [
    audioOut("joins 1 s + 0.5 s", () => [wavFile(1, 8000, 1, 440, "a.wav"), wavFile(0.5, 8000, 1, 660, "b.wav")], { fmt: "wav", secs: [1.49, 1.51] }, { format: "wav" }),
    audioOut("mixed rates and channels -> stereo", () => [wavFile(1, 8000, 1, 440, "a.wav"), wavFile(1, 16000, 2, 660, "b.wav")], { fmt: "wav", secs: [1.99, 2.01], ch: 2 }, { format: "wav" }),
    audioOut("1 s gap", () => [wavFile(1, 8000, 1, 440, "a.wav"), wavFile(1, 8000, 1, 660, "b.wav")], { fmt: "wav", secs: [2.99, 3.01] }, { format: "wav", gap: 1 }),
    err({ files: w(1)() }, undefined, "needs two files"),
  ],
  "volume-booster": [
    audioOut("+6 dB (-6 -> 0)", w(1, 8000, 1), { fmt: "wav", peakDb: [-0.4, 0.1] }, { format: "wav", mode: "gain", db: 6 }),
    audioOut("normalize to -3", w(1, 8000, 1), { fmt: "wav", peakDb: [-3.2, -2.8] }, { format: "wav", mode: "normalize", target: -3 }),
  ],
  "audio-normalizer": [audioOut("normalize to -1", w(1, 8000, 1), { fmt: "wav", peakDb: [-1.2, -0.8] }, { format: "wav", target: -1 })],
  "audio-speed-changer": [
    audioOut("2x halves duration", w(2, 8000, 1), { fmt: "wav", secs: [0.99, 1.01] }, { format: "wav", rate: 2 }),
    audioOut("0.5x doubles duration", w(1, 8000, 1), { fmt: "wav", secs: [1.99, 2.01] }, { format: "wav", rate: 0.5 }),
    err({ files: w(1)() }, { rate: 10 }, "speed out of range"),
  ],
  "reverse-audio": [audioOut("keeps length", w(1, 8000, 1), { fmt: "wav", secs: [0.99, 1.01] }, { format: "wav" })],
  "remove-silence-from-audio": [
    audioOut("trims 0.15 s each end (+50 ms pads)", w(1, 8000, 1), { fmt: "wav", secs: [0.75, 0.82] }, { format: "wav", threshold: -50 }),
  ],
  "audio-fade": [audioOut("same length", w(2, 8000, 1), { fmt: "wav", secs: [1.99, 2.01] }, { format: "wav", fadeIn: 0.5, fadeOut: 0.5 })],
  "remove-hum-from-audio": [audioOut("filtered same length", w(1, 8000, 1), { fmt: "wav", secs: [0.99, 1.01] }, { format: "wav", hz: 80 })],
  "audio-info": [
    fn("reports facts", () => ({ files: w(2, 8000, 2)() }), (o) => {
      const s = Object.fromEntries((o.stats ?? []).map((x) => [x.label, x.value]));
      if (s.Duration !== "0:02.00") return `duration ${s.Duration}`;
      if (s["Sample rate"] !== "8,000 Hz") return `rate ${s["Sample rate"]}`;
      if (s.Channels !== "Stereo") return `channels ${s.Channels}`;
      if (!/^-6\.0 dBFS$/.test(s["Peak level"])) return `peak ${s["Peak level"]}`;
    }),
  ],
};
