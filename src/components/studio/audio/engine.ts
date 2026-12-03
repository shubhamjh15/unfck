/**
 * Audio engine: plain PCM clips (Float32 channels + sample rate) with pure,
 * non-destructive edit operations, plus WAV and MP3 encoders. No servers.
 */

export interface Clip {
  sr: number;
  ch: Float32Array[];
}

export const len = (c: Clip) => c.ch[0]?.length ?? 0;
export const dur = (c: Clip) => len(c) / c.sr;

let ctxP: AudioContext | null = null;
export function ctx() {
  if (!ctxP || ctxP.state === "closed") ctxP = new AudioContext();
  if (ctxP.state === "suspended") void ctxP.resume();
  return ctxP;
}

/** Native sample rate from the container header (WAV, MP3, FLAC, Ogg Vorbis/Opus), if recognisable. */
export function sniffRate(buf: ArrayBuffer): number | null {
  const b = new Uint8Array(buf.slice(0, 65536));
  const s = (o: number, n: number) => String.fromCharCode(...b.subarray(o, o + n));
  const u32 = (o: number) => b[o] | (b[o + 1] << 8) | (b[o + 2] << 16) | (b[o + 3] << 24);
  if (s(0, 4) === "RIFF" && s(8, 4) === "WAVE") {
    for (let o = 12; o + 8 < b.length; ) {
      const id = s(o, 4);
      const size = u32(o + 4);
      if (id === "fmt ") return u32(o + 12) >>> 0;
      o += 8 + size + (size & 1);
    }
  }
  if (s(0, 4) === "fLaC") return ((b[18] << 12) | (b[19] << 4) | (b[20] >> 4)) >>> 0;
  if (s(0, 4) === "OggS") {
    const v = s(28, 7);
    if (v === "\u0001vorbis") return u32(40) >>> 0;
    if (s(28, 8) === "OpusHead") return 48000;
  }
  // MP3: skip ID3v2, read the first frame header
  let o = 0;
  if (s(0, 3) === "ID3") o = 10 + ((b[6] << 21) | (b[7] << 14) | (b[8] << 7) | b[9]);
  for (; o + 4 < b.length; o++) {
    if (b[o] === 0xff && (b[o + 1] & 0xe0) === 0xe0) {
      const ver = (b[o + 1] >> 3) & 3;
      const idx = (b[o + 2] >> 2) & 3;
      if (idx === 3 || ver === 1) continue;
      const base = [44100, 48000, 32000][idx];
      return ver === 3 ? base : ver === 2 ? base / 2 : base / 4;
    }
    if (o > 4096) break;
  }
  return null;
}

export async function decode(file: Blob): Promise<Clip> {
  const buf = await file.arrayBuffer();
  try {
    // decode at the file's own rate when we can tell it, so nothing is resampled
    const rate = sniffRate(buf);
    const dc = rate && rate >= 3000 && rate <= 384000 ? new OfflineAudioContext(1, 1, rate) : ctx();
    const ab = await dc.decodeAudioData(buf.slice(0));
    return { sr: ab.sampleRate, ch: Array.from({ length: ab.numberOfChannels }, (_, i) => ab.getChannelData(i).slice()) };
  } catch {
    throw new Error("This file couldn't be decoded as audio. Try MP3, WAV, OGG, M4A/AAC, FLAC or WebM, or extract the audio from a video first.");
  }
}

export function toBuffer(c: Clip): AudioBuffer {
  const b = ctx().createBuffer(c.ch.length, Math.max(1, len(c)), c.sr);
  c.ch.forEach((d, i) => b.copyToChannel(d as Float32Array<ArrayBuffer>, i));
  return b;
}

/* ---------------- edits (all return new clips) ---------------- */

const map = (c: Clip, f: (d: Float32Array, ci: number) => Float32Array): Clip => ({ sr: c.sr, ch: c.ch.map(f) });

export const slice = (c: Clip, a: number, b: number): Clip => map(c, (d) => d.slice(a, b));

export function remove(c: Clip, a: number, b: number): Clip {
  return map(c, (d) => {
    const o = new Float32Array(d.length - (b - a));
    o.set(d.subarray(0, a));
    o.set(d.subarray(b), a);
    return o;
  });
}

export function insert(c: Clip, at: number, ins: Clip): Clip {
  const x = conform(ins, c);
  return map(c, (d, i) => {
    const s = x.ch[i] ?? x.ch[0];
    const o = new Float32Array(d.length + s.length);
    o.set(d.subarray(0, at));
    o.set(s, at);
    o.set(d.subarray(at), at + s.length);
    return o;
  });
}

/** Match channel count (and assume same rate: use resample() first if needed). */
export function conform(c: Clip, to: Clip): Clip {
  if (c.ch.length === to.ch.length) return c;
  if (to.ch.length === 1) return { sr: c.sr, ch: [mixdown(c)] };
  return { sr: c.sr, ch: Array.from({ length: to.ch.length }, (_, i) => c.ch[i] ?? c.ch[0]) };
}

