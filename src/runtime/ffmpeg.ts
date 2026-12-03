/**
 * FFmpeg (WebAssembly) runner. The engine (~31 MB, single-threaded build) is
 * fetched once from jsDelivr and cached by the browser; user files are never
 * sent anywhere: they're written into FFmpeg's in-memory file system.
 */
import type { FFmpeg } from "@ffmpeg/ffmpeg";
import { ToolError, type ProcessingContext } from "@/registry/types";

export const FF_CORE = "https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/esm";
export const FF_SIZE_MB = 31;

let onProg: ((p: number) => void) | null = null;
let log: string[] = [];
let urls: Promise<{ coreURL: string; wasmURL: string }> | null = null;
let FFmpegClass: Promise<typeof import("@ffmpeg/ffmpeg").FFmpeg> | null = null;
const live = new Set<FFmpeg>();

async function blobURL(url: string, type: string, onBytes?: (n: number) => void) {
  const res = await fetch(url);
  if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);
  const reader = res.body.getReader();
  const parts: Uint8Array[] = [];
  let n = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value);
    n += value.length;
    onBytes?.(n);
  }
  return URL.createObjectURL(new Blob(parts as BlobPart[], { type }));
}

/** Download the engine once per page (then the browser cache serves it). */
function engine(ctx?: ProcessingContext) {
  urls ??= (async () => {
    ctx?.progress(0, `Downloading the video engine (${FF_SIZE_MB} MB, first time only)`);
    const coreURL = await blobURL(`${FF_CORE}/ffmpeg-core.js`, "text/javascript");
    // content-length is the compressed size, so measure against the known engine size
    const wasmURL = await blobURL(`${FF_CORE}/ffmpeg-core.wasm`, "application/wasm", (n) => ctx?.progress(Math.min(0.99, n / (FF_SIZE_MB * 1048576)), `Downloading the video engine (${(n / 1048576).toFixed(0)} of ~${FF_SIZE_MB} MB, first time only)`));
    return { coreURL, wasmURL };
  })().catch((e) => {
    urls = null;
    throw new ToolError(`The video engine couldn't be downloaded (${(e as Error).message || "network error"}). Check your connection and try again; after the first download it works offline.`);
  });
  return urls;
}

/**
 * A fresh FFmpeg instance per job. WebAssembly memory only grows, so reusing one
 * instance across many videos eventually runs out; a new instance (from the
 * cached engine) starts clean and is terminated when the job ends.
 */
export async function ffmpeg(ctx?: ProcessingContext): Promise<FFmpeg> {
  const { coreURL, wasmURL } = await engine(ctx);
  FFmpegClass ??= (async () => {
    // served from /vendor so its worker (new URL("./worker.js", import.meta.url)) resolves natively
    const url = new URL("/vendor/ffmpeg/index.js", location.href).href;
    return ((await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ url)) as typeof import("@ffmpeg/ffmpeg")).FFmpeg;
  })();
  const ff = new (await FFmpegClass)();
  ff.on("progress", ({ progress }) => onProg?.(Math.max(0, Math.min(1, progress))));
  ff.on("log", ({ message }) => {
    log.push(message);
    if (log.length > 400) log.shift();
  });
  await ff.load({ coreURL, wasmURL });
  live.add(ff);
  return ff;
}

function done(ff: FFmpeg) {
  live.delete(ff);
  try {
    ff.terminate();
  } catch {
    /* already gone */
  }
}

/** Stop every running job (e.g. on cancel). */
export function killFFmpeg() {
  for (const ff of [...live]) done(ff);
}

export interface FFJob {
  inputs: File[];
  /** build args; receives the in-FS names of the inputs */
  args: (names: string[]) => string[];
  output: string;
  label?: string;
  extraFiles?: Record<string, Uint8Array>;
  /** read extra outputs (e.g. numbered frames) before the instance is discarded */
  collect?: (ff: FFmpeg) => Promise<void>;
}

