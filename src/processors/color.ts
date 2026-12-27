import { ToolError, type EngineModule, type OutFile, type ToolInput, type ToolOutput } from "@/registry/types";
import { baseName } from "@/runtime/download";
import * as C from "./colorlib";

const need = (s: unknown, label = "colour"): C.RGBA => {
  const t = String(s ?? "").trim();
  if (!t) throw new ToolError(`Enter a ${label}, e.g. #7cffc4, rgb(124 255 196), hsl(153 100% 74%) or a name like coral.`);
  const c = C.parseColor(t);
  if (!c) throw new ToolError(`\u201c${t.slice(0, 40)}\u201d isn't a colour I recognise. Try #rrggbb, rgb(), hsl(), oklch() or a CSS colour name.`);
  return c;
};
const hex = (c: C.RGBA) => C.toHex(c);
// Rounding a failing 2.9953 to 3.00 would contradict the verdict.
function displayRatio(value: number): string {
  const rounded = value.toFixed(2);
  if (![3, 4.5, 7].some(t => value < t && Number(rounded) >= t)) return rounded;
  return Number(value.toFixed(4)) < Number(rounded) ? value.toFixed(4) : String(value);
}
const yes = (b: boolean) => (b ? "Pass \u2713" : "Fail \u2717");


/* Colour Studio as a function (unfck-tools package; interface in registry/sdk-adapters.ts) */
function colorStudio(i: ToolInput, o: Record<string, unknown>): ToolOutput {
  const c = C.parseColor(String(i.text ?? "").trim());
  if (!c) throw new ToolError("That isn't a colour. Try #e11d2a, rgb(225 29 42), hsl(355 77% 50%), oklch(0.58 0.21 25) or a name like tomato.");
  const bg = C.parseColor(String(o.background ?? "#0b0b0c")) ?? { r: 11, g: 11, b: 12, a: 1 };
  const shown = C.over(c, bg);
  const all = C.formats(c);
  const f = Object.fromEntries(Object.entries(all).filter(([, v]) => typeof v === "string")) as Record<string, string>;
  const ratio = C.contrast(shown, bg);
  const fix = ratio < 4.5 ? C.fixContrast(c, bg, 4.5) : null;
  const kind = String(o.harmony ?? "analogous");
  const rows: (string | number)[][] = [
    ...Object.entries(f).map(([k, v]) => ["Format", k, v]),
    ...C.harmony({ ...c, a: 1 }, kind).map((x, k) => ["Harmony", `${kind} ${k + 1}`, C.toHex(x)]),
    ...C.scale(c).map((s) => ["Scale", String(s.step), C.toHex(s.color)]),
  ];
  return {
    text: f.hex,
    table: { columns: ["Group", "Name", "Value"], rows },
    stats: [
      { label: "Contrast vs background", value: `${displayRatio(ratio)}:1` },
      { label: "WCAG AA body text", value: ratio >= 4.5 ? "Pass" : "Fail" },
      { label: "APCA Lc", value: String(Math.round(C.apca(shown, bg))) },
      ...(fix ? [{ label: "Nearest AA colour", value: C.toHex(fix) }] : []),
    ],
  };
}

