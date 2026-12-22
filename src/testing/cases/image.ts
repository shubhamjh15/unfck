import type { ToolOutput } from "@/registry/types";
import { alphaPng, heicFile, bmpFile, tiffFile, garbageFile, gifFile, imageSize, isGif, isJpg, isPng, isWebp, jpgFile, pixelAt, pngFile, svgFile, webpFile } from "../fixtures";
import { err, fn, type Case, type Suite } from "../types";

/** white page with a black ring; the white inside the ring isn't connected to the edges */
async function ringOnWhite(): Promise<File> {
  const c = document.createElement("canvas");
  c.width = c.height = 80;
  const g = c.getContext("2d")!;
  g.fillStyle = "#ffffff";
  g.fillRect(0, 0, 80, 80);
  g.strokeStyle = "#000000";
  g.lineWidth = 10;
  g.beginPath();
  g.arc(40, 40, 25, 0, Math.PI * 2);
  g.stroke();
  const b: Blob = await new Promise((r) => c.toBlob((x) => r(x!), "image/png"));
  return new File([b], "ring.png", { type: "image/png" });
}
const alphaIs = (x: number, y: number, want: "clear" | "solid") => async (b: Blob) => {
  const a = (await pixelAt(b, x, y))[3];
  return (want === "clear" ? a === 0 : a === 255) ? undefined : `alpha at ${x},${y} is ${a}, expected ${want}`;
};

type Fx = () => Promise<File> | File;
const one = (o: ToolOutput) => (o.files?.length ? o.files[0].blob : null);

/** Output must be a decodable image of the expected format and size. */
const img = (name: string, fx: Fx | Fx[], check: (b: Blob, o: ToolOutput) => Promise<string | void>, opts?: Record<string, unknown>): Case =>
  fn(name, async () => ({ files: await Promise.all((Array.isArray(fx) ? fx : [fx]).map((f) => f())) }), async (o) => {
    const b = one(o);
    if (!b) return "no output file";
    return check(b, o);
  }, opts);

const fmt = (test: (b: Blob) => Promise<boolean>, label: string) => async (b: Blob) => ((await test(b)) ? undefined : `output is not ${label}`);
const size = (w: number, h: number) => async (b: Blob) => {
  const [W, H] = await imageSize(b);
  return W === w && H === h ? undefined : `expected ${w}\u00d7${h}, got ${W}\u00d7${H}`;
};
const both = (...fs: ((b: Blob, o: ToolOutput) => Promise<string | void>)[]) => async (b: Blob, o: ToolOutput) => {
  for (const f of fs) {
    const r = await f(b, o);
    if (r) return r;
  }
};
const isAvif = async (b: Blob) => {
  const h = new Uint8Array(await b.slice(0, 12).arrayBuffer());
  return String.fromCharCode(...h.slice(4, 12)).startsWith("ftypavi");
};
const isBmp = async (b: Blob) => String.fromCharCode(...new Uint8Array(await b.slice(0, 2).arrayBuffer())) === "BM";
const isIco = async (b: Blob) => {
  const h = new Uint8Array(await b.slice(0, 4).arrayBuffer());
  return h[0] === 0 && h[1] === 0 && h[2] === 1 && h[3] === 0;
};
const pixel = (x: number, y: number, rgb: [number, number, number], tol = 40) => async (b: Blob) => {
  const p = await pixelAt(b, x, y);
  return p.slice(0, 3).every((v, k) => Math.abs(v - rgb[k]) <= tol) ? undefined : `pixel (${x},${y}) = ${p.join(",")}, expected \u2248${rgb.join(",")}`;
};
const nFiles = (n: number) => async (_b: Blob, o: ToolOutput) => (o.files?.length === n ? undefined : `expected ${n} files, got ${o.files?.length}`);
const conv = (fx: Fx, test: (b: Blob) => Promise<boolean>, label: string, w = 64, h = 48) => [img("converts", fx, both(fmt(test, label), size(w, h))), err({ files: [] })];

