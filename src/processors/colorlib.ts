/**
 * Colour maths (CSS Color 4): parsing, sRGB <-> HSL/HSV/HWB/CMYK/XYZ/Lab/OKLab/OKLCH,
 * WCAG and APCA contrast, harmonies, OKLCH shade scales, mixing, names, CVD simulation.
 */

export interface RGBA {
  r: number; // 0..255
  g: number;
  b: number;
  a: number; // 0..1
}

const NAMES_RAW =
  "aliceblue:f0f8ff,antiquewhite:faebd7,aqua:00ffff,aquamarine:7fffd4,azure:f0ffff,beige:f5f5dc,bisque:ffe4c4,black:000000,blanchedalmond:ffebcd,blue:0000ff,blueviolet:8a2be2,brown:a52a2a,burlywood:deb887,cadetblue:5f9ea0,chartreuse:7fff00,chocolate:d2691e,coral:ff7f50,cornflowerblue:6495ed,cornsilk:fff8dc,crimson:dc143c,cyan:00ffff,darkblue:00008b,darkcyan:008b8b,darkgoldenrod:b8860b,darkgray:a9a9a9,darkgreen:006400,darkgrey:a9a9a9,darkkhaki:bdb76b,darkmagenta:8b008b,darkolivegreen:556b2f,darkorange:ff8c00,darkorchid:9932cc,darkred:8b0000,darksalmon:e9967a,darkseagreen:8fbc8f,darkslateblue:483d8b,darkslategray:2f4f4f,darkslategrey:2f4f4f,darkturquoise:00ced1,darkviolet:9400d3,deeppink:ff1493,deepskyblue:00bfff,dimgray:696969,dimgrey:696969,dodgerblue:1e90ff,firebrick:b22222,floralwhite:fffaf0,forestgreen:228b22,fuchsia:ff00ff,gainsboro:dcdcdc,ghostwhite:f8f8ff,gold:ffd700,goldenrod:daa520,gray:808080,green:008000,greenyellow:adff2f,grey:808080,honeydew:f0fff0,hotpink:ff69b4,indianred:cd5c5c,indigo:4b0082,ivory:fffff0,khaki:f0e68c,lavender:e6e6fa,lavenderblush:fff0f5,lawngreen:7cfc00,lemonchiffon:fffacd,lightblue:add8e6,lightcoral:f08080,lightcyan:e0ffff,lightgoldenrodyellow:fafad2,lightgray:d3d3d3,lightgreen:90ee90,lightgrey:d3d3d3,lightpink:ffb6c1,lightsalmon:ffa07a,lightseagreen:20b2aa,lightskyblue:87cefa,lightslategray:778899,lightslategrey:778899,lightsteelblue:b0c4de,lightyellow:ffffe0,lime:00ff00,limegreen:32cd32,linen:faf0e6,magenta:ff00ff,maroon:800000,mediumaquamarine:66cdaa,mediumblue:0000cd,mediumorchid:ba55d3,mediumpurple:9370db,mediumseagreen:3cb371,mediumslateblue:7b68ee,mediumspringgreen:00fa9a,mediumturquoise:48d1cc,mediumvioletred:c71585,midnightblue:191970,mintcream:f5fffa,mistyrose:ffe4e1,moccasin:ffe4b5,navajowhite:ffdead,navy:000080,oldlace:fdf5e6,olive:808000,olivedrab:6b8e23,orange:ffa500,orangered:ff4500,orchid:da70d6,palegoldenrod:eee8aa,palegreen:98fb98,paleturquoise:afeeee,palevioletred:db7093,papayawhip:ffefd5,peachpuff:ffdab9,peru:cd853f,pink:ffc0cb,plum:dda0dd,powderblue:b0e0e6,purple:800080,rebeccapurple:663399,red:ff0000,rosybrown:bc8f8f,royalblue:4169e1,saddlebrown:8b4513,salmon:fa8072,sandybrown:f4a460,seagreen:2e8b57,seashell:fff5ee,sienna:a0522d,silver:c0c0c0,skyblue:87ceeb,slateblue:6a5acd,slategray:708090,slategrey:708090,snow:fffafa,springgreen:00ff7f,steelblue:4682b4,tan:d2b48c,teal:008080,thistle:d8bfd8,tomato:ff6347,turquoise:40e0d0,violet:ee82ee,wheat:f5deb3,white:ffffff,whitesmoke:f5f5f5,yellow:ffff00,yellowgreen:9acd32";
