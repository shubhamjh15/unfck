import { probeBlob } from "./videoProbe";
import { videoFile, wavFile } from "../fixtures";
import { err, fn, type Case, type Suite } from "../types";

let shared: Promise<File> | null = null;
const vid = () => (shared ??= videoFile());
const garbage = () => ({ files: [new File([new Uint8Array(600).map((_, i) => (i * 7) % 255)], "broken.mp4", { type: "video/mp4" })] });

/** Output exists, has the right signature (checked by the harness) and probes to the expected facts. */
const out = (name: string, input: () => Promise<{ files: File[] }>, check: (p: Awaited<ReturnType<typeof probeBlob>>, files: { name: string; blob: Blob }[]) => string | void, opts?: Record<string, unknown>, probeIt = true): Case =>
  fn(name, input, async (o) => {
    const fs = o.files ?? [];
    if (!fs.length) return "no output file";
    const p = probeIt ? await probeBlob(fs[0].blob, fs[0].name) : ({} as never);
    return check(p, fs);
  }, opts);

const one = async () => ({ files: [await vid()] });

function conversion(from: string, to: string): Case[] {
  const v = to === "webm" ? "vp8" : "h264";
  const a = to === "webm" ? "vorbis" : "aac";
  return [
    out(`${from} to ${to} with picture and sound`, async () => ({ files: [await videoFile(from)] }), (p, fs) => {
      if (!fs[0].name.endsWith("." + to)) return `unexpected output name ${fs[0].name}`;
      if (p.width !== 320 || p.height !== 240) return `unexpected size ${p.width}x${p.height}`;
      if (!p.vcodec?.startsWith(v) || !p.acodec?.startsWith(a)) return `unexpected codecs ${p.vcodec}/${p.acodec}`;
      if (!(p.duration >= 1.3 && p.duration <= 1.85)) return `duration ${p.duration}`;
    }),
    { name: "garbage rejected", input: garbage, error: true },
  ];
}

export const suite: Suite = {
  "video-compressor": [
    out("quality mode -> mp4 h264", one, (p) => (p.vcodec?.startsWith("h264") ? undefined : `codec ${p.vcodec}`), { mode: "quality", crf: "32" }),
    out("target size lands under the limit", one, (_p, fs) => (fs[0].blob.size <= 1_000_000 ? undefined : `${fs[0].blob.size} bytes > 1 MB`), { mode: "size", targetMB: 1 }, false),
    out("caps resolution", one, (p) => (p.height === 120 || p.height <= 120 ? undefined : `height ${p.height}`), { mode: "quality", maxHeight: "120" }),
    err({ files: [] }, undefined, "no file"),
  ],
  "video-converter": [out("to webm", one, (p) => (/vp8/.test(p.vcodec ?? "") ? undefined : `codec ${p.vcodec}`), { format: "webm" }), out("to mp4", one, (p) => (p.vcodec?.startsWith("h264") ? undefined : `codec ${p.vcodec}`), { format: "mp4" })],
  "webm-to-mp4": conversion("webm", "mp4"),
  "mov-to-mp4": conversion("mov", "mp4"),
  "mkv-to-mp4": conversion("mkv", "mp4"),
  "avi-to-mp4": conversion("avi", "mp4"),
  "m4v-to-mp4": conversion("m4v", "mp4"),
  "3gp-to-mp4": conversion("3gp", "mp4"),
  "wmv-to-mp4": conversion("wmv", "mp4"),
  "flv-to-mp4": conversion("flv", "mp4"),
  "mp4-to-webm": conversion("mp4", "webm"),
  "mp4-to-mov": conversion("mp4", "mov"),
  "video-trimmer": [
    out("precise 0.2 -> 1.0", one, (p) => (p.duration > 0.6 && p.duration < 1.0 ? undefined : `duration ${p.duration}`), { start: "0.2", end: "1.0", mode: "precise" }),
    { name: "end before start", input: one, opts: { start: "1", end: "0.5" }, error: true },
  ],
  "video-to-gif": [
    out("gif 160px wide", one, (_p, fs) => (fs[0].name.endsWith(".gif") ? undefined : "not a gif"), { width: 160, fps: 8, duration: 1 }, false),
  ],
  "mute-video": [out("no audio stream", one, (p) => (!p.acodec && p.vcodec ? undefined : `audio ${p.acodec}`))],
  "video-resizer": [out("to 160 wide", one, (p) => (p.width === 160 && p.height === 120 ? undefined : `${p.width}x${p.height}`), { preset: "custom", width: 160, height: 0 })],
  "rotate-video": [out("90\u00b0 swaps dimensions", one, (p) => (p.width === 240 && p.height === 320 ? undefined : `${p.width}x${p.height}`), { rotation: "90" })],
  "video-speed-changer": [out("2x halves duration", one, (p) => (p.duration > 0.55 && p.duration < 0.95 ? undefined : `duration ${p.duration}`), { rate: 2 })],
  "video-to-frames": [out("2 fps -> zip of frames", one, (_p, fs) => (fs[0].name.endsWith(".zip") ? undefined : fs[0].name), { fps: 2 }, false)],
  "video-to-mp3": [out("mp3 out", one, (_p, fs) => (fs[0].name.endsWith(".mp3") ? undefined : fs[0].name), { format: "mp3" }, false)],
  "add-audio-to-video": [out("replaces audio", async () => ({ files: [await vid(), wavFile(1, 8000, 1)] }), (p) => (p.acodec?.startsWith("aac") ? undefined : `audio ${p.acodec}`))],
  "video-merger": [out("two clips ~3 s", async () => ({ files: [await vid(), await vid()] }), (p) => (p.duration > 2.4 && p.duration < 3.6 ? undefined : `duration ${p.duration}`))],
  "crop-video": [out("square crop", one, (p) => (p.width === 240 && p.height === 240 ? undefined : `${p.width}x${p.height}`), { ratio: "1:1" })],
  "reverse-video": [out("same length", one, (p) => (p.duration > 1.2 && p.duration < 1.8 ? undefined : `duration ${p.duration}`))],
  "video-info": [
    fn("reports facts", one, (o) => {
      const s = Object.fromEntries((o.stats ?? []).map((x) => [x.label, x.value]));
      if (s.Resolution !== "320\u00d7240") return `resolution ${s.Resolution}`;
      if (!/vp8/.test(s["Video codec"] ?? "")) return `codec ${s["Video codec"]}`;
    }),
    { name: "garbage rejected", input: garbage, error: true },
  ],
};
