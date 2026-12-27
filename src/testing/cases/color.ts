import { canvasImage } from "../fixtures";
import { eq, err, fn, has, type Case, type Suite } from "../types";

const stat = (vals: Record<string, unknown>, label: string, re: RegExp, name = `${label}`): Case =>
  fn(name, { values: vals }, (o) => {
    const s = o.stats?.find((x) => x.label === label);
    return s && re.test(s.value) ? undefined : `${label}: ${s?.value ?? "missing"}`;
  });

export const suite: Suite = {
  "color-converter": [
    has("#7cffc4", "rgb(124 255 196)"),
    has("coral", "#ff7f50", undefined, "named colour"),
    has("rgb(255 0 0 / 50%)", "#ff000080", undefined, "alpha"),
    has("hsl(120deg 100% 25%)", "#008000", undefined, "hsl with deg"),
    has("oklch(62.8% 0.2577 29.23)", "#ff0000", undefined, "oklch to hex"),
    has("cmyk(0%, 100%, 100%, 0%)", "#ff0000", undefined, "cmyk input"),
    has("#ff0000", "oklch(62.8% 0.258 29.2)", undefined, "red to oklch"),
    has("#ffffff", "lab(100% 0 0)", undefined, "white to lab"),
    err("not a colour"),
  ],
  "hex-to-rgb": [eq("#7cffc4", "rgb(124, 255, 196)"), eq("#fff", "rgb(255, 255, 255)", undefined, "short hex"), err("#12")],
  "rgb-to-hex": [eq("rgb(124, 255, 196)", "#7cffc4"), eq("124, 255, 196", "#7cffc4", undefined, "bare numbers")],
  "hex-to-hsl": [eq("#008000", "hsl(120 100% 25.1%)")],
  "hsl-to-hex": [eq("hsl(0 100% 50%)", "#ff0000")],
  "rgb-to-hsl": [eq("rgb(0, 0, 255)", "hsl(240 100% 50%)")],
  "hsl-to-rgb": [eq("hsl(240 100% 50%)", "rgb(0, 0, 255)")],
  "hex-to-cmyk": [eq("#ff0000", "cmyk(0%, 100%, 100%, 0%)"), eq("#000000", "cmyk(0%, 0%, 0%, 100%)", undefined, "black")],
  "cmyk-to-hex": [eq("cmyk(0%, 100%, 100%, 0%)", "#ff0000"), eq("cmyk(0, 1, 1, 0)", "#ff0000", undefined, "fractions")],
  "rgb-to-cmyk": [eq("rgb(0, 255, 255)", "cmyk(100%, 0%, 0%, 0%)")],
  "hex-to-oklch": [eq("#000000", "oklch(0% 0 0)")],
  "hex-to-hsv": [eq("#ff0000", "hsv(0, 100%, 100%)")],
  "hex-to-lab": [eq("#000000", "lab(0% 0 0)")],
  "color-name-finder": [eq("#ff7f50", "coral"), eq("#ff7e51", "coral", undefined, "near match")],
  "color-contrast-checker": [
    stat({ foreground: "#959595", background: "#ffffff" }, "Contrast ratio", /^2[.]9953:1$/, "do not round failures up to the cutoff"),
    stat({ foreground: "#959595", background: "#ffffff" }, "AA large text (3:1)", /Fail/, "unrounded ratio decides"),
    stat({ foreground: "#000000", background: "#ffffff" }, "Contrast ratio", /^21\.00:1$/, "black on white = 21:1"),
    stat({ foreground: "#777777", background: "#ffffff" }, "AA normal text (4.5:1)", /Fail/, "#777 fails AA"),
    stat({ foreground: "#767676", background: "#ffffff" }, "AA normal text (4.5:1)", /Pass/, "#767676 passes AA"),
    fn("suggests a passing colour", { values: { foreground: "#aaaaaa", background: "#ffffff" } }, (o) => (o.stats?.some((s) => s.label.startsWith("Closest passing") && /^#[0-9a-f]{6}$/.test(s.value)) ? undefined : "no suggestion")),
    stat({ foreground: "#000000", background: "#ffffff" }, "APCA Lc", /^10[6-7]\./, "APCA black on white ~106"),
    err({ values: { foreground: "#000", background: "nope" } }),
  ],
  "color-palette-generator": [
    fn("triadic has 3 rows", { values: { base: "#ff0000", harmony: "triadic" } }, (o) => (o.table?.rows.length === 3 ? undefined : `rows ${o.table?.rows.length}`)),
    fn("monochromatic has 5", { values: { base: "#0b6e4f", harmony: "monochromatic" } }, (o) => (o.table?.rows.length === 5 ? undefined : `rows ${o.table?.rows.length}`)),
  ],
  "tailwind-color-generator": [
    fn("11 steps and tailwind config", { values: { base: "#7cffc4", name: "mint" } }, (o) => (o.table?.rows.length === 11 && /--mint-500: #/.test(o.text ?? "") && /'mint': \{/.test(o.text ?? "") ? undefined : (o.text ?? "").slice(0, 200))),
    fn("scale gets darker", { values: { base: "#0a84ff" } }, (o) => {
      const r = o.table!.rows;
      return String(r[0][3]) < String(r[10][3]) || parseFloat(String(r[0][3])) < parseFloat(String(r[10][3])) ? undefined : "50 should have lower contrast on white than 950";
    }),
  ],
  "color-mixer": [
    fn("black + white midpoint is mid grey", { values: { a: "#000000", b: "#ffffff", ratio: 50, steps: 3 } }, (o) => (/^#(6[0-9a-f]|5[0-9a-f]|7[0-9a-f])/.test(o.text ?? "") ? undefined : o.text)),
    fn("0% is A", { values: { a: "#ff0000", b: "#0000ff", ratio: 0, steps: 2 } }, (o) => (o.text === "#ff0000" ? undefined : o.text)),
  ],
  "css-gradient-generator": [
    fn("linear", { values: { colors: "#7cffc4, #0b6e4f", type: "linear", angle: 90, space: "srgb" } }, (o) => (/linear-gradient\(90deg, #7cffc4 0%, #0b6e4f 100%\)/.test(o.text ?? "") ? undefined : o.text)),
    fn("oklch interpolation + rgb() stops", { values: { colors: "rgb(255, 0, 0), blue", type: "conic", angle: 0, space: "oklch" } }, (o) => (/conic-gradient\(from 0deg in oklch, #ff0000 0%, #0000ff 100%\)/.test(o.text ?? "") ? undefined : o.text)),
    err({ values: { colors: "#fff" } }),
  ],
  "box-shadow-generator": [
    fn("single layer", { values: { x: 0, y: 8, blur: 24, spread: -4, color: "#000", opacity: 25, layers: 1 } }, (o) => (/0px 8px 24px -4px rgba\(0, 0, 0, 0\.25\)/.test(o.text ?? "") ? undefined : o.text)),
    fn("three layers", { values: { x: 0, y: 8, blur: 24, spread: 0, color: "#000", opacity: 30, layers: 3 } }, (o) => ((o.text ?? "").split("rgba").length === 4 ? undefined : o.text)),
  ],
  "glassmorphism-generator": [fn("has backdrop-filter + prefix", { values: { color: "#fff", opacity: 20, blur: 10, border: 30, radius: 12 } }, (o) => (/-webkit-backdrop-filter: blur\(10px\)/.test(o.text ?? "") && /rgba\(255, 255, 255, 0\.2\)/.test(o.text ?? "") ? undefined : o.text))],
  "color-blindness-simulator": [
    fn("all four simulations", async () => ({ files: [await canvasImage(32, 24, "image/png", "c.png")] }), (o) => (o.files?.length === 4 ? undefined : `files ${o.files?.length}`), { kind: "all" }),
    fn("achromatopsia is grey", async () => ({ files: [await canvasImage(32, 24, "image/png", "c.png")] }), async (o) => {
      const bmp = await createImageBitmap(o.files![0].blob);
      const c = new OffscreenCanvas(bmp.width, bmp.height);
      const x = c.getContext("2d")!;
      x.drawImage(bmp, 0, 0);
      const d = x.getImageData(0, 0, bmp.width, bmp.height).data;
      for (let i = 0; i < d.length; i += 4) if (d[i] !== d[i + 1] || d[i + 1] !== d[i + 2]) return `pixel ${i / 4} not grey`;
    }, { kind: "achromatopsia" }),
  ],
};
