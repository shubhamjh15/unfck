import { ToolError, type EngineModule, type OutFile, type ProcessingContext, type ToolInput, type ToolOutput } from "@/registry/types";
import { baseName } from "@/runtime/download";
import { bytes } from "@/runtime/format";
import { sniff } from "@/runtime/sniff";
import { IMAGE_2026 } from "./files2026";

/* ============================================================
   Image engine: decode \u2192 canvas \u2192 encode, all in this tab.
   ============================================================ */

type Canvas = HTMLCanvasElement | OffscreenCanvas;
type Ctx = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
const MAX_PIXELS = 268_000_000; // ~16k \u00d7 16k: beyond this most browsers fail to allocate

export const MIME: Record<string, string> = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", avif: "image/avif", gif: "image/gif", bmp: "image/bmp", ico: "image/x-icon" };
const EXT: Record<string, string> = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "image/avif": "avif", "image/gif": "gif", "image/bmp": "bmp", "image/x-icon": "ico" };

export function makeCanvas(w: number, h: number): Canvas {
  if (w * h > MAX_PIXELS) throw new ToolError(`That's ${Math.round((w * h) / 1e6)} megapixels, more than a browser can hold in memory. Use a smaller size.`);
  if (w < 1 || h < 1) throw new ToolError("The output would be 0 pixels wide or tall. Check the size settings.");
  if (typeof OffscreenCanvas !== "undefined") return new OffscreenCanvas(Math.round(w), Math.round(h));
  const c = document.createElement("canvas");
  c.width = Math.round(w);
  c.height = Math.round(h);
  return c;
}
export const ctx2d = (c: Canvas) => c.getContext("2d", { willReadFrequently: false }) as Ctx;

