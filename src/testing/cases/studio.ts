/**
 * Cases for the studio tools as functions (src/processors/studio.ts, interfaces in
 * registry/sdk-adapters.ts). On the site these tools are interactive and covered by the studio e2e
 * suite; these cases run through the unfck-tools package (packages/sdk/test/e2e.mjs).
 */
import type { ToolOutput } from "@/registry/types";
import { imageSize, isPdf, isPng, jpgFile, pdfFile, pdfPageCount, pixelAt, pngFile, wavFile } from "../fixtures";
import { err, fn, type Case, type Suite } from "../types";

/** input the tool must refuse with a clear error */
const bad = (name: string, input: Case["input"], opts?: Record<string, unknown>): Case => ({ name, input, opts, error: true });

/** a PNG of one flat colour */
async function solidPng(w: number, h: number, color: string, name: string) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const x = c.getContext("2d")!;
  x.fillStyle = color;
  x.fillRect(0, 0, w, h);
  const b: Blob = await new Promise((r) => c.toBlob((bl) => r(bl!), "image/png"));
  return new File([b], name, { type: "image/png" });
}
const file0 = (o: ToolOutput) => o.files?.[0]?.blob;
const stat = (o: ToolOutput, label: string) => o.stats?.find((s) => s.label === label)?.value;

/** WAV header: duration in seconds and sample rate */
async function wavInfo(b: Blob) {
  const v = new DataView(await b.arrayBuffer());
  const tag = (o: number) => String.fromCharCode(v.getUint8(o), v.getUint8(o + 1), v.getUint8(o + 2), v.getUint8(o + 3));
  if (tag(0) !== "RIFF" || tag(8) !== "WAVE") return null;
  const ch = v.getUint16(22, true),
    sr = v.getUint32(24, true),
    bits = v.getUint16(34, true);
  let o = 12;
  while (o + 8 <= v.byteLength) {
    const size = v.getUint32(o + 4, true);
    if (tag(o) === "data") return { secs: size / (sr * ch * (bits / 8)), sr, ch };
    o += 8 + size + (size % 2);
  }
  return null;
}
const near = (a: number, b: number, tol: number) => Math.abs(a - b) <= tol;

const INVOICE = JSON.stringify({ number: "INV-0042", currency: "USD", from: { name: "Studio Ltd", address: "1 Main St" }, to: { name: "Client Co", address: "9 Side Rd" }, items: [{ desc: "Design", qty: 2, price: 100 }, { desc: "Build", qty: 1, price: 150 }] });

