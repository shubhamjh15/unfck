/**
 * Photo pipeline: orient (90\u00b0 steps, flips, straighten with auto-zoom) ->
 * crop -> per-pixel adjustments -> convolution (blur / unsharp mask).
 * Pure canvas + typed arrays; runs at preview size live and full size on export.
 */

export interface Adjust {
  exposure: number;
  contrast: number;
  highlights: number;
  shadows: number;
  whites: number;
  blacks: number;
  temperature: number;
  tint: number;
  saturation: number;
  vibrance: number;
  hue: number;
  sharpen: number;
  blur: number;
  vignette: number;
  grain: number;
  fade: number;
}

export const ZERO: Adjust = { exposure: 0, contrast: 0, highlights: 0, shadows: 0, whites: 0, blacks: 0, temperature: 0, tint: 0, saturation: 0, vibrance: 0, hue: 0, sharpen: 0, blur: 0, vignette: 0, grain: 0, fade: 0 };

export const FILTERS: { name: string; a: Partial<Adjust> }[] = [
  { name: "Original", a: {} },
  { name: "Vivid", a: { contrast: 18, vibrance: 40, saturation: 8, sharpen: 15 } },
  { name: "Punch", a: { contrast: 32, blacks: 12, vibrance: 22, sharpen: 20 } },
  { name: "Matte", a: { contrast: -12, fade: 45, saturation: -10, shadows: 18 } },
  { name: "Film", a: { contrast: 10, fade: 25, temperature: 12, grain: 28, saturation: -8, vignette: 18 } },
  { name: "Warm", a: { temperature: 32, tint: 6, vibrance: 12 } },
  { name: "Cool", a: { temperature: -30, tint: -4, contrast: 6 } },
  { name: "Mono", a: { saturation: -100, contrast: 12 } },
  { name: "Noir", a: { saturation: -100, contrast: 45, blacks: 22, vignette: 35, grain: 18 } },
  { name: "Sepia", a: { saturation: -70, temperature: 45, tint: 8, fade: 18 } },
  { name: "Chrome", a: { contrast: 22, saturation: 18, highlights: -18, shadows: 12, sharpen: 25 } },
  { name: "Faded", a: { fade: 60, contrast: -18, saturation: -22, temperature: 6 } },
  { name: "Cinema", a: { contrast: 18, temperature: -8, tint: -8, vignette: 30, highlights: -22, shadows: 10, saturation: -6 } },
  { name: "Dream", a: { exposure: 8, blur: 6, fade: 22, highlights: 18, vibrance: 14 } },
];

export interface Geometry {
  rot: 0 | 90 | 180 | 270;
  flipH: boolean;
  flipV: boolean;
  straighten: number;
  /** crop as fractions of the straightened frame */
  crop: { x: number; y: number; w: number; h: number };
}
export const GEO0: Geometry = { rot: 0, flipH: false, flipV: false, straighten: 0, crop: { x: 0, y: 0, w: 1, h: 1 } };

const cv = (w: number, h: number) => {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
};

/** Size of the oriented frame (before crop) for a w\u00d7h source. */
export function orientedSize(w: number, h: number, g: Geometry) {
  return g.rot % 180 ? { w: h, h: w } : { w, h };
}

/** Orient + straighten into a canvas the size of the oriented frame \u00d7 scale. */
export function orient(src: CanvasImageSource & { width: number; height: number }, g: Geometry, scale: number) {
  const { w, h } = orientedSize(src.width, src.height, g);
  const c = cv(w * scale, h * scale);
  const x = c.getContext("2d")!;
  x.imageSmoothingQuality = "high";
  const th = (g.straighten * Math.PI) / 180;
  const cs = Math.abs(Math.cos(th));
  const sn = Math.abs(Math.sin(th));
  // zoom so the rotated image still covers the frame (no empty corners)
  const zoom = th ? Math.max((w * cs + h * sn) / w, (w * sn + h * cs) / h) : 1;
  x.translate(c.width / 2, c.height / 2);
  x.rotate(th);
  x.scale(zoom * scale * (g.flipH ? -1 : 1), zoom * scale * (g.flipV ? -1 : 1));
  x.rotate((g.rot * Math.PI) / 180);
  x.drawImage(src, -src.width / 2, -src.height / 2);
  return c;
}

/** Crop a canvas by the fractional rect. */
export function crop(c: HTMLCanvasElement, r: Geometry["crop"]) {
  if (r.x <= 0 && r.y <= 0 && r.w >= 1 && r.h >= 1) return c;
  const o = cv(c.width * r.w, c.height * r.h);
  o.getContext("2d")!.drawImage(c, c.width * r.x, c.height * r.y, c.width * r.w, c.height * r.h, 0, 0, o.width, o.height);
  return o;
}