export const NAMES: Record<string, string> = Object.fromEntries(NAMES_RAW.split(",").map((p) => p.split(":")));

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const num = (s: string, pctScale = 1) => (s.trim().endsWith("%") ? (parseFloat(s) / 100) * pctScale : parseFloat(s));
const hue = (s: string) => {
  const t = s.trim().toLowerCase();
  const v = parseFloat(t);
  if (t.endsWith("rad")) return (v * 180) / Math.PI;
  if (t.endsWith("grad")) return v * 0.9;
  if (t.endsWith("turn")) return v * 360;
  return v;
};
const alpha = (s?: string) => (s === undefined || s === "" ? 1 : clamp(num(s, 1)));

/* ---------------- transfer functions ---------------- */
const lin = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const gam = (c: number) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

export function toOklab({ r, g, b }: RGBA) {
  const R = lin(r / 255),
    G = lin(g / 255),
    B = lin(b / 255);
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  return { L: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, a: 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, b: 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s };
}
/** Unclamped linear-light sRGB from OKLab (for gamut checks). */
function oklabLinear(L: number, a: number, b: number) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
}
export function fromOklab(L: number, a: number, b: number, al = 1): RGBA {
  const [R, G, B] = oklabLinear(L, a, b);
  return { r: clamp(gam(R)) * 255, g: clamp(gam(G)) * 255, b: clamp(gam(B)) * 255, a: al };
}
export function toOklch(c: RGBA) {
  const { L, a, b } = toOklab(c);
  const C = Math.hypot(a, b);
  let H = (Math.atan2(b, a) * 180) / Math.PI;
  if (H < 0) H += 360;
  return { L, C, H: C < 1e-4 ? 0 : H };
}
const inGamut = (L: number, C: number, H: number) => oklabLinear(L, C * Math.cos((H * Math.PI) / 180), C * Math.sin((H * Math.PI) / 180)).every((v) => v >= -1e-4 && v <= 1 + 1e-4);
/** OKLCH -> sRGB, reducing chroma until it fits the gamut (CSS Color 4 style). */
export function fromOklch(L: number, C: number, H: number, al = 1): RGBA {
  L = clamp(L);
  let lo = 0,
    hi = C;
  if (!inGamut(L, C, H)) {
    for (let i = 0; i < 24; i++) {
      const mid = (lo + hi) / 2;
      if (inGamut(L, mid, H)) lo = mid;
      else hi = mid;
    }
    C = lo;
  }
  return fromOklab(L, C * Math.cos((H * Math.PI) / 180), C * Math.sin((H * Math.PI) / 180), al);
}

export function toXyz({ r, g, b }: RGBA) {
  const R = lin(r / 255),
    G = lin(g / 255),
    B = lin(b / 255);
  return { x: 0.4124564 * R + 0.3575761 * G + 0.1804375 * B, y: 0.2126729 * R + 0.7151522 * G + 0.072175 * B, z: 0.0193339 * R + 0.119192 * G + 0.9503041 * B };
}
export function toLab(c: RGBA) {
  const { x, y, z } = toXyz(c);
  const f = (t: number) => (t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116);
  const fx = f(x / 0.95047),
    fy = f(y / 1),
    fz = f(z / 1.08883);
  return { L: 116 * fy - 16, a: 500 * (fx - fy), b: 200 * (fy - fz) };
}
function fromLab(L: number, A: number, B: number, al = 1): RGBA {
  const fy = (L + 16) / 116,
    fx = fy + A / 500,
    fz = fy - B / 200;
  const inv = (t: number) => (t ** 3 > 216 / 24389 ? t ** 3 : (116 * t - 16) / (24389 / 27));
  const x = inv(fx) * 0.95047,
    y = (L > 8 ? fy ** 3 : L / (24389 / 27)) * 1,
    z = inv(fz) * 1.08883;
  const R = 3.2404542 * x - 1.5371385 * y - 0.4985314 * z,
    G = -0.969266 * x + 1.8760108 * y + 0.041556 * z,
    Bl = 0.0556434 * x - 0.2040259 * y + 1.0572252 * z;
  return { r: clamp(gam(R)) * 255, g: clamp(gam(G)) * 255, b: clamp(gam(Bl)) * 255, a: al };
}

