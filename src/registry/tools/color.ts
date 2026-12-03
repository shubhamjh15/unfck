import { family, opt } from "../define";
import type { ToolDef } from "../types";

const txt = family("color", "color", "text", { live: true, processingMode: "main-thread" });
const form = family("color", "color", "form", { live: true, processingMode: "main-thread" });

const CSS = "Colour maths follows CSS Color 4: sRGB with the standard transfer curve, D65 white for Lab/XYZ, and Bj\u00f6rn Ottosson's OKLab/OKLCH.";

const to = (id: string, name: string, key: string, ph: string, kw: string[]) =>
  txt(id, name, `Convert ${name.split(" to ")[0]} to ${name.split(" to ")[1]} instantly, with every other format alongside.`, {
    processor: "to",
    params: { to: key },
    placeholder: ph,
    inputLabel: "Colour",
    outputLabel: name.split(" to ")[1],
    keywords: [...kw, "color converter"],
    aliases: [`${name.toLowerCase()} converter`],
    about: `Paste a colour in any CSS syntax (hex, rgb(), hsl(), hwb(), lab(), oklch(), cmyk() or a name) and get it as ${name.split(" to ")[1]}. ${CSS}`,
    related: ["color-converter", "color-contrast-checker", "color-studio"],
  });

export const colorTools: ToolDef[] = [
  txt("color-converter", "Color Converter", "Convert any colour between HEX, RGB, HSL, HSV, HWB, CMYK, Lab, OKLCH and OKLab, plus the nearest CSS name.", {
    processor: "convert",
    placeholder: "#7cffc4 \u00b7 rgb(124 255 196) \u00b7 hsl(153 100% 74%) \u00b7 coral",
    inputLabel: "Any colour",
    isFeatured: true,
    keywords: ["color converter", "hex to rgb", "rgb to hex", "hsl", "oklch", "cmyk", "color code converter"],
    aliases: ["colour converter", "color code converter", "color format converter"],
    about: `Understands every CSS colour syntax including alpha, plus bare "r, g, b" and cmyk(). Results include contrast against white and black. ${CSS}`,
    related: ["color-studio", "color-contrast-checker", "hex-to-rgb"],
  }),
  to("hex-to-rgb", "HEX to RGB", "rgb", "#7cffc4", ["hex to rgb", "hex rgb"]),
  to("rgb-to-hex", "RGB to HEX", "hex", "rgb(124, 255, 196)", ["rgb to hex", "rgb hex"]),
  to("hex-to-hsl", "HEX to HSL", "hsl", "#7cffc4", ["hex to hsl"]),
  to("hsl-to-hex", "HSL to HEX", "hex", "hsl(153 100% 74%)", ["hsl to hex"]),
  to("rgb-to-hsl", "RGB to HSL", "hsl", "rgb(124, 255, 196)", ["rgb to hsl"]),
  to("hsl-to-rgb", "HSL to RGB", "rgb", "hsl(153 100% 74%)", ["hsl to rgb"]),
  to("hex-to-cmyk", "HEX to CMYK", "cmyk", "#7cffc4", ["hex to cmyk", "print colour"]),
  to("cmyk-to-hex", "CMYK to HEX", "hex", "cmyk(51%, 0%, 23%, 0%)", ["cmyk to hex", "cmyk to rgb"]),
  to("rgb-to-cmyk", "RGB to CMYK", "cmyk", "rgb(124, 255, 196)", ["rgb to cmyk"]),
  to("hex-to-oklch", "HEX to OKLCH", "oklch", "#7cffc4", ["hex to oklch", "oklch converter"]),
  to("hex-to-hsv", "HEX to HSV", "hsv", "#7cffc4", ["hex to hsv", "hex to hsb"]),
  to("hex-to-lab", "HEX to Lab", "lab", "#7cffc4", ["hex to lab", "cielab"]),
  txt("color-name-finder", "Color Name Finder", "Find the closest named CSS colour for any hex, RGB or HSL value.", {
    processor: "name",
    placeholder: "#7cffc4",
    inputLabel: "Colour",
    keywords: ["color name", "name that color", "css color name", "closest color name"],
    aliases: ["what color is this", "name a colour"],
    about: "Compares your colour with all 148 CSS named colours in OKLab (a perceptual space) and returns the closest, with how close it is.",
    related: ["color-converter"],
  }),
  form("color-contrast-checker", "Color Contrast Checker", "Check WCAG AA/AAA contrast between text and background, with APCA and a passing suggestion.", {
    processor: "contrast",
    isFeatured: true,
    fields: [opt.text("foreground", "Text colour", "#5d5b55", { required: true }), opt.text("background", "Background colour", "#f1eee6", { required: true })],
    keywords: ["contrast checker", "wcag contrast", "accessibility color", "aa aaa", "apca", "color accessibility"],
    aliases: ["wcag contrast checker", "accessible colors", "contrast ratio calculator"],
    about: `Measures the WCAG 2 contrast ratio for normal text, large text and UI components at AA and AAA, the APCA lightness contrast proposed for WCAG 3, and when a pair fails, suggests the closest text colour (same hue and chroma, adjusted lightness) that passes AA. ${CSS}`,
    related: ["color-studio", "color-converter", "tailwind-color-generator"],
  }),
  form("color-palette-generator", "Color Palette Generator", "Generate complementary, analogous, triadic, tetradic, split and monochrome palettes from one colour.", {
    processor: "palette",
    fields: [opt.text("base", "Base colour", "#0b6e4f", { required: true }), opt.select("harmony", "Harmony", [["analogous", "Analogous"], ["complementary", "Complementary"], ["triadic", "Triadic"], ["tetradic", "Tetradic (square)"], ["split", "Split complementary"], ["monochromatic", "Monochromatic"]])],
    keywords: ["color palette generator", "color scheme generator", "complementary colors", "triadic", "analogous colors"],
    aliases: ["palette maker", "color combination generator", "colour harmony"],
    about: "Rotates hue in OKLCH, which keeps perceived lightness steady so palettes look balanced, unlike HSL rotation where yellow jumps out and blue sinks. Copy the CSS variables or the hex list.",
    related: ["color-studio", "tailwind-color-generator", "image-color-palette-extractor"],
  }),
  form("tailwind-color-generator", "Tailwind Color Scale Generator", "Turn one brand colour into an even 50\u2013950 shade scale with CSS variables and Tailwind config.", {
    processor: "shades",
    fields: [opt.text("base", "Brand colour", "#7cffc4", { required: true }), opt.text("name", "Name", "brand")],
    keywords: ["tailwind color generator", "color shades", "tints and shades", "color scale", "design tokens"],
    aliases: ["shade generator", "tint generator", "palette scale", "tailwind palette"],
    about: "Builds eleven steps (50 to 950) at fixed OKLCH lightness levels with your hue, easing off chroma at the extremes so light tints don't go garish and dark shades don't go muddy. Each step shows its contrast against white and black.",
    related: ["color-palette-generator", "color-contrast-checker", "color-studio"],
  }),
  form("color-mixer", "Color Mixer", "Mix two colours at any ratio and get the in-between steps (blended in OKLab).", {
    processor: "mix",
    fields: [opt.text("a", "Colour A", "#ff3b30", { required: true }), opt.text("b", "Colour B", "#0a84ff", { required: true }), opt.range("ratio", "Amount of B", 50, 0, 100, 1, { unit: "%" }), opt.num("steps", "Steps", 7, { min: 2, max: 20 })],
    keywords: ["color mixer", "mix colors", "blend colors", "color blender", "midpoint color"],
    aliases: ["colour mixer", "blend two colors"],
    about: "Mixes in OKLab, so the midpoint between red and blue is a clean purple rather than the murky grey you get from averaging RGB.",
    related: ["css-gradient-generator", "color-palette-generator"],
  }),
  form("css-gradient-generator", "CSS Gradient Generator", "Make linear, radial and conic CSS gradients from any colours, optionally interpolated in OKLCH.", {
    processor: "gradient",
    outputLang: "css",
    fields: [opt.area("colors", "Colours (comma separated)", "#7cffc4, #0b6e4f", { required: true }), opt.select("type", "Type", [["linear", "Linear"], ["radial", "Radial"], ["conic", "Conic"]]), opt.range("angle", "Angle", 135, 0, 360, 1, { unit: "\u00b0" }), opt.select("space", "Interpolation", [["srgb", "sRGB (classic)"], ["oklch", "OKLCH (vivid, no grey dead zone)"]])],
    keywords: ["css gradient", "gradient generator", "linear gradient", "radial gradient", "background gradient"],
    aliases: ["gradient maker", "css background gradient"],
    about: "Writes evenly spaced stops and a solid fallback colour. OKLCH interpolation keeps gradients vivid in the middle (supported by all current browsers).",
    related: ["color-mixer", "box-shadow-generator", "screenshot-studio"],
  }),
  form("box-shadow-generator", "Box Shadow Generator", "Generate smooth, layered CSS box-shadows with offset, blur, spread, colour and opacity.", {
    processor: "shadow",
    outputLang: "css",
    fields: [opt.num("x", "X offset (px)", 0), opt.num("y", "Y offset (px)", 8), opt.num("blur", "Blur (px)", 24, { min: 0 }), opt.num("spread", "Spread (px)", -4), opt.text("color", "Colour", "#000000"), opt.range("opacity", "Opacity", 25, 0, 100, 1, { unit: "%" }), opt.range("layers", "Layers (smoothness)", 3, 1, 6), opt.check("inset", "Inset", false)],
    keywords: ["box shadow generator", "css shadow", "layered shadow", "smooth shadow", "drop shadow css"],
    aliases: ["css box shadow", "shadow generator"],
    about: "Stacks several shadows with doubling offsets and blur, the technique behind soft, realistic UI shadows, and spreads the opacity across the layers.",
    related: ["glassmorphism-generator", "css-gradient-generator"],
  }),
  form("glassmorphism-generator", "Glassmorphism Generator", "CSS for frosted-glass panels: translucent fill, backdrop blur, border and radius.", {
    processor: "glass",
    outputLang: "css",
    fields: [opt.text("color", "Tint colour", "#ffffff"), opt.range("opacity", "Fill opacity", 18, 0, 100, 1, { unit: "%" }), opt.range("blur", "Blur", 14, 0, 40, 1, { unit: "px" }), opt.range("border", "Border opacity", 30, 0, 100, 1, { unit: "%" }), opt.num("radius", "Radius (px)", 16, { min: 0 })],
    keywords: ["glassmorphism", "frosted glass css", "backdrop filter", "glass effect css"],
    aliases: ["glass css generator", "frosted glass generator"],
    about: "Produces the full rule including the -webkit- prefix Safari needs for backdrop-filter.",
    related: ["box-shadow-generator", "css-gradient-generator"],
  }),
  family("color", "color", "file", { accept: "image/*", multiple: true, capabilities: ["canvas"], processingMode: "browser-api" })("color-blindness-simulator", "Color Blindness Simulator", "See how an image looks with protanopia, deuteranopia, tritanopia or total colour blindness.", {
    processor: "cvd",
    inputFormats: ["png", "jpg", "webp"],
    outputFormats: ["png"],
    options: [opt.select("kind", "Simulate", [["all", "All four"], ["deuteranopia", "Deuteranopia (green-blind)"], ["protanopia", "Protanopia (red-blind)"], ["tritanopia", "Tritanopia (blue-blind)"], ["achromatopsia", "Achromatopsia (no colour)"]])],
    keywords: ["color blindness simulator", "colorblind test", "deuteranopia", "protanopia", "accessibility image", "cvd simulation"],
    aliases: ["colour blind simulator", "colorblind filter", "daltonism simulator"],
    about: "Uses the Machado, Oliveira and Fernandes (2009) model in linear light to show how designs, charts and maps appear to people with each type of colour vision deficiency, which affects about 1 in 12 men.",
    related: ["color-contrast-checker", "color-studio"],
  }),
];
