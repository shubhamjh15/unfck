import * as A from "@/components/studio/audio/engine";
import { ToolError, type EngineModule, type OutFile, type ProcessingContext, type ToolInput } from "@/registry/types";
import { baseName } from "@/runtime/download";
import { MEDIA_2026 } from "./media2026";

/* ============================================================
   Media engine (audio): Web Audio decode + local MP3/WAV encoders.
   ============================================================ */

const files = (i: ToolInput, min = 1) => {
  const f = i.files ?? [];
  if (f.length < min) throw new ToolError(min === 1 ? "Choose an audio file first." : `Choose at least ${min} audio files.`);
  return f;
};

async function load(f: File) {
  try {
    return await A.decode(f);
  } catch {
    throw new ToolError(`\u201c${f.name}\u201d couldn't be decoded as audio. Try MP3, WAV, M4A/AAC, OGG, FLAC or WebM (or a video that has a sound track).`);
  }
}

/** Seconds from "90", "1:30", "01:02:03.5". */
export function parseTime(s: unknown, fallback: number): number {
  const t = String(s ?? "").trim();
  if (!t) return fallback;
  const parts = t.split(":").map(Number);
  if (parts.some((p) => !Number.isFinite(p) || p < 0)) throw new ToolError(`\u201c${t}\u201d isn't a time. Use seconds (90) or minutes:seconds (1:30).`);
  return parts.reduce((acc, p) => acc * 60 + p, 0);
}

async function shape(c: A.Clip, o: Record<string, unknown>) {
  let x = c;
  if (o.channels === "mono") x = A.toMono(x);
  else if (o.channels === "stereo") x = A.toStereo(x);
  const sr = Number(o.sampleRate || 0);
  if (sr && sr !== x.sr) x = await A.resample(x, sr);
  return x;
}

async function encode(c: A.Clip, fmt: string, o: Record<string, unknown>, ctx: ProcessingContext) {
  if (!A.len(c)) throw new ToolError("The result is empty (0 seconds). Check the start and end times.");
  if (fmt === "wav") return A.encodeWav(c, (Number(o.bits) || 16) as 16 | 24 | 32);
  return A.encodeMp3(c, Number(o.bitrate) || 192, (f) => ctx.progress(f, "Encoding MP3"));
}

const ext = (fmt: string) => (fmt === "wav" ? "wav" : "mp3");
const stats = (c: A.Clip, blob: Blob) => [
  { label: "Duration", value: A.fmtTime(A.dur(c)) },
  { label: "Sample rate", value: `${(c.sr / 1000).toFixed(1)} kHz` },
  { label: "Channels", value: c.ch.length === 1 ? "Mono" : c.ch.length === 2 ? "Stereo" : String(c.ch.length) },
  { label: "File size", value: `${(blob.size / 1048576).toFixed(2)} MB` },
];

/** Run fn on every input file and encode each result. */
async function each(i: ToolInput, o: Record<string, unknown>, ctx: ProcessingContext, suffix: string, fn: (c: A.Clip, f: File) => Promise<A.Clip> | A.Clip) {
  const fs = files(i);
  const out: OutFile[] = [];
  let last: { c: A.Clip; b: Blob } | null = null;
  const fmt = String(o.format ?? ctx.params.to ?? "mp3");
  for (const [k, f] of fs.entries()) {
    ctx.progress(k / fs.length, `Processing ${f.name}`);
    const c = await shape(await fn(await load(f), f), o);
    const b = await encode(c, fmt, o, ctx);
    out.push({ name: `${baseName(f.name)}${suffix}.${ext(fmt)}`, blob: b });
    last = { c, b };
  }
  return { files: out, stats: fs.length === 1 && last ? stats(last.c, last.b) : [{ label: "Files", value: String(out.length) }] };
}