export function toHsl({ r, g, b }: RGBA) {
  r /= 255;
  g /= 255;
  b /= 255;
  const mx = Math.max(r, g, b),
    mn = Math.min(r, g, b);
  const l = (mx + mn) / 2;
  const d = mx - mn;
  let h = 0,
    s = 0;
  if (d) {
    s = d / (1 - Math.abs(2 * l - 1));
    h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return { h, s: s * 100, l: l * 100 };
}
export function fromHsl(h: number, s: number, l: number, a = 1): RGBA {
  s = clamp(s / 100);
  l = clamp(l / 100);
  h = ((h % 360) + 360) % 360;
  const k = (n: number) => (n + h / 30) % 12;
  const A = s * Math.min(l, 1 - l);
  const f = (n: number) => l - A * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return { r: f(0) * 255, g: f(8) * 255, b: f(4) * 255, a };
}
export function toHsv(c: RGBA) {
  const r = c.r / 255,
    g = c.g / 255,
    b = c.b / 255;
  const mx = Math.max(r, g, b),
    mn = Math.min(r, g, b);
  return { h: toHsl(c).h, s: mx ? ((mx - mn) / mx) * 100 : 0, v: mx * 100 };
}
export function fromHsv(h: number, s: number, v: number, a = 1): RGBA {
  s /= 100;
  v /= 100;
  const f = (n: number) => {
    const k = (n + h / 60) % 6;
    return v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
  };
  return { r: f(5) * 255, g: f(3) * 255, b: f(1) * 255, a };
}
export function toHwb(c: RGBA) {
  const { h } = toHsl(c);
  return { h, w: (Math.min(c.r, c.g, c.b) / 255) * 100, b: (1 - Math.max(c.r, c.g, c.b) / 255) * 100 };
}
function fromHwb(h: number, w: number, bl: number, a = 1): RGBA {
  w /= 100;
  bl /= 100;
  if (w + bl >= 1) {
    const g = (w / (w + bl)) * 255;
    return { r: g, g, b: g, a };
  }
  const base = fromHsl(h, 100, 50);
  const f = (v: number) => (v / 255) * (1 - w - bl) + w;
  return { r: f(base.r) * 255, g: f(base.g) * 255, b: f(base.b) * 255, a };
}
export function toCmyk({ r, g, b }: RGBA) {
  const R = r / 255,
    G = g / 255,
    B = b / 255;
  const k = 1 - Math.max(R, G, B);
  if (k >= 1) return { c: 0, m: 0, y: 0, k: 100 };
  return { c: ((1 - R - k) / (1 - k)) * 100, m: ((1 - G - k) / (1 - k)) * 100, y: ((1 - B - k) / (1 - k)) * 100, k: k * 100 };
}
export const fromCmyk = (c: number, m: number, y: number, k: number): RGBA => ({ r: 255 * (1 - c / 100) * (1 - k / 100), g: 255 * (1 - m / 100) * (1 - k / 100), b: 255 * (1 - y / 100) * (1 - k / 100), a: 1 });

/* ---------------- parsing ---------------- */

export function parseColor(input: string): RGBA | null {
  const s = input.trim().toLowerCase().replace(/;$/, "");
  if (!s) return null;
  if (s === "transparent") return { r: 0, g: 0, b: 0, a: 0 };
  if (NAMES[s]) return parseColor(`#${NAMES[s]}`);
  let m = /^#?([0-9a-f]{3,8})$/.exec(s);
  if (m && [3, 4, 6, 8].includes(m[1].length)) {
    let h = m[1];
    if (h.length <= 4) h = [...h].map((c) => c + c).join("");
    return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16), a: h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1 };
  }
  m = /^([a-z]+)\((.*)\)$/.exec(s);
  if (m) {
    const fn = m[1];
    // support both "1, 2, 3, .5" and "1 2 3 / .5"
    const [main, al] = m[2].includes("/") ? m[2].split("/") : [m[2], undefined];
    const parts = main.split(/[\s,]+/).filter(Boolean);
    const a = al !== undefined ? alpha(al) : parts.length > 3 ? alpha(parts[3]) : 1;
    if (parts.length < 3) return null;
    if (fn === "rgb" || fn === "rgba") return { r: clamp(num(parts[0], 255), 0, 255), g: clamp(num(parts[1], 255), 0, 255), b: clamp(num(parts[2], 255), 0, 255), a };
    if (fn === "hsl" || fn === "hsla") return fromHsl(hue(parts[0]), parseFloat(parts[1]), parseFloat(parts[2]), a);
    if (fn === "hwb") return fromHwb(hue(parts[0]), parseFloat(parts[1]), parseFloat(parts[2]), a);
    if (fn === "hsv" || fn === "hsb") return fromHsv(hue(parts[0]), parseFloat(parts[1]), parseFloat(parts[2]), a);
    if (fn === "oklch") return fromOklch(num(parts[0], 1), num(parts[1], 0.4), hue(parts[2]), a);
    if (fn === "oklab") return fromOklab(num(parts[0], 1), num(parts[1], 0.4), num(parts[2], 0.4), a);
    if (fn === "lab") return fromLab(num(parts[0], 100), num(parts[1], 125), num(parts[2], 125), a);
    if (fn === "lch") {
      const L = num(parts[0], 100),
        C = num(parts[1], 150),
        H = (hue(parts[2]) * Math.PI) / 180;
      return fromLab(L, C * Math.cos(H), C * Math.sin(H), a);
    }
    if (fn === "cmyk" || fn === "device-cmyk") {
      const raw = parts.slice(0, 4).map((x) => parseFloat(x));
      const fraction = !parts.some((x) => x.includes("%")) && raw.every((x) => x <= 1);
      const [cc, mm, yy, kk] = raw.map((x) => (fraction ? x * 100 : x));
      return fromCmyk(cc, mm, yy, kk ?? 0);
    }
  }
  // bare "r, g, b"
  m = /^(\d{1,3})[\s,]+(\d{1,3})[\s,]+(\d{1,3})$/.exec(s);
  if (m) return { r: clamp(+m[1], 0, 255), g: clamp(+m[2], 0, 255), b: clamp(+m[3], 0, 255), a: 1 };
  return null;
}

