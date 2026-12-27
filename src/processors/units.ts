import { parseNumber } from "@/runtime/number";
import { ToolError, type EngineModule } from "@/registry/types";

/** Factor = how many base units one unit is. Exact definitions where they exist (NIST SP 811). */
export const UNITS: Record<string, { base: string; units: Record<string, { name: string; f: number; sym: string }> }> = {
  length: {
    base: "m",
    units: {
      nm: { name: "Nanometre", f: 1e-9, sym: "nm" }, um: { name: "Micrometre", f: 1e-6, sym: "\u00b5m" }, mm: { name: "Millimetre", f: 1e-3, sym: "mm" }, cm: { name: "Centimetre", f: 0.01, sym: "cm" }, m: { name: "Metre", f: 1, sym: "m" }, km: { name: "Kilometre", f: 1000, sym: "km" },
      in: { name: "Inch", f: 0.0254, sym: "in" }, ft: { name: "Foot", f: 0.3048, sym: "ft" }, yd: { name: "Yard", f: 0.9144, sym: "yd" }, mi: { name: "Mile", f: 1609.344, sym: "mi" }, nmi: { name: "Nautical mile", f: 1852, sym: "nmi" }, mil: { name: "Mil (thou)", f: 0.0000254, sym: "mil" }, ly: { name: "Light-year", f: 9460730472580800, sym: "ly" }, au: { name: "Astronomical unit", f: 149597870700, sym: "au" },
    },
  },
  weight: {
    base: "kg",
    units: {
      mg: { name: "Milligram", f: 1e-6, sym: "mg" }, g: { name: "Gram", f: 1e-3, sym: "g" }, kg: { name: "Kilogram", f: 1, sym: "kg" }, t: { name: "Tonne (metric)", f: 1000, sym: "t" },
      oz: { name: "Ounce", f: 0.028349523125, sym: "oz" }, lb: { name: "Pound", f: 0.45359237, sym: "lb" }, st: { name: "Stone", f: 6.35029318, sym: "st" }, ton_us: { name: "Short ton (US)", f: 907.18474, sym: "US ton" }, ton_uk: { name: "Long ton (UK)", f: 1016.0469088, sym: "UK ton" }, ct: { name: "Carat", f: 0.0002, sym: "ct" }, ozt: { name: "Troy ounce", f: 0.0311034768, sym: "oz t" }, tola: { name: "Tola", f: 0.0116638038, sym: "tola" },
    },
  },
  area: {
    base: "m2",
    units: {
      mm2: { name: "Square millimetre", f: 1e-6, sym: "mm\u00b2" }, cm2: { name: "Square centimetre", f: 1e-4, sym: "cm\u00b2" }, m2: { name: "Square metre", f: 1, sym: "m\u00b2" }, ha: { name: "Hectare", f: 10000, sym: "ha" }, km2: { name: "Square kilometre", f: 1e6, sym: "km\u00b2" },
      in2: { name: "Square inch", f: 0.00064516, sym: "in\u00b2" }, ft2: { name: "Square foot", f: 0.09290304, sym: "ft\u00b2" }, yd2: { name: "Square yard", f: 0.83612736, sym: "yd\u00b2" }, acre: { name: "Acre", f: 4046.8564224, sym: "ac" }, mi2: { name: "Square mile", f: 2589988.110336, sym: "mi\u00b2" }, guntha: { name: "Guntha", f: 101.17141056, sym: "guntha" }, bigha: { name: "Bigha (Rajasthan, pucca)", f: 2529.285264, sym: "bigha" },
    },
  },
  volume: {
    base: "l",
    units: {
      ml: { name: "Millilitre", f: 0.001, sym: "mL" }, l: { name: "Litre", f: 1, sym: "L" }, m3: { name: "Cubic metre", f: 1000, sym: "m\u00b3" }, cm3: { name: "Cubic centimetre", f: 0.001, sym: "cm\u00b3" },
      tsp: { name: "Teaspoon (US)", f: 0.00492892159375, sym: "tsp" }, tbsp: { name: "Tablespoon (US)", f: 0.01478676478125, sym: "tbsp" }, floz: { name: "Fluid ounce (US)", f: 0.0295735295625, sym: "fl oz" }, cup: { name: "Cup (US legal)", f: 0.24, sym: "cup" }, pt: { name: "Pint (US)", f: 0.473176473, sym: "pt" }, qt: { name: "Quart (US)", f: 0.946352946, sym: "qt" }, gal: { name: "Gallon (US)", f: 3.785411784, sym: "gal" },
      floz_uk: { name: "Fluid ounce (UK)", f: 0.0284130625, sym: "UK fl oz" }, pt_uk: { name: "Pint (UK)", f: 0.56826125, sym: "UK pt" }, gal_uk: { name: "Gallon (UK)", f: 4.54609, sym: "UK gal" }, in3: { name: "Cubic inch", f: 0.016387064, sym: "in\u00b3" }, ft3: { name: "Cubic foot", f: 28.316846592, sym: "ft\u00b3" }, bbl: { name: "Barrel (oil)", f: 158.987294928, sym: "bbl" },
    },
  },
  speed: {
    base: "ms",
    units: { ms: { name: "Metres per second", f: 1, sym: "m/s" }, kmh: { name: "Kilometres per hour", f: 1 / 3.6, sym: "km/h" }, mph: { name: "Miles per hour", f: 0.44704, sym: "mph" }, kn: { name: "Knot", f: 1852 / 3600, sym: "kn" }, fts: { name: "Feet per second", f: 0.3048, sym: "ft/s" }, mach: { name: "Mach (sea level, 15 \u00b0C)", f: 340.29, sym: "Mach" }, c: { name: "Speed of light", f: 299792458, sym: "c" } },
  },
  time: {
    base: "s",
    units: { ns: { name: "Nanosecond", f: 1e-9, sym: "ns" }, us: { name: "Microsecond", f: 1e-6, sym: "\u00b5s" }, ms: { name: "Millisecond", f: 1e-3, sym: "ms" }, s: { name: "Second", f: 1, sym: "s" }, min: { name: "Minute", f: 60, sym: "min" }, h: { name: "Hour", f: 3600, sym: "h" }, d: { name: "Day", f: 86400, sym: "d" }, wk: { name: "Week", f: 604800, sym: "wk" }, mo: { name: "Month (average)", f: 2629746, sym: "mo" }, yr: { name: "Year (365.2425 d)", f: 31556952, sym: "yr" }, dec: { name: "Decade", f: 315569520, sym: "decade" } },
  },
  data: {
    base: "B",
    units: {
      bit: { name: "Bit", f: 0.125, sym: "bit" }, B: { name: "Byte", f: 1, sym: "B" }, kB: { name: "Kilobyte (1000)", f: 1e3, sym: "kB" }, MB: { name: "Megabyte (1000\u00b2)", f: 1e6, sym: "MB" }, GB: { name: "Gigabyte (1000\u00b3)", f: 1e9, sym: "GB" }, TB: { name: "Terabyte (1000\u2074)", f: 1e12, sym: "TB" }, PB: { name: "Petabyte", f: 1e15, sym: "PB" },
      KiB: { name: "Kibibyte (1024)", f: 1024, sym: "KiB" }, MiB: { name: "Mebibyte (1024\u00b2)", f: 1048576, sym: "MiB" }, GiB: { name: "Gibibyte (1024\u00b3)", f: 1073741824, sym: "GiB" }, TiB: { name: "Tebibyte (1024\u2074)", f: 1099511627776, sym: "TiB" }, Kbit: { name: "Kilobit", f: 125, sym: "kbit" }, Mbit: { name: "Megabit", f: 125000, sym: "Mbit" }, Gbit: { name: "Gigabit", f: 125000000, sym: "Gbit" },
    },
  },
  pressure: {
    base: "Pa",
    units: { Pa: { name: "Pascal", f: 1, sym: "Pa" }, kPa: { name: "Kilopascal", f: 1000, sym: "kPa" }, MPa: { name: "Megapascal", f: 1e6, sym: "MPa" }, bar: { name: "Bar", f: 100000, sym: "bar" }, mbar: { name: "Millibar", f: 100, sym: "mbar" }, atm: { name: "Atmosphere", f: 101325, sym: "atm" }, psi: { name: "Pound per square inch", f: 6894.757293168, sym: "psi" }, mmHg: { name: "Millimetre of mercury", f: 133.322387415, sym: "mmHg" }, inHg: { name: "Inch of mercury", f: 3386.389, sym: "inHg" }, torr: { name: "Torr", f: 101325 / 760, sym: "Torr" } },
  },
  energy: {
    base: "J",
    units: { J: { name: "Joule", f: 1, sym: "J" }, kJ: { name: "Kilojoule", f: 1000, sym: "kJ" }, cal: { name: "Calorie (thermochemical)", f: 4.184, sym: "cal" }, kcal: { name: "Kilocalorie (food Calorie)", f: 4184, sym: "kcal" }, Wh: { name: "Watt-hour", f: 3600, sym: "Wh" }, kWh: { name: "Kilowatt-hour", f: 3.6e6, sym: "kWh" }, BTU: { name: "BTU (IT)", f: 1055.05585262, sym: "BTU" }, eV: { name: "Electronvolt", f: 1.602176634e-19, sym: "eV" }, ftlb: { name: "Foot-pound", f: 1.3558179483314, sym: "ft\u00b7lbf" }, therm: { name: "Therm (US)", f: 105480400, sym: "thm" } },
  },
  power: {
    base: "W",
    units: { W: { name: "Watt", f: 1, sym: "W" }, kW: { name: "Kilowatt", f: 1000, sym: "kW" }, MW: { name: "Megawatt", f: 1e6, sym: "MW" }, hp: { name: "Horsepower (mechanical)", f: 745.69987158227, sym: "hp" }, PS: { name: "Metric horsepower (PS)", f: 735.49875, sym: "PS" }, BTUh: { name: "BTU per hour", f: 0.29307107017, sym: "BTU/h" }, tonr: { name: "Ton of refrigeration", f: 3516.8528420667, sym: "TR" } },
  },
  angle: {
    base: "rad",
    units: { deg: { name: "Degree", f: Math.PI / 180, sym: "\u00b0" }, rad: { name: "Radian", f: 1, sym: "rad" }, grad: { name: "Gradian", f: Math.PI / 200, sym: "gon" }, arcmin: { name: "Arcminute", f: Math.PI / 10800, sym: "\u2032" }, arcsec: { name: "Arcsecond", f: Math.PI / 648000, sym: "\u2033" }, turn: { name: "Turn", f: 2 * Math.PI, sym: "turn" } },
  },
  frequency: {
    base: "Hz",
    units: { Hz: { name: "Hertz", f: 1, sym: "Hz" }, kHz: { name: "Kilohertz", f: 1e3, sym: "kHz" }, MHz: { name: "Megahertz", f: 1e6, sym: "MHz" }, GHz: { name: "Gigahertz", f: 1e9, sym: "GHz" }, rpm: { name: "Revolutions per minute", f: 1 / 60, sym: "rpm" } },
  },
  fuel: {
    base: "kml",
    units: { kml: { name: "Kilometres per litre", f: 1, sym: "km/L" }, l100: { name: "Litres per 100 km", f: NaN, sym: "L/100 km" }, mpg: { name: "Miles per gallon (US)", f: 1.609344 / 3.785411784, sym: "mpg" }, mpg_uk: { name: "Miles per gallon (UK)", f: 1.609344 / 4.54609, sym: "mpg (UK)" } },
  },
  cooking: {
    base: "ml",
    units: { ml: { name: "Millilitre", f: 1, sym: "mL" }, l: { name: "Litre", f: 1000, sym: "L" }, tsp: { name: "Teaspoon", f: 4.92892159375, sym: "tsp" }, tbsp: { name: "Tablespoon", f: 14.78676478125, sym: "tbsp" }, cup: { name: "Cup (US, 240 mL)", f: 240, sym: "cup" }, cup_metric: { name: "Cup (metric, 250 mL)", f: 250, sym: "cup (metric)" }, floz: { name: "Fluid ounce (US)", f: 29.5735295625, sym: "fl oz" }, pt: { name: "Pint (US)", f: 473.176473, sym: "pt" }, qt: { name: "Quart (US)", f: 946.352946, sym: "qt" }, gal: { name: "Gallon (US)", f: 3785.411784, sym: "gal" } },
  },
};

