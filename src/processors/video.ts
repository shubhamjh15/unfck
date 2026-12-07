import { ToolError, type EngineModule, type OutFile, type ProcessingContext, type ToolInput } from "@/registry/types";
import { baseName } from "@/runtime/download";
import { probe, runFF } from "@/runtime/ffmpeg";
import { parseTime } from "./media";

/* ============================================================
   Video engine: FFmpeg (WebAssembly) running in a worker.
   ============================================================ */

const one = (i: ToolInput) => {
  const f = i.files?.[0];
  if (!f) throw new ToolError("Choose a video first.");
  return f;
};
const all = (i: ToolInput, min = 1) => {
  const f = i.files ?? [];
  if (f.length < min) throw new ToolError(min === 1 ? "Choose a video first." : `Choose at least ${min} videos.`);
  return f;
};
const blob = (b: Uint8Array, type: string) => new Blob([b as BlobPart], { type });
const MIME: Record<string, string> = { mp4: "video/mp4", webm: "video/webm", mov: "video/quicktime", mkv: "video/x-matroska", gif: "image/gif", mp3: "audio/mpeg", m4a: "audio/mp4", avi: "video/x-msvideo" };
const even = (n: number) => Math.max(2, Math.round(n / 2) * 2);
const MB = (n: number) => `${(n / 1048576).toFixed(2)} MB`;

/** H.264/AAC MP4 that plays everywhere (yuv420p, faststart). */
const h264 = (crf: number, preset = "veryfast", audio: string | null = "128k") => [
  "-c:v", "libx264", "-preset", preset, "-crf", String(crf), "-pix_fmt", "yuv420p", "-movflags", "+faststart",
  ...(audio === null ? ["-an"] : ["-c:a", "aac", "-b:a", audio]),
];
const scaleTo = (maxH: number) => `scale=-2:'min(${maxH},ih)':flags=lanczos`;

function summary(inSize: number, out: Blob, extra: { label: string; value: string }[] = []) {
  const pct = inSize ? Math.round((1 - out.size / inSize) * 100) : 0;
  return [{ label: "Original", value: MB(inSize) }, { label: "Result", value: MB(out.size) }, { label: pct >= 0 ? "Saved" : "Larger by", value: `${Math.abs(pct)}%` }, ...extra];
}

async function convertTo(f: File, to: string, o: Record<string, unknown>, ctx: ProcessingContext) {
  const q = Number(o.crf ?? 23);
  const vf = o.maxHeight && o.maxHeight !== "keep" ? ["-vf", scaleTo(Number(o.maxHeight))] : [];
  const args = (n: string[]) => {
    if (to === "webm") return ["-i", n[0], ...vf, "-c:v", "libvpx", "-deadline", "realtime", "-cpu-used", "8", "-b:v", "0", "-crf", String(Math.min(63, q + 8)), "-c:a", "libvorbis", "-q:a", "4", "out.webm"];
    if (to === "mkv" && o.remux) return ["-i", n[0], "-c", "copy", "out.mkv"];
    if (to === "mov" || to === "mkv" || to === "mp4") return ["-i", n[0], ...vf, ...h264(q), `out.${to}`];
    if (to === "avi") return ["-i", n[0], ...vf, "-c:v", "mpeg4", "-q:v", "4", "-c:a", "libmp3lame", "-q:a", "4", "out.avi"];
    throw new ToolError(`Converting to ${to} isn't supported.`);
  };
  const out = await runFF({ inputs: [f], args, output: `out.${to}`, label: `Converting to ${to.toUpperCase()}` }, ctx);
  return blob(out, MIME[to] ?? "video/mp4");
}