/** Write inputs, run, read the output, discard the instance. Maps failures to readable messages. */
export async function runFF(job: FFJob, ctx: ProcessingContext): Promise<Uint8Array> {
  const ff = await ffmpeg(ctx);
  const names = job.inputs.map((f, i) => `in${i}${(f.name.match(/\.[a-z0-9]{1,5}$/i)?.[0] ?? "").toLowerCase()}`);
  const abort = () => done(ff);
  ctx.signal.addEventListener("abort", abort);
  log = [];
  try {
    for (const [i, f] of job.inputs.entries()) await ff.writeFile(names[i], new Uint8Array(await f.arrayBuffer()));
    for (const [n, d] of Object.entries(job.extraFiles ?? {})) await ff.writeFile(n, d);
    onProg = (p) => ctx.progress(p, job.label ?? "Processing video");
    ctx.progress(0, job.label ?? "Processing video");
    const code = await ff.exec(["-hide_banner", "-y", ...job.args(names)]);
    if (ctx.signal.aborted) throw new DOMException("Cancelled", "AbortError");
    let out: Uint8Array;
    try {
      out = (await ff.readFile(job.output)) as Uint8Array;
    } catch {
      out = new Uint8Array();
    }
    if (code !== 0 || !out.length) throw new ToolError(explain(log));
    await job.collect?.(ff);
    return out;
  } catch (e) {
    if (ctx.signal.aborted) throw new DOMException("Cancelled", "AbortError");
    if (e instanceof ToolError) throw e;
    const m = String((e as Error)?.message ?? e);
    throw new ToolError(/memory|OOM|RangeError/i.test(m) ? "The video is too large for your browser's memory. Try a shorter clip or a lower resolution." : explain(log));
  } finally {
    onProg = null;
    ctx.signal.removeEventListener("abort", abort);
    done(ff);
  }
}

/** Turn FFmpeg's log tail into a sentence a person can act on. */
export function explain(lines: string[]) {
  const t = lines.join("\n");
  if (/Invalid data found when processing input|moov atom not found/i.test(t)) return "This file isn't a readable video (it may be incomplete or corrupted).";
  if (/does not contain any stream|Output file .* does not contain any stream|matches no streams/i.test(t)) return "The file has no stream of the needed kind (for example no audio track to extract).";
  if (/Unknown encoder|Encoder .* not found/i.test(t)) return "That output format isn't available in the in-browser engine. Try MP4.";
  if (/Cannot allocate memory|out of memory|OOM/i.test(t)) return "The video is too large for your browser's memory. Try a shorter clip or a lower resolution.";
  if (/height not divisible by 2|width not divisible by 2/i.test(t)) return "The size must use even numbers of pixels for this format.";
  const err = [...lines].reverse().find((l) => /error|invalid|failed|unable/i.test(l));
  return `The video engine couldn't process this file${err ? `: ${err.trim().slice(0, 160)}` : "."}`;
}

/** Video facts parsed from FFmpeg's stderr (fast: no decoding). */
export async function probe(file: File, ctx: ProcessingContext) {
  const ff = await ffmpeg(ctx);
  const name = `probe${(file.name.match(/\.[a-z0-9]{1,5}$/i)?.[0] ?? "").toLowerCase()}`;
  log = [];
  await ff.writeFile(name, new Uint8Array(await file.arrayBuffer()));
  try {
    await ff.exec(["-hide_banner", "-i", name]);
  } catch {
    /* exits non-zero without an output: expected */
  }
  let t = log.join("\n");
  // streams written by MediaRecorder have no duration in the header:
  // decode to a null sink and read the last timestamp
  if (/Duration: N\/A/.test(t)) {
    const head = t;
    log = [];
    try {
      await ff.exec(["-hide_banner", "-i", name, "-map", "0:v:0?", "-map", "0:a:0?", "-f", "null", "-"]);
    } catch {
      /* ignore */
    }
    const times = [...log.join("\n").matchAll(/time=(\d+):(\d+):(\d+(?:\.\d+)?)/g)];
    const last = times[times.length - 1];
    t = last ? head.replace("Duration: N/A", `Duration: ${last[1]}:${last[2]}:${last[3]}`) : head;
    log = head.split("\n");
  }
  done(ff);
  const d = /Duration: (\d+):(\d+):(\d+(?:\.\d+)?)/.exec(t);
  const v = /Stream #\S+.*Video: ([^,\n]+).*?, (\d{2,5})x(\d{2,5})[^\n]*?(?:, ([\d.]+) fps)?/.exec(t);
  const a = /Stream #\S+.*Audio: ([^,\n]+), (\d+) Hz, ([^,\n]+)/.exec(t);
  const br = /bitrate: (\d+) kb\/s/.exec(t);
  const rot = /rotate\s*:\s*(-?\d+)|displaymatrix: rotation of (-?[\d.]+)/.exec(t);
  if (!d && !v) throw new ToolError(explain(log));
  return {
    duration: d ? +d[1] * 3600 + +d[2] * 60 + +d[3] : 0,
    vcodec: v?.[1].trim() ?? null,
    width: v ? +v[2] : 0,
    height: v ? +v[3] : 0,
    fps: v?.[4] ? +v[4] : null,
    acodec: a?.[1].trim() ?? null,
    sampleRate: a ? +a[2] : null,
    channels: a?.[3].trim() ?? null,
    bitrate: br ? +br[1] : null,
    rotation: rot ? Number(rot[1] ?? rot[2]) : 0,
  };
}