const smooth = (a: number, b: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function boxBlur(src: Uint8ClampedArray, w: number, h: number, r: number) {
  r = Math.max(1, Math.round(r));
  const tmp = new Float32Array(w * h * 4);
  const out = new Uint8ClampedArray(src.length);
  const win = r * 2 + 1;
  // horizontal
  for (let y = 0; y < h; y++) {
    const row = y * w * 4;
    for (let ch = 0; ch < 4; ch++) {
      let acc = 0;
      for (let i = -r; i <= r; i++) acc += src[row + Math.min(w - 1, Math.max(0, i)) * 4 + ch];
      for (let x = 0; x < w; x++) {
        tmp[row + x * 4 + ch] = acc / win;
        acc += src[row + Math.min(w - 1, x + r + 1) * 4 + ch] - src[row + Math.max(0, x - r) * 4 + ch];
      }
    }
  }
  // vertical
  for (let x = 0; x < w; x++)
    for (let ch = 0; ch < 4; ch++) {
      let acc = 0;
      for (let i = -r; i <= r; i++) acc += tmp[Math.min(h - 1, Math.max(0, i)) * w * 4 + x * 4 + ch];
      for (let y = 0; y < h; y++) {
        out[y * w * 4 + x * 4 + ch] = acc / win;
        acc += tmp[Math.min(h - 1, y + r + 1) * w * 4 + x * 4 + ch] - tmp[Math.max(0, y - r) * w * 4 + x * 4 + ch];
      }
    }
  return out;
}
/** ~Gaussian: three box passes. */
export function gaussian(src: Uint8ClampedArray, w: number, h: number, r: number) {
  const b = Math.max(1, r / 1.7);
  return boxBlur(boxBlur(boxBlur(src, w, h, b), w, h, b), w, h, b);
}

/**
 * Apply all adjustments in place on an ImageData.
 * `scale` = pixels of this buffer per full-res pixel (so blur/sharpen radii match the export).
 */
export function adjust(id: ImageData, a: Adjust, scale = 1) {
  const { width: w, height: h } = id;
  let d = id.data;
  // convolution first (on the source tones)
  if (a.blur > 0) {
    const r = (a.blur / 100) * 0.03 * Math.max(w, h);
    d.set(gaussian(d, w, h, r));
  }
  if (a.sharpen > 0) {
    const bl = gaussian(d, w, h, Math.max(1, 1.4 * scale * 2));
    const amt = (a.sharpen / 100) * 1.6;
    for (let i = 0; i < d.length; i += 4) {
      d[i] = d[i] + (d[i] - bl[i]) * amt;
      d[i + 1] = d[i + 1] + (d[i + 1] - bl[i + 1]) * amt;
      d[i + 2] = d[i + 2] + (d[i + 2] - bl[i + 2]) * amt;
    }
  }
  // tone LUT: exposure, levels (blacks/whites), contrast
  const lut = new Float32Array(256);
  const ex = 2 ** ((a.exposure / 100) * 2);
  const bp = (a.blacks / 100) * 0.25;
  const wp = 1 - (a.whites / 100) * 0.25;
  const ct = a.contrast / 100;
  const cf = ct >= 0 ? 1 + ct * 1.4 : 1 + ct * 0.9;
  for (let i = 0; i < 256; i++) {
    let v = (i / 255) * ex;
    v = (v - bp) / Math.max(0.05, wp - bp);
    v = (v - 0.5) * cf + 0.5;
    lut[i] = v;
  }
  const sh = a.shadows / 100;
  const hl = a.highlights / 100;
  const tmp = (a.temperature / 100) * 0.12;
  const tn = (a.tint / 100) * 0.1;
  const sat = 1 + a.saturation / 100;
  const vib = a.vibrance / 100;
  const fade = (a.fade / 100) * 0.16;
  const vig = a.vignette / 100;
  const gr = (a.grain / 100) * 0.16;
  // hue rotation matrix
  const hr = (a.hue * Math.PI) / 180;
  const cH = Math.cos(hr),
    sH = Math.sin(hr);
  const m = [
    0.213 + cH * 0.787 - sH * 0.213, 0.715 - cH * 0.715 - sH * 0.715, 0.072 - cH * 0.072 + sH * 0.928,
    0.213 - cH * 0.213 + sH * 0.143, 0.715 + cH * 0.285 + sH * 0.14, 0.072 - cH * 0.072 - sH * 0.283,
    0.213 - cH * 0.213 - sH * 0.787, 0.715 - cH * 0.715 + sH * 0.715, 0.072 + cH * 0.928 + sH * 0.072,
  ];
  const doHue = a.hue !== 0;
  const cx = w / 2,
    cy = h / 2;
  const maxd = Math.hypot(cx, cy);
  let seed = 9001;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      let r = lut[d[i]];
      let g = lut[d[i + 1]];
      let b = lut[d[i + 2]];
      if (sh || hl) {
        const L = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        const Lc = Math.max(0.0001, Math.min(1, L));
        let L2 = Lc;
        if (sh) L2 += sh * 0.45 * (1 - smooth(0, 0.55, Lc)) * (sh > 0 ? 1 - Lc : Lc);
        if (hl) L2 += hl * 0.45 * smooth(0.45, 1, Lc) * (hl > 0 ? 1 - Lc : Lc);
        const k = L2 / Lc;
        r *= k;
        g *= k;
        b *= k;
      }
      if (tmp || tn) {
        r += tmp;
        b -= tmp;
        g -= tn;
        r += tn * 0.3;
        b += tn * 0.3;
      }
      if (doHue) {
        const r2 = m[0] * r + m[1] * g + m[2] * b;
        const g2 = m[3] * r + m[4] * g + m[5] * b;
        const b2 = m[6] * r + m[7] * g + m[8] * b;
        r = r2;
        g = g2;
        b = b2;
      }
      if (sat !== 1 || vib) {
        const L = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        let s = sat;
        if (vib) {
          const mx = Math.max(r, g, b),
            mn = Math.min(r, g, b);
          const cur = mx - mn;
          s *= 1 + vib * (1 - Math.min(1, cur * 1.6));
        }
        r = L + (r - L) * s;
        g = L + (g - L) * s;
        b = L + (b - L) * s;
      }
      if (fade) {
        r = fade + r * (1 - fade * 1.3);
        g = fade + g * (1 - fade * 1.3);
        b = fade + b * (1 - fade * 1.3);
      }
      if (vig) {
        const dd = Math.hypot(x - cx, y - cy) / maxd;
        const f = smooth(0.35, 1.1, dd);
        if (vig > 0) {
          const k = 1 - vig * 0.85 * f;
          r *= k;
          g *= k;
          b *= k;
        } else {
          const k = -vig * 0.8 * f;
          r += (1 - r) * k;
          g += (1 - g) * k;
          b += (1 - b) * k;
        }
      }
      if (gr) {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        const n = ((seed >>> 8) / 16777216 - 0.5) * gr;
        r += n;
        g += n;
        b += n;
      }
      d[i] = r * 255;
      d[i + 1] = g * 255;
      d[i + 2] = b * 255;
    }
  }
  d = id.data;
  return id;
}