export const processors: EngineModule = {
  async compress(i, o, ctx) {
    const f = one(i);
    const info = await probe(f, ctx);
    const maxH = o.maxHeight && o.maxHeight !== "keep" ? Number(o.maxHeight) : 0;
    const vf = maxH && info.height > maxH ? ["-vf", scaleTo(maxH)] : [];
    const audio = o.audio === "remove" ? null : String(o.audioBitrate ?? "96k");
    let vargs: string[];
    if (o.mode === "size") {
      const target = Number(o.targetMB || 10) * 1_000_000 * 8 * 0.97; // bits: decimal MB (the stricter reading of a platform limit), 3% container overhead
      const ab = audio ? parseInt(audio) * 1000 : 0;
      const vbr = Math.floor(target / Math.max(1, info.duration) - ab);
      if (vbr < 80_000) throw new ToolError(`${o.targetMB} MB is too small for a ${Math.round(info.duration)} s video. Try at least ${Math.ceil(((80_000 + ab) * info.duration) / 8 / 1_000_000)} MB, a lower resolution, or remove the audio.`);
      vargs = ["-c:v", "libx264", "-preset", "veryfast", "-b:v", String(vbr), "-maxrate", String(Math.round(vbr * 1.4)), "-bufsize", String(vbr * 2), "-pix_fmt", "yuv420p", "-movflags", "+faststart", ...(audio ? ["-c:a", "aac", "-b:a", audio] : ["-an"])];
    } else vargs = h264(Number(o.crf ?? 28), "veryfast", audio);
    const out = await runFF({ inputs: [f], args: (n) => ["-i", n[0], ...vf, ...vargs, "out.mp4"], output: "out.mp4", label: "Compressing video" }, ctx);
    let b = blob(out, "video/mp4");
    const limit = o.mode === "size" ? Number(o.targetMB || 10) * 1_000_000 : Infinity;
    let over = false;
    if (b.size > limit) {
      // single-pass bitrate control can overshoot on hard-to-compress footage: retry once, scaled by the measured overshoot
      const k = vargs.indexOf("-b:v");
      const vbr = Math.floor((Number(vargs[k + 1]) * (limit / b.size)) * 0.92);
      if (vbr >= 60_000) {
        vargs[k + 1] = String(vbr);
        vargs[vargs.indexOf("-maxrate") + 1] = String(Math.round(vbr * 1.2));
        vargs[vargs.indexOf("-bufsize") + 1] = String(vbr * 2);
        const again = await runFF({ inputs: [f], args: (n) => ["-i", n[0], ...vf, ...vargs, "out.mp4"], output: "out.mp4", label: "Second pass to fit the size limit" }, ctx);
        b = blob(again, "video/mp4");
      }
      over = b.size > limit;
    }
    return {
      warnings: over ? [`The result is ${(b.size / 1_000_000).toFixed(1)} MB, still above ${o.targetMB} MB. Lower the resolution or remove the audio and try again.`] : undefined,
      files: [{ name: `${baseName(f.name)}-compressed.mp4`, blob: b }],
      stats: summary(f.size, b, [{ label: "Resolution", value: `${maxH && info.height > maxH ? `${even((info.width * maxH) / info.height)}\u00d7${maxH}` : `${info.width}\u00d7${info.height}`}` }]),
      notes: b.size >= f.size ? ["The result isn't smaller: this video was already efficiently compressed. Try a lower quality or resolution."] : undefined,
    };
  },
  async convert(i, o, ctx) {
    const fs = all(i);
    const to = String(ctx.params.to ?? o.format ?? "mp4");
    const files: OutFile[] = [];
    for (const [k, f] of fs.entries()) {
      ctx.progress(k / fs.length, `Converting ${f.name}`);
      files.push({ name: `${baseName(f.name)}.${to}`, blob: await convertTo(f, to, o, ctx) });
    }
    return { files, stats: fs.length === 1 ? summary(fs[0].size, files[0].blob) : [{ label: "Files", value: String(files.length) }] };
  },
  async trim(i, o, ctx) {
    const f = one(i);
    const info = await probe(f, ctx);
    const a = parseTime(o.start, 0);
    const b = parseTime(o.end, info.duration);
    if (info.duration && a >= info.duration) throw new ToolError(`The start is after the end of the video (${info.duration.toFixed(1)} s).`);
    if (b <= a) throw new ToolError("The end time must be after the start time.");
    const ext = (f.name.match(/\.(mp4|mov|webm|mkv|m4v)$/i)?.[1] ?? "mp4").toLowerCase();
    const fast = o.mode === "fast";
    const outExt = fast ? ext : "mp4";
    const out = await runFF(
      {
        inputs: [f],
        args: (n) => (fast ? ["-ss", String(a), "-i", n[0], "-t", String(b - a), "-c", "copy", "-avoid_negative_ts", "make_zero", `out.${outExt}`] : ["-ss", String(a), "-i", n[0], "-t", String(b - a), ...h264(20, "veryfast"), "out.mp4"]),
        output: `out.${outExt}`,
        label: "Trimming",
      },
      ctx,
    );
    const r = blob(out, MIME[outExt] ?? "video/mp4");
    return { files: [{ name: `${baseName(f.name)}-trimmed.${outExt}`, blob: r }], stats: [{ label: "Clip", value: `${(b - a).toFixed(2)} s` }, { label: "Size", value: MB(r.size) }], notes: fast ? ["Fast mode cuts at the nearest keyframe, so the start can be off by up to a couple of seconds. Use Precise for exact cuts."] : undefined };
  },
  async gif(i, o, ctx) {
    const f = one(i);
    const fps = Math.max(1, Math.min(30, Number(o.fps || 12)));
    const w = Math.max(64, Math.min(1280, Number(o.width || 480)));
    const ss = parseTime(o.start, 0);
    const t = o.duration ? Math.max(0.2, Math.min(60, Number(o.duration))) : 0;
    const filt = `fps=${fps},scale=${w}:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=${Number(o.colors || 256)}:stats_mode=diff[p];[b][p]paletteuse=dither=${o.dither === "none" ? "none" : "sierra2_4a"}`;
    const out = await runFF({ inputs: [f], args: (n) => [...(ss ? ["-ss", String(ss)] : []), ...(t ? ["-t", String(t)] : []), "-i", n[0], "-vf", filt, "-loop", o.loop === false ? "-1" : "0", "out.gif"], output: "out.gif", label: "Making GIF" }, ctx);
    const b = blob(out, "image/gif");
    return { files: [{ name: `${baseName(f.name)}.gif`, blob: b }], previews: [b], stats: [{ label: "Size", value: MB(b.size) }, { label: "Width", value: `${w}px` }, { label: "Frame rate", value: `${fps} fps` }] };
  },
  async mute(i, _o, ctx) {
    const f = one(i);
    const ext = (f.name.match(/\.(mp4|mov|webm|mkv|m4v)$/i)?.[1] ?? "mp4").toLowerCase();
    const out = await runFF({ inputs: [f], args: (n) => ["-i", n[0], "-c:v", "copy", "-an", `out.${ext}`], output: `out.${ext}`, label: "Removing audio" }, ctx);
    const b = blob(out, MIME[ext] ?? "video/mp4");
    return { files: [{ name: `${baseName(f.name)}-muted.${ext}`, blob: b }], stats: summary(f.size, b) };
  },
  async resize(i, o, ctx) {
    const f = one(i);
    const info = await probe(f, ctx);
    let w = Number(o.width || 0),
      h = Number(o.height || 0);
    if (o.preset && o.preset !== "custom") h = Number(o.preset);
    if (!w && !h) throw new ToolError("Set a width, a height, or pick a preset.");
    if (!w) w = (info.width * h) / info.height;
    if (!h) h = (info.height * w) / info.width;
    w = even(w);
    h = even(h);
    const vf = o.fit === "pad" ? `scale=${w}:${h}:force_original_aspect_ratio=decrease:flags=lanczos,pad=${w}:${h}:(ow-iw)/2:(oh-ih)/2:color=${String(o.background ?? "#000000").replace("#", "0x")}` : o.fit === "crop" ? `scale=${w}:${h}:force_original_aspect_ratio=increase:flags=lanczos,crop=${w}:${h}` : `scale=${w}:${h}:flags=lanczos`;
    const out = await runFF({ inputs: [f], args: (n) => ["-i", n[0], "-vf", vf, ...h264(21), "out.mp4"], output: "out.mp4", label: "Resizing" }, ctx);
    const b = blob(out, "video/mp4");
    return { files: [{ name: `${baseName(f.name)}-${w}x${h}.mp4`, blob: b }], stats: [{ label: "From", value: `${info.width}\u00d7${info.height}` }, { label: "To", value: `${w}\u00d7${h}` }, { label: "Size", value: MB(b.size) }] };
  },
  async rotate(i, o, ctx) {
    const f = one(i);
    const m: Record<string, string> = { "90": "transpose=1", "180": "transpose=1,transpose=1", "270": "transpose=2", hflip: "hflip", vflip: "vflip" };
    const vf = m[String(o.rotation ?? "90")];
    if (!vf) throw new ToolError("Pick a rotation.");
    const out = await runFF({ inputs: [f], args: (n) => ["-i", n[0], "-vf", vf, "-metadata:s:v", "rotate=0", ...h264(20), "out.mp4"], output: "out.mp4", label: "Rotating" }, ctx);
    const b = blob(out, "video/mp4");
    return { files: [{ name: `${baseName(f.name)}-rotated.mp4`, blob: b }], stats: [{ label: "Size", value: MB(b.size) }] };
  },
  async speed(i, o, ctx) {
    const f = one(i);
    const r = Number(o.rate || 2);
    if (r < 0.25 || r > 8) throw new ToolError("Choose a speed between 0.25\u00d7 and 8\u00d7.");
    const info = await probe(f, ctx);
    // atempo accepts 0.5\u20132 per stage: chain stages for larger factors
    const at: string[] = [];
    let x = r;
    while (x > 2) {
      at.push("atempo=2");
      x /= 2;
    }
    while (x < 0.5) {
      at.push("atempo=0.5");
      x /= 0.5;
    }
    at.push(`atempo=${x.toFixed(4)}`);
    const keepAudio = !!info.acodec && o.audio !== "remove";
    const out = await runFF(
      { inputs: [f], args: (n) => ["-i", n[0], "-filter:v", `setpts=(PTS-STARTPTS)/${r}`, ...(keepAudio ? ["-filter:a", `asetpts=PTS-STARTPTS,${at.join(",")}`] : ["-an"]), ...h264(21, "veryfast", keepAudio ? "128k" : null), "out.mp4"], output: "out.mp4", label: `Changing speed to ${r}\u00d7` },
      ctx,
    );
    const b = blob(out, "video/mp4");
    return { files: [{ name: `${baseName(f.name)}-${r}x.mp4`, blob: b }], stats: [{ label: "New length", value: `${(info.duration / r).toFixed(1)} s` }, { label: "Size", value: MB(b.size) }] };
  },
  async frames(i, o, ctx) {
    const f = one(i);
    const fps = Number(o.fps || 1);
    const fmt = o.format === "png" ? "png" : "jpg";
    const files: Record<string, Uint8Array> = {};
    const out = await runFF(
      {
        inputs: [f],
        args: (n) => ["-i", n[0], "-vf", `fps=${fps}${o.width ? `,scale=${Number(o.width)}:-2` : ""}`, ...(fmt === "jpg" ? ["-q:v", "3"] : []), `frame_%04d.${fmt}`],
        output: `frame_0001.${fmt}`,
        label: "Extracting frames",
        // collect every numbered frame from the in-memory FS
        collect: async (ff) => {
          const names = ((await ff.listDir("/")) as { name: string }[]).map((e) => e.name).filter((n) => n.startsWith("frame_") && n.endsWith(fmt)).sort();
          for (const n of names) files[n] = (await ff.readFile(n)) as Uint8Array;
        },
      },
      ctx,
    );
    const list = Object.keys(files).sort();
    if (list.length === 1) return { files: [{ name: `${baseName(f.name)}-frame.${fmt}`, blob: blob(out, `image/${fmt === "jpg" ? "jpeg" : "png"}`) }] };
    const { zipSync } = await import("fflate");
    const z = zipSync(files, { level: 0 });
    return { files: [{ name: `${baseName(f.name)}-frames.zip`, blob: blob(z, "application/zip") }], stats: [{ label: "Frames", value: String(list.length) }], previews: [blob(files[list[0]], `image/${fmt === "jpg" ? "jpeg" : "png"}`)] };
  },
  async extractAudio(i, o, ctx) {
    const f = one(i);
    const to = String(o.format ?? "mp3");
    const args = (n: string[]) => (to === "m4a" ? ["-i", n[0], "-vn", "-c:a", "aac", "-b:a", "192k", "out.m4a"] : ["-i", n[0], "-vn", "-c:a", "libmp3lame", "-b:a", `${o.bitrate ?? 192}k`, "out.mp3"]);
    const out = await runFF({ inputs: [f], args, output: `out.${to}`, label: "Extracting audio" }, ctx);
    const b = blob(out, MIME[to]);
    return { files: [{ name: `${baseName(f.name)}.${to}`, blob: b }], stats: [{ label: "Size", value: MB(b.size) }] };
  },
  async replaceAudio(i, o, ctx) {
    const fs = all(i, 2);
    const video = fs.find((f) => /^video\//.test(f.type) || /\.(mp4|mov|webm|mkv|m4v)$/i.test(f.name)) ?? fs[0];
    const audio = fs.find((f) => f !== video)!;
    // MP4 can carry H.264 as-is; other codecs (VP8/VP9 from WebM\u2026) are re-encoded
    const vinfo = await probe(video, ctx);
    const copyVideo = /^(h264|hevc|h265)/i.test(vinfo.vcodec ?? "");
    const out = await runFF(
      {
        inputs: [video, audio],
        args: (n) => ["-i", n[0], "-i", n[1], "-map", "0:v:0", "-map", "1:a:0", ...(copyVideo ? ["-c:v", "copy"] : ["-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p"]), "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", ...(o.shortest !== false ? ["-shortest"] : []), "out.mp4"],
        output: "out.mp4",
        label: "Adding audio",
      },
      ctx,
    );
    const b = blob(out, "video/mp4");
    return { files: [{ name: `${baseName(video.name)}-with-audio.mp4`, blob: b }], stats: [{ label: "Size", value: MB(b.size) }] };
  },
  async merge(i, o, ctx) {
    const fs = all(i, 2);
    const first = await probe(fs[0], ctx);
    const W = even(first.width || 1280),
      H = even(first.height || 720);
    const hasAudio: boolean[] = [];
    for (const f of fs) hasAudio.push(!!(await probe(f, ctx)).acodec);
    const parts = fs.map((_, k) => `[${k}:v]scale=${W}:${H}:force_original_aspect_ratio=decrease,pad=${W}:${H}:(ow-iw)/2:(oh-ih)/2,setsar=1,fps=30[v${k}]`);
    // videos without sound get a silent track so concat lines up
    const aparts = fs.map((_, k) => (hasAudio[k] ? `[${k}:a]aresample=44100,aformat=channel_layouts=stereo[a${k}]` : `anullsrc=r=44100:cl=stereo,atrim=0:0.01[a${k}]`));
    const anySound = hasAudio.some(Boolean);
    const filter = [...parts, ...(anySound ? aparts : []), `${fs.map((_, k) => `[v${k}]${anySound ? `[a${k}]` : ""}`).join("")}concat=n=${fs.length}:v=1:a=${anySound ? 1 : 0}[v]${anySound ? "[a]" : ""}`].join(";");
    const out = await runFF(
      {
        inputs: fs,
        args: (n) => [...n.flatMap((x) => ["-i", x]), "-filter_complex", filter, "-map", "[v]", ...(anySound ? ["-map", "[a]"] : []), ...h264(Number(o.crf ?? 22), "veryfast", anySound ? "160k" : null), "out.mp4"],
        output: "out.mp4",
        label: `Joining ${fs.length} videos`,
      },
      ctx,
    );
    const b = blob(out, "video/mp4");
    return { files: [{ name: `merged-${fs.length}-videos.mp4`, blob: b }], stats: [{ label: "Videos", value: String(fs.length) }, { label: "Resolution", value: `${W}\u00d7${H}` }, { label: "Size", value: MB(b.size) }] };
  },
  async crop(i, o, ctx) {
    const f = one(i);
    const info = await probe(f, ctx);
    const R: Record<string, number> = { "1:1": 1, "9:16": 9 / 16, "16:9": 16 / 9, "4:5": 4 / 5, "4:3": 4 / 3, "21:9": 21 / 9 };
    const r = R[String(o.ratio ?? "1:1")];
    let w = info.width,
      h = info.height;
    if (w / h > r) w = h * r;
    else h = w / r;
    w = even(Math.floor(w));
    h = even(Math.floor(h));
    const out = await runFF({ inputs: [f], args: (n) => ["-i", n[0], "-vf", `crop=${w}:${h}:(iw-${w})/2:(ih-${h})/2`, ...h264(20), "out.mp4"], output: "out.mp4", label: "Cropping" }, ctx);
    const b = blob(out, "video/mp4");
    return { files: [{ name: `${baseName(f.name)}-${String(o.ratio).replace(":", "x")}.mp4`, blob: b }], stats: [{ label: "From", value: `${info.width}\u00d7${info.height}` }, { label: "To", value: `${w}\u00d7${h}` }] };
  },
  async reverse(i, o, ctx) {
    const f = one(i);
    const info = await probe(f, ctx);
    if (info.duration > 60) throw new ToolError("Reversing keeps every frame in memory, so it's limited to 60 seconds. Trim the video first.");
    const keepAudio = !!info.acodec && o.audio !== "remove";
    const out = await runFF({ inputs: [f], args: (n) => ["-i", n[0], "-vf", "reverse", ...(keepAudio ? ["-af", "areverse"] : ["-an"]), ...h264(21, "veryfast", keepAudio ? "128k" : null), "out.mp4"], output: "out.mp4", label: "Reversing" }, ctx);
    const b = blob(out, "video/mp4");
    return { files: [{ name: `${baseName(f.name)}-reversed.mp4`, blob: b }], stats: [{ label: "Size", value: MB(b.size) }] };
  },
  async info(i, _o, ctx) {
    const f = one(i);
    const p = await probe(f, ctx);
    return {
      stats: [
        { label: "Duration", value: `${Math.floor(p.duration / 60)}:${(p.duration % 60).toFixed(2).padStart(5, "0")}` },
        { label: "Resolution", value: p.width ? `${p.width}\u00d7${p.height}` : "\u2013" },
        { label: "Frame rate", value: p.fps ? `${p.fps} fps` : "\u2013" },
        { label: "Video codec", value: p.vcodec ?? "none" },
        { label: "Audio codec", value: p.acodec ?? "none" },
        { label: "Audio", value: p.sampleRate ? `${p.sampleRate} Hz, ${p.channels}` : "\u2013" },
        { label: "Bitrate", value: p.bitrate ? `${p.bitrate} kb/s` : "\u2013" },
        { label: "Rotation", value: p.rotation ? `${p.rotation}\u00b0` : "none" },
        { label: "File size", value: MB(f.size) },
      ],
    };
  },
};