export const STUDIO_SUITE: Suite = {
  "code-to-image": [
    fn("gradient background png", { text: "const a = 1;\nconsole.log(a);" }, async (o) => {
      const b = file0(o)!;
      if (!(await isPng(b))) return "not a png";
      const [w, h] = await imageSize(b);
      const [, , , a] = await pixelAt(b, 2, 2);
      return w > 300 && h > 150 && a === 255 ? undefined : `${w}x${h}, corner alpha ${a}`;
    }, { scale: "1" }),
    fn("transparent without a background", { text: "x = 1" }, async (o) => {
      const [, , , a] = await pixelAt(file0(o)!, 0, 0);
      return a === 0 ? undefined : `corner alpha ${a}`;
    }, { scale: "1", background: "none", shadow: false }),
    fn("2x scale doubles the size", { text: "print('hi')" }, async (o) => {
      const [w] = await imageSize(file0(o)!);
      return w > 600 ? undefined : `width ${w}`;
    }, { scale: "2", language: "python" }),
    err("   "),
  ],
  "screenshot-studio": [
    fn("framed and padded", async () => ({ files: [await pngFile(400, 300)] }), async (o) => {
      const [w, h] = await imageSize(file0(o)!);
      return w > 400 && h > 300 ? undefined : `${w}x${h}`;
    }, { scale: "1" }),
    fn("social size preset", async () => ({ files: [await pngFile(400, 300)] }), async (o) => {
      const [w, h] = await imageSize(file0(o)!);
      return w === 1200 && h === 630 ? undefined : `${w}x${h}`;
    }, { scale: "1", size: "og", background: "gradient", preset: 3 }),
  ],
  "photo-editor": [
    fn("rotate 90", async () => ({ files: [await pngFile(64, 48)] }), async (o) => {
      const [w, h] = await imageSize(file0(o)!);
      return w === 48 && h === 64 ? undefined : `${w}x${h}`;
    }, { rotate: "90" }),
    fn("crop to the top-left quarter", async () => ({ files: [await pngFile(64, 48)] }), async (o) => {
      const [w, h] = await imageSize(file0(o)!);
      return w === 32 && h === 24 ? undefined : `${w}x${h}`;
    }, { crop: "0,0,50,50" }),
    fn("mono filter removes colour", async () => ({ files: [await pngFile(64, 48)] }), async (o) => {
      const [r, g, b] = await pixelAt(file0(o)!, 8, 8);
      return Math.abs(r - g) < 4 && Math.abs(g - b) < 4 ? undefined : `rgb ${r},${g},${b}`;
    }, { filter: "Mono", format: "png" }),
    bad("bad crop is rejected", async () => ({ files: [await pngFile(64, 48)] }), { crop: "50,50,80,80" }),
  ],
  "meme-generator": [
    fn("classic takes the image's size", async () => ({ files: [await pngFile(800, 600)] }), async (o) => {
      const b = file0(o)!;
      const [w, h] = await imageSize(b);
      return (await isPng(b)) && w === 800 && h === 600 ? undefined : `${w}x${h}`;
    }, { top: "When the tool is free", bottom: "and it works" }),
    fn("caption layout adds a bar", async () => ({ files: [await jpgFile(800, 600)] }), async (o) => {
      const [r, g, b] = await pixelAt(file0(o)!, 4, 4);
      return r > 240 && g > 240 && b > 240 ? undefined : `top-left ${r},${g},${b} (caption bar should be white)`;
    }, { layout: "caption", caption: "Me reading the docs" }),
    bad("grid needs four images", async () => ({ files: [await pngFile(100, 100)] }), { layout: "grid", texts: "a\nb\nc\nd" }),
  ],
  "invoice-generator": [
    fn("one-page PDF with the right total", { text: INVOICE }, async (o) => {
      const b = file0(o)!;
      if (!(await isPdf(b))) return "not a pdf";
      if ((await pdfPageCount(b)) !== 1) return "expected 1 page";
      return stat(o, "Total") === "$350.00" ? undefined : `total ${stat(o, "Total")}`;
    }),
    fn("quote template", { text: INVOICE }, async (o) => (o.files?.[0]?.name === "INV-0042.pdf" ? undefined : o.files?.[0]?.name), { kind: "quote", template: "bold" }),
    err('{"from":{"name":"A"},"items":[]}'),
    err("{not json"),
  ],
  "pdf-organizer": [
    fn("reorder and pick", async () => ({ files: [await pdfFile(3)] }), async (o) => ((await pdfPageCount(file0(o)!)) === 2 ? undefined : "expected 2 pages"), { order: "3,1" }),
    fn("delete a page", async () => ({ files: [await pdfFile(3)] }), async (o) => ((await pdfPageCount(file0(o)!)) === 2 ? undefined : "expected 2 pages"), { remove: "2" }),
    fn("rotate a page", async () => ({ files: [await pdfFile(3)] }), async (o) => {
      const { PDFDocument } = await import("pdf-lib");
      const d = await PDFDocument.load(await file0(o)!.arrayBuffer());
      return d.getPage(0).getRotation().angle === 90 && d.getPage(1).getRotation().angle === 0 ? undefined : `rotations ${d.getPages().map((p) => p.getRotation().angle)}`;
    }, { rotate: "1:90" }),
    fn("joins several PDFs", async () => ({ files: [await pdfFile(2, "a.pdf"), await pdfFile(3, "b.pdf")] }), async (o) => ((await pdfPageCount(file0(o)!)) === 5 ? undefined : "expected 5 pages")),
    bad("a page that doesn't exist is rejected", async () => ({ files: [await pdfFile(3)] }), { order: "9" }),
  ],
  "pdf-editor": [
    fn("places text", async () => ({ files: [await pdfFile(2)] }), async (o) => {
      const b = file0(o)!;
      if (!(await isPdf(b)) || (await pdfPageCount(b)) !== 2) return "bad pdf";
      return stat(o, "Objects placed") === "1" ? undefined : `objects ${stat(o, "Objects placed")}`;
    }, { objects: JSON.stringify([{ page: 1, type: "text", x: 40, y: 40, text: "Approved", size: 18, color: "#b3261e" }]) }),
    bad("unknown object type is rejected", async () => ({ files: [await pdfFile(1)] }), { objects: '[{"page":1,"type":"sparkle"}]' }),
  ],
  "audio-editor": [
    fn("trim to one second", () => ({ files: [wavFile(2, 8000)] }), async (o) => {
      const w = await wavInfo(file0(o)!);
      return w && near(w.secs, 1, 0.02) ? undefined : `duration ${w?.secs}`;
    }, { start: 0.5, end: 1.5 }),
    fn("speed 2x halves the length", () => ({ files: [wavFile(2, 8000)] }), async (o) => {
      const w = await wavInfo(file0(o)!);
      return w && near(w.secs, 1, 0.05) ? undefined : `duration ${w?.secs}`;
    }, { speed: 2 }),
    bad("start after end is rejected", () => ({ files: [wavFile(1, 8000)] }), { start: 0.8, end: 0.2 }),
  ],
  "online-whiteboard": [
    fn("png from shapes", { text: JSON.stringify({ els: [{ k: "rect", x: 0, y: 0, w: 200, h: 100, stroke: "#e11d2a" }, { k: "note", x: 240, y: 0, w: 160, h: 120, text: "Ship it" }] }) }, async (o) => {
      const [w, h] = await imageSize(file0(o)!);
      return w === (400 + 80) * 1 && h === (120 + 80) * 1 ? undefined : `${w}x${h}`;
    }, { scale: "1" }),
    fn("svg export", { text: JSON.stringify({ els: [{ k: "ellipse", x: 0, y: 0, w: 80, h: 40 }] }) }, (o) => (/<ellipse/.test(o.text ?? "") && o.files?.[0]?.name === "whiteboard.svg" ? undefined : "no ellipse in svg"), { format: "svg" }),
    err('{"els":[]}'),
  ],
  "image-compare": [
    fn("identical images", async () => ({ files: [await pngFile(64, 48, "a.png"), await pngFile(64, 48, "b.png")] }), (o) => (stat(o, "Pixels changed") === "0.00%" ? undefined : stat(o, "Pixels changed"))),
    fn("different images", async () => ({ files: [await pngFile(64, 48, "a.png"), await solidPng(64, 48, "#ff0000", "red.png")] }), (o) => {
      // the top-left quarter is already red, so three quarters change
      const v = parseFloat(stat(o, "Pixels changed") ?? "0");
      return v > 70 && v < 80 ? undefined : stat(o, "Pixels changed");
    }),
  ],
  "signature-maker": [
    fn("transparent png cropped to the ink", { text: "Ada Lovelace" }, async (o) => {
      const b = file0(o)!;
      const [w, h] = await imageSize(b);
      const [, , , a] = await pixelAt(b, 0, 0);
      return (await isPng(b)) && w < 1400 && h < 360 && a === 0 ? undefined : `${w}x${h} alpha ${a}`;
    }),
    fn("white background", { text: "A. L." }, async (o) => {
      const [r, g, b, a] = await pixelAt(file0(o)!, 0, 0);
      return r === 255 && g === 255 && b === 255 && a === 255 ? undefined : `${r},${g},${b},${a}`;
    }, { background: "white" }),
    err(""),
  ],
  "color-studio": [
    fn("formats and contrast", { text: "#e11d2a" }, (o) => (o.text === "#e11d2a" && stat(o, "Contrast vs background") && o.table?.rows.some((r) => r[0] === "Scale") ? undefined : JSON.stringify(o.stats))),
    fn("fails AA and suggests a fix", { text: "#333333" }, (o) => (stat(o, "WCAG AA body text") === "Fail" && stat(o, "Nearest AA colour") ? undefined : JSON.stringify(o.stats)), { background: "#222222" }),
    fn("names work", { text: "tomato" }, (o) => (o.text === "#ff6347" ? undefined : o.text)),
    err("notacolour"),
  ],
  "tone-generator": [
    fn("one second of 440 Hz", {}, async (o) => {
      const w = await wavInfo(file0(o)!);
      return w && near(w.secs, 1, 0.001) && w.sr === 44100 && w.ch === 2 ? undefined : JSON.stringify(w);
    }, { duration: 1 }),
    fn("pink noise at 48 kHz", {}, async (o) => {
      const w = await wavInfo(file0(o)!);
      return w && w.sr === 48000 && near(w.secs, 0.5, 0.001) ? undefined : JSON.stringify(w);
    }, { wave: "pink", duration: 0.5, sampleRate: "48000" }),
    fn("mp3 output", {}, async (o) => {
      const h = new Uint8Array(await file0(o)!.slice(0, 3).arrayBuffer());
      return (h[0] === 0x49 && h[1] === 0x44 && h[2] === 0x33) || (h[0] === 0xff && (h[1] & 0xe0) === 0xe0) ? undefined : "not an mp3";
    }, { duration: 0.5, format: "mp3" }),
    bad("a zero length is rejected", {}, { duration: 0 }),
  ],
  metronome: [
    fn("2 bars of 4 at 120 BPM", {}, async (o) => {
      const w = await wavInfo(file0(o)!);
      return w && near(w.secs, 4.1, 0.01) && stat(o, "Clicks") === "8" ? undefined : `${w?.secs}s, ${stat(o, "Clicks")} clicks`;
    }, { bpm: 120, beats: 4, bars: 2 }),
    fn("triplets triple the clicks", {}, (o) => (stat(o, "Clicks") === "24" ? undefined : stat(o, "Clicks")), { bpm: 90, beats: 4, bars: 2, subdivision: "3", sound: "wood" }),
  ],
};