/** Decodes any supported image to an ImageBitmap-like drawable. */
export async function decode(file: Blob, name = "image"): Promise<{ img: ImageBitmap | HTMLImageElement; w: number; h: number; type: string }> {
  const s = await sniff(file);
  const type = s?.mime ?? file.type;
  if (s?.ext === "heic" || /\.hei[cf]$/i.test(name)) {
    const { decodeHeic } = await import("@/runtime/heic");
    let b: Blob;
    try {
      b = await decodeHeic(file);
    } catch (e) {
      throw new ToolError(`Couldn't decode this HEIC photo: ${(e as { message?: string }).message ?? "unsupported variant"}. If it came from an iPhone, try exporting it as "Most Compatible" (JPEG) instead.`);
    }
    const img = await createImageBitmap(b);
    return { img, w: img.width, h: img.height, type: "image/heic" };
  }
  if (s?.ext === "tiff") {
    const UTIF = (await import("utif")).default;
    const buf = await file.arrayBuffer();
    const ifds = UTIF.decode(buf);
    if (!ifds.length) throw new ToolError("This TIFF has no images.");
    UTIF.decodeImage(buf, ifds[0]);
    const rgba = UTIF.toRGBA8(ifds[0]);
    const w = ifds[0].width, h = ifds[0].height;
    const img = await createImageBitmap(new ImageData(new Uint8ClampedArray(rgba), w, h));
    return { img, w, h, type: "image/tiff" };
  }
  if (s?.ext === "svg" || file.type === "image/svg+xml") {
    // SVGs render through <img> so their own width/height/viewBox are respected; scripts never run in image context.
    const text = await file.text();
    const svgBlob = new Blob([text], { type: "image/svg+xml" });
    const url = URL.createObjectURL(svgBlob);
    try {
      const img = new Image();
      img.decoding = "async";
      await new Promise((res, rej) => {
        img.onload = res;
        img.onerror = () => rej(new ToolError("This SVG couldn't be rendered. It may be malformed or reference external files."));
        img.src = url;
      });
      let w = img.naturalWidth, h = img.naturalHeight;
      if (!w || !h) {
        const vb = text.match(/viewBox\s*=\s*["']\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)/i);
        w = vb ? Math.round(Number(vb[1])) : 512;
        h = vb ? Math.round(Number(vb[2])) : 512;
      }
      return { img, w, h, type: "image/svg+xml" };
    } finally {
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  }
  try {
    const img = await createImageBitmap(file);
    return { img, w: img.width, h: img.height, type };
  } catch {
    // some formats (ICO in Firefox, odd JPEGs) decode via <img> but not createImageBitmap
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      await new Promise((res, rej) => {
        img.onload = res;
        img.onerror = rej;
        img.src = url;
      });
      return { img, w: img.naturalWidth, h: img.naturalHeight, type };
    } catch {
      throw new ToolError(`Your browser can't decode \u201c${name}\u201d${s ? ` (${s.label})` : ""}. Try converting it to PNG or JPG first, or use another browser.`);
    } finally {
      URL.revokeObjectURL(url);
    }
  }
}

/** Encodes a canvas; refuses silently-substituted formats (browsers fall back to PNG). */
export async function encode(c: Canvas, mime: string, quality = 0.92): Promise<Blob> {
  if (mime === "image/bmp") return encodeBmp(c);
  if (mime === "image/gif") return encodeGif(c);
  if (mime === "image/avif") {
    const native = await toBlob(c, mime, quality);
    if (native.type === "image/avif") return native;
    return encodeAvifWasm(c, quality);
  }
  const b = await toBlob(c, mime, quality);
  if (b.type !== mime) throw new ToolError(`Your browser can't create ${EXT[mime]?.toUpperCase() ?? mime} images. Try Chrome, Edge or Firefox.`);
  return b;
}
async function toBlob(c: Canvas, mime: string, quality: number): Promise<Blob> {
  if ("convertToBlob" in c) return c.convertToBlob({ type: mime, quality });
  return new Promise((res, rej) => (c as HTMLCanvasElement).toBlob((b) => (b ? res(b) : rej(new ToolError("The browser couldn't encode this image (it may be too large)."))), mime, quality));
}
async function encodeAvifWasm(c: Canvas, quality: number): Promise<Blob> {
  const { default: encodeAvif } = await import("@jsquash/avif/encode.js").catch(() => {
    throw new ToolError("AVIF encoding isn't available in this browser.");
  });
  const data = ctx2d(c).getImageData(0, 0, c.width, c.height);
  const buf = await encodeAvif(data, { quality: Math.round(quality * 100), speed: 8 });
  return new Blob([buf], { type: "image/avif" });
}
function encodeBmp(c: Canvas): Blob {
  const w = c.width, h = c.height;
  const px = ctx2d(c).getImageData(0, 0, w, h).data;
  const row = Math.ceil((w * 3) / 4) * 4;
  const size = 54 + row * h;
  const b = new Uint8Array(size);
  const dv = new DataView(b.buffer);
  b[0] = 0x42;
  b[1] = 0x4d;
  dv.setUint32(2, size, true);
  dv.setUint32(10, 54, true);
  dv.setUint32(14, 40, true);
  dv.setInt32(18, w, true);
  dv.setInt32(22, h, true);
  dv.setUint16(26, 1, true);
  dv.setUint16(28, 24, true);
  dv.setUint32(34, row * h, true);
  dv.setInt32(38, 2835, true);
  dv.setInt32(42, 2835, true);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const s = ((h - 1 - y) * w + x) * 4, d = 54 + y * row + x * 3;
    const a = px[s + 3] / 255;
    // composite on white: BMP 24-bit has no alpha
    b[d] = Math.round(px[s + 2] * a + 255 * (1 - a));
    b[d + 1] = Math.round(px[s + 1] * a + 255 * (1 - a));
    b[d + 2] = Math.round(px[s] * a + 255 * (1 - a));
  }
  return new Blob([b], { type: "image/bmp" });
}
async function encodeGif(c: Canvas): Promise<Blob> {
  const { GIFEncoder, quantize, applyPalette } = await import("gifenc");
  const data = ctx2d(c).getImageData(0, 0, c.width, c.height).data;
  const pal = quantize(data, 256, { format: "rgba4444", oneBitAlpha: true });
  const idx = applyPalette(data, pal, "rgba4444");
  const g = GIFEncoder();
  const ti = pal.findIndex((p) => p[3] === 0);
  g.writeFrame(idx, c.width, c.height, { palette: pal, transparent: ti >= 0, transparentIndex: Math.max(ti, 0) });
  g.finish();
  return new Blob([g.bytes() as BlobPart], { type: "image/gif" });
}

/** Builds a .ico with PNG-compressed entries (supported by every OS since Vista). */
export async function buildIco(c: Canvas | ImageBitmap | HTMLImageElement, sizes: number[]): Promise<Blob> {
  const pngs: Uint8Array[] = [];
  for (const s of sizes) {
    const k = makeCanvas(s, s);
    const g = ctx2d(k);
    g.imageSmoothingQuality = "high";
    g.drawImage(c as CanvasImageSource, 0, 0, s, s);
    pngs.push(new Uint8Array(await (await encode(k, "image/png")).arrayBuffer()));
  }
  const head = 6 + 16 * sizes.length;
  const total = head + pngs.reduce((n, p) => n + p.length, 0);
  const b = new Uint8Array(total);
  const dv = new DataView(b.buffer);
  dv.setUint16(2, 1, true);
  dv.setUint16(4, sizes.length, true);
  let off = head;
  sizes.forEach((s, k) => {
    const e = 6 + k * 16;
    b[e] = s >= 256 ? 0 : s;
    b[e + 1] = s >= 256 ? 0 : s;
    dv.setUint16(e + 4, 1, true);
    dv.setUint16(e + 6, 32, true);
    dv.setUint32(e + 8, pngs[k].length, true);
    dv.setUint32(e + 12, off, true);
    b.set(pngs[k], off);
    off += pngs[k].length;
  });
  return new Blob([b], { type: "image/x-icon" });
}

/* ---------- helpers ---------- */
const files = (i: ToolInput, min = 1) => {
  const f = i.files ?? [];
  if (f.length < min) throw new ToolError(min === 1 ? "Choose an image first." : `Choose at least ${min} images.`);
  return f;
};
const outMime = (o: Record<string, any>, srcType: string): string => {
  const f = String(o.format ?? "same");
  if (f !== "same") return MIME[f] ?? f;
  return ["image/png", "image/jpeg", "image/webp", "image/avif"].includes(srcType) ? srcType : "image/png";
};
const q = (o: Record<string, any>, d = 0.9) => Math.min(1, Math.max(0.01, Number(o.quality ?? d * 100) / 100));
const named = (name: string, mime: string, suffix = "") => `${baseName(name)}${suffix}.${EXT[mime] ?? "png"}`;
const parseColor = (s: unknown, d = "#ffffff") => (typeof s === "string" && /^#?[0-9a-f]{3,8}$/i.test(s.trim()) ? (s.trim().startsWith("#") ? s.trim() : "#" + s.trim()) : d);

/** Run a per-file transform over every input, with progress. */
async function eachFile(i: ToolInput, ctx: ProcessingContext, fn: (f: File, k: number) => Promise<OutFile | OutFile[]>): Promise<OutFile[]> {
  const fs = files(i);
  const out: OutFile[] = [];
  for (let k = 0; k < fs.length; k++) {
    if (ctx.signal.aborted) throw new DOMException("Cancelled", "AbortError");
    ctx.progress(fs.length > 1 ? k / fs.length : null, fs.length > 1 ? `Image ${k + 1} of ${fs.length}` : "Processing");
    const r = await fn(fs[k], k);
    out.push(...(Array.isArray(r) ? r : [r]));
  }
  ctx.progress(1, "Done");
  return out;
}

/** Draw a decoded image onto a new canvas with an optional transform callback. */
async function redraw(f: File, size: (w: number, h: number) => [number, number], draw: (g: Ctx, img: CanvasImageSource, w: number, h: number, W: number, H: number) => void, opaqueBg?: string) {
  const d = await decode(f, f.name);
  const [W, H] = size(d.w, d.h);
  const c = makeCanvas(W, H);
  const g = ctx2d(c);
  g.imageSmoothingEnabled = true;
  g.imageSmoothingQuality = "high";
  if (opaqueBg) {
    g.fillStyle = opaqueBg;
    g.fillRect(0, 0, W, H);
  }
  draw(g, d.img as CanvasImageSource, d.w, d.h, W, H);
  if ("close" in d.img) d.img.close();
  return { c, srcType: d.type, w: d.w, h: d.h };
}

/** Encode, filling transparency with white for formats without alpha. */
async function finish(c: Canvas, mime: string, quality: number): Promise<Blob> {
  if (mime === "image/jpeg" || mime === "image/bmp") {
    const k = makeCanvas(c.width, c.height);
    const g = ctx2d(k);
    g.fillStyle = "#ffffff";
    g.fillRect(0, 0, k.width, k.height);
    g.drawImage(c as CanvasImageSource, 0, 0);
    return encode(k, mime, quality);
  }
  return encode(c, mime, quality);
}

/** Pixel-level filter via ImageData. */
async function pixelFilter(f: File, o: Record<string, any>, fn: (d: Uint8ClampedArray, w: number, h: number) => void, suffix: string) {
  const { c, srcType } = await redraw(f, (w, h) => [w, h], (g, img) => g.drawImage(img, 0, 0));
  const g = ctx2d(c);
  const data = g.getImageData(0, 0, c.width, c.height);
  fn(data.data, c.width, c.height);
  g.putImageData(data, 0, 0);
  const mime = outMime(o, srcType);
  return { name: named(f.name, mime, suffix), blob: await finish(c, mime, q(o)) };
}
/** Separable box blur, 3 passes \u2248 Gaussian. Pure pixels: works in every browser. */
function boxBlur(d: Uint8ClampedArray, w: number, h: number, r: number) {
  if (r < 1) return;
  const tmp = new Float32Array(d.length);
  const pass = (src: ArrayLike<number>, dst: Float32Array | Uint8ClampedArray, horiz: boolean) => {
    const len = horiz ? w : h, lines = horiz ? h : w;
    for (let l = 0; l < lines; l++) {
      for (let ch = 0; ch < 4; ch++) {
        let acc = 0;
        const idx = (k: number) => ((horiz ? l * w + Math.min(len - 1, Math.max(0, k)) : Math.min(len - 1, Math.max(0, k)) * w + l) * 4 + ch);
        for (let k = -r; k <= r; k++) acc += src[idx(k)];
        for (let k = 0; k < len; k++) {
          dst[idx(k)] = acc / (2 * r + 1);
          acc += src[idx(k + r + 1)] - src[idx(k - r)];
        }
      }
    }
  };
  const rr = Math.max(1, Math.round(r / 1.7));
  for (let n = 0; n < 3; n++) {
    pass(d, tmp, true);
    pass(tmp, d, false);
  }
  void rr;
}

function convolve(d: Uint8ClampedArray, w: number, h: number, k: number[], amount = 1) {
  const src = new Uint8ClampedArray(d);
  const side = Math.round(Math.sqrt(k.length)), half = side >> 1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let r = 0, g = 0, b = 0;
    for (let ky = 0; ky < side; ky++) for (let kx = 0; kx < side; kx++) {
      const sy = Math.min(h - 1, Math.max(0, y + ky - half)), sx = Math.min(w - 1, Math.max(0, x + kx - half));
      const o = (sy * w + sx) * 4, wt = k[ky * side + kx];
      r += src[o] * wt;
      g += src[o + 1] * wt;
      b += src[o + 2] * wt;
    }
    const o = (y * w + x) * 4;
    d[o] = src[o] + (r - src[o]) * amount;
    d[o + 1] = src[o + 1] + (g - src[o + 1]) * amount;
    d[o + 2] = src[o + 2] + (b - src[o + 2]) * amount;
  }
}

/** k-means++ colour clustering on a downsampled image. */
async function palette(f: File, n: number): Promise<{ hex: string; share: number }[]> {
  const d = await decode(f, f.name);
  const scale = Math.min(1, 160 / Math.max(d.w, d.h));
  const c = makeCanvas(Math.max(1, Math.round(d.w * scale)), Math.max(1, Math.round(d.h * scale)));
  ctx2d(c).drawImage(d.img as CanvasImageSource, 0, 0, c.width, c.height);
  const px = ctx2d(c).getImageData(0, 0, c.width, c.height).data;
  const pts: number[][] = [];
  for (let k = 0; k < px.length; k += 4) if (px[k + 3] > 127) pts.push([px[k], px[k + 1], px[k + 2]]);
  if (!pts.length) throw new ToolError("The image is fully transparent, so there are no colours to extract.");
  const dist = (a: number[], b: number[]) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;
  // deterministic k-means++ seeding (no Math.random: same image \u2192 same palette)
  const cents: number[][] = [pts[Math.floor(pts.length / 2)]];
  while (cents.length < Math.min(n, pts.length)) {
    let best = 0, bi = 0;
    for (let k = 0; k < pts.length; k += 3) {
      const dm = Math.min(...cents.map((c2) => dist(pts[k], c2)));
      if (dm > best) {
        best = dm;
        bi = k;
      }
    }
    if (best === 0) break;
    cents.push(pts[bi]);
  }
  const assign = new Int32Array(pts.length);
  for (let it = 0; it < 12; it++) {
    for (let k = 0; k < pts.length; k++) {
      let bd = Infinity;
      for (let j = 0; j < cents.length; j++) {
        const dd = dist(pts[k], cents[j]);
        if (dd < bd) {
          bd = dd;
          assign[k] = j;
        }
      }
    }
    const sums = cents.map(() => [0, 0, 0, 0]);
    for (let k = 0; k < pts.length; k++) {
      const s = sums[assign[k]];
      s[0] += pts[k][0];
      s[1] += pts[k][1];
      s[2] += pts[k][2];
      s[3]++;
    }
    sums.forEach((s, j) => {
      if (s[3]) cents[j] = [s[0] / s[3], s[1] / s[3], s[2] / s[3]];
    });
  }
  const counts = cents.map((_x, j) => 0 + Array.from(assign).filter((a) => a === j).length);
  const hex = (c2: number[]) => "#" + c2.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
  return cents.map((c2, j) => ({ hex: hex(c2), share: counts[j] / pts.length })).sort((a, b) => b.share - a.share);
}
function swatches(colors: { hex: string; share: number }[]): Blob {
  const w = 120 * colors.length, h = 160;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${colors.map((c, k) => `<rect x="${k * 120}" width="120" height="120" fill="${c.hex}"/><text x="${k * 120 + 10}" y="145" font-family="monospace" font-size="15" fill="#f1eee6">${c.hex}</text>`).join("")}</svg>`;
  return new Blob([svg], { type: "image/svg+xml" });
}

/* ---------- metadata ---------- */
async function readDpi(f: File): Promise<[number, number] | null> {
  const b = new Uint8Array(await f.slice(0, 256 * 1024).arrayBuffer());
  if (b[0] === 0xff && b[1] === 0xd8) {
    // JFIF APP0 density
    for (let k = 2; k < b.length - 16; ) {
      if (b[k] !== 0xff) break;
      const marker = b[k + 1], len = (b[k + 2] << 8) | b[k + 3];
      if (marker === 0xe0 && String.fromCharCode(...b.slice(k + 4, k + 8)) === "JFIF") {
        const unit = b[k + 11], x = (b[k + 12] << 8) | b[k + 13], y = (b[k + 14] << 8) | b[k + 15];
        if (unit === 1) return [x, y];
        if (unit === 2) return [Math.round(x * 2.54), Math.round(y * 2.54)];
      }
      k += 2 + len;
    }
  }
  if (b[0] === 0x89 && b[1] === 0x50) {
    for (let k = 8; k < b.length - 12; ) {
      const len = (b[k] << 24) | (b[k + 1] << 16) | (b[k + 2] << 8) | b[k + 3];
      const type = String.fromCharCode(...b.slice(k + 4, k + 8));
      if (type === "pHYs") {
        const dv = new DataView(b.buffer, k + 8, 9);
        if (dv.getUint8(8) === 1) return [Math.round(dv.getUint32(0) * 0.0254), Math.round(dv.getUint32(4) * 0.0254)];
      }
      if (type === "IDAT") break;
      k += 12 + len;
    }
  }
  try {
    const exifr = (await import("exifr")).default;
    const m = await exifr.parse(f, ["XResolution", "YResolution", "ResolutionUnit"]);
    if (m?.XResolution) return [Math.round(m.XResolution), Math.round(m.YResolution ?? m.XResolution)];
  } catch {
    /* no EXIF */
  }
  return null;
}

/** Lossless metadata removal for JPEG (drop APP1\u2013APP15, COM) and PNG (drop text/exif/time chunks). */
async function stripMetadata(f: File): Promise<Blob | null> {
  const b = new Uint8Array(await f.arrayBuffer());
  if (b[0] === 0xff && b[1] === 0xd8) {
    const parts: Uint8Array[] = [b.slice(0, 2)];
    let k = 2;
    while (k < b.length) {
      if (b[k] !== 0xff) return null;
      const m = b[k + 1];
      if (m === 0xda) {
        parts.push(b.slice(k));
        break;
      }
      const len = (b[k + 2] << 8) | b[k + 3];
      const keep = !((m >= 0xe1 && m <= 0xef) || m === 0xfe) || (m === 0xe2 && String.fromCharCode(...b.slice(k + 4, k + 15)) === "ICC_PROFILE");
      if (keep) parts.push(b.slice(k, k + 2 + len));
      k += 2 + len;
    }
    return new Blob(parts as BlobPart[], { type: "image/jpeg" });
  }
  if (b[0] === 0x89 && b[1] === 0x50) {
    const parts: Uint8Array[] = [b.slice(0, 8)];
    let k = 8;
    const drop = new Set(["tEXt", "zTXt", "iTXt", "eXIf", "tIME"]);
    while (k < b.length) {
      const len = ((b[k] << 24) | (b[k + 1] << 16) | (b[k + 2] << 8) | b[k + 3]) >>> 0;
      const type = String.fromCharCode(...b.slice(k + 4, k + 8));
      if (!drop.has(type)) parts.push(b.slice(k, k + 12 + len));
      k += 12 + len;
    }
    return new Blob(parts as BlobPart[], { type: "image/png" });
  }
  return null;
}

const ratio = (s: string): number => {
  const m = String(s).match(/^\s*(\d+(?:\.\d+)?)\s*[:/x\u00d7]\s*(\d+(?:\.\d+)?)\s*$/);
  if (!m) throw new ToolError("Enter a ratio like 16:9, 4:5 or 1:1.");
  return Number(m[1]) / Number(m[2]);
};


/** Write a print density into a canvas-made JPEG's JFIF header (browsers always write 72 or 96 dpi). */
async function setJpegDpi(b: Blob, dpi: number): Promise<Blob> {
  const u = new Uint8Array(await b.arrayBuffer());
  // FFD8 FFE0 len "JFIF\0" ver(2) units(1) X(2) Y(2)
  if (u[0] === 0xff && u[1] === 0xd8 && u[2] === 0xff && u[3] === 0xe0 && String.fromCharCode(u[6], u[7], u[8], u[9]) === "JFIF") {
    u[13] = 1;
    u[14] = dpi >> 8; u[15] = dpi & 255;
    u[16] = dpi >> 8; u[17] = dpi & 255;
  }
  return new Blob([u], { type: "image/jpeg" });
}

/** Official sizes (checked Dec 2026): US State Dept 2x2 in; GOV.UK 35x45 mm; Canada.ca 50x70 mm; Indian missions 2x2 in. */
const PASSPORT: Record<string, { w: number; h: number; label: string }> = {
  us: { w: 50.8, h: 50.8, label: "US passport (2 × 2 in)" },
  uk: { w: 35, h: 45, label: "UK passport (35 × 45 mm)" },
  ca: { w: 50, h: 70, label: "Canada passport (50 × 70 mm)" },
  in: { w: 50.8, h: 50.8, label: "India passport (2 × 2 in)" },
  "35x45": { w: 35, h: 45, label: "35 × 45 mm" },
};
const mmPx = (mm: number, dpi: number) => Math.round((mm / 25.4) * dpi);

/* ---------- processors ---------- */
export const processors: EngineModule = {
  /** Format conversion. params.to = target extension; options may override quality. */
  convert: async (i, o, ctx) => {
    const to = String(ctx.params.to ?? o.format ?? "png");
    const mime = MIME[to];
    if (to === "ico") return processors["png-to-ico"](i, o, ctx);
    return {
      files: await eachFile(i, ctx, async (f) => {
        // SVGs are vectors: render them at the requested size so large outputs stay sharp
        const svg = f.type === "image/svg+xml" || /\.svg$/i.test(f.name);
        const size = (w: number, h: number): [number, number] => {
          if (!svg) return [w, h];
          const width = Number(o.width ?? 0);
          const k = width > 0 ? width / w : Math.max(0.1, Number(o.scale ?? 1));
          const lim = Math.min(1, 8192 / Math.max(w * k, h * k));
          return [Math.max(1, Math.round(w * k * lim)), Math.max(1, Math.round(h * k * lim))];
        };
        const { c } = await redraw(f, size, (g, img, _w, _h, W, H) => g.drawImage(img, 0, 0, W, H));
        return { name: named(f.name, mime), blob: await finish(c, mime, q(o, 0.92)) };
      }),
      notes: mime === "image/jpeg" ? ["JPG has no transparency, so transparent areas are filled with white."] : [],
    };
  },
  compress: async (i, o, ctx) => {
    let saved = 0, before = 0;
    const out = await eachFile(i, ctx, async (f) => {
      const d = await decode(f, f.name);
      const keep = String(o.format ?? ctx.params.format ?? "same");
      const mime = keep === "same" ? (["image/jpeg", "image/webp", "image/png", "image/avif"].includes(d.type) ? d.type : "image/jpeg") : MIME[keep];
      const maxW = Number(o.maxWidth ?? 0);
      const scale = maxW > 0 && d.w > maxW ? maxW / d.w : 1;
      const c = makeCanvas(Math.round(d.w * scale), Math.round(d.h * scale));
      const g = ctx2d(c);
      g.imageSmoothingQuality = "high";
      g.drawImage(d.img as CanvasImageSource, 0, 0, c.width, c.height);
      let blob: Blob;
      if (mime === "image/png") {
        // lossy PNG: palette quantisation (like TinyPNG/pngquant) with UPNG
        const UPNG = (await import("upng-js")).default;
        const data = g.getImageData(0, 0, c.width, c.height).data;
        const colors = Math.max(2, Math.min(256, Math.round(Number(o.colors ?? 256))));
        const buf = UPNG.encode([data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength)], c.width, c.height, colors);
        blob = new Blob([buf], { type: "image/png" });
      } else blob = await finish(c, mime, q(o, 0.75));
      before += f.size;
      // never hand back a bigger file: an already well compressed image comes back untouched
      if (blob.size >= f.size && scale === 1 && blob.type === d.type) blob = new Blob([f], { type: d.type });
      saved += f.size - blob.size;
      return { name: named(f.name, blob.type, "-min"), blob };
    });
    const pct = before ? (saved / before) * 100 : 0;
    return {
      files: out,
      stats: [{ label: "Total saved", value: saved > 0 ? `${bytes(saved)} (${pct.toFixed(1)}%)` : "0 KB" }],
      warnings: saved <= 0 ? ["Already well compressed: re-saving would make it bigger, so you get the original back unchanged. Lower the quality or set a maximum width to go smaller."] : out.some((x, k) => x.blob.size >= (i.files![k]?.size ?? Infinity)) ? ["Some images were already well compressed. Those come back unchanged, because re-saving would make them bigger."] : [],
    };
  },
  "remove-background": async (i, o, ctx) => {
    const { removeBackground } = await import("./bgremove");
    const out: OutFile[] = [];
    let device = "";
    for (const f of files(i)) {
      const r = await removeBackground(f, ctx);
      device = r.device;
      out.push({ name: named(f.name, "image/png", "-no-bg"), blob: r.blob });
    }
    return {
      files: out,
      notes: [
        `The person was found by an AI model running ${device === "webgpu" ? "on your graphics card" : "on your processor"}, entirely in this tab. The model downloaded once and is now cached, so the next photo is faster.`,
        "Made for photos of people. For a logo, product or signature on a plain background, Make Background Transparent gives cleaner edges.",
      ],
    };
  },
  "passport-photo": async (i, o, ctx) => {
    const DPI = 300;
    const preset = PASSPORT[String(o.preset ?? "us")];
    const wMm = preset ? preset.w : Number(o.widthMm) || 35;
    const hMm = preset ? preset.h : Number(o.heightMm) || 45;
    if (wMm < 10 || hMm < 10 || wMm > 150 || hMm > 150) throw new ToolError("Enter a photo size between 10 and 150 mm.");
    const W = mmPx(wMm, DPI), H = mmPx(hMm, DPI);
    const zoom = Math.max(1, Math.min(3, Number(o.zoom ?? 100) / 100));
    const out: OutFile[] = [];
    await eachFile(i, ctx, async (f) => {
      const d = await decode(f, f.name);
      const r = W / H;
      // the largest crop of the right shape, tightened by the zoom, anchored where the face usually is
      let cw = d.w / d.h > r ? d.h * r : d.w;
      let ch = cw / r;
      cw /= zoom;
      ch /= zoom;
      const x = (d.w - cw) / 2;
      const pos = String(o.position ?? "top");
      const y = pos === "center" ? (d.h - ch) / 2 : pos === "bottom" ? d.h - ch : Math.max(0, Math.min(d.h - ch, (d.h - ch) * 0.25));
      const c = makeCanvas(W, H);
      const g = ctx2d(c);
      g.fillStyle = "#ffffff";
      g.fillRect(0, 0, W, H);
      g.imageSmoothingQuality = "high";
      g.drawImage(d.img as CanvasImageSource, x, y, cw, ch, 0, 0, W, H);
      if ("close" in d.img) d.img.close();
      out.push({ name: named(f.name, "image/jpeg", "-passport"), blob: await setJpegDpi(await encode(c, "image/jpeg", 0.95), DPI) });
      if (o.sheet !== false) {
        // 6 x 4 in print (the standard photo-lab size), as many copies as fit with 2 mm gaps and cut guides
        const SW = 6 * DPI, SH = 4 * DPI, gap = mmPx(2, DPI);
        const cols = Math.max(1, Math.floor((SW + gap) / (W + gap))), rows = Math.max(1, Math.floor((SH + gap) / (H + gap)));
        if (cols * W <= SW && rows * H <= SH) {
          const sc = makeCanvas(SW, SH);
          const sg = ctx2d(sc);
          sg.fillStyle = "#ffffff";
          sg.fillRect(0, 0, SW, SH);
          const ox = Math.round((SW - (cols * W + (cols - 1) * gap)) / 2), oy = Math.round((SH - (rows * H + (rows - 1) * gap)) / 2);
          sg.strokeStyle = "#c8c8c8";
          sg.lineWidth = 1;
          for (let a = 0; a < rows; a++)
            for (let b = 0; b < cols; b++) {
              const px = ox + b * (W + gap), py = oy + a * (H + gap);
              sg.drawImage(c as CanvasImageSource, px, py);
              sg.strokeRect(px - 0.5, py - 0.5, W + 1, H + 1);
            }
          out.push({ name: named(f.name, "image/jpeg", "-print-6x4"), blob: await setJpegDpi(await encode(sc, "image/jpeg", 0.95), DPI) });
        }
      }
      return [];
    });
    return {
      files: out,
      stats: [{ label: "Photo size", value: preset ? preset.label.replace(/^.*\((.*)\)$/, "$1") : `${wMm} × ${hMm} mm` }, { label: "Pixels", value: `${W} × ${H} at ${DPI} dpi` }],
      notes: [
        "Print the 6 × 4 in sheet at a photo shop or on photo paper at actual size (100%, no \u201cfit to page\u201d), then cut along the grey lines.",
        "This crops and sizes the photo; it doesn't change the background or check your pose. Take it against a plain light wall, face the camera, and check your country's current rules before you submit.",
      ],
    };
  },
  "signature-resize": async (i, o, ctx) => {
    const W = Math.round(Number(o.width) || 0), H = Math.round(Number(o.height) || 0);
    if (W < 20 || H < 10 || W > 4000 || H > 4000) throw new ToolError("Enter a width and height in pixels, for example 300 × 100.");
    const target = Number(o.targetKb ?? 20) * 1000; // some forms count 1 KB as 1,000 bytes: fit those too
    if (!(target > 0)) throw new ToolError("Enter a size limit in KB.");
    const files: OutFile[] = await eachFile(i, ctx, async (f) => {
      const d = await decode(f, f.name);
      // 1) trim the empty paper around the ink, so the signature fills the box
      const c0 = makeCanvas(d.w, d.h);
      const g0 = ctx2d(c0);
      g0.fillStyle = "#ffffff";
      g0.fillRect(0, 0, d.w, d.h);
      g0.drawImage(d.img as CanvasImageSource, 0, 0);
      if ("close" in d.img) d.img.close();
      const px = g0.getImageData(0, 0, d.w, d.h).data;
      let top = d.h, left = d.w, right = -1, bottom = -1;
      for (let y = 0; y < d.h; y++)
        for (let x = 0; x < d.w; x++) {
          const k = (y * d.w + x) * 4;
          if (px[k] + px[k + 1] + px[k + 2] < 600) {
            if (x < left) left = x;
            if (x > right) right = x;
            if (y < top) top = y;
            if (y > bottom) bottom = y;
          }
        }
      if (right < 0) throw new ToolError(`No ink found in \u201c${f.name}\u201d. Use a dark pen on light paper.`);
      const m = Math.round(Math.max(right - left, bottom - top) * 0.06);
      const sx = Math.max(0, left - m), sy = Math.max(0, top - m), sw = Math.min(d.w, right + m + 1) - sx, sh = Math.min(d.h, bottom + m + 1) - sy;
      // 2) fit inside the exact box on white
      const c = makeCanvas(W, H);
      const g = ctx2d(c);
      g.fillStyle = "#ffffff";
      g.fillRect(0, 0, W, H);
      g.imageSmoothingQuality = "high";
      const s2 = Math.min(W / sw, H / sh);
      const dw = sw * s2, dh = sh * s2;
      g.drawImage(c0 as CanvasImageSource, sx, sy, sw, sh, (W - dw) / 2, (H - dh) / 2, dw, dh);
      // 3) highest JPG quality under the KB limit
      let lo = 0.05, hi = 0.98, best: Blob | null = null;
      for (let k = 0; k < 9; k++) {
        const mid = (lo + hi) / 2;
        const b = await encode(c, "image/jpeg", mid);
        if (b.size <= target) { best = b; lo = mid; } else hi = mid;
      }
      if (!best) throw new ToolError(`A ${W} × ${H} px image can't get under ${Math.round(target / 1000)} KB. Use a smaller size or a bigger limit.`);
      return { name: named(f.name, "image/jpeg", `-${W}x${H}`), blob: best };
    });
    return { files, notes: ["Empty paper around the signature is trimmed, then it's centred in the exact size on white and saved as the sharpest JPG under your limit."] };
  },
  "target-size": async (i, o, ctx) => {
    const target = Number(o.targetKb ?? 100) * 1000; // see above
    if (!(target > 0)) throw new ToolError("Enter a target size in KB.");
    return {
      files: await eachFile(i, ctx, async (f) => {
        const d = await decode(f, f.name);
        const mime = MIME[String(o.format ?? "jpg")] ?? "image/jpeg";
        let scale = 1, best: Blob | null = null;
        for (let round = 0; round < 6 && !best; round++) {
          const c = makeCanvas(Math.max(1, Math.round(d.w * scale)), Math.max(1, Math.round(d.h * scale)));
          const g = ctx2d(c);
          g.imageSmoothingQuality = "high";
          g.drawImage(d.img as CanvasImageSource, 0, 0, c.width, c.height);
          let lo = 0.05, hi = 0.95, found: Blob | null = null;
          for (let k = 0; k < 8; k++) {
            const mid = (lo + hi) / 2;
            const b = await finish(c, mime, mid);
            if (b.size <= target) {
              found = b;
              lo = mid;
            } else hi = mid;
          }
          if (found) best = found;
          else scale *= 0.75;
        }
        if (!best) throw new ToolError(`Couldn't get \u201c${f.name}\u201d under ${Math.round(target / 1000)} KB even at very low quality. Try a larger target.`);
        return { name: named(f.name, mime, `-${Math.round(target / 1000)}kb`), blob: best };
      }),
      notes: ["Finds the highest quality that fits your target, shrinking the dimensions only if quality alone isn't enough."],
    };
  },
  resize: async (i, o, ctx) => {
    const mode = String(o.mode ?? "pixels");
    const W = Number(o.width) || 0, H = Number(o.height) || 0, pct = Number(o.percent) || 100;
    const fit = String(o.fit ?? "contain");
    return {
      files: await eachFile(i, ctx, async (f) => {
        const d = await decode(f, f.name);
        let w = d.w, h = d.h;
        if (mode === "percent") {
          w = Math.max(1, Math.round((d.w * pct) / 100));
          h = Math.max(1, Math.round((d.h * pct) / 100));
        } else if (mode === "longest") {
          const L = Number(o.longest) || 1024;
          const s = L / Math.max(d.w, d.h);
          w = Math.max(1, Math.round(d.w * s));
          h = Math.max(1, Math.round(d.h * s));
        } else {
          if (!W && !H) throw new ToolError("Enter a width, a height, or both.");
          if (o.keepAspect !== false || !W || !H) {
            if (W && H) {
              const s = fit === "cover" ? Math.max(W / d.w, H / d.h) : Math.min(W / d.w, H / d.h);
              w = Math.round(d.w * s);
              h = Math.round(d.h * s);
            } else if (W) {
              w = W;
              h = Math.round((d.h * W) / d.w);
            } else {
              h = H;
              w = Math.round((d.w * H) / d.h);
            }
          } else {
            w = W;
            h = H;
          }
        }
        const cw = mode === "pixels" && W && H && o.keepAspect !== false && fit !== "contain-only" ? (fit === "cover" || fit === "pad" ? W : w) : w;
        const ch = mode === "pixels" && W && H && o.keepAspect !== false && fit !== "contain-only" ? (fit === "cover" || fit === "pad" ? H : h) : h;
        const c = makeCanvas(cw, ch);
        const g = ctx2d(c);
        g.imageSmoothingQuality = "high";
        if (fit === "pad" && W && H) {
          g.fillStyle = parseColor(o.background, "#ffffff");
          g.fillRect(0, 0, cw, ch);
        }
        g.drawImage(d.img as CanvasImageSource, (cw - w) / 2, (ch - h) / 2, w, h);
        const mime = outMime(o, d.type);
        return { name: named(f.name, mime, `-${cw}x${ch}`), blob: await finish(c, mime, q(o)) };
      }),
    };
  },
  preset: async (i, o, ctx) => {
    const sizes = (ctx.params.sizes ?? {}) as Record<string, [number, number]>;
    const pick = String(o.preset ?? Object.keys(sizes)[0]);
    const [W, H] = sizes[pick] ?? Object.values(sizes)[0];
    const mode = String(o.fit ?? "cover");
    return {
      files: await eachFile(i, ctx, async (f) => {
        const d = await decode(f, f.name);
        const c = makeCanvas(W, H);
        const g = ctx2d(c);
        g.imageSmoothingQuality = "high";
        if (mode === "pad") {
          g.fillStyle = parseColor(o.background, "#000000");
          g.fillRect(0, 0, W, H);
        }
        const s = mode === "cover" ? Math.max(W / d.w, H / d.h) : Math.min(W / d.w, H / d.h);
        g.drawImage(d.img as CanvasImageSource, (W - d.w * s) / 2, (H - d.h * s) / 2, d.w * s, d.h * s);
        const mime = outMime({ format: o.format ?? "jpg" }, d.type);
        return { name: named(f.name, mime, `-${pick.replace(/[^\w]+/g, "-").toLowerCase()}-${W}x${H}`), blob: await finish(c, mime, q(o, 0.9)) };
      }),
    };
  },
  crop: async (i, o, ctx) => ({
    files: await eachFile(i, ctx, async (f) => {
      const d = await decode(f, f.name);
      let x = Number(o.x) || 0, y = Number(o.y) || 0, w = Number(o.width) || 0, h = Number(o.height) || 0;
      if (o.mode === "ratio") {
        const r = ratio(String(o.ratio ?? "1:1"));
        if (d.w / d.h > r) {
          h = d.h;
          w = Math.round(h * r);
        } else {
          w = d.w;
          h = Math.round(w / r);
        }
        const pos = String(o.position ?? "center");
        x = pos.includes("left") ? 0 : pos.includes("right") ? d.w - w : Math.round((d.w - w) / 2);
        y = pos.includes("top") ? 0 : pos.includes("bottom") ? d.h - h : Math.round((d.h - h) / 2);
      } else if (o.mode === "trim") {
        // auto-trim uniform borders
        const c0 = makeCanvas(d.w, d.h);
        const g0 = ctx2d(c0);
        g0.drawImage(d.img as CanvasImageSource, 0, 0);
        const px = g0.getImageData(0, 0, d.w, d.h).data;
        const tol = Number(o.tolerance ?? 10);
        const ref = [px[0], px[1], px[2], px[3]];
        const same = (k: number) => Math.abs(px[k] - ref[0]) <= tol && Math.abs(px[k + 1] - ref[1]) <= tol && Math.abs(px[k + 2] - ref[2]) <= tol && Math.abs(px[k + 3] - ref[3]) <= tol;
        let top = 0, bottom = d.h - 1, left = 0, right = d.w - 1;
        const rowSame = (yy: number) => { for (let xx = 0; xx < d.w; xx++) if (!same((yy * d.w + xx) * 4)) return false; return true; };
        const colSame = (xx: number) => { for (let yy = top; yy <= bottom; yy++) if (!same((yy * d.w + xx) * 4)) return false; return true; };
        while (top < bottom && rowSame(top)) top++;
        while (bottom > top && rowSame(bottom)) bottom--;
        while (left < right && colSame(left)) left++;
        while (right > left && colSame(right)) right--;
        x = left;
        y = top;
        w = right - left + 1;
        h = bottom - top + 1;
      } else {
        if (!w || !h) throw new ToolError("Enter the crop width and height in pixels.");
      }
      x = Math.max(0, Math.min(x, d.w - 1));
      y = Math.max(0, Math.min(y, d.h - 1));
      w = Math.max(1, Math.min(w, d.w - x));
      h = Math.max(1, Math.min(h, d.h - y));
      const c = makeCanvas(w, h);
      ctx2d(c).drawImage(d.img as CanvasImageSource, x, y, w, h, 0, 0, w, h);
      const mime = outMime(o, d.type);
      return { name: named(f.name, mime, `-crop-${w}x${h}`), blob: await finish(c, mime, q(o)) };
    }),
  }),
  "circle-crop": async (i, o, ctx) => ({
    files: await eachFile(i, ctx, async (f) => {
      const d = await decode(f, f.name);
      const s = Math.min(d.w, d.h);
      const size = Number(o.size) || s;
      const c = makeCanvas(size, size);
      const g = ctx2d(c);
      g.imageSmoothingQuality = "high";
      if (o.shape !== "square") {
        g.beginPath();
        g.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
        g.clip();
      }
      g.drawImage(d.img as CanvasImageSource, (d.w - s) / 2, (d.h - s) / 2, s, s, 0, 0, size, size);
      return { name: named(f.name, "image/png", "-avatar"), blob: await encode(c, "image/png") };
    }),
  }),
  rotate: async (i, o, ctx) => {
    const deg = Number(o.angle ?? ctx.params.angle ?? 90);
    const rad = (deg * Math.PI) / 180;
    return {
      files: await eachFile(i, ctx, async (f) => {
        const d = await decode(f, f.name);
        const sin = Math.abs(Math.sin(rad)), cos = Math.abs(Math.cos(rad));
        const W = Math.round(d.w * cos + d.h * sin), H = Math.round(d.w * sin + d.h * cos);
        const c = makeCanvas(W, H);
        const g = ctx2d(c);
        const bg = String(o.background ?? "transparent");
        if (bg !== "transparent" && deg % 90 !== 0) {
          g.fillStyle = parseColor(bg);
          g.fillRect(0, 0, W, H);
        }
        g.translate(W / 2, H / 2);
        g.rotate(rad);
        g.drawImage(d.img as CanvasImageSource, -d.w / 2, -d.h / 2);
        const mime = deg % 90 !== 0 && bg === "transparent" ? "image/png" : outMime(o, d.type);
        return { name: named(f.name, mime, `-rotated`), blob: await finish(c, mime, q(o)) };
      }),
    };
  },
  flip: async (i, o, ctx) => ({
    files: await eachFile(i, ctx, async (f) => {
      const dir = String(o.direction ?? "horizontal");
      const { c, srcType } = await redraw(f, (w, h) => [w, h], (g, img, w, h) => {
        g.translate(dir !== "vertical" ? w : 0, dir !== "horizontal" ? h : 0);
        g.scale(dir !== "vertical" ? -1 : 1, dir !== "horizontal" ? -1 : 1);
        g.drawImage(img, 0, 0);
      });
      const mime = outMime(o, srcType);
      return { name: named(f.name, mime, "-flipped"), blob: await finish(c, mime, q(o)) };
    }),
  }),
  grayscale: async (i, o, ctx) => ({ files: await eachFile(i, ctx, (f) => pixelFilter(f, o, (d) => { for (let k = 0; k < d.length; k += 4) { const y = 0.2126 * d[k] + 0.7152 * d[k + 1] + 0.0722 * d[k + 2]; d[k] = d[k + 1] = d[k + 2] = y; } }, "-gray")) }),
  threshold: async (i, o, ctx) => {
    const t = Number(o.threshold ?? 128);
    return { files: await eachFile(i, ctx, (f) => pixelFilter(f, o, (d, w, h) => {
      if (o.dither) {
        const lum = new Float32Array(w * h);
        for (let p = 0; p < w * h; p++) lum[p] = 0.2126 * d[p * 4] + 0.7152 * d[p * 4 + 1] + 0.0722 * d[p * 4 + 2];
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
          const p = y * w + x, old = lum[p], nv = old < t ? 0 : 255, err = old - nv;
          lum[p] = nv;
          if (x + 1 < w) lum[p + 1] += (err * 7) / 16;
          if (y + 1 < h) {
            if (x > 0) lum[p + w - 1] += (err * 3) / 16;
            lum[p + w] += (err * 5) / 16;
            if (x + 1 < w) lum[p + w + 1] += err / 16;
          }
        }
        for (let p = 0; p < w * h; p++) d[p * 4] = d[p * 4 + 1] = d[p * 4 + 2] = lum[p];
      } else for (let k = 0; k < d.length; k += 4) { const v = 0.2126 * d[k] + 0.7152 * d[k + 1] + 0.0722 * d[k + 2] < t ? 0 : 255; d[k] = d[k + 1] = d[k + 2] = v; }
    }, "-bw")) };
  },
  invert: async (i, o, ctx) => ({ files: await eachFile(i, ctx, (f) => pixelFilter(f, o, (d) => { for (let k = 0; k < d.length; k += 4) { d[k] = 255 - d[k]; d[k + 1] = 255 - d[k + 1]; d[k + 2] = 255 - d[k + 2]; } }, "-inverted")) }),
  sepia: async (i, o, ctx) => ({ files: await eachFile(i, ctx, (f) => pixelFilter(f, o, (d) => { for (let k = 0; k < d.length; k += 4) { const r = d[k], g = d[k + 1], b = d[k + 2]; d[k] = 0.393 * r + 0.769 * g + 0.189 * b; d[k + 1] = 0.349 * r + 0.686 * g + 0.168 * b; d[k + 2] = 0.272 * r + 0.534 * g + 0.131 * b; } }, "-sepia")) }),
  adjust: async (i, o, ctx) => {
    const kind = String(ctx.params.kind);
    const v = Number(o.amount ?? ctx.params.default ?? 0);
    return {
      files: await eachFile(i, ctx, (f) => pixelFilter(f, o, (d) => {
        if (kind === "brightness") { const add = (v / 100) * 255; for (let k = 0; k < d.length; k += 4) { d[k] += add; d[k + 1] += add; d[k + 2] += add; } }
        else if (kind === "contrast") { const c = (v / 100 + 1) ** 2; for (let k = 0; k < d.length; k += 4) for (let j = 0; j < 3; j++) d[k + j] = (d[k + j] - 128) * c + 128; }
        else if (kind === "saturation") { const s = 1 + v / 100; for (let k = 0; k < d.length; k += 4) { const y = 0.2126 * d[k] + 0.7152 * d[k + 1] + 0.0722 * d[k + 2]; for (let j = 0; j < 3; j++) d[k + j] = y + (d[k + j] - y) * s; } }
        else if (kind === "hue") {
          const a = (v * Math.PI) / 180, cosA = Math.cos(a), sinA = Math.sin(a);
          const m = [0.213 + cosA * 0.787 - sinA * 0.213, 0.715 - cosA * 0.715 - sinA * 0.715, 0.072 - cosA * 0.072 + sinA * 0.928, 0.213 - cosA * 0.213 + sinA * 0.143, 0.715 + cosA * 0.285 + sinA * 0.14, 0.072 - cosA * 0.072 - sinA * 0.283, 0.213 - cosA * 0.213 - sinA * 0.787, 0.715 - cosA * 0.715 + sinA * 0.715, 0.072 + cosA * 0.928 + sinA * 0.072];
          for (let k = 0; k < d.length; k += 4) { const r = d[k], g = d[k + 1], b = d[k + 2]; d[k] = m[0] * r + m[1] * g + m[2] * b; d[k + 1] = m[3] * r + m[4] * g + m[5] * b; d[k + 2] = m[6] * r + m[7] * g + m[8] * b; }
        }
      }, `-${kind}`)),
    };
  },
  blur: async (i, o, ctx) => {
    const r = Math.max(0, Number(o.radius ?? 4));
    return { files: await eachFile(i, ctx, (f) => pixelFilter(f, o, (d, w, h) => boxBlur(d, w, h, Math.round(r / 1.7)), "-blur")) };
  },
  sharpen: async (i, o, ctx) => {
    const amt = Math.max(0, Number(o.amount ?? 60)) / 100;
    return { files: await eachFile(i, ctx, (f) => pixelFilter(f, o, (d, w, h) => convolve(d, w, h, [0, -1, 0, -1, 5, -1, 0, -1, 0], amt), "-sharp")) };
  },
  pixelate: async (i, o, ctx) => {
    const block = Math.max(2, Math.round(Number(o.block ?? 12)));
    return {
      files: await eachFile(i, ctx, async (f) => {
        const d = await decode(f, f.name);
        const small = makeCanvas(Math.max(1, Math.ceil(d.w / block)), Math.max(1, Math.ceil(d.h / block)));
        ctx2d(small).drawImage(d.img as CanvasImageSource, 0, 0, small.width, small.height);
        const c = makeCanvas(d.w, d.h);
        const g = ctx2d(c);
        g.imageSmoothingEnabled = false;
        g.drawImage(small as CanvasImageSource, 0, 0, d.w, d.h);
        const mime = outMime(o, d.type);
        return { name: named(f.name, mime, "-pixelated"), blob: await finish(c, mime, q(o)) };
      }),
    };
  },
  border: async (i, o, ctx) => {
    const bw = Math.max(0, Math.round(Number(o.width ?? 20)));
    return {
      files: await eachFile(i, ctx, async (f) => {
        const { c, srcType } = await redraw(f, (w, h) => [w + bw * 2, h + bw * 2], (g, img, _w, _h, W, H) => {
          g.fillStyle = parseColor(o.color, "#ffffff");
          g.fillRect(0, 0, W, H);
          g.drawImage(img, bw, bw);
        });
        const mime = outMime(o, srcType);
        return { name: named(f.name, mime, "-border"), blob: await finish(c, mime, q(o)) };
      }),
    };
  },
  "transparent-bg": async (i, o, ctx) => {
    const tol = Math.max(0, Math.min(100, Number(o.tolerance ?? 18)));
    const edgesOnly = String(o.mode ?? "edges") === "edges";
    const soft = o.soft !== false;
    let detected = "";
    let cleared = 0;
    const out = await eachFile(i, ctx, async (f) => {
      const { c } = await redraw(f, (w, h) => [w, h], (g, img) => g.drawImage(img, 0, 0));
      const g = ctx2d(c);
      const W = c.width, H = c.height;
      const im = g.getImageData(0, 0, W, H);
      const d = im.data;
      // background colour: the chosen one, or the most common colour around the border
      let bg: [number, number, number];
      const pick = String(o.color ?? "auto");
      if (pick !== "auto" && /^#?[0-9a-f]{6}$/i.test(pick.replace("#", ""))) {
        const h = pick.replace("#", "");
        bg = [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
      } else {
        const counts = new Map<number, [number, number, number, number]>();
        const add = (x: number, y: number) => {
          const k = (y * W + x) * 4;
          if (d[k + 3] < 128) return;
          const key = ((d[k] >> 3) << 10) | ((d[k + 1] >> 3) << 5) | (d[k + 2] >> 3);
          const e = counts.get(key) ?? [0, 0, 0, 0];
          e[0] += d[k]; e[1] += d[k + 1]; e[2] += d[k + 2]; e[3]++;
          counts.set(key, e);
        };
        for (let x = 0; x < W; x++) { add(x, 0); add(x, H - 1); }
        for (let y = 0; y < H; y++) { add(0, y); add(W - 1, y); }
        if (!counts.size) throw new ToolError("This image's edges are already transparent.");
        let best: [number, number, number, number] = [0, 0, 0, 0];
        for (const e of counts.values()) if (e[3] > best[3]) best = e;
        bg = [Math.round(best[0] / best[3]), Math.round(best[1] / best[3]), Math.round(best[2] / best[3])];
      }
      detected = "#" + bg.map((v) => v.toString(16).padStart(2, "0")).join("");
      // colour distance, 0-255 scale
      const T = tol * 2.55;
      const dist = (k: number) => Math.sqrt(((d[k] - bg[0]) ** 2 + (d[k + 1] - bg[1]) ** 2 + (d[k + 2] - bg[2]) ** 2) / 3);
      const gone = new Uint8Array(W * H);
      if (edgesOnly) {
        // flood fill inward from the border, so matching colour inside the subject is kept
        const stack: number[] = [];
        const seed = (p: number) => {
          if (!gone[p] && dist(p * 4) <= T) { gone[p] = 1; stack.push(p); }
        };
        for (let x = 0; x < W; x++) { seed(x); seed((H - 1) * W + x); }
        for (let y = 0; y < H; y++) { seed(y * W); seed(y * W + W - 1); }
        while (stack.length) {
          const p = stack.pop()!;
          const x = p % W, y = (p / W) | 0;
          if (x > 0) seed(p - 1);
          if (x < W - 1) seed(p + 1);
          if (y > 0) seed(p - W);
          if (y < H - 1) seed(p + W);
        }
      } else {
        for (let p = 0; p < W * H; p++) if (dist(p * 4) <= T) gone[p] = 1;
      }
      let n = 0;
      for (let p = 0; p < W * H; p++) {
        if (gone[p]) { d[p * 4 + 3] = 0; n++; continue; }
        if (!soft) continue;
        // anti-aliased edge: pixels next to the cleared area that are close to the background colour
        const x = p % W, y = (p / W) | 0;
        const near = (x > 0 && gone[p - 1]) || (x < W - 1 && gone[p + 1]) || (y > 0 && gone[p - W]) || (y < H - 1 && gone[p + W]);
        if (!near) continue;
        const k = p * 4;
        const band = Math.max(24, T * 2.5);
        const a = Math.min(1, (dist(k) - T) / band);
        if (a >= 1) continue;
        const alpha = Math.max(0.05, a);
        // remove the background colour bleeding into the edge (de-fringe)
        for (let ch = 0; ch < 3; ch++) d[k + ch] = Math.max(0, Math.min(255, Math.round((d[k + ch] - bg[ch] * (1 - alpha)) / alpha)));
        d[k + 3] = Math.round(d[k + 3] * alpha);
      }
      cleared += n / (W * H);
      g.putImageData(im, 0, 0);
      return { name: named(f.name, "image/png", "-transparent"), blob: await encode(c, "image/png") };
    });
    const pct = Math.round((cleared / Math.max(1, files(i).length)) * 100);
    return {
      files: out,
      stats: [{ label: "Made transparent", value: `${pct}% of pixels` }, { label: "Background colour", value: detected }],
      warnings: pct === 0 ? ["Nothing matched the background colour. Raise the tolerance, or pick the colour yourself."] : pct > 90 ? ["Almost everything was removed. Lower the tolerance, or switch to “Only the background touching the edges”."] : [],
      notes: ["Saved as PNG so the transparency is kept."],
    };
  },
  "rounded-corners": async (i, o, ctx) => ({
    files: await eachFile(i, ctx, async (f) => {
      const { c } = await redraw(f, (w, h) => [w, h], (g, img, w, h) => {
        const r = Math.min(Number(o.radius ?? 40), w / 2, h / 2);
        g.beginPath();
        g.roundRect(0, 0, w, h, r);
        g.clip();
        g.drawImage(img, 0, 0);
      });
      return { name: named(f.name, "image/png", "-rounded"), blob: await encode(c, "image/png") };
    }),
    notes: ["Saved as PNG so the rounded corners stay transparent."],
  }),
  pad: async (i, o, ctx) => {
    const p = Math.max(0, Math.round(Number(o.padding ?? 40)));
    return {
      files: await eachFile(i, ctx, async (f) => {
        const transparent = o.transparent === true;
        const { c, srcType } = await redraw(f, (w, h) => [w + p * 2, h + p * 2], (g, img, _w, _h, W, H) => {
          if (!transparent) {
            g.fillStyle = parseColor(o.color, "#ffffff");
            g.fillRect(0, 0, W, H);
          }
          g.drawImage(img, p, p);
        });
        const mime = transparent ? "image/png" : outMime(o, srcType);
        return { name: named(f.name, mime, "-padded"), blob: await finish(c, mime, q(o)) };
      }),
    };
  },
  "aspect-pad": async (i, o, ctx) => {
    const r = ratio(String(o.ratio ?? "1:1"));
    return {
      files: await eachFile(i, ctx, async (f) => {
        const transparent = o.transparent === true;
        const { c, srcType } = await redraw(
          f,
          (w, h) => (w / h > r ? [w, Math.round(w / r)] : [Math.round(h * r), h]),
          (g, img, w, h, W, H) => {
            if (!transparent) {
              g.fillStyle = parseColor(o.color, "#ffffff");
              g.fillRect(0, 0, W, H);
            }
            g.drawImage(img, (W - w) / 2, (H - h) / 2);
          },
        );
        const mime = transparent ? "image/png" : outMime(o, srcType);
        return { name: named(f.name, mime, `-${String(o.ratio).replace(/[:/]/, "x")}`), blob: await finish(c, mime, q(o)) };
      }),
    };
  },
  "background-color": async (i, o, ctx) => ({
    files: await eachFile(i, ctx, async (f) => {
      const { c, srcType } = await redraw(f, (w, h) => [w, h], (g, img, w, h) => {
        g.fillStyle = parseColor(o.color, "#ffffff");
        g.fillRect(0, 0, w, h);
        g.drawImage(img, 0, 0);
      });
      const mime = outMime({ format: o.format ?? "same" }, srcType === "image/png" ? "image/png" : srcType);
      return { name: named(f.name, mime, "-bg"), blob: await finish(c, mime, q(o)) };
    }),
    notes: ["Only transparent areas change. Replacing a solid background needs the background remover."],
  }),
  watermark: async (i, o, ctx) => {
    const text = String(o.text ?? "").trim();
    if (!text) throw new ToolError("Type the watermark text.");
    return {
      files: await eachFile(i, ctx, async (f) => {
        const { c, srcType } = await redraw(f, (w, h) => [w, h], (g, img, w, h) => {
          g.drawImage(img, 0, 0);
          const size = Math.max(10, Math.round((Number(o.size ?? 5) / 100) * Math.min(w, h) * 1.4));
          g.font = `700 ${size}px "Helvetica Neue", Arial, sans-serif`;
          g.fillStyle = parseColor(o.color, "#ffffff");
          g.globalAlpha = Math.max(0.05, Math.min(1, Number(o.opacity ?? 40) / 100));
          g.textBaseline = "middle";
          const pos = String(o.position ?? "tile");
          const tw = g.measureText(text).width;
          const m = size;
          if (pos === "tile") {
            g.save();
            g.translate(w / 2, h / 2);
            g.rotate(-Math.PI / 6);
            const step = tw + size * 3;
            for (let y = -h; y < h; y += size * 4) for (let x = -w; x < w; x += step) g.fillText(text, x, y);
            g.restore();
          } else {
            const x = pos.includes("left") ? m : pos.includes("right") ? w - tw - m : (w - tw) / 2;
            const y = pos.includes("top") ? m : pos.includes("bottom") ? h - m : h / 2;
            g.fillText(text, x, y);
          }
          g.globalAlpha = 1;
        });
        const mime = outMime(o, srcType);
        return { name: named(f.name, mime, "-watermarked"), blob: await finish(c, mime, q(o)) };
      }),
    };
  },
  caption: async (i, o, ctx) => {
    const text = String(o.text ?? "").trim();
    if (!text) throw new ToolError("Type the text to add.");
    return {
      files: await eachFile(i, ctx, async (f) => {
        const d = await decode(f, f.name);
        const size = Math.max(12, Math.round((Number(o.size ?? 6) / 100) * d.w));
        const mode = String(o.position ?? "bottom-bar");
        const bar = mode.endsWith("bar") ? Math.round(size * 1.8) : 0;
        const c = makeCanvas(d.w, d.h + bar);
        const g = ctx2d(c);
        g.fillStyle = parseColor(o.background, "#000000");
        g.fillRect(0, 0, c.width, c.height);
        g.drawImage(d.img as CanvasImageSource, 0, mode === "top-bar" ? bar : 0);
        g.font = `800 ${size}px Impact, "Arial Black", sans-serif`;
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillStyle = parseColor(o.color, "#ffffff");
        const y = mode === "top-bar" ? bar / 2 : mode === "bottom-bar" ? d.h + bar / 2 : mode === "top" ? size : d.h - size;
        if (!bar) {
          g.lineWidth = Math.max(2, size / 10);
          g.strokeStyle = "#000000";
          g.strokeText(text, c.width / 2, y, c.width - size);
        }
        g.fillText(text, c.width / 2, y, c.width - size);
        const mime = outMime(o, d.type);
        return { name: named(f.name, mime, "-text"), blob: await finish(c, mime, q(o)) };
      }),
    };
  },
  collage: async (i, o, ctx) => {
    const fs = files(i, 2);
    const cols = Math.max(1, Math.round(Number(o.columns ?? Math.ceil(Math.sqrt(fs.length)))));
    const cell = Math.max(64, Math.round(Number(o.cell ?? 600)));
    const gap = Math.max(0, Math.round(Number(o.gap ?? 12)));
    const rows = Math.ceil(fs.length / cols);
    const W = cols * cell + (cols + 1) * gap, H = rows * cell + (rows + 1) * gap;
    const c = makeCanvas(W, H);
    const g = ctx2d(c);
    g.fillStyle = parseColor(o.background, "#ffffff");
    g.fillRect(0, 0, W, H);
    g.imageSmoothingQuality = "high";
    for (let k = 0; k < fs.length; k++) {
      ctx.progress(k / fs.length, `Placing ${k + 1} of ${fs.length}`);
      const d = await decode(fs[k], fs[k].name);
      const x = gap + (k % cols) * (cell + gap), y = gap + Math.floor(k / cols) * (cell + gap);
      const s = o.fit === "contain" ? Math.min(cell / d.w, cell / d.h) : Math.max(cell / d.w, cell / d.h);
      g.save();
      g.beginPath();
      g.rect(x, y, cell, cell);
      g.clip();
      g.drawImage(d.img as CanvasImageSource, x + (cell - d.w * s) / 2, y + (cell - d.h * s) / 2, d.w * s, d.h * s);
      g.restore();
    }
    const mime = MIME[String(o.format ?? "jpg")];
    return { files: [{ name: `collage.${EXT[mime]}`, blob: await finish(c, mime, 0.92) }] };
  },
  join: async (i, o, ctx) => {
    const fs = files(i, 2);
    const vertical = o.direction !== "horizontal";
    const ds = [];
    for (const f of fs) ds.push(await decode(f, f.name));
    const target = vertical ? Math.max(...ds.map((d) => d.w)) : Math.max(...ds.map((d) => d.h));
    const scaled = ds.map((d) => (o.match === false ? [d.w, d.h] : vertical ? [target, Math.round((d.h * target) / d.w)] : [Math.round((d.w * target) / d.h), target]));
    const gap = Math.max(0, Number(o.gap ?? 0));
    const W = vertical ? Math.max(...scaled.map((s) => s[0])) : scaled.reduce((n, s) => n + s[0], 0) + gap * (fs.length - 1);
    const H = vertical ? scaled.reduce((n, s) => n + s[1], 0) + gap * (fs.length - 1) : Math.max(...scaled.map((s) => s[1]));
    const c = makeCanvas(W, H);
    const g = ctx2d(c);
    g.fillStyle = parseColor(o.background, "#ffffff");
    g.fillRect(0, 0, W, H);
    g.imageSmoothingQuality = "high";
    let off = 0;
    ds.forEach((d, k) => {
      const [w, h] = scaled[k];
      g.drawImage(d.img as CanvasImageSource, vertical ? (W - w) / 2 : off, vertical ? off : (H - h) / 2, w, h);
      off += (vertical ? h : w) + gap;
    });
    ctx.progress(1);
    const mime = MIME[String(o.format ?? "png")];
    return { files: [{ name: `joined.${EXT[mime]}`, blob: await finish(c, mime, 0.92) }] };
  },
  split: async (i, o, ctx) => {
    const rows = Math.max(1, Math.round(Number(o.rows ?? 1))), cols = Math.max(1, Math.round(Number(o.columns ?? 3)));
    const [f] = files(i);
    const d = await decode(f, f.name);
    const out: OutFile[] = [];
    const mime = outMime(o, d.type);
    for (let r = 0; r < rows; r++) for (let cc = 0; cc < cols; cc++) {
      const x = Math.round((cc * d.w) / cols), y = Math.round((r * d.h) / rows);
      const w = Math.round(((cc + 1) * d.w) / cols) - x, h = Math.round(((r + 1) * d.h) / rows) - y;
      const c = makeCanvas(w, h);
      ctx2d(c).drawImage(d.img as CanvasImageSource, x, y, w, h, 0, 0, w, h);
      out.push({ name: named(f.name, mime, `-r${r + 1}c${cc + 1}`), blob: await finish(c, mime, q(o)) });
      ctx.progress(out.length / (rows * cols), `Tile ${out.length} of ${rows * cols}`);
    }
    return { files: out, notes: [`${rows} \u00d7 ${cols} grid. Tiles are numbered row by row, which is the order Instagram grid posts use.`] };
  },
  info: async (i) => {
    const rows: (string | number)[][] = [];
    for (const f of files(i)) {
      const d = await decode(f, f.name);
      const s = await sniff(f);
      const dpi = await readDpi(f);
      const g = (a: number, b: number): number => (b ? g(b, a % b) : a);
      const gg = g(d.w, d.h);
      rows.push([f.name, `${d.w} \u00d7 ${d.h}`, `${(d.w * d.h / 1e6).toFixed(2)} MP`, `${d.w / gg}:${d.h / gg}`, dpi ? `${dpi[0]} \u00d7 ${dpi[1]} dpi` : "Not set", s?.label ?? (f.type || "unknown"), `${(f.size / 1024).toFixed(1)} KB`]);
      if ("close" in d.img) d.img.close();
    }
    return { table: { columns: ["File", "Dimensions", "Megapixels", "Aspect ratio", "DPI", "Format", "Size"], rows }, notes: ["DPI is metadata for printing; it doesn't change the pixels. At 300 dpi, a 3000 px wide image prints 10 inches wide."] };
  },
  metadata: async (i) => {
    const [f] = files(i);
    const exifr = (await import("exifr")).default;
    let m: Record<string, unknown> | undefined;
    try {
      m = await exifr.parse(f, { tiff: true, exif: true, gps: true, iptc: true, xmp: true, icc: false, mergeOutput: true, translateValues: true, reviveValues: true });
    } catch {
      m = undefined;
    }
    const d = await decode(f, f.name);
    const rows: string[][] = [["Dimensions", `${d.w} \u00d7 ${d.h}`], ["File size", `${(f.size / 1024).toFixed(1)} KB`]];
    for (const [k, v] of Object.entries(m ?? {})) {
      if (v === undefined || v === null || k === "thumbnail" || (v instanceof Uint8Array)) continue;
      rows.push([k, v instanceof Date ? v.toISOString() : Array.isArray(v) ? v.join(", ") : typeof v === "object" ? JSON.stringify(v) : String(v)]);
    }
    const gps = m && typeof m.latitude === "number" ? `${(m.latitude as number).toFixed(6)}, ${(m.longitude as number).toFixed(6)}` : null;
    return {
      table: { columns: ["Field", "Value"], rows },
      warnings: gps ? [`This photo contains its GPS location (${gps}). Anyone you send it to can see where it was taken. Use \u201cRemove EXIF Metadata\u201d before sharing.`] : [],
      notes: rows.length <= 2 ? ["No EXIF, IPTC or XMP metadata found in this file."] : [],
    };
  },
  "strip-metadata": async (i, o, ctx) => ({
    files: await eachFile(i, ctx, async (f) => {
      const lossless = await stripMetadata(f);
      if (lossless) return { name: named(f.name, lossless.type, "-clean"), blob: lossless };
      const { c, srcType } = await redraw(f, (w, h) => [w, h], (g, img) => g.drawImage(img, 0, 0));
      const mime = outMime({ format: "same" }, srcType);
      return { name: named(f.name, mime, "-clean"), blob: await finish(c, mime, 0.95) };
    }),
    notes: ["JPEG and PNG are cleaned losslessly (the pixels aren't re-encoded); the colour profile is kept so colours don't shift. Other formats are re-encoded at high quality."],
  }),
  palette: async (i, o) => {
    const [f] = files(i);
    const n = Math.max(2, Math.min(16, Number(o.count ?? 6)));
    const p = await palette(f, n);
    return {
      table: { columns: ["Colour", "Hex", "RGB", "Share"], rows: p.map((c) => ["\u25a0", c.hex.toUpperCase(), `rgb(${parseInt(c.hex.slice(1, 3), 16)}, ${parseInt(c.hex.slice(3, 5), 16)}, ${parseInt(c.hex.slice(5, 7), 16)})`, `${(c.share * 100).toFixed(1)}%`]) },
      text: p.map((c) => c.hex.toUpperCase()).join("\n"),
      previews: [swatches(p)],
      files: [{ name: `${baseName(f.name)}-palette.svg`, blob: swatches(p) }, { name: `${baseName(f.name)}-palette.css`, blob: new Blob([`:root {\n${p.map((c, k) => `  --color-${k + 1}: ${c.hex};`).join("\n")}\n}\n`], { type: "text/css" }) }],
    };
  },
  "dominant-color": async (i) => {
    const [f] = files(i);
    const [top] = await palette(f, 5);
    const avgP = await (async () => {
      const d = await decode(f, f.name);
      const c = makeCanvas(1, 1);
      ctx2d(c).drawImage(d.img as CanvasImageSource, 0, 0, 1, 1);
      const px = ctx2d(c).getImageData(0, 0, 1, 1).data;
      return "#" + [px[0], px[1], px[2]].map((v) => v.toString(16).padStart(2, "0")).join("");
    })();
    return { stats: [{ label: "Dominant colour", value: top.hex.toUpperCase() }, { label: "Covers", value: `${(top.share * 100).toFixed(1)}% of the image` }, { label: "Average colour", value: avgP.toUpperCase() }], previews: [swatches([top, { hex: avgP, share: 0 }])] };
  },
  "to-base64": async (i, o) => {
    const [f] = files(i);
    const b = new Uint8Array(await f.arrayBuffer());
    let s = "";
    for (let k = 0; k < b.length; k += 0x8000) s += String.fromCharCode(...b.subarray(k, k + 0x8000));
    const b64 = btoa(s);
    const type = (await sniff(f))?.mime ?? f.type ?? "application/octet-stream";
    const mode = String(o.output ?? ctx_param(o));
    const dataUrl = `data:${type};base64,${b64}`;
    const text = mode === "raw" ? b64 : mode === "css" ? `background-image: url("${dataUrl}");` : mode === "html" ? `<img src="${dataUrl}" alt="">` : dataUrl;
    return { text, stats: [{ label: "Original", value: `${(f.size / 1024).toFixed(1)} KB` }, { label: "Base64 length", value: `${(text.length / 1024).toFixed(1)} KB (+${Math.round((b64.length / f.size - 1) * 100)}%)` }] };
  },
  "from-base64": async (i) => {
    const raw = (i.text ?? "").trim();
    if (!raw) throw new ToolError("Paste a Base64 string or a data: URL.");
    const m = raw.match(/^data:([^;,]+)?(;base64)?,(.*)$/s);
    const b64 = (m ? m[3] : raw).replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/");
    let bin: string;
    try {
      bin = atob(b64);
    } catch {
      throw new ToolError("That isn't valid Base64.");
    }
    const bytes = new Uint8Array(bin.length);
    for (let k = 0; k < bin.length; k++) bytes[k] = bin.charCodeAt(k);
    const s = await sniff(new Blob([bytes]));
    if (!s || !s.mime.startsWith("image/")) throw new ToolError(`This decodes to ${s ? `a ${s.label}` : "data that isn't an image"}. Use \u201cBase64 to File\u201d for other file types.`);
    const blob = new Blob([bytes], { type: s.mime });
    const d = await decode(blob);
    return { files: [{ name: `image.${s.ext}`, blob }], stats: [{ label: "Format", value: s.label }, { label: "Dimensions", value: `${d.w} \u00d7 ${d.h}` }, { label: "Size", value: `${(blob.size / 1024).toFixed(1)} KB` }] };
  },
  "png-to-ico": async (i, o, ctx) => {
    const sizes = String(o.sizes ?? "16,32,48,64,128,256").split(",").map((s) => Number(s.trim())).filter((n) => n > 0 && n <= 256);
    if (!sizes.length) throw new ToolError("Pick at least one icon size up to 256.");
    return {
      files: await eachFile(i, ctx, async (f) => {
        const d = await decode(f, f.name);
        return { name: `${baseName(f.name)}.ico`, blob: await buildIco(d.img as ImageBitmap, sizes) };
      }),
      notes: [`Contains ${sizes.join(", ")} px sizes. Square source images look best; others are stretched to square.`],
    };
  },
  favicon: async (i, o) => {
    const [f] = files(i);
    const d = await decode(f, f.name);
    const out: OutFile[] = [];
    const png = async (s: number, name: string, padPct = 0, bg?: string) => {
      const c = makeCanvas(s, s);
      const g = ctx2d(c);
      g.imageSmoothingQuality = "high";
      if (bg) {
        g.fillStyle = bg;
        g.fillRect(0, 0, s, s);
      }
      const p = Math.round(s * padPct);
      g.drawImage(d.img as CanvasImageSource, p, p, s - 2 * p, s - 2 * p);
      out.push({ name, blob: await encode(c, "image/png") });
    };
    out.push({ name: "favicon.ico", blob: await buildIco(d.img as ImageBitmap, [16, 32, 48]) });
    await png(16, "favicon-16x16.png");
    await png(32, "favicon-32x32.png");
    await png(180, "apple-touch-icon.png", 0.1, parseColor(o.background, "#ffffff"));
    await png(192, "android-chrome-192x192.png");
    await png(512, "android-chrome-512x512.png");
    await png(512, "maskable-512x512.png", 0.12, parseColor(o.background, "#ffffff"));
    const name = String(o.name ?? "My Site");
    const manifest = { name, short_name: name.slice(0, 12), icons: [{ src: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" }, { src: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" }, { src: "/maskable-512x512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }], theme_color: parseColor(o.theme, "#ffffff"), background_color: parseColor(o.background, "#ffffff"), display: "standalone" };
    out.push({ name: "site.webmanifest", blob: new Blob([JSON.stringify(manifest, null, 2)], { type: "application/manifest+json" }) });
    const html = `<link rel="icon" href="/favicon.ico" sizes="48x48">\n<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">\n<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n<link rel="manifest" href="/site.webmanifest">\n<meta name="theme-color" content="${manifest.theme_color}">`;
    out.push({ name: "favicon-snippet.html", blob: new Blob([html], { type: "text/html" }) });
    return { files: out, text: html, lang: "html", notes: ["Put the files in your site's root folder and paste the snippet into <head>."] };
  },
  "app-icons": async (i, o) => {
    const [f] = files(i);
    const d = await decode(f, f.name);
    const sets: Record<string, [string, number][]> = {
      ios: [["ios/AppIcon-20@2x.png", 40], ["ios/AppIcon-20@3x.png", 60], ["ios/AppIcon-29@2x.png", 58], ["ios/AppIcon-29@3x.png", 87], ["ios/AppIcon-40@2x.png", 80], ["ios/AppIcon-40@3x.png", 120], ["ios/AppIcon-60@2x.png", 120], ["ios/AppIcon-60@3x.png", 180], ["ios/AppIcon-76.png", 76], ["ios/AppIcon-76@2x.png", 152], ["ios/AppIcon-83.5@2x.png", 167], ["ios/AppIcon-1024.png", 1024]],
      android: [["android/mipmap-mdpi/ic_launcher.png", 48], ["android/mipmap-hdpi/ic_launcher.png", 72], ["android/mipmap-xhdpi/ic_launcher.png", 96], ["android/mipmap-xxhdpi/ic_launcher.png", 144], ["android/mipmap-xxxhdpi/ic_launcher.png", 192], ["android/playstore-icon.png", 512]],
    };
    const which = String(o.platform ?? "both");
    const list = which === "both" ? [...sets.ios, ...sets.android] : sets[which];
    const out: OutFile[] = [];
    for (const [name, s] of list) {
      const c = makeCanvas(s, s);
      const g = ctx2d(c);
      g.imageSmoothingQuality = "high";
      if (name.startsWith("ios/")) {
        g.fillStyle = parseColor(o.background, "#ffffff");
        g.fillRect(0, 0, s, s);
      }
      g.drawImage(d.img as CanvasImageSource, 0, 0, s, s);
      out.push({ name: name.replace(/\//g, "_"), blob: await encode(c, "image/png") });
    }
    return { files: out, notes: ["iOS icons are flattened onto your background colour because the App Store rejects transparency.", "Use a square source of at least 1024 \u00d7 1024 px for sharp results."] };
  },
  "contact-sheet": async (i, o, ctx) => {
    const fs = files(i);
    const cols = Math.max(1, Number(o.columns ?? 4)), cell = 300, label = 28, gap = 16;
    const rows = Math.ceil(fs.length / cols);
    const c = makeCanvas(cols * cell + (cols + 1) * gap, rows * (cell + label) + (rows + 1) * gap);
    const g = ctx2d(c);
    g.fillStyle = "#ffffff";
    g.fillRect(0, 0, c.width, c.height);
    g.font = "14px Arial, sans-serif";
    g.fillStyle = "#222222";
    for (let k = 0; k < fs.length; k++) {
      ctx.progress(k / fs.length);
      const d = await decode(fs[k], fs[k].name);
      const x = gap + (k % cols) * (cell + gap), y = gap + Math.floor(k / cols) * (cell + label + gap);
      const s = Math.min(cell / d.w, cell / d.h);
      g.drawImage(d.img as CanvasImageSource, x + (cell - d.w * s) / 2, y + (cell - d.h * s) / 2, d.w * s, d.h * s);
      g.fillText(`${fs[k].name.slice(0, 32)} \u00b7 ${d.w}\u00d7${d.h}`, x, y + cell + 18, cell);
    }
    return { files: [{ name: "contact-sheet.jpg", blob: await finish(c, "image/jpeg", 0.9) }] };
  },
  "sequence-to-gif": async (i, o, ctx) => {
    const fs = files(i, 2);
    const { GIFEncoder, quantize, applyPalette } = await import("gifenc");
    const delay = Math.max(20, Number(o.delay ?? 500));
    const first = await decode(fs[0], fs[0].name);
    const maxW = Number(o.width) || Math.min(first.w, 800);
    const W = Math.round(maxW), H = Math.round((first.h * maxW) / first.w);
    const gif = GIFEncoder();
    for (let k = 0; k < fs.length; k++) {
      ctx.progress(k / fs.length, `Frame ${k + 1} of ${fs.length}`);
      const d = k === 0 ? first : await decode(fs[k], fs[k].name);
      const c = makeCanvas(W, H);
      const g = ctx2d(c);
      g.fillStyle = "#ffffff";
      g.fillRect(0, 0, W, H);
      const s = Math.min(W / d.w, H / d.h);
      g.drawImage(d.img as CanvasImageSource, (W - d.w * s) / 2, (H - d.h * s) / 2, d.w * s, d.h * s);
      const data = g.getImageData(0, 0, W, H).data;
      const pal = quantize(data, 256);
      gif.writeFrame(applyPalette(data, pal), W, H, { palette: pal, delay, repeat: o.loop === false ? -1 : 0 });
    }
    gif.finish();
    const blob = new Blob([gif.bytes() as BlobPart], { type: "image/gif" });
    return { files: [{ name: "animation.gif", blob }], stats: [{ label: "Frames", value: String(fs.length) }, { label: "Size", value: `${W} \u00d7 ${H}` }, { label: "Duration", value: `${((fs.length * delay) / 1000).toFixed(1)} s` }] };
  },
  "gif-frames": async (i, o, ctx) => {
    const [f] = files(i);
    const { parseGIF, decompressFrames } = await import("gifuct-js");
    const gif = parseGIF(await f.arrayBuffer());
    const frames = decompressFrames(gif, true);
    if (!frames.length) throw new ToolError("This GIF has no frames.");
    const W = gif.lsd.width, H = gif.lsd.height;
    const full = makeCanvas(W, H);
    const g = ctx2d(full);
    const mime = MIME[String(ctx.params.to ?? o.format ?? "png")];
    const out: OutFile[] = [];
    let prev: ImageData | null = null;
    for (let k = 0; k < frames.length; k++) {
      const fr = frames[k];
      if (fr.disposalType === 3) prev = g.getImageData(0, 0, W, H);
      const patch = new ImageData(new Uint8ClampedArray(fr.patch), fr.dims.width, fr.dims.height);
      const tmp = makeCanvas(fr.dims.width, fr.dims.height);
      ctx2d(tmp).putImageData(patch, 0, 0);
      g.drawImage(tmp as CanvasImageSource, fr.dims.left, fr.dims.top);
      out.push({ name: named(f.name, mime, `-frame-${String(k + 1).padStart(3, "0")}`), blob: await finish(full, mime, 0.92) });
      if (fr.disposalType === 2) g.clearRect(fr.dims.left, fr.dims.top, fr.dims.width, fr.dims.height);
      else if (fr.disposalType === 3 && prev) g.putImageData(prev, 0, 0);
      ctx.progress((k + 1) / frames.length, `Frame ${k + 1} of ${frames.length}`);
    }
    return { files: out, stats: [{ label: "Frames", value: String(frames.length) }, { label: "Size", value: `${W} \u00d7 ${H}` }, { label: "Duration", value: `${(frames.reduce((n, x) => n + (x.delay || 100), 0) / 1000).toFixed(2)} s` }] };
  },
  "gif-to-sprite": async (i, o) => {
    const [f] = files(i);
    const { parseGIF, decompressFrames } = await import("gifuct-js");
    const gif = parseGIF(await f.arrayBuffer());
    const frames = decompressFrames(gif, true);
    if (!frames.length) throw new ToolError("This GIF has no frames.");
    const W = gif.lsd.width, H = gif.lsd.height;
    const cols = Number(o.columns) || frames.length;
    const rows = Math.ceil(frames.length / cols);
    const sheet = makeCanvas(W * cols, H * rows);
    const full = makeCanvas(W, H);
    const g = ctx2d(full);
    frames.forEach((fr, k) => {
      const tmp = makeCanvas(fr.dims.width, fr.dims.height);
      ctx2d(tmp).putImageData(new ImageData(new Uint8ClampedArray(fr.patch), fr.dims.width, fr.dims.height), 0, 0);
      g.drawImage(tmp as CanvasImageSource, fr.dims.left, fr.dims.top);
      ctx2d(sheet).drawImage(full as CanvasImageSource, (k % cols) * W, Math.floor(k / cols) * H);
      if (fr.disposalType === 2) g.clearRect(fr.dims.left, fr.dims.top, fr.dims.width, fr.dims.height);
    });
    const css = `.sprite {\n  width: ${W}px;\n  height: ${H}px;\n  background: url("${baseName(f.name)}-sprite.png") 0 0;\n  animation: play ${(frames.reduce((n, x) => n + (x.delay || 100), 0) / 1000).toFixed(2)}s steps(${frames.length}) infinite;\n}\n@keyframes play { to { background-position: -${W * frames.length}px 0; } }\n`;
    return { files: [{ name: `${baseName(f.name)}-sprite.png`, blob: await encode(sheet, "image/png") }, { name: "sprite.css", blob: new Blob([cols === frames.length ? css : "/* multi-row sheet: animate rows yourself */\n" + css], { type: "text/css" }) }], stats: [{ label: "Frames", value: String(frames.length) }, { label: "Sheet size", value: `${sheet.width} \u00d7 ${sheet.height}` }] };
  },
};

function ctx_param(o: Record<string, any>) {
  return o.output ?? "dataurl";
}

export type { ToolOutput };

// added from the Dec 2026 growth plan
Object.assign(processors, IMAGE_2026);