const TEMP: Record<string, { name: string; sym: string; toK: (x: number) => number; fromK: (k: number) => number }> = {
  C: { name: "Celsius", sym: "\u00b0C", toK: (x) => x + 273.15, fromK: (k) => k - 273.15 },
  F: { name: "Fahrenheit", sym: "\u00b0F", toK: (x) => ((x - 32) * 5) / 9 + 273.15, fromK: (k) => ((k - 273.15) * 9) / 5 + 32 },
  K: { name: "Kelvin", sym: "K", toK: (x) => x, fromK: (k) => k },
  R: { name: "Rankine", sym: "\u00b0R", toK: (x) => (x * 5) / 9, fromK: (k) => (k * 9) / 5 },
};

/** 10 significant figures, no exponent for ordinary magnitudes, trailing zeros trimmed. */
export function fmtSig(n: number, sig = 10): string {
  if (!Number.isFinite(n)) return "\u2014";
  if (n === 0) return "0";
  const a = Math.abs(n);
  if (a >= 1e15 || a < 1e-9) return n.toPrecision(sig).replace(/\.?0+e/, "e").replace("e+", " \u00d7 10^").replace("e-", " \u00d7 10^-");
  const s = Number(n.toPrecision(sig));
  return s.toLocaleString("en-US", { maximumFractionDigits: 12, maximumSignificantDigits: sig });
}