/* ---------------- formatting ---------------- */

const r0 = (v: number) => Math.round(v);
const r1 = (v: number) => Math.round(v * 10) / 10;
const r3 = (v: number) => Math.round(v * 1000) / 1000;
const hx = (v: number) => r0(clamp(v, 0, 255)).toString(16).padStart(2, "0");
export const toHex = (c: RGBA, withAlpha = c.a < 1) => `#${hx(c.r)}${hx(c.g)}${hx(c.b)}${withAlpha ? hx(c.a * 255) : ""}`;
const aPart = (c: RGBA) => (c.a < 1 ? ` / ${r3(c.a)}` : "");

export function formats(c: RGBA) {
  const hsl = toHsl(c),
    hsv = toHsv(c),
    hwb = toHwb(c),
    cmyk = toCmyk(c),
    lab = toLab(c),
    ok = toOklch(c),
    okl = toOklab(c);
  return {
    hex: toHex(c),
    rgb: `rgb(${r0(c.r)} ${r0(c.g)} ${r0(c.b)}${aPart(c)})`,
    rgbLegacy: c.a < 1 ? `rgba(${r0(c.r)}, ${r0(c.g)}, ${r0(c.b)}, ${r3(c.a)})` : `rgb(${r0(c.r)}, ${r0(c.g)}, ${r0(c.b)})`,
    hsl: `hsl(${r1(hsl.h)} ${r1(hsl.s)}% ${r1(hsl.l)}%${aPart(c)})`,
    hsv: `hsv(${r1(hsv.h)}, ${r1(hsv.s)}%, ${r1(hsv.v)}%)`,
    hwb: `hwb(${r1(hwb.h)} ${r1(hwb.w)}% ${r1(hwb.b)}%${aPart(c)})`,
    cmyk: `cmyk(${r0(cmyk.c)}%, ${r0(cmyk.m)}%, ${r0(cmyk.y)}%, ${r0(cmyk.k)}%)`,
    lab: `lab(${r1(lab.L)}% ${r1(lab.a)} ${r1(lab.b)}${aPart(c)})`,
    oklch: `oklch(${r1(ok.L * 100)}% ${r3(ok.C)} ${r1(ok.H)}${aPart(c)})`,
    oklab: `oklab(${r1(okl.L * 100)}% ${r3(okl.a)} ${r3(okl.b)}${aPart(c)})`,
    name: nearestName(c),
  };
}

export function nearestName(c: RGBA) {
  const a = toOklab(c);
  let best = "",
    bd = Infinity;
  for (const [n, h] of Object.entries(NAMES)) {
    if (/grey/.test(n)) continue; // prefer the "gray" spelling
    const b = toOklab(parseColor(`#${h}`)!);
    const d = (a.L - b.L) ** 2 + (a.a - b.a) ** 2 + (a.b - b.b) ** 2;
    if (d < bd) {
      bd = d;
      best = n;
    }
  }
  return { name: best, exact: bd < 1e-7, deltaE: Math.sqrt(bd) * 100 };
}

/* ---------------- contrast ---------------- */