export const processors: EngineModule = {
  async convert(i, o, ctx) {
    return each(i, o, ctx, "", (c) => c);
  },
  async cut(i, o, ctx) {
    return each(i, o, ctx, "-cut", (c) => {
      const d = A.dur(c);
      const a = parseTime(o.start, 0);
      const b = parseTime(o.end, d);
      if (a >= d) throw new ToolError(`The start (${A.fmtTime(a)}) is after the end of the audio (${A.fmtTime(d)}).`);
      if (b <= a) throw new ToolError("The end time must be after the start time.");
      let x = A.slice(c, Math.round(a * c.sr), Math.round(Math.min(b, d) * c.sr));
      const fi = Number(o.fadeIn || 0),
        fo = Number(o.fadeOut || 0);
      if (fi) x = A.fadeIn(x, 0, Math.min(A.len(x), Math.round(fi * x.sr)));
      if (fo) x = A.fadeOut(x, Math.max(0, A.len(x) - Math.round(fo * x.sr)), A.len(x));
      return x;
    });
  },
  async join(i, o, ctx) {
    const fs = files(i, 2);
    const clips: A.Clip[] = [];
    for (const [k, f] of fs.entries()) {
      ctx.progress(k / fs.length, `Decoding ${f.name}`);
      clips.push(await load(f));
    }
    const sr = clips[0].sr;
    const chs = Math.max(...clips.map((c) => c.ch.length));
    const gap = Math.max(0, Number(o.gap || 0));
    const cross = Math.max(0, Number(o.crossfade || 0));
    const parts: A.Clip[] = [];
    for (const [k, c0] of clips.entries()) {
      let c = await A.resample(c0, sr);
      if (c.ch.length < chs) c = A.toStereo(c);
      if (cross && k > 0) c = A.fadeIn(c, 0, Math.min(A.len(c), Math.round(cross * sr)));
      if (cross && k < clips.length - 1) c = A.fadeOut(c, Math.max(0, A.len(c) - Math.round(cross * sr)), A.len(c));
      parts.push(c);
      if (gap && k < clips.length - 1) parts.push({ sr, ch: Array.from({ length: chs }, () => new Float32Array(Math.round(gap * sr))) });
    }
    const joined = await shape(A.concat(parts), o);
    const fmt = String(o.format ?? "mp3");
    const b = await encode(joined, fmt, o, ctx);
    return { files: [{ name: `joined-${fs.length}-files.${ext(fmt)}`, blob: b }], stats: stats(joined, b) };
  },
  async volume(i, o, ctx) {
    return each(i, o, ctx, "-volume", (c) => (o.mode === "normalize" ? A.normalize(c, 0, A.len(c), Number(o.target ?? -1)) : A.gain(c, 0, A.len(c), Number(o.db ?? 6))));
  },
  async speed(i, o, ctx) {
    const r = Number(o.rate || 1);
    if (r < 0.25 || r > 4) throw new ToolError("Choose a speed between 0.25\u00d7 and 4\u00d7.");
    return each(i, o, ctx, `-${r}x`, (c) => A.speed(c, r));
  },
  async reverse(i, o, ctx) {
    return each(i, o, ctx, "-reversed", (c) => A.reverse(c, 0, A.len(c)));
  },
  async trimSilence(i, o, ctx) {
    return each(i, o, ctx, "-trimmed", (c) => {
      const x = A.trimSilence(c, Number(o.threshold ?? -50));
      if (!A.len(x)) throw new ToolError("The whole file is quieter than the threshold. Lower the threshold (e.g. -60 dB).");
      return x;
    });
  },
  async fade(i, o, ctx) {
    return each(i, o, ctx, "-faded", (c) => {
      let x = c;
      const fi = Math.round(Number(o.fadeIn || 0) * c.sr),
        fo = Math.round(Number(o.fadeOut || 0) * c.sr);
      if (fi) x = A.fadeIn(x, 0, Math.min(A.len(x), fi));
      if (fo) x = A.fadeOut(x, Math.max(0, A.len(x) - fo), A.len(x));
      return x;
    });
  },
  async filter(i, o, ctx) {
    return each(i, o, ctx, "-filtered", (c) => (ctx.params.kind === "lowpass" ? A.lowpass(c, Number(o.hz || 8000)) : A.highpass(c, Number(o.hz || 80))));
  },
  async info(i) {
    const f = files(i)[0];
    const c = await load(f);
    const pk = A.peak(c);
    const rms = A.rms(c);
    const kbps = (f.size * 8) / A.dur(c) / 1000;
    let clipped = 0;
    for (const d of c.ch) for (const v of d) if (Math.abs(v) >= 0.999) clipped++;
    return {
      stats: [
        { label: "Duration", value: A.fmtTime(A.dur(c)) },
        { label: "Sample rate", value: `${c.sr.toLocaleString()} Hz` },
        { label: "Channels", value: c.ch.length === 1 ? "Mono" : c.ch.length === 2 ? "Stereo" : String(c.ch.length) },
        { label: "Average bitrate", value: `${Math.round(kbps)} kbps` },
        { label: "Peak level", value: pk ? `${(20 * Math.log10(pk)).toFixed(1)} dBFS` : "silent" },
        { label: "RMS loudness", value: rms ? `${(20 * Math.log10(rms)).toFixed(1)} dBFS` : "silent" },
        { label: "Clipped samples", value: clipped.toLocaleString() },
        { label: "File size", value: `${(f.size / 1048576).toFixed(2)} MB` },
      ],
      notes: [pk >= 0.999 ? "The audio reaches full scale and may be clipping." : `There is ${(-20 * Math.log10(pk || 1e-9)).toFixed(1)} dB of headroom before clipping.`],
    };
  },
};

// added from the Dec 2026 growth plan
Object.assign(processors, MEDIA_2026);