/** Headline precision: 6 figures, but never fewer than 2 decimals' worth on big numbers (so 1,234,567.89 isn't cut). */
export function fmtShort(n: number): string {
  const a = Math.abs(n);
  return fmtSig(n, a >= 1e5 && a < 1e13 ? Math.floor(Math.log10(a)) + 3 : 6);
}
/** Lengths people read as feet and inches, weights they read as stones or pounds and ounces. */
function mixed(dim: string, r: number, to: string): { label: string; value: string }[] {
  const split = (big: number, per: number, a: string, b: string) => {
    let whole = Math.trunc(big), rest = Math.round((big - whole) * per * 100) / 100;
    if (rest >= per) {
      whole++;
      rest = 0;
    }
    return `${whole.toLocaleString("en-US")} ${a} ${rest} ${b}`;
  };
  if (dim === "length" && (to === "ft" || to === "in")) {
    const ft = to === "ft" ? r : r / 12;
    if (ft >= 1 && ft < 10000 && (to === "in" || !Number.isInteger(ft))) return [{ label: "Feet and inches", value: split(ft, 12, "ft", "in") }];
  }
  if (dim === "weight" && to === "st" && r >= 0 && r < 10000) {
    return [{ label: "Stones and pounds", value: split(r, 14, "st", "lb") }];
  }
  if (dim === "weight" && to === "lb") {
    const out: { label: string; value: string }[] = [];
    if (r >= 1 && r < 10000 && !Number.isInteger(r)) out.push({ label: "Pounds and ounces", value: split(r, 16, "lb", "oz") });
    if (r >= 14 && r < 10000) out.push({ label: "Stones and pounds", value: split(r / 14, 14, "st", "lb") });
    return out;
  }
  return [];
}