export const luminance = ({ r, g, b }: RGBA) => 0.2126 * lin(r / 255) + 0.7152 * lin(g / 255) + 0.0722 * lin(b / 255);
/** Composite a translucent colour over a background. */
export const over = (fg: RGBA, bg: RGBA): RGBA => ({ r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a), a: 1 });
export function contrast(fg: RGBA, bg: RGBA) {
  const f = luminance(over(fg, bg)),
    b = luminance(bg);
  return (Math.max(f, b) + 0.05) / (Math.min(f, b) + 0.05);
}
/** APCA (0.0.98G-4g) lightness contrast Lc, signed (positive = dark text on light). */
export function apca(text: RGBA, bg: RGBA) {
  const y = (c: RGBA) => {
    const v = 0.2126729 * (c.r / 255) ** 2.4 + 0.7151522 * (c.g / 255) ** 2.4 + 0.072175 * (c.b / 255) ** 2.4;
    return v < 0.022 ? v + (0.022 - v) ** 1.414 : v;
  };
  const Yt = y(over(text, bg)),
    Yb = y(bg);
  let c: number;
  if (Yb > Yt) c = (Yb ** 0.56 - Yt ** 0.57) * 1.14;
  else c = (Yb ** 0.65 - Yt ** 0.62) * 1.14;
  if (Math.abs(c) < 0.1) return 0;
  return (c > 0 ? c - 0.027 : c + 0.027) * 100;
}
/** Nudge the text colour's OKLCH lightness until it reaches `target` contrast. */
export function fixContrast(fg: RGBA, bg: RGBA, target = 4.5): RGBA | null {
  if (contrast(fg, bg) >= target) return fg;
  const { C, H } = toOklch(fg);
  const darker = luminance(bg) > 0.18;
  let best: RGBA | null = null;
  for (let i = 0; i <= 100; i++) {
    const L0 = toOklch(fg).L;
    const L = darker ? L0 - (L0 * i) / 100 : L0 + ((1 - L0) * i) / 100;
    const c = fromOklch(L, C, H, 1);
    if (contrast(c, bg) >= target) {
      best = c;
      break;
    }
  }
  return best;
}

/* ---------------- palettes ---------------- */

export function harmony(base: RGBA, kind: string): RGBA[] {
  const { L, C, H } = toOklch(base);
  const at = (dh: number, dl = 0, dc = 1) => fromOklch(clamp(L + dl, 0.05, 0.98), C * dc, (H + dh + 360) % 360);
  switch (kind) {
    case "complementary":
      return [base, at(180)];
    case "analogous":
      return [at(-30), base, at(30)];
    case "triadic":
      return [base, at(120), at(240)];
    case "tetradic":
      return [base, at(90), at(180), at(270)];
    case "split":
      return [base, at(150), at(210)];
    case "monochromatic":
      return [-0.3, -0.15, 0, 0.15, 0.3].map((d) => at(0, d, 1 - Math.abs(d)));
    default:
      return [base];
  }
}

/** A 50..950 scale like Tailwind's, built in OKLCH so steps look even. */
export function scale(base: RGBA) {
  const { C, H } = toOklch(base);
  const stops: [number, number][] = [
    [50, 0.975], [100, 0.94], [200, 0.88], [300, 0.8], [400, 0.71], [500, 0.62], [600, 0.53], [700, 0.45], [800, 0.37], [900, 0.29], [950, 0.21],
  ];
  return stops.map(([k, L]) => ({ step: k, color: fromOklch(L, C * (k <= 100 ? 0.35 : k <= 200 ? 0.6 : k >= 900 ? 0.75 : 1), H) }));
}

export function mix(a: RGBA, b: RGBA, t: number) {
  const A = toOklab(a),
    B = toOklab(b);
  return fromOklab(A.L + (B.L - A.L) * t, A.a + (B.a - A.a) * t, A.b + (B.b - A.b) * t, a.a + (b.a - a.a) * t);
}

/* ---------------- colour vision deficiency (Machado et al. 2009, severity 1.0) ---------------- */
export const CVD: Record<string, number[]> = {
  protanopia: [0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882, -0.048116, 1.051998],
  deuteranopia: [0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.01182, 0.04294, 0.968881],
  tritanopia: [1.255528, -0.076749, -0.178779, -0.078411, 0.930809, 0.147602, 0.004733, 0.691367, 0.3039],
};
export function simulate(c: RGBA, kind: string): RGBA {
  const R = lin(c.r / 255),
    G = lin(c.g / 255),
    B = lin(c.b / 255);
  if (kind === "achromatopsia") {
    const y = gam(0.2126 * R + 0.7152 * G + 0.0722 * B) * 255;
    return { r: y, g: y, b: y, a: c.a };
  }
  const m = CVD[kind];
  return { r: clamp(gam(m[0] * R + m[1] * G + m[2] * B)) * 255, g: clamp(gam(m[3] * R + m[4] * G + m[5] * B)) * 255, b: clamp(gam(m[6] * R + m[7] * G + m[8] * B)) * 255, a: c.a };
}