export function mixdown(c: Clip) {
  const n = len(c);
  const o = new Float32Array(n);
  for (const d of c.ch) for (let i = 0; i < n; i++) o[i] += d[i] / c.ch.length;
  return o;
}

export function region(c: Clip, a: number, b: number, f: (v: number, i: number, rel: number) => number): Clip {
  return map(c, (d) => {
    const o = d.slice();
    const n = Math.max(1, b - a);
    for (let i = a; i < b; i++) o[i] = f(o[i], i, (i - a) / n);
    return o;
  });
}

export const silence = (c: Clip, a: number, b: number) => region(c, a, b, () => 0);
export const gain = (c: Clip, a: number, b: number, db: number) => {
  const g = 10 ** (db / 20);
  return region(c, a, b, (v) => v * g);
};
/** Equal-power curves sound natural. */
export const fadeIn = (c: Clip, a: number, b: number) => region(c, a, b, (v, _i, r) => v * Math.sin((r * Math.PI) / 2));
export const fadeOut = (c: Clip, a: number, b: number) => region(c, a, b, (v, _i, r) => v * Math.cos((r * Math.PI) / 2));

export function peak(c: Clip, a = 0, b = len(c)) {
  let p = 0;
  for (const d of c.ch) for (let i = a; i < b; i++) p = Math.max(p, Math.abs(d[i]));
  return p;
}
export function rms(c: Clip, a = 0, b = len(c)) {
  let s = 0,
    n = 0;
  for (const d of c.ch)
    for (let i = a; i < b; i++) {
      s += d[i] * d[i];
      n++;
    }
  return Math.sqrt(s / Math.max(1, n));
}
export function normalize(c: Clip, a: number, b: number, targetDb = -1) {
  const p = peak(c, a, b);
  if (!p) return c;
  return gain(c, a, b, targetDb - 20 * Math.log10(p));
}
export function reverse(c: Clip, a: number, b: number): Clip {
  return map(c, (d) => {
    const o = d.slice();
    for (let i = a, j = b - 1; i < b; i++, j--) o[i] = d[j];
    return o;
  });
}
export const swap = (c: Clip): Clip => (c.ch.length === 2 ? { sr: c.sr, ch: [c.ch[1], c.ch[0]] } : c);
export const toMono = (c: Clip): Clip => ({ sr: c.sr, ch: [mixdown(c)] });
export const toStereo = (c: Clip): Clip => (c.ch.length === 1 ? { sr: c.sr, ch: [c.ch[0], c.ch[0].slice()] } : c);

/** Render a clip through an OfflineAudioContext graph (filters, resampling, speed). */
export async function render(c: Clip, opts: { rate?: number; sr?: number; build?: (oc: OfflineAudioContext, src: AudioBufferSourceNode) => AudioNode }) {
  const rate = opts.rate ?? 1;
  const sr = opts.sr ?? c.sr;
  const frames = Math.max(1, Math.ceil((len(c) / rate) * (sr / c.sr)));
  const oc = new OfflineAudioContext(c.ch.length, frames, sr);
  const b = oc.createBuffer(c.ch.length, Math.max(1, len(c)), c.sr);
  c.ch.forEach((d, i) => b.copyToChannel(d as Float32Array<ArrayBuffer>, i));
  const src = oc.createBufferSource();
  src.buffer = b;
  src.playbackRate.value = rate;
  const tail = opts.build ? opts.build(oc, src) : src;
  tail.connect(oc.destination);
  src.start();
  const out = await oc.startRendering();
  return { sr, ch: Array.from({ length: out.numberOfChannels }, (_, i) => out.getChannelData(i).slice()) };
}

export const resample = (c: Clip, sr: number) => (sr === c.sr ? Promise.resolve(c) : render(c, { sr }));
export const speed = (c: Clip, rate: number) => render(c, { rate });
export const highpass = (c: Clip, hz = 80) =>
  render(c, {
    build: (oc, src) => {
      const f = oc.createBiquadFilter();
      f.type = "highpass";
      f.frequency.value = hz;
      f.Q.value = 0.707;
      src.connect(f);
      return f;
    },
  });
export const lowpass = (c: Clip, hz = 8000) =>
  render(c, {
    build: (oc, src) => {
      const f = oc.createBiquadFilter();
      f.type = "lowpass";
      f.frequency.value = hz;
      src.connect(f);
      return f;
    },
  });

/** Apply an effect only to [a,b) by rendering that slice and splicing it back. */
export async function onRegion(c: Clip, a: number, b: number, fx: (x: Clip) => Promise<Clip>) {
  const mid = await fx(slice(c, a, b));
  const before = slice(c, 0, a);
  const after = slice(c, b, len(c));
  return concat([before, mid, after]);
}

export function concat(list: Clip[]): Clip {
  const base = list.find((x) => len(x)) ?? list[0];
  const chs = Math.max(...list.map((x) => x.ch.length));
  const total = list.reduce((s, x) => s + len(x), 0);
  const ch = Array.from({ length: chs }, () => new Float32Array(total));
  let o = 0;
  for (const x of list) {
    for (let i = 0; i < chs; i++) ch[i].set(x.ch[i] ?? x.ch[0], o);
    o += len(x);
  }
  return { sr: base.sr, ch };
}