export function convert(dim: string, value: number, from: string, to: string): number {
  if (dim === "temperature") {
    const a = TEMP[from], b = TEMP[to];
    if (!a || !b) throw new ToolError("Unknown temperature unit.");
    const k = a.toK(value);
    if (k < 0) throw new ToolError("That's below absolute zero (\u2212273.15 \u00b0C), which isn't physically possible.");
    return b.fromK(k);
  }
  const d = UNITS[dim];
  if (!d) throw new ToolError(`Unknown dimension ${dim}`);
  const a = d.units[from], b = d.units[to];
  if (!a || !b) throw new ToolError("Unknown unit.");
  if (dim === "fuel") {
    const toKml = (x: number, u: string) => (u === "l100" ? (x === 0 ? Infinity : 100 / x) : x * d.units[u].f);
    const fromKml = (k: number, u: string) => (u === "l100" ? (k === 0 ? Infinity : 100 / k) : k / d.units[u].f);
    return fromKml(toKml(value, from), to);
  }
  return (value * a.f) / b.f;
}
export const unitName = (dim: string, u: string) => (dim === "temperature" ? TEMP[u]?.sym : UNITS[dim]?.units[u]?.sym) ?? u;
export const unitList = (dim: string): [string, string][] =>
  dim === "temperature" ? Object.entries(TEMP).map(([k, v]) => [k, `${v.name} (${v.sym})`]) : Object.entries(UNITS[dim].units).map(([k, v]) => [k, `${v.name} (${v.sym})`]);

