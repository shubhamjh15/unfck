// Optional rebuild: node scripts/sample-video.mjs (requires native FFmpeg).
// A synthetic counter, moving marker and quiet 440 Hz test signal. No user
// media, external assets, permissions, foreground canvas or playback needed.
import { spawnSync } from "node:child_process";
import { mkdirSync, statSync } from "node:fs";

const dir = "public/samples/v1";
mkdirSync(dir, { recursive: true });
const width = 320, height = 240, count = 45;
const video = Buffer.alloc(width * height * 3 * count);
const ink = [19, 28, 51], paper = [251, 250, 245];
const accents = [[255, 143, 90], [100, 226, 205], [183, 160, 255]];
const digits = ["111101101101111","010110010010111","111001111100111","111001111001111","101101111001001",
  "111100111001111","111100111101111","111001001001001","111101111101111","111101111001111"];
for (let f = 0; f < count; f++) {
  const stage = Math.floor(f / 15);
  const color = accents[stage];
  const rect = (x,y,w,h,rgb) => {
    for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) {
      const k = ((f * height + j) * width + i) * 3;
      for (let a = 0; a < 3; a++) video[k+a] = rgb[a];
    }
  };
  rect(0,0,width,height,ink);
  for (let i = 0; i < 3; i++) rect(20 + i * 96, 20, 88, 8, i <= stage ? accents[i] : [51, 63, 86]);
  for (let i = 0; i < 2; i++) {
    const d = digits[String(f+1).padStart(2,"0")[i]];
    for (let j = 0; j < 15; j++) if (d[j] === "1")
      rect(90 + i * 80 + j % 3 * 20, 62 + Math.floor(j / 3) * 20, 20, 20, paper);
  }
  rect(20, 202, 280, 4, [94, 103, 127]);
  rect(20 + f * 6, 196, 16, 16, color);
}

const formats = {
  webm: ["libvpx","libopus","webm"], mp4: ["libx264","aac","mp4"], mov: ["libx264","aac","mov"],
  mkv: ["libx264","aac","matroska"], avi: ["mpeg4","libmp3lame","avi"], m4v: ["libx264","aac","ipod"],
  "3gp": ["libx264","aac","3gp"], wmv: ["wmv2","wmav2","asf"], flv: ["flv","libmp3lame","flv"],
};
for (const [ext,[v,a,container]] of Object.entries(formats)) {
  const path = `${dir}/counter.${ext}`;
  const input = ["-f","rawvideo","-pix_fmt","rgb24","-video_size",`${width}x${height}`,"-framerate","30","-i","pipe:0"];
  const flags = v === "libx264" ? ["-crf","21","-bf","0"] : v === "libvpx" ? ["-b:v","180k","-crf","20"] : ["-b:v","220k"];
  const result = spawnSync("ffmpeg", ["-loglevel","error","-y", ...input,
    "-f","lavfi","-i","sine=frequency=440:sample_rate=48000:duration=1.5",
    "-af","volume=0.12","-pix_fmt","yuv420p","-threads","1","-c:v",v,...flags,
    "-g","15","-c:a",a,"-b:a",a === "wmav2" ? "64k" : "48k","-f",container,path], {input:video, windowsHide:true});
  if (result.status !== 0) throw result.error ?? Error(result.stderr.toString());
  console.log(path, statSync(path).size);
}