/** Trim leading/trailing audio quieter than thresholdDb. */
export function trimSilence(c: Clip, thresholdDb = -50) {
  const th = 10 ** (thresholdDb / 20);
  const n = len(c);
  let a = 0,
    b = n;
  const loud = (i: number) => c.ch.some((d) => Math.abs(d[i]) > th);
  while (a < n && !loud(a)) a++;
  while (b > a && !loud(b - 1)) b--;
  const pad = Math.round(c.sr * 0.05);
  return slice(c, Math.max(0, a - pad), Math.min(n, b + pad));
}

/* ---------------- encoders ---------------- */

export function encodeWav(c: Clip, bits: 16 | 24 | 32 = 16): Blob {
  const n = len(c);
  const chs = c.ch.length;
  const bps = bits / 8;
  const dataLen = n * chs * bps;
  const buf = new ArrayBuffer(44 + dataLen);
  const v = new DataView(buf);
  const w = (o: number, s: string) => [...s].forEach((ch, i) => v.setUint8(o + i, ch.charCodeAt(0)));
  w(0, "RIFF");
  v.setUint32(4, 36 + dataLen, true);
  w(8, "WAVE");
  w(12, "fmt ");
  v.setUint32(16, 16, true);
  v.setUint16(20, bits === 32 ? 3 : 1, true); // 3 = IEEE float
  v.setUint16(22, chs, true);
  v.setUint32(24, c.sr, true);
  v.setUint32(28, c.sr * chs * bps, true);
  v.setUint16(32, chs * bps, true);
  v.setUint16(34, bits, true);
  w(36, "data");
  v.setUint32(40, dataLen, true);
  let o = 44;
  for (let i = 0; i < n; i++)
    for (let k = 0; k < chs; k++) {
      const s = Math.max(-1, Math.min(1, c.ch[k][i]));
      if (bits === 16) v.setInt16(o, s < 0 ? s * 0x8000 : s * 0x7fff, true);
      else if (bits === 24) {
        const x = Math.round(s < 0 ? s * 0x800000 : s * 0x7fffff);
        v.setUint8(o, x & 255);
        v.setUint8(o + 1, (x >> 8) & 255);
        v.setUint8(o + 2, (x >> 16) & 255);
      } else v.setFloat32(o, s, true);
      o += bps;
    }
  return new Blob([buf], { type: "audio/wav" });
}

const MP3_RATES = [8000, 11025, 12000, 16000, 22050, 24000, 32000, 44100, 48000];

export async function encodeMp3(c: Clip, kbps = 192, onProgress?: (f: number) => void): Promise<Blob> {
  const { Mp3Encoder } = await import("@breezystack/lamejs");
  let x = c;
  if (!MP3_RATES.includes(x.sr)) x = await resample(x, 44100);
  if (x.ch.length > 2) x = { sr: x.sr, ch: [x.ch[0], x.ch[1]] };
  const chs = x.ch.length;
  const enc = new Mp3Encoder(chs, x.sr, kbps);
  const n = len(x);
  const toI16 = (d: Float32Array, a: number, b: number) => {
    const o = new Int16Array(b - a);
    for (let i = a; i < b; i++) {
      const s = Math.max(-1, Math.min(1, d[i]));
      o[i - a] = s < 0 ? s * 0x8000 : s * 0x7fff;
    }
    return o;
  };
  const parts: Uint8Array[] = [];
  const block = 1152 * 20;
  for (let i = 0; i < n; i += block) {
    const e = Math.min(n, i + block);
    const l = toI16(x.ch[0], i, e);
    const r = chs > 1 ? toI16(x.ch[1], i, e) : undefined;
    const out = enc.encodeBuffer(l, r);
    if (out.length) parts.push(out.slice());
    if (i % (block * 20) === 0) {
      onProgress?.(i / n);
      await new Promise((r2) => setTimeout(r2, 0));
    }
  }
  const end = enc.flush();
  if (end.length) parts.push(end.slice());
  onProgress?.(1);
  return new Blob(parts as BlobPart[], { type: "audio/mpeg" });
}

export function fmtTime(s: number, ms = true) {
  if (!Number.isFinite(s)) return "0:00";
  const m = Math.floor(s / 60);
  const sec = s - m * 60;
  return `${m}:${ms ? sec.toFixed(2).padStart(5, "0") : String(Math.floor(sec)).padStart(2, "0")}`;
}

/** Peak pyramid for fast waveform drawing: [min,max] per `block` samples of the mixdown. */
export function peaks(c: Clip, block = 256) {
  const n = len(c);
  const m = Math.ceil(n / block);
  const lo = new Float32Array(m),
    hi = new Float32Array(m);
  for (let b = 0; b < m; b++) {
    let mn = 1,
      mx = -1;
    const end = Math.min(n, (b + 1) * block);
    for (const d of c.ch)
      for (let i = b * block; i < end; i++) {
        const v = d[i];
        if (v < mn) mn = v;
        if (v > mx) mx = v;
      }
    lo[b] = mn;
    hi[b] = mx;
  }
  return { block, lo, hi };
}