const readValue = (v: Record<string, unknown>) => {
  const n = parseNumber(v.value);
  if (!Number.isFinite(n)) throw new ToolError("Enter a number to convert.");
  return n;
};

export const processors: EngineModule = {
  /** general converter: dimension from params, units from fields */
  "unit-convert": ({ values: v = {} }, _o, ctx) => {
    const dim = String(ctx.params.dim);
    const val = readValue(v);
    const from = String(v.from), to = String(v.to);
    const r = convert(dim, val, from, to);
    const all = (dim === "temperature" ? Object.keys(TEMP) : Object.keys(UNITS[dim].units)).filter((u) => u !== from);
    return {
      stats: [{ label: `${fmtSig(val)} ${unitName(dim, from)} =`, value: `${fmtShort(r)} ${unitName(dim, to)}` }, ...mixed(dim, r, to), ...(fmtSig(r) !== fmtShort(r) ? [{ label: "More decimals", value: `${fmtSig(r)} ${unitName(dim, to)}` }] : [])],
      table: { columns: ["Unit", "Value"], rows: all.map((u) => [dim === "temperature" ? TEMP[u].name : UNITS[dim].units[u].name, `${fmtSig(convert(dim, val, from, u))} ${unitName(dim, u)}`]) },
    };
  },
  /** fixed pair: from/to in params */
  "unit-pair": ({ values: v = {} }, _o, ctx) => {
    const { dim, from, to } = ctx.params as { dim: string; from: string; to: string };
    const val = readValue(v);
    const r = convert(dim, val, from, to);
    const ref = [1, 2, 5, 10, 20, 50, 100].map((x) => [`${x} ${unitName(dim, from)}`, `${fmtSig(convert(dim, x, from, to), 6)} ${unitName(dim, to)}`]);
    const factor = dim === "temperature" || dim === "fuel" ? null : convert(dim, 1, from, to);
    return {
      stats: [
        { label: `${fmtSig(val)} ${unitName(dim, from)} =`, value: `${fmtShort(r)} ${unitName(dim, to)}` },
        ...mixed(dim, r, to),
        ...(fmtSig(r) !== fmtShort(r) ? [{ label: "More decimals", value: `${fmtSig(r)} ${unitName(dim, to)}` }] : []),
        ...(dim === "data" && (from === "GB" || from === "MB") ? [
          { label: "Same size in binary units", value: `${fmtSig(convert(dim, val, from, from === "MB" ? "GiB" : "MiB"))} ${from === "MB" ? "GiB" : "MiB"}` },
          { label: "Bytes", value: `${fmtSig(convert(dim, val, from, "B"), 15)} B` },
        ] : []),
        { label: "Reverse", value: `${fmtSig(val)} ${unitName(dim, to)} = ${fmtSig(convert(dim, val, to, from), 6)} ${unitName(dim, from)}` },
      ],
      notes: factor ? [`1 ${unitName(dim, from)} = ${fmtSig(factor)} ${unitName(dim, to)}`] : dim === "temperature" ? [from === "C" && to === "F" ? "\u00b0F = \u00b0C \u00d7 9/5 + 32" : from === "F" && to === "C" ? "\u00b0C = (\u00b0F \u2212 32) \u00d7 5/9" : "Converted through kelvin."] : [],
      table: { columns: [unitName(dim, from), unitName(dim, to)], rows: ref },
    };
  },
};