export const processors: EngineModule = {
  "color-studio": colorStudio,
  convert(i) {
    const c = need(i.text);
    const f = C.formats(c);
    const lines = [`HEX     ${f.hex}`, `RGB     ${f.rgb}`, `RGB     ${f.rgbLegacy}`, `HSL     ${f.hsl}`, `HSV     ${f.hsv}`, `HWB     ${f.hwb}`, `CMYK    ${f.cmyk}`, `LAB     ${f.lab}`, `OKLCH   ${f.oklch}`, `OKLAB   ${f.oklab}`, `Name    ${f.name.exact ? f.name.name : `\u2248 ${f.name.name}`}`];
    return {
      text: lines.join("\n"),
      stats: [
        { label: "HEX", value: f.hex },
        { label: "RGB", value: f.rgbLegacy },
        { label: "HSL", value: f.hsl },
        { label: "OKLCH", value: f.oklch },
        { label: "Contrast on white", value: `${C.contrast(c, { r: 255, g: 255, b: 255, a: 1 }).toFixed(2)}:1` },
        { label: "Contrast on black", value: `${C.contrast(c, { r: 0, g: 0, b: 0, a: 1 }).toFixed(2)}:1` },
      ],
    };
  },
  /** single-format conversion, chosen by params.to */
  to(i, _o, ctx) {
    const c = need(i.text);
    const f = C.formats(c) as unknown as Record<string, string>;
    const key = String(ctx.params.to);
    const v = key === "rgb" ? f.rgbLegacy : key === "rgbValues" ? `${Math.round(c.r)}, ${Math.round(c.g)}, ${Math.round(c.b)}` : f[key];
    return { text: v, stats: [{ label: "Result", value: v }, { label: "HEX", value: f.hex }] };
  },
  name(i) {
    const c = need(i.text);
    const n = C.nearestName(c);
    return {
      text: n.name,
      stats: [
        { label: "Nearest CSS name", value: n.name },
        { label: "Match", value: n.exact ? "Exact" : `\u0394E ${n.deltaE.toFixed(1)} (OKLab)` },
        { label: "Name's hex", value: `#${C.NAMES[n.name]}` },
        { label: "Your colour", value: hex(c) },
      ],
    };
  },
  contrast(i) {
    const v = i.values ?? {};
    const fg = need(v.foreground, "text colour");
    const bg = need(v.background, "background colour");
    if (bg.a < 1) throw new ToolError("The background must be opaque (alpha 1) to measure contrast.");
    const r = C.contrast(fg, bg);
    const lc = C.apca(fg, bg);
    const fix = r < 4.5 ? C.fixContrast(fg, bg, 4.5) : null;
    return {
      stats: [
        { label: "Contrast ratio", value: `${displayRatio(r)}:1` },
        { label: "AA normal text (4.5:1)", value: yes(r >= 4.5) },
        { label: "AA large text (3:1)", value: yes(r >= 3) },
        { label: "AAA normal text (7:1)", value: yes(r >= 7) },
        { label: "AAA large text (4.5:1)", value: yes(r >= 4.5) },
        { label: "UI components & icons (3:1)", value: yes(r >= 3) },
        { label: "APCA Lc", value: `${lc.toFixed(1)}` },
        ...(fix ? [{ label: "Closest passing text colour (AA)", value: hex(fix) }] : []),
      ],
      notes: [
        "For Latin text, use 18 pt regular (24 px) or 14 pt bold (about 18.67 px) as the large-text cutoffs. Results use the unrounded ratio.",
        ...(fg.a < 1 ? ["The text colour is translucent: it's blended over the background before measuring."] : []),
        "APCA is an additional estimate. The WCAG 2 results use the contrast ratio only.",
      ],
    };
  },
  palette(i) {
    const v = i.values ?? {};
    const base = need(v.base);
    const kind = String(v.harmony ?? "analogous");
    const cols = C.harmony(base, kind);
    const hexes = cols.map((c) => hex(c));
    return {
      text: [`/* ${kind} palette from ${hex(base)} */`, ":root {", ...hexes.map((h, k) => `  --color-${k + 1}: ${h};`), "}", "", hexes.join(", ")].join("\n"),
      lang: "css",
      table: { columns: ["#", "HEX", "RGB", "OKLCH", "Name"], rows: cols.map((c, k) => { const f = C.formats(c); return [k + 1, f.hex, f.rgbLegacy, f.oklch, f.name.name]; }) },
    };
  },
  shades(i) {
    const v = i.values ?? {};
    const base = need(v.base);
    const nameV = String(v.name || "brand").replace(/[^a-z0-9-]/gi, "-").toLowerCase() || "brand";
    const s = C.scale(base);
    const css = [":root {", ...s.map((x) => `  --${nameV}-${x.step}: ${hex(x.color)};`), "}"].join("\n");
    const tw = [`// tailwind.config.js`, `colors: {`, `  '${nameV}': {`, ...s.map((x) => `    ${x.step}: '${hex(x.color)}',`), `  },`, `}`].join("\n");
    return {
      text: `${css}\n\n${tw}`,
      lang: "css",
      table: { columns: ["Step", "HEX", "OKLCH", "On white", "On black"], rows: s.map((x) => [x.step, hex(x.color), C.formats(x.color).oklch, `${C.contrast(x.color, { r: 255, g: 255, b: 255, a: 1 }).toFixed(2)}:1`, `${C.contrast(x.color, { r: 0, g: 0, b: 0, a: 1 }).toFixed(2)}:1`]) },
    };
  },
  mix(i) {
    const v = i.values ?? {};
    const a = need(v.a, "first colour");
    const b = need(v.b, "second colour");
    const steps = Math.max(2, Math.min(20, Number(v.steps || 5)));
    const t = Math.max(0, Math.min(100, Number(v.ratio ?? 50))) / 100;
    const mid = C.mix(a, b, t);
    const rows = Array.from({ length: steps }, (_, k) => {
      const c = C.mix(a, b, k / (steps - 1));
      return [`${Math.round((k / (steps - 1)) * 100)}%`, hex(c), C.formats(c).rgbLegacy];
    });
    return { text: hex(mid), stats: [{ label: `Mix at ${Math.round(t * 100)}%`, value: hex(mid) }, { label: "RGB", value: C.formats(mid).rgbLegacy }], table: { columns: ["Amount of B", "HEX", "RGB"], rows } };
  },
  gradient(i) {
    const v = i.values ?? {};
    const stops = String(v.colors ?? "").split(/[\n,;]+(?![^(]*\))/).map((s) => s.trim()).filter(Boolean);
    if (stops.length < 2) throw new ToolError("Enter at least two colours, separated by commas.");
    const cols = stops.map((s) => need(s));
    const type = String(v.type ?? "linear");
    const angle = Number(v.angle ?? 135);
    const space = v.space === "oklch" ? " in oklch" : "";
    const list = cols.map((c, k) => `${hex(c)} ${Math.round((k / (cols.length - 1)) * 100)}%`).join(", ");
    const css = type === "radial" ? `radial-gradient(circle${space}, ${list})` : type === "conic" ? `conic-gradient(from ${angle}deg${space}, ${list})` : `linear-gradient(${angle}deg${space}, ${list})`;
    return { text: `background: ${hex(cols[0])};\nbackground: ${css};`, lang: "css" };
  },
  shadow(i) {
    const v = i.values ?? {};
    const c = need(v.color ?? "#000000");
    const layers = Math.max(1, Math.min(6, Number(v.layers || 1)));
    const x = Number(v.x ?? 0),
      y = Number(v.y ?? 8),
      blur = Number(v.blur ?? 24),
      spread = Number(v.spread ?? -4),
      op = Number(v.opacity ?? 25) / 100;
    const parts = Array.from({ length: layers }, (_, k) => {
      const f = layers === 1 ? 1 : 2 ** k / 2 ** (layers - 1);
      return `${v.inset ? "inset " : ""}${Math.round(x * f)}px ${Math.round(y * f)}px ${Math.round(blur * f)}px ${Math.round(spread * f)}px rgba(${Math.round(c.r)}, ${Math.round(c.g)}, ${Math.round(c.b)}, ${+(op / (layers === 1 ? 1 : Math.sqrt(layers))).toFixed(3)})`;
    });
    return { text: `box-shadow:\n  ${parts.join(",\n  ")};`, lang: "css" };
  },
  glass(i) {
    const v = i.values ?? {};
    const c = need(v.color ?? "#ffffff");
    const op = Number(v.opacity ?? 18) / 100,
      blur = Number(v.blur ?? 14),
      border = Number(v.border ?? 30) / 100,
      radius = Number(v.radius ?? 16);
    const rgb = `${Math.round(c.r)}, ${Math.round(c.g)}, ${Math.round(c.b)}`;
    return {
      text: [`.glass {`, `  background: rgba(${rgb}, ${op});`, `  backdrop-filter: blur(${blur}px) saturate(160%);`, `  -webkit-backdrop-filter: blur(${blur}px) saturate(160%);`, `  border: 1px solid rgba(${rgb}, ${border});`, `  border-radius: ${radius}px;`, `  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);`, `}`].join("\n"),
      lang: "css",
      notes: ["backdrop-filter needs something colourful behind the element to show the frosted effect."],
    };
  },
  async cvd(i, o, ctx) {
    const fs = i.files ?? [];
    if (!fs.length) throw new ToolError("Choose an image first.");
    const kinds = o.kind === "all" ? ["protanopia", "deuteranopia", "tritanopia", "achromatopsia"] : [String(o.kind ?? "deuteranopia")];
    const out: OutFile[] = [];
    for (const f of fs) {
      let bmp: ImageBitmap;
      try {
        bmp = await createImageBitmap(f);
      } catch {
        throw new ToolError(`\u201c${f.name}\u201d couldn't be opened as an image.`);
      }
      const s = Math.min(1, 4000 / Math.max(bmp.width, bmp.height));
      const W = Math.round(bmp.width * s),
        H = Math.round(bmp.height * s);
      for (const k of kinds) {
        ctx.progress(null, `Simulating ${k}`);
        const cv = new OffscreenCanvas(W, H);
        const x = cv.getContext("2d")!;
        x.drawImage(bmp, 0, 0, W, H);
        const id = x.getImageData(0, 0, W, H);
        const d = id.data;
        // lookup tables: sRGB -> linear (256) and linear -> sRGB (4096 steps)
        const LIN = new Float32Array(256).map((_, v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
        const GAM = new Uint8ClampedArray(4097).map((_, q) => {
          const c = q / 4096;
          return Math.round((c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055) * 255);
        });
        const g = (v: number) => GAM[Math.max(0, Math.min(4096, Math.round(v * 4096)))];
        const m = C.CVD[k];
        for (let p = 0; p < d.length; p += 4) {
          const R = LIN[d[p]],
            G = LIN[d[p + 1]],
            B = LIN[d[p + 2]];
          if (!m) {
            const y = g(0.2126 * R + 0.7152 * G + 0.0722 * B);
            d[p] = d[p + 1] = d[p + 2] = y;
          } else {
            d[p] = g(m[0] * R + m[1] * G + m[2] * B);
            d[p + 1] = g(m[3] * R + m[4] * G + m[5] * B);
            d[p + 2] = g(m[6] * R + m[7] * G + m[8] * B);
          }
        }
        x.putImageData(id, 0, 0);
        out.push({ name: `${baseName(f.name)}-${k}.png`, blob: await cv.convertToBlob({ type: "image/png" }) });
      }
    }
    return { files: out, previews: out.map((f) => f.blob) };
  },
};