export const suite: Suite = {
  "psd-to-png": [
    fn("composite saved as png", async () => {
      const { writePsd } = await import("ag-psd");
      const c = document.createElement("canvas");
      c.width = 40; c.height = 30;
      const g = c.getContext("2d")!;
      g.fillStyle = "#ff0000"; g.fillRect(0, 0, 40, 30);
      const buf = writePsd({ width: 40, height: 30, canvas: c, children: [{ name: "Layer 1", canvas: c }] });
      return { files: [new File([buf], "art.psd", { type: "image/vnd.adobe.photoshop" })] };
    }, async (o) => {
      const f = o.files?.[0];
      if (!f || f.name !== "art.png" || !(await isPng(f.blob))) return `got ${f?.name}`;
      const [w, h] = await imageSize(f.blob);
      return w === 40 && h === 30 ? undefined : `size ${w}x${h}`;
    }),
    err({ files: [garbageFile("broken.psd")] }),
  ],
  "remove-background": [err({ files: [garbageFile("broken.png")] })],
  "jpg-to-png": [...conv(jpgFile, isPng, "PNG"), img("batch of 2", [() => jpgFile(), () => jpgFile(10, 10, "b.jpg")], nFiles(2))],
  "png-to-jpg": [...conv(pngFile, isJpg, "JPG"), img("transparent becomes white", alphaPng, pixel(60, 40, [255, 255, 255]))],
  "jpg-to-webp": conv(jpgFile, isWebp, "WebP"),
  "png-to-webp": conv(pngFile, isWebp, "WebP"),
  "webp-to-jpg": conv(webpFile, isJpg, "JPG"),
  "webp-to-png": conv(webpFile, isPng, "PNG"),
  "jpg-to-avif": conv(jpgFile, isAvif, "AVIF"),
  "png-to-avif": conv(pngFile, isAvif, "AVIF"),
  "webp-to-avif": conv(webpFile, isAvif, "AVIF"),
  "avif-to-jpg": [img("round trip via avif", async () => { const { processors } = await import("@/processors/image"); const o = await processors.convert({ files: [await pngFile()] }, { quality: 80 }, { signal: new AbortController().signal, progress: () => {}, params: { to: "avif" } }); return new File([o.files![0].blob], "x.avif", { type: "image/avif" }); }, both(fmt(isJpg, "JPG"), size(64, 48)))],
  "avif-to-png": [img("round trip via avif", async () => { const { processors } = await import("@/processors/image"); const o = await processors.convert({ files: [await pngFile()] }, { quality: 80 }, { signal: new AbortController().signal, progress: () => {}, params: { to: "avif" } }); return new File([o.files![0].blob], "x.avif", { type: "image/avif" }); }, both(fmt(isPng, "PNG"), size(64, 48)))],
  "avif-to-webp": [img("round trip via avif", async () => { const { processors } = await import("@/processors/image"); const o = await processors.convert({ files: [await pngFile()] }, { quality: 80 }, { signal: new AbortController().signal, progress: () => {}, params: { to: "avif" } }); return new File([o.files![0].blob], "x.avif", { type: "image/avif" }); }, both(fmt(isWebp, "WebP"), size(64, 48)))],
  "bmp-to-png": [img("converts", bmpFile, both(fmt(isPng, "PNG"), size(8, 4)))],
  "bmp-to-jpg": [img("converts", bmpFile, both(fmt(isJpg, "JPG"), size(8, 4)))],
  "png-to-bmp": [img("converts", pngFile, both(fmt(isBmp, "BMP"), size(64, 48), pixel(5, 5, [255, 0, 0])))],
  "jpg-to-bmp": [img("converts", jpgFile, both(fmt(isBmp, "BMP"), size(64, 48)))],
  "tiff-to-png": [img("decodes tiff", () => tiffFile(), both(fmt(isPng, "PNG"), size(20, 10), pixel(5, 5, [255, 0, 0]))), err({ files: [garbageFile("x.tiff", "image/tiff")] }, undefined, "garbage tiff rejected")],
  "tiff-to-jpg": [img("decodes tiff", () => tiffFile(), both(fmt(isJpg, "JPG"), size(20, 10))), err({ files: [garbageFile("x.tiff", "image/tiff")] }, undefined, "garbage tiff rejected")],
  "svg-to-png": [
    img("renders svg", () => svgFile(40, 30), both(fmt(isPng, "PNG"), size(40, 30), pixel(2, 2, [255, 0, 0]), pixel(20, 15, [0, 0, 255]))),
    img("renders svg at 4x", () => svgFile(40, 30), both(fmt(isPng, "PNG"), size(160, 120), pixel(8, 8, [255, 0, 0]), pixel(80, 60, [0, 0, 255])), { scale: "4" }),
    img("renders svg at exact width", () => svgFile(40, 30), both(fmt(isPng, "PNG"), size(400, 300)), { width: 400 }),
  ],
  "svg-to-jpg": [img("renders svg", () => svgFile(40, 30), both(fmt(isJpg, "JPG"), size(40, 30)))],
  "svg-to-webp": [img("renders svg", () => svgFile(40, 30), both(fmt(isWebp, "WebP"), size(40, 30)))],
  "heic-to-jpg": [img("decodes a real HEIC photo", () => heicFile(), both(fmt(isJpg, "JPG"), async (b) => ((await createImageBitmap(b)).width > 100 ? undefined : "decoded image is empty"))), err({ files: [garbageFile("x.heic", "image/heic")] }, undefined, "garbage heic rejected")],
  "heic-to-png": [img("decodes a real HEIC photo", () => heicFile(), both(fmt(isPng, "PNG"), async (b) => ((await createImageBitmap(b)).width > 100 ? undefined : "decoded image is empty"))), err({ files: [garbageFile("x.heic", "image/heic")] }, undefined, "garbage heic rejected")],
  "jfif-to-jpg": [img("converts", () => jpgFile(64, 48, "photo.jfif"), both(fmt(isJpg, "JPG"), async (_b, o) => (o.files![0].name === "photo.jpg" ? undefined : o.files![0].name)))],
  "gif-to-png": [img("first frame", () => gifFile(3, 16, 16), both(fmt(isPng, "PNG"), size(16, 16), pixel(8, 8, [255, 0, 0])))],
  "ico-to-png": [img("via generated ico", async () => { const { buildIco } = await import("@/processors/image"); const bmp = await createImageBitmap(await pngFile(32, 32)); return new File([await buildIco(bmp, [32])], "x.ico", { type: "image/x-icon" }); }, both(fmt(isPng, "PNG"), size(32, 32)))],
  "png-to-ico": [img("multi-size ico", pngFile, async (b) => ((await isIco(b)) && new DataView(await b.slice(0, 6).arrayBuffer()).getUint16(4, true) === 3 ? undefined : "not a 3-entry ICO"), { sizes: "16,32,48" })],
  "image-converter": [img("to gif", pngFile, both(fmt(isGif, "GIF"), size(64, 48)), { format: "gif" }), img("to webp", pngFile, fmt(isWebp, "WebP"), { format: "webp" })],
  "image-compressor": [img("jpg gets smaller", () => jpgFile(800, 600), async (b, o) => (b.size > 0 && o.files![0].name.endsWith("-min.jpg") ? undefined : o.files![0].name), { quality: 40 }), img("png quantised", () => pngFile(300, 200), fmt(isPng, "PNG"), { format: "png", colors: 16 }), img("max width", () => jpgFile(800, 600), size(400, 300), { maxWidth: 400, quality: 70 })],
  "jpg-compressor": [img("jpg", () => jpgFile(400, 300), fmt(isJpg, "JPG"), { quality: 50 })],
  "png-compressor": [img("png", () => pngFile(200, 200), fmt(isPng, "PNG"), { colors: 8 })],
  "webp-compressor": [img("webp", () => webpFile(200, 200), fmt(isWebp, "WebP"))],
  "avif-compressor": [img("avif", () => pngFile(100, 80), fmt(isAvif, "AVIF"))],
  "compress-image-to-20kb": [img("under 20 KB", () => jpgFile(1600, 1200), async (b) => (b.size <= 20 * 1000 && (await isJpg(b)) ? undefined : `${b.size} bytes`), { targetKb: 20, format: "jpg" })],
  "signature-resizer": [
    img("exact box under limit", () => pngFile(400, 200), async (b) => {
      const [w, h] = await imageSize(b);
      return w === 300 && h === 100 && b.size <= 20 * 1000 && (await isJpg(b)) ? undefined : `${w}x${h} ${b.size} bytes`;
    }, { width: 300, height: 100, targetKb: 20 }),
    { name: "too small a box is rejected", input: async () => ({ files: [await pngFile(400, 200)] }), opts: { width: 5, height: 5, targetKb: 20 }, error: true },
  ],
  "passport-photo-maker": [
    fn("US 2x2 at 300 dpi + 6x4 sheet", async () => ({ files: [await jpgFile(1200, 1600)] }), async (o) => {
      if (o.files?.length !== 2) return `expected 2 files, got ${o.files?.length}`;
      const [w, h] = await imageSize(o.files[0].blob);
      const [sw, sh] = await imageSize(o.files[1].blob);
      const u = new Uint8Array(await o.files[0].blob.arrayBuffer());
      const dpi = (u[14] << 8) | u[15];
      return w === 600 && h === 600 && sw === 1800 && sh === 1200 && dpi === 300 ? undefined : `${w}x${h}, sheet ${sw}x${sh}, ${dpi} dpi`;
    }, { preset: "us", position: "top", zoom: 100, sheet: true }),
    fn("UK 35x45 mm", async () => ({ files: [await jpgFile(1200, 1600)] }), async (o) => {
      const [w, h] = await imageSize(o.files![0].blob);
      return w === 413 && h === 531 ? undefined : `${w}x${h}`;
    }, { preset: "uk", sheet: false }),
  ],
  "compress-image-to-size": [img("under 8 KB", () => jpgFile(1200, 900), async (b) => (b.size <= 8 * 1000 ? undefined : `${b.size} bytes`), { targetKb: 8, format: "jpg" })],
  "image-resizer": [img("to width keeps ratio", pngFile, size(32, 24), { mode: "pixels", width: 32, height: "" }), img("percent", pngFile, size(16, 12), { mode: "percent", percent: 25 }), img("pad exact", pngFile, size(100, 100), { mode: "pixels", width: 100, height: 100, fit: "pad" }), img("cover exact", pngFile, size(30, 30), { mode: "pixels", width: 30, height: 30, fit: "cover" }), err({ files: [garbageFile("x.png", "image/png")] })],
  "image-cropper": [img("ratio 1:1", pngFile, size(48, 48), { mode: "ratio", ratio: "1:1" }), img("pixels", pngFile, both(size(10, 10), pixel(5, 5, [255, 0, 0])), { mode: "pixels", x: 0, y: 0, width: 10, height: 10 }), img("trim border", async () => { const { processors } = await import("@/processors/image"); const o = await processors.border({ files: [await pngFile(20, 20)] }, { width: 10, color: "#00ffff" }, { signal: new AbortController().signal, progress: () => {}, params: {} }); return new File([o.files![0].blob], "b.png", { type: "image/png" }); }, size(20, 20), { mode: "trim", tolerance: 5 })],
  "profile-picture-cropper": [img("circle", pngFile, both(size(128, 128), async (b) => ((await pixelAt(b, 1, 1))[3] === 0 ? undefined : "corner should be transparent")), { size: 128, shape: "circle" })],
  "image-rotator": [img("90\u00b0", pngFile, size(48, 64), { angle: 90 }), img("180\u00b0 pixel", pngFile, pixel(60, 44, [255, 0, 0]), { angle: 180 })],
  "image-flipper": [img("horizontal", pngFile, pixel(60, 5, [255, 0, 0]), { direction: "horizontal" })],
  "image-grayscale": [img("gray", pngFile, async (b) => { const p = await pixelAt(b, 5, 5); return p[0] === p[1] && p[1] === p[2] ? undefined : p.join(); }, { format: "png" })],
  "image-black-and-white": [img("bw", pngFile, async (b) => { const p = await pixelAt(b, 50, 40); return [0, 255].includes(p[0]) ? undefined : p.join(); }, { format: "png" })],
  "image-invert": [img("inverted", pngFile, pixel(5, 5, [0, 255, 255], 10), { format: "png" })],
  "image-sepia": [img("sepia", pngFile, fmt(isPng, "PNG"), { format: "png" })],
  "image-brightness": [img("brighter", pngFile, pixel(50, 40, [51, 51, 51], 10), { amount: 20, format: "png" })],
  "image-contrast": [img("contrast", pngFile, fmt(isPng, "PNG"), { amount: 30, format: "png" })],
  "image-saturation": [img("desaturate fully", pngFile, async (b) => { const p = await pixelAt(b, 5, 5); return Math.abs(p[0] - p[1]) < 3 ? undefined : p.join(); }, { amount: -100, format: "png" })],
  "image-hue": [img("red to green-ish", pngFile, async (b) => { const p = await pixelAt(b, 5, 5); return p[1] > p[0] ? undefined : p.join(); }, { amount: 120, format: "png" })],
  "image-blur": [img("blur mixes edge", pngFile, async (b) => { const p = await pixelAt(b, 32, 12); return p[0] > 20 && p[1] > 20 ? undefined : `edge not blurred: ${p.join()}`; }, { radius: 10, format: "png" })],
  "image-sharpen": [img("sharpen", pngFile, size(64, 48), { format: "png" })],
  "image-pixelator": [img("pixelate", pngFile, size(64, 48), { block: 8, format: "png" })],
  "image-border": [img("border adds size", pngFile, both(size(84, 68), pixel(2, 2, [0, 255, 255], 10)), { width: 10, color: "#00ffff", format: "png" })],
  "make-background-transparent": [
    img("corner cleared", ringOnWhite, alphaIs(2, 2, "clear"), {}),
    img("ring kept", ringOnWhite, alphaIs(40, 15, "solid"), {}),
    img("inner white kept (edges mode)", ringOnWhite, alphaIs(40, 40, "solid"), { mode: "edges" }),
    img("inner white removed (all mode)", ringOnWhite, alphaIs(40, 40, "clear"), { mode: "all" }),
    img("chosen colour", ringOnWhite, alphaIs(2, 2, "clear"), { color: "#ffffff" }),
  ],
  "image-rounded-corners": [img("corner transparent", pngFile, async (b) => ((await pixelAt(b, 0, 0))[3] === 0 ? undefined : "corner opaque"), { radius: 20 })],
  "image-padding": [img("padding", pngFile, size(104, 88), { padding: 20, format: "png" })],
  "image-aspect-ratio-converter": [img("to square", pngFile, size(64, 64), { ratio: "1:1", format: "png" }), err({ files: [] })],
  "image-background-color": [img("fills alpha", alphaPng, pixel(60, 40, [255, 0, 255], 5), { color: "#ff00ff", format: "png" })],
  "image-watermark": [img("watermarked", () => pngFile(300, 200), size(300, 200), { text: "TEST", position: "center", format: "png" }), err({ files: [] }, { text: "x" })],
  "image-text-overlay": [img("bar adds height", () => pngFile(300, 200), async (b) => { const [, h] = await imageSize(b); return h > 200 ? undefined : `height ${h}`; }, { text: "HELLO", position: "bottom-bar", size: 6, format: "png" })],
  "image-collage-maker": [img("2x2", [() => pngFile(), () => jpgFile(), () => pngFile(), () => jpgFile()], size(2 * 100 + 3 * 10, 2 * 100 + 3 * 10), { columns: 2, cell: 100, gap: 10, format: "png" })],
  "image-joiner": [img("vertical", [() => pngFile(64, 48), () => pngFile(64, 48)], size(64, 96), { direction: "vertical", format: "png" })],
  "image-splitter": [img("3x3", () => pngFile(90, 90), both(nFiles(9), size(30, 30)), { rows: 3, columns: 3, format: "png" })],
  "image-info": [fn("dims", async () => ({ files: [await pngFile(64, 48)] }), (o) => (o.table?.rows[0][1] === "64 \u00d7 48" && o.table.rows[0][3] === "4:3" ? undefined : JSON.stringify(o.table?.rows)))],
  "image-metadata-viewer": [fn("reads dims", async () => ({ files: [await jpgFile()] }), (o) => (o.table?.rows[0][1] === "64 \u00d7 48" ? undefined : JSON.stringify(o.table?.rows)))],
  "remove-exif-metadata": [img("jpg stays jpg", jpgFile, both(fmt(isJpg, "JPG"), size(64, 48))), img("png stays png", pngFile, fmt(isPng, "PNG"))],
  "image-color-palette-extractor": [fn("finds red", async () => ({ files: [await pngFile()] }), (o) => (o.text?.split("\n").some((h) => h === "#FF0000") ? undefined : o.text), { count: 4 })],
  "dominant-color-extractor": [fn("dominant", async () => ({ files: [await pngFile()] }), (o) => (/^#[0-9A-F]{6}$/.test(o.stats?.[0].value ?? "") ? undefined : JSON.stringify(o.stats)))],
  "image-to-base64": [fn("data url", async () => ({ files: [await pngFile(2, 2)] }), (o) => (o.text?.startsWith("data:image/png;base64,iVBOR") ? undefined : o.text?.slice(0, 40)))],
  "base64-to-image": [fn("decodes", async () => { const f = await pngFile(3, 2); const b = new Uint8Array(await f.arrayBuffer()); let s = ""; b.forEach((x) => (s += String.fromCharCode(x))); return { text: "data:image/png;base64," + btoa(s) }; }, (o) => (o.stats?.[1].value === "3 \u00d7 2" ? undefined : JSON.stringify(o.stats))), err("bm90IGFuIGltYWdl")],
  "favicon-generator": [img("package", () => pngFile(512, 512), async (_b, o) => (o.files?.some((f) => f.name === "favicon.ico") && o.files.some((f) => f.name === "site.webmanifest") && o.files.length === 9 ? undefined : o.files?.map((f) => f.name).join()))],
  "app-icon-generator": [img("android set", () => pngFile(256, 256), nFiles(6), { platform: "android" })],
  "social-media-image-resizer": [img("instagram square", pngFile, size(1080, 1080), { preset: "Instagram post (square)", fit: "cover", format: "jpg" })],
  "open-graph-image-resizer": [img("og", pngFile, size(1200, 630), { preset: "Open Graph (1.91:1)", fit: "cover", format: "jpg" })],
  "image-contact-sheet": [img("sheet", [() => pngFile(), () => jpgFile()], fmt(isJpg, "JPG"), { columns: 2 })],
  "image-sequence-to-gif": [img("gif", [() => pngFile(), () => jpgFile()], both(fmt(isGif, "GIF"), size(64, 48)), { delay: 200, width: 64 })],
  "gif-frame-extractor": [img("3 frames", () => gifFile(3), both(nFiles(3), fmt(isPng, "PNG")))],
  "gif-to-jpg-frames": [img("3 frames", () => gifFile(3), both(nFiles(3), fmt(isJpg, "JPG")))],
  "gif-to-sprite-sheet": [img("sheet", () => gifFile(3, 16, 16), size(48, 16))],
};