export const isZero = (a: Adjust) => Object.entries(a).every(([, v]) => v === 0);

/** Render geometry + adjustments at a given scale; returns a canvas. */
export function renderPhoto(src: CanvasImageSource & { width: number; height: number }, g: Geometry, a: Adjust, scale: number, skipAdjust = false) {
  const c = crop(orient(src, g, scale), g.crop);
  if (skipAdjust || isZero(a)) return c;
  const x = c.getContext("2d", { willReadFrequently: true })!;
  const id = x.getImageData(0, 0, c.width, c.height);
  adjust(id, a, scale);
  x.putImageData(id, 0, 0);
  return c;
}

/** RGB + luminance histograms (256 bins each) of a canvas. */
export function histogram(c: HTMLCanvasElement) {
  const s = Math.min(1, 300 / Math.max(c.width, c.height));
  const t = cv(c.width * s, c.height * s);
  const x = t.getContext("2d", { willReadFrequently: true })!;
  x.drawImage(c, 0, 0, t.width, t.height);
  const d = x.getImageData(0, 0, t.width, t.height).data;
  const R = new Uint32Array(256),
    G = new Uint32Array(256),
    B = new Uint32Array(256),
    L = new Uint32Array(256);
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] < 8) continue;
    R[d[i]]++;
    G[d[i + 1]]++;
    B[d[i + 2]]++;
    L[Math.round(0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2])]++;
  }
  return { R, G, B, L };
}

/** Auto-enhance: stretch levels to the 0.5\u201399.5% luminance range, fix exposure and lift dull colour. */
export function autoAdjust(c: HTMLCanvasElement): Partial<Adjust> {
  const { L, R, B } = histogram(c);
  const total = L.reduce((s, v) => s + v, 0) || 1;
  const pct = (p: number) => {
    let acc = 0;
    for (let i = 0; i < 256; i++) {
      acc += L[i];
      if (acc >= total * p) return i / 255;
    }
    return 1;
  };
  const lo = pct(0.005);
  const hi = pct(0.995);
  const mid = pct(0.5);
  const mean = (h: Uint32Array) => h.reduce((s, v, i) => s + v * i, 0) / (h.reduce((s, v) => s + v, 0) || 1) / 255;
  const cast = mean(R) - mean(B);
  const clamp = (v: number, a = -100, b = 100) => Math.round(Math.max(a, Math.min(b, v)));
  return {
    blacks: clamp((lo / 0.25) * 100, 0, 60),
    whites: clamp(((1 - hi) / 0.25) * 100, 0, 60),
    exposure: clamp((0.46 - mid) * 120, -40, 40),
    contrast: clamp((0.75 - (hi - lo)) * 60, -10, 30),
    vibrance: 18,
    temperature: clamp(-cast * 120, -25, 25),
  };
}
