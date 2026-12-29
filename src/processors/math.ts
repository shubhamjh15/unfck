import { normalizeNumber } from "@/runtime/number";
import { ToolError, type EngineModule, type ToolInput } from "@/registry/types";
import { f, num } from "./calc";

type V = Record<string, unknown>;
const S = (label: string, value: string) => ({ label, value });
const T = (i: ToolInput) => i.text ?? "";

/* ---------- number lists ---------- */
function numberTokens(s: string): string[] {
  // "1,5; 2,5; 3": with semicolons between the values, a comma is a decimal mark
  const parts = (/;/.test(s) ? s.split(/[;\n]+/).map((x) => normalizeNumber(x) ?? x) : s.split(/[\s,]+/)).map((x) => x.trim()).filter(Boolean);
  const bad = parts.find((p) => !Number.isFinite(Number(p)));
  if (bad) throw new ToolError(`\u201c${bad}\u201d isn't a number. Separate numbers with spaces, commas or new lines.`);
  if (!parts.length) throw new ToolError("Enter some numbers, separated by spaces, commas or new lines.");
  return parts;
}
export function numbers(s: string): number[] {
  return numberTokens(s).map(Number);
}

/** An export is a column, so a misplaced separator should be an error on
 * that line, never a second number. Keep the original for reconciliation. */
function amountColumn(raw: string, comma: boolean) {
  const rows: { line: number; raw: string; value: string }[] = [];
  const decimal = comma ? "," : ".";
  const grouping = comma ? "." : ",";
  for (const [i, line] of raw.split(/\r\n?|\n/).entries()) {
    if (!line.trim()) continue;
    const fail = () => new ToolError(`Line ${i + 1} needs one amount like ${comma ? "1.234,56" : "1,234.56"}. Check the grouping and decimal mark.`);
    let value = line.trim().replace(/[\u00a0\u202f]/g, " ").replace(/[\u2212\u2013]/g, "-");
    const negative = value.startsWith("(") && value.endsWith(")");
    if (negative) value = value.slice(1, -1).trim();
    const match = /^([+-]?)\s*([$€£¥₹]?)\s*([+-]?)\s*([\d., ]+?)\s*([$€£¥₹]?)$/.exec(value);
    if (!match) throw fail();
    const [, before, prefix, after, numeric, suffix] = match;
    if (prefix && suffix || before && after || negative && (before || after)) throw fail();
    const [whole, fraction, extra] = numeric.split(decimal);
    if (extra !== undefined || (fraction !== undefined && !/^\d+$/.test(fraction))) throw fail();
    if (!whole && !fraction) throw fail();
    if (whole.includes(grouping) && whole.includes(" ")) throw fail();
    const grouped = whole.replaceAll(grouping, " ");
    // Standard groups of three or the South Asian 12 34 567 pattern.
    if (whole && !/^(?:\d+|\d{1,3}(?: \d{3})+|\d{1,2}(?: \d{2})+ \d{3})$/.test(grouped)) throw fail();
    const sign = negative || (before || after) === "-" ? "-" : "";
    const plain = sign + (grouped.replaceAll(" ", "") || "0") + (fraction ? "." + fraction : "");
    rows.push({ line: i + 1, raw: line.trim(), value: plain });
  }
  if (!rows.length) throw new ToolError("Paste a column of amounts, one per line.");
  return rows;
}

/** Expand scientific notation without rounding a small entry away when
 * another term is much larger. Keep exponent and precision work bounded. */
function plainDecimal(token: string) {
  const m = /^([+-]?)(\d*)(?:\.(\d*))?(?:e([+-]?\d+))?$/i.exec(token);
  if (!m || !(m[2] || m[3])) throw new ToolError(`“${token}” is not a decimal number.`);
  const [, sign, integer, fraction = "", exp = "0"] = m;
  const digits = integer + fraction;
  const point = integer.length + Number(exp);
  if (digits.length - point > 100) throw new ToolError("Use at most 100 decimal places per entry.");
  if (point > 1000) throw new ToolError("Use at most 1,000 digits before the decimal point.");
  return (sign === "-" ? "-" : "") + (point <= 0 ? "0." + "0".repeat(-point) + digits
    : point >= digits.length ? digits.padEnd(point, "0") : digits.slice(0, point) + "." + digits.slice(point));
}

function sumInput(raw: string, layout: unknown) {
  const symbols = new Set(raw.match(/[$€£¥₹]/g));
  if (symbols.size > 1) throw new ToolError("The amounts have different currency symbols. Add each currency separately.");
  const column = layout === "column" || layout === "decimal";
  if (!column && raw.includes("%")) throw new ToolError("Remove the percent sign and check which values should be added.");
  const rows = column ? amountColumn(raw, layout === "decimal") : undefined;
  const parts = rows?.map(r => r.value) ?? numberTokens(raw).map(plainDecimal);
  let places = 0;
  for (const p of parts) {
    const point = p.indexOf(".");
    if (point >= 0) places = Math.max(places, p.length - point - 1);
    if ((point < 0 ? p.length : point) > 1001) throw new ToolError("Use at most 1,000 digits before the decimal point.");
  }
  if (places > 100) throw new ToolError("Use at most 100 decimal places per entry.");
  const format = (value: bigint) => {
    const digits = (value < 0n ? -value : value).toString().padStart(places + 1, "0");
    const integer = places ? digits.slice(0, -places) : digits;
    const fraction = places ? digits.slice(-places).replace(/0+$/, "") : "";
    return (value < 0n ? "-" : "") + BigInt(integer).toLocaleString("en-US") + (fraction ? "." + fraction : "");
  };
  let positive = 0n, negative = 0n;
  const table = rows && rows.length <= 200 ? {
    columns: ["Line", "Original", "Amount", "Running total"], rows: [] as (number | string)[][],
  } : undefined;
  for (const [i, p] of parts.entries()) {
    const [whole, fraction = ""] = p.split(".");
    const value = BigInt(whole + fraction.padEnd(places, "0"));
    if (value < 0n) negative += value;
    else positive += value;
    if (rows && table) table.rows.push([rows[i].line, rows[i].raw, format(value), format(positive + negative)]);
  }
  const stats = [S("Sum", format(positive + negative)), S("Count", String(parts.length))];
  const notes: string[] = [];
  const warnings: string[] = [];
  if (rows) {
    stats.push(S("Positive total", format(positive)), S("Negative total", format(negative)));
    notes.push("Results use a decimal point and commas for thousands. Parentheses count as a minus sign.");
    if (!table) notes.push("All amounts are included. The line-by-line table appears for up to 200 entries.");
  } else if (!raw.includes(";") && /\d,\d/.test(raw)) {
    warnings.push("Commas separate values in List mode. If a comma belongs inside an amount, choose one of the column formats and check the count.");
  }
  return { stats, table, notes: notes.length ? notes : undefined, warnings: warnings.length ? warnings : undefined };
}

const sorted = (a: number[]) => a.slice().sort((x, y) => x - y);
const mean = (a: number[]) => a.reduce((s, x) => s + x, 0) / a.length;
function median(a: number[]) {
  const s = sorted(a);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}
function modes(a: number[]) {
  const c = new Map<number, number>();
  for (const x of a) c.set(x, (c.get(x) ?? 0) + 1);
  const max = Math.max(...c.values());
  if (max === 1) return { modes: [] as number[], count: 1 };
  return { modes: [...c.entries()].filter(([, n]) => n === max).map(([x]) => x).sort((x, y) => x - y), count: max };
}
function variance(a: number[], sample: boolean) {
  if (sample && a.length < 2) throw new ToolError("Sample variance needs at least 2 numbers.");
  const m = mean(a);
  return a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - (sample ? 1 : 0));
}
/** Percentile using linear interpolation between closest ranks (Excel PERCENTILE.INC). */
function percentile(a: number[], p: number) {
  const s = sorted(a);
  const h = (s.length - 1) * p;
  const lo = Math.floor(h);
  return s[lo] + (h - lo) * ((s[lo + 1] ?? s[lo]) - s[lo]);
}
const g = (n: number) => f(n, 10);

/* ---------- BigInt helpers ---------- */
function big(v: unknown, label: string): bigint {
  const s = normalizeNumber(v) ?? "";
  if (!/^-?\d+$/.test(s)) throw new ToolError(`\u201c${label}\u201d must be a whole number.`);
  return BigInt(s);
}
const babs = (x: bigint) => (x < 0n ? -x : x);
const gcd2 = (a: bigint, b: bigint): bigint => {
  a = babs(a);
  b = babs(b);
  while (b) [a, b] = [b, a % b];
  return a;
};
function modpow(b: bigint, e: bigint, m: bigint) {
  let r = 1n;
  b %= m;
  while (e > 0n) {
    if (e & 1n) r = (r * b) % m;
    b = (b * b) % m;
    e >>= 1n;
  }
  return r;
}
export function isPrime(n: bigint): boolean {
  if (n < 2n) return false;
  for (const p of [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n]) {
    if (n === p) return true;
    if (n % p === 0n) return false;
  }
  let d = n - 1n, r = 0;
  while (d % 2n === 0n) {
    d /= 2n;
    r++;
  }
  // deterministic for n < 3.3e24 with these bases
  outer: for (const a of [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n, 41n]) {
    let x = modpow(a, d, n);
    if (x === 1n || x === n - 1n) continue;
    for (let i = 1; i < r; i++) {
      x = (x * x) % n;
      if (x === n - 1n) continue outer;
    }
    return false;
  }
  return true;
}
function factorize(n: bigint): bigint[] {
  const out: bigint[] = [];
  let x = babs(n);
  for (const p of [2n, 3n, 5n]) while (x % p === 0n) {
    out.push(p);
    x /= p;
  }
  let p = 7n;
  const inc = [4n, 2n, 4n, 2n, 4n, 6n, 2n, 6n];
  let k = 0;
  const start = Date.now();
  while (p * p <= x) {
    while (x % p === 0n) {
      out.push(p);
      x /= p;
    }
    p += inc[k++ % 8];
    if (Date.now() - start > 4000) throw new ToolError("This number has very large prime factors; factoring it would take too long in a browser.");
  }
  if (x > 1n) out.push(x);
  return out;
}
const groupDigits = (s: string) => s.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

/* ---------- fractions ---------- */
function parseFrac(s: string): [bigint, bigint] {
  const t = String(s ?? "").trim().replace(/\s+/g, " ");
  let m = t.match(/^(-?\d+) (\d+)\/(\d+)$/);
  if (m) {
    const w = BigInt(m[1]), n = BigInt(m[2]), d = BigInt(m[3]);
    if (d === 0n) throw new ToolError("A fraction's denominator can't be zero.");
    return [w * d + (w < 0n || m[1].startsWith("-") ? -n : n), d];
  }
  m = t.match(/^(-?\d+)\s*\/\s*(-?\d+)$/);
  if (m) {
    const d = BigInt(m[2]);
    if (d === 0n) throw new ToolError("A fraction's denominator can't be zero.");
    return [BigInt(m[1]), d];
  }
  m = t.match(/^(-?)(\d*)\.(\d+)$/);
  if (m) {
    const d = 10n ** BigInt(m[3].length);
    const n = BigInt((m[2] || "0") + m[3]);
    return [m[1] ? -n : n, d];
  }
  if (/^-?\d+$/.test(t)) return [BigInt(t), 1n];
  throw new ToolError(`\u201c${s}\u201d isn't a fraction. Use forms like 3/4, 1 1/2, -2/5 or 0.75.`);
}
function norm([n, d]: [bigint, bigint]): [bigint, bigint] {
  if (d < 0n) [n, d] = [-n, -d];
  const gg = gcd2(n, d) || 1n;
  return [n / gg, d / gg];
}
const fracStr = ([n, d]: [bigint, bigint]) => (d === 1n ? `${n}` : `${n}/${d}`);
function mixed([n, d]: [bigint, bigint]) {
  if (d === 1n || babs(n) < d) return fracStr([n, d]);
  const w = n / d, r = babs(n % d);
  return r === 0n ? `${w}` : `${w} ${r}/${d}`;
}

/* ---------- safe expression parser (no eval) ---------- */
type Tok = { t: "num"; v: number } | { t: "id"; v: string } | { t: "op"; v: string };
function tokenize(s: string): Tok[] {
  const out: Tok[] = [];
  let i = 0;
  const src = s.replace(/\u00d7/g, "*").replace(/\u00f7/g, "/").replace(/\u2212/g, "-").replace(/\u03c0/g, "pi").replace(/\u221a/g, "sqrt");
  while (i < src.length) {
    const c = src[i];
    if (/\s/.test(c)) {
      i++;
      continue;
    }
    const m = src.slice(i).match(/^(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?/);
    if (m) {
      out.push({ t: "num", v: Number(m[0]) });
      i += m[0].length;
      continue;
    }
    const id = src.slice(i).match(/^[a-zA-Z_]\w*/);
    if (id) {
      out.push({ t: "id", v: id[0].toLowerCase() });
      i += id[0].length;
      continue;
    }
    if ("+-*/^%()!,".includes(c)) {
      out.push({ t: "op", v: c });
      i++;
      continue;
    }
    throw new ToolError(`Unexpected \u201c${c}\u201d in the expression.`);
  }
  return out;
}
function factorialN(n: number) {
  if (n < 0 || !Number.isInteger(n)) {
    // gamma via Lanczos for non-integers
    const gam = (z: number): number => {
      if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gam(1 - z));
      z -= 1;
      const c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
      let x = c[0];
      for (let k = 1; k < 9; k++) x += c[k] / (z + k);
      const t = z + 7.5;
      return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
    };
    return gam(n + 1);
  }
  let r = 1;
  for (let k = 2; k <= n; k++) r *= k;
  return r;
}
export function evaluate(expr: string, angle: "deg" | "rad" = "rad"): number {
  const toks = tokenize(expr);
  if (!toks.length) throw new ToolError("Type an expression, like 2 * (3 + 4) ^ 2.");
  let p = 0;
  const peek = () => toks[p];
  const eat = (v?: string) => {
    const t = toks[p];
    if (v && (!t || t.t !== "op" || t.v !== v)) throw new ToolError(`Expected \u201c${v}\u201d.`);
    p++;
    return t;
  };
  const toRad = (x: number) => (angle === "deg" ? (x * Math.PI) / 180 : x);
  const fromRad = (x: number) => (angle === "deg" ? (x * 180) / Math.PI : x);
  const FN: Record<string, (...a: number[]) => number> = {
    sin: (x) => Math.sin(toRad(x)), cos: (x) => Math.cos(toRad(x)), tan: (x) => Math.tan(toRad(x)),
    asin: (x) => fromRad(Math.asin(x)), acos: (x) => fromRad(Math.acos(x)), atan: (x) => fromRad(Math.atan(x)),
    sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs, exp: Math.exp,
    ln: Math.log, log: (x, b) => (b === undefined ? Math.log10(x) : Math.log(x) / Math.log(b)), log2: Math.log2, log10: Math.log10,
    floor: Math.floor, ceil: Math.ceil, round: Math.round, min: Math.min, max: Math.max, pow: Math.pow, fact: factorialN,
    nroot: (x, n) => (x < 0 && n % 2 === 1 ? -Math.pow(-x, 1 / n) : Math.pow(x, 1 / n)),
  };
  const CONST: Record<string, number> = { pi: Math.PI, e: Math.E, tau: 2 * Math.PI, phi: (1 + Math.sqrt(5)) / 2 };
  function primary(): number {
    const t = peek();
    if (!t) throw new ToolError("The expression ends too early.");
    if (t.t === "num") {
      p++;
      return t.v;
    }
    if (t.t === "id") {
      p++;
      if (t.v in CONST) return CONST[t.v];
      const fn = FN[t.v];
      if (!fn) throw new ToolError(`Unknown function or name \u201c${t.v}\u201d.`);
      eat("(");
      const args = [expr0()];
      while (peek()?.t === "op" && peek()!.v === ",") {
        p++;
        args.push(expr0());
      }
      eat(")");
      return fn(...args);
    }
    if (t.v === "(") {
      p++;
      const v = expr0();
      eat(")");
      return v;
    }
    if (t.v === "-") {
      p++;
      return -power();
    }
    if (t.v === "+") {
      p++;
      return power();
    }
    throw new ToolError(`Unexpected \u201c${t.v}\u201d.`);
  }
  function postfix(): number {
    let v = primary();
    while (peek()?.t === "op" && (peek()!.v === "!" || peek()!.v === "%")) {
      const op = eat().v;
      v = op === "!" ? factorialN(v) : v / 100;
    }
    return v;
  }
  function power(): number {
    const b = postfix();
    if (peek()?.t === "op" && peek()!.v === "^") {
      p++;
      return Math.pow(b, unary());
    }
    return b;
  }
  function unary(): number {
    if (peek()?.t === "op" && peek()!.v === "-") {
      p++;
      return -unary();
    }
    return power();
  }
  function term(): number {
    let v = unary();
    for (;;) {
      const t = peek();
      if (t?.t === "op" && (t.v === "*" || t.v === "/")) {
        p++;
        const r = unary();
        v = t.v === "*" ? v * r : v / r;
      } else if (t && (t.t === "num" || t.t === "id" || (t.t === "op" && t.v === "("))) v *= unary(); // implicit multiplication: 2pi, 3(4)
      else return v;
    }
  }
  function expr0(): number {
    let v = term();
    while (peek()?.t === "op" && (peek()!.v === "+" || peek()!.v === "-")) {
      const op = eat().v;
      const r = term();
      v = op === "+" ? v + r : v - r;
    }
    return v;
  }
  const r = expr0();
  if (p < toks.length) throw new ToolError(`Unexpected \u201c${(toks[p] as { v: unknown }).v}\u201d.`);
  return r;
}
const fmtCalc = (x: number) => {
  if (!Number.isFinite(x)) return Number.isNaN(x) ? "Undefined" : x > 0 ? "\u221e" : "\u2212\u221e";
  const r = Number(x.toPrecision(14));
  return Math.abs(r) >= 1e15 || (Math.abs(r) < 1e-9 && r !== 0) ? r.toExponential(10).replace(/\.?0+e/, "e") : String(r);
};

/* ---------- number words ---------- */
const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
const SCALES = ["", "thousand", "million", "billion", "trillion", "quadrillion", "quintillion", "sextillion", "septillion"];
function under1000(n: number) {
  const parts: string[] = [];
  if (n >= 100) {
    parts.push(`${ONES[Math.floor(n / 100)]} hundred`);
    n %= 100;
    if (n) parts.push("and");
  }
  if (n >= 20) parts.push(TENS[Math.floor(n / 10)] + (n % 10 ? "-" + ONES[n % 10] : ""));
  else if (n > 0 || !parts.length) parts.push(ONES[n]);
  return parts.join(" ");
}
export function toWords(n: bigint, system: "intl" | "indian" = "intl"): string {
  if (n < 0n) return "minus " + toWords(-n, system);
  if (n < 1000n) return under1000(Number(n));
  if (system === "indian") {
    const parts: string[] = [];
    const crore = n / 10000000n;
    let rest = n % 10000000n;
    if (crore) parts.push(`${toWords(crore, "indian")} crore`);
    const lakh = rest / 100000n;
    rest %= 100000n;
    if (lakh) parts.push(`${under1000(Number(lakh))} lakh`);
    const th = rest / 1000n;
    rest %= 1000n;
    if (th) parts.push(`${under1000(Number(th))} thousand`);
    if (rest) parts.push((rest < 100n ? "and " : "") + under1000(Number(rest)));
    return parts.join(" ");
  }
  const groups: number[] = [];
  let x = n;
  while (x > 0n) {
    groups.push(Number(x % 1000n));
    x /= 1000n;
  }
  if (groups.length > SCALES.length) throw new ToolError("That number is too large to name.");
  const parts: string[] = [];
  for (let k = groups.length - 1; k >= 0; k--) {
    if (!groups[k]) continue;
    const w = under1000(groups[k]);
    parts.push((k === 0 && groups[k] < 100 && groups.length > 1 ? "and " : "") + w + (SCALES[k] ? " " + SCALES[k] : ""));
  }
  return parts.join(" ");
}
function fromWords(s: string): bigint {
  const t = s.toLowerCase().replace(/-/g, " ").replace(/,/g, " ").replace(/\band\b/g, " ").trim().split(/\s+/).filter(Boolean);
  if (!t.length) throw new ToolError("Type a number in words, like \u201ctwo thousand and twenty-six\u201d.");
  const small: Record<string, number> = Object.fromEntries([...ONES.map((w, k) => [w, k]), ...TENS.map((w, k) => [w, k * 10]).filter(([w]) => w)]);
  const scale: Record<string, bigint> = { thousand: 1000n, million: 10n ** 6n, billion: 10n ** 9n, trillion: 10n ** 12n, quadrillion: 10n ** 15n, lakh: 100000n, lac: 100000n, crore: 10000000n };
  let total = 0n, cur = 0n, neg = false;
  for (const w of t) {
    if (w === "minus" || w === "negative") {
      neg = true;
      continue;
    }
    if (w in small) {
      const n = BigInt(small[w]);
      // "nineteen eighty-four", "one two three": a word that can't add to the current group is read digit-style
      cur = cur % 100n > 0n && (n >= 10n || cur % 10n !== 0n) ? cur * (n >= 10n ? 100n : 10n) + n : cur + n;
    }
    else if (w === "hundred") cur = (cur || 1n) * 100n;
    else if (w in scale) {
      total += (cur || 1n) * scale[w];
      cur = 0n;
    } else if (/^\d+$/.test(w)) cur += BigInt(w);
    else throw new ToolError(`\u201c${w}\u201d isn't a number word I know.`);
  }
  const r = total + cur;
  return neg ? -r : r;
}

/* ---------- roman ---------- */
const ROMAN: [number, string][] = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
function toRoman(n: number) {
  if (!Number.isInteger(n) || n < 1 || n > 3999) throw new ToolError("Standard Roman numerals cover 1 to 3999.");
  let r = "";
  for (const [v, s] of ROMAN) while (n >= v) {
    r += s;
    n -= v;
  }
  return r;
}
function fromRoman(s: string) {
  const t = s.trim().toUpperCase();
  if (!/^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/.test(t) || !t) throw new ToolError(`\u201c${s}\u201d isn't a valid Roman numeral (standard subtractive form, 1\u20133999).`);
  const val: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let r = 0;
  for (let k = 0; k < t.length; k++) r += val[t[k]] < (val[t[k + 1]] ?? 0) ? -val[t[k]] : val[t[k]];
  return r;
}

/* ---------- matrices ---------- */
function parseMatrix(s: string, name = "Matrix"): number[][] {
  const rows = s.trim().split(/\n|;/).map((r) => r.trim()).filter(Boolean).map((r) => r.replace(/[[\]]/g, "").split(/[\s,]+/).filter(Boolean).map(Number));
  if (!rows.length) throw new ToolError(`${name} is empty. Put one row per line, numbers separated by spaces.`);
  const w = rows[0].length;
  if (rows.some((r) => r.length !== w)) throw new ToolError(`${name}: every row needs the same number of values.`);
  if (rows.some((r) => r.some((x) => !Number.isFinite(x)))) throw new ToolError(`${name} contains something that isn't a number.`);
  return rows;
}
const mStr = (m: number[][]) => m.map((r) => r.map((x) => fmtCalc(Math.abs(x) < 1e-12 ? 0 : x)).join("\t")).join("\n");
function det(m: number[][]): number {
  const n = m.length;
  const a = m.map((r) => r.slice());
  let d = 1;
  for (let c = 0; c < n; c++) {
    let piv = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(a[r][c]) > Math.abs(a[piv][c])) piv = r;
    if (Math.abs(a[piv][c]) < 1e-14) return 0;
    if (piv !== c) {
      [a[piv], a[c]] = [a[c], a[piv]];
      d = -d;
    }
    d *= a[c][c];
    for (let r = c + 1; r < n; r++) {
      const k = a[r][c] / a[c][c];
      for (let j = c; j < n; j++) a[r][j] -= k * a[c][j];
    }
  }
  return d;
}
function inverse(m: number[][]): number[][] {
  const n = m.length;
  const a = m.map((r, i) => [...r, ...Array.from({ length: n }, (_x, j) => (i === j ? 1 : 0))]);
  for (let c = 0; c < n; c++) {
    let piv = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(a[r][c]) > Math.abs(a[piv][c])) piv = r;
    if (Math.abs(a[piv][c]) < 1e-12) throw new ToolError("This matrix is singular (determinant 0), so it has no inverse.");
    [a[piv], a[c]] = [a[c], a[piv]];
    const pv = a[c][c];
    for (let j = 0; j < 2 * n; j++) a[c][j] /= pv;
    for (let r = 0; r < n; r++) if (r !== c) {
      const k = a[r][c];
      for (let j = 0; j < 2 * n; j++) a[r][j] -= k * a[c][j];
    }
  }
  return a.map((r) => r.slice(n));
}
const square = (m: number[][]) => {
  if (m.length !== m[0].length) throw new ToolError(`This needs a square matrix; yours is ${m.length}\u00d7${m[0].length}.`);
  return m;
};

/* ---------- base conversion ---------- */
const DIG = "0123456789abcdefghijklmnopqrstuvwxyz";
function parseBase(s: string, base: number): bigint {
  let t = s.trim().toLowerCase().replace(/[\s_]/g, "");
  let neg = false;
  if (t.startsWith("-")) {
    neg = true;
    t = t.slice(1);
  }
  if (base === 16) t = t.replace(/^0x/, "");
  if (base === 2) t = t.replace(/^0b/, "");
  if (base === 8) t = t.replace(/^0o/, "");
  if (!t) throw new ToolError("Enter a number to convert.");
  let r = 0n;
  const B = BigInt(base);
  for (const c of t) {
    const d = DIG.indexOf(c);
    if (d < 0 || d >= base) throw new ToolError(`\u201c${c}\u201d isn't a valid digit in base ${base}.`);
    r = r * B + BigInt(d);
  }
  return neg ? -r : r;
}
const toBase = (n: bigint, base: number) => (n < 0n ? "-" : "") + babs(n).toString(base);

/* ---------- processors ---------- */
export const processors: EngineModule = {
  "statistics-calculator": (i, o) => {
    const a = numbers(T(i));
    const sample = o.population !== true;
    const s = sorted(a);
    const md = modes(a);
    const stats = [S("Count", String(a.length)), S("Sum", g(a.reduce((x, y) => x + y, 0))), S("Mean", g(mean(a))), S("Median", g(median(a))), S("Mode", md.modes.length ? md.modes.map(g).join(", ") : "No mode"), S("Min", g(s[0])), S("Max", g(s[s.length - 1])), S("Range", g(s[s.length - 1] - s[0]))];
    if (a.length > 1 || !sample) stats.push(S(`Standard deviation (${sample ? "sample" : "population"})`, g(Math.sqrt(variance(a, sample)))), S(`Variance (${sample ? "sample" : "population"})`, g(variance(a, sample))));
    stats.push(S("Q1", g(percentile(a, 0.25))), S("Q3", g(percentile(a, 0.75))));
    return { stats };
  },
  "average-calculator": (i) => {
    const a = numbers(T(i));
    const pos = a.every((x) => x > 0);
    return { stats: [S("Mean (average)", g(mean(a))), S("Count", String(a.length)), S("Sum", g(a.reduce((x, y) => x + y, 0))), ...(pos ? [S("Geometric mean", g(Math.exp(mean(a.map(Math.log))))), S("Harmonic mean", g(a.length / a.reduce((s, x) => s + 1 / x, 0)))] : [])] };
  },
  "median-calculator": (i) => {
    const a = numbers(T(i));
    return { stats: [S("Median", g(median(a))), S("Sorted", sorted(a).map(g).join(", "))] };
  },
  "mode-calculator": (i) => {
    const m = modes(numbers(T(i)));
    return { stats: [S("Mode", m.modes.length ? m.modes.map(g).join(", ") : "No mode (every value appears once)"), S("Appears", `${m.count} times`)] };
  },
  "standard-deviation-calculator": (i, o) => {
    const a = numbers(T(i));
    const sample = o.type !== "population";
    const v = variance(a, sample);
    return { stats: [S(`Standard deviation (${sample ? "sample, n\u22121" : "population, n"})`, g(Math.sqrt(v))), S("Variance", g(v)), S("Mean", g(mean(a))), S("Count", String(a.length))] };
  },
  "variance-calculator": (i, o) => {
    const a = numbers(T(i));
    const sample = o.type !== "population";
    return { stats: [S(`Variance (${sample ? "sample" : "population"})`, g(variance(a, sample))), S("Mean", g(mean(a)))] };
  },
  "range-calculator": (i) => {
    const s = sorted(numbers(T(i)));
    return { stats: [S("Range", g(s[s.length - 1] - s[0])), S("Min", g(s[0])), S("Max", g(s[s.length - 1]))] };
  },
  "quartile-calculator": (i) => {
    const a = numbers(T(i));
    const q1 = percentile(a, 0.25), q3 = percentile(a, 0.75);
    const iqr = q3 - q1;
    const out = a.filter((x) => x < q1 - 1.5 * iqr || x > q3 + 1.5 * iqr);
    return { stats: [S("Q1 (25th percentile)", g(q1)), S("Q2 (median)", g(median(a))), S("Q3 (75th percentile)", g(q3)), S("Interquartile range", g(iqr)), S("Outliers (1.5 \u00d7 IQR)", out.length ? out.map(g).join(", ") : "None")], notes: ["Quartiles use linear interpolation (the same method as Excel's QUARTILE.INC)."] };
  },
  "percentile-calculator": (i, o) => {
    const a = numbers(T(i));
    const p = Number(o.p ?? 90);
    if (!(p >= 0 && p <= 100)) throw new ToolError("The percentile must be between 0 and 100.");
    const val = Number(o.value);
    const stats = [S(`${f(p, 4)}th percentile`, g(percentile(a, p / 100)))];
    if (String(o.value ?? "").trim() !== "" && Number.isFinite(val)) stats.push(S(`Percentile rank of ${g(val)}`, `${f((a.filter((x) => x < val).length + 0.5 * a.filter((x) => x === val).length) / a.length * 100, 2)}%`));
    return { stats };
  },
  "mean-absolute-deviation-calculator": (i) => {
    const a = numbers(T(i));
    const m = mean(a);
    return { stats: [S("Mean absolute deviation", g(mean(a.map((x) => Math.abs(x - m))))), S("Mean", g(m))] };
  },
  "weighted-average-calculator": (i) => {
    const lines = T(i).split(/\n/).map((l) => l.trim()).filter(Boolean);
    if (!lines.length) throw new ToolError("Enter one \u201cvalue weight\u201d pair per line.");
    let sw = 0, swx = 0;
    for (const l of lines) {
      const [x, w] = l.split(/[\s,;]+/).map(Number);
      if (!Number.isFinite(x) || !Number.isFinite(w)) throw new ToolError(`Couldn't read \u201c${l}\u201d. Use \u201cvalue weight\u201d, e.g. \u201c85 0.3\u201d.`);
      sw += w;
      swx += x * w;
    }
    if (sw === 0) throw new ToolError("The weights add up to zero.");
    return { stats: [S("Weighted average", g(swx / sw)), S("Total weight", g(sw))] };
  },
  "sum-calculator": (i, o) => sumInput(T(i), o.layout),
  "z-score-calculator": ({ values: v = {} }) => {
    const x = num(v, "x", "Value"), m = num(v, "mean", "Mean"), sd = num(v, "sd", "Standard deviation", { allowZero: false });
    const z = (x - m) / sd;
    // standard normal CDF (Abramowitz\u2013Stegun 7.1.26 via erf)
    const erf = (t: number) => {
      const s = Math.sign(t);
      t = Math.abs(t);
      const a = 1 / (1 + 0.3275911 * t);
      return s * (1 - ((((1.061405429 * a - 1.453152027) * a + 1.421413741) * a - 0.284496736) * a + 0.254829592) * a * Math.exp(-t * t));
    };
    const cdf = 0.5 * (1 + erf(z / Math.SQRT2));
    return { stats: [S("Z-score", f(z, 4)), S("P(X < x)", f(cdf, 4)), S("P(X > x)", f(1 - cdf, 4)), S("Percentile", `${f(cdf * 100, 2)}%`)] };
  },
  "probability-calculator": ({ values: v = {} }) => {
    const a = num(v, "pa", "P(A)"), b = num(v, "pb", "P(B)");
    if (a < 0 || a > 1 || b < 0 || b > 1) throw new ToolError("Probabilities must be between 0 and 1 (e.g. 0.25 for 25%).");
    return { stats: [S("P(A and B)", f(a * b, 6)), S("P(A or B)", f(a + b - a * b, 6)), S("P(not A)", f(1 - a, 6)), S("P(not B)", f(1 - b, 6)), S("P(exactly one)", f(a + b - 2 * a * b, 6)), S("P(neither)", f((1 - a) * (1 - b), 6))], notes: ["Assumes A and B are independent events."] };
  },
  "fraction-calculator": ({ values: v = {} }) => {
    const [a, b] = parseFrac(String(v.a)), [c, d] = parseFrac(String(v.b));
    const op = String(v.op || "+");
    let r: [bigint, bigint];
    if (op === "+") r = [a * d + c * b, b * d];
    else if (op === "-") r = [a * d - c * b, b * d];
    else if (op === "*") r = [a * c, b * d];
    else {
      if (c === 0n) throw new ToolError("Can't divide by zero.");
      r = [a * d, b * c];
    }
    r = norm(r);
    return { stats: [S("Result", fracStr(r)), S("Mixed number", mixed(r)), S("Decimal", fmtCalc(Number(r[0]) / Number(r[1])))] };
  },
  "fraction-simplifier": ({ values: v = {} }) => {
    const r = norm(parseFrac(String(v.fraction)));
    return { stats: [S("Simplified", fracStr(r)), S("Mixed number", mixed(r)), S("Decimal", fmtCalc(Number(r[0]) / Number(r[1])))] };
  },
  "decimal-to-fraction": ({ values: v = {} }) => {
    const s = String(v.decimal ?? "").trim();
    const rep = s.match(/^(-?)(\d*)\.(\d*)\((\d+)\)$/);
    let r: [bigint, bigint];
    if (rep) {
      // repeating decimal like 0.1(6)
      const [, sign, ip, nonrep, repd] = rep;
      const whole = BigInt((ip || "0") + nonrep + repd) - BigInt((ip || "0") + nonrep);
      const den = (10n ** BigInt(nonrep.length + repd.length)) - (10n ** BigInt(nonrep.length));
      r = norm([sign ? -whole : whole, den]);
    } else {
      const d = normalizeNumber(s) ?? "";
      if (!/^-?\d*\.?\d+$/.test(d)) throw new ToolError("Enter a decimal like 0.75, or 0.(3) for a repeating decimal.");
      r = norm(parseFrac(d));
    }
    return { stats: [S("Fraction", fracStr(r)), S("Mixed number", mixed(r))] };
  },
  "fraction-to-decimal": ({ values: v = {} }) => {
    const [n, d] = norm(parseFrac(String(v.fraction)));
    // long division to find repeating part
    const neg = n < 0n;
    let rem = babs(n) % d;
    const intPart = babs(n) / d;
    const seen = new Map<string, number>();
    let digits = "";
    while (rem !== 0n && !seen.has(rem.toString()) && digits.length < 200) {
      seen.set(rem.toString(), digits.length);
      rem *= 10n;
      digits += (rem / d).toString();
      rem %= d;
    }
    let s = `${neg ? "-" : ""}${intPart}${digits ? "." : ""}${digits}`;
    if (rem !== 0n && seen.has(rem.toString())) {
      const k = seen.get(rem.toString())!;
      s = `${neg ? "-" : ""}${intPart}.${digits.slice(0, k)}(${digits.slice(k)})`;
    }
    return { stats: [S("Decimal", s), S("Rounded", fmtCalc(Number(n) / Number(d)))], notes: s.includes("(") ? ["Digits in parentheses repeat forever."] : [] };
  },
  "ratio-simplifier": ({ values: v = {} }) => {
    const parts = String(v.ratio ?? "").split(/[:/]/).map((x) => x.trim()).filter(Boolean);
    if (parts.length < 2) throw new ToolError("Enter a ratio like 16:9 or 4:6:10.");
    const fr = parts.map((p) => parseFrac(p));
    const L = fr.reduce((l, [, d]) => (l * d) / gcd2(l, d), 1n);
    const ints = fr.map(([n, d]) => (n * L) / d);
    const gg = ints.reduce((a, b) => gcd2(a, b));
    const r = ints.map((x) => x / (gg || 1n));
    return { stats: [S("Simplified ratio", r.join(" : ")), S("As fractions of the whole", r.map((x) => `${x}/${r.reduce((a, b) => a + b, 0n)}`).join(", "))] };
  },
  "proportion-calculator": ({ values: v = {} }) => {
    const a = num(v, "a", "A", { allowZero: false }), b = num(v, "b", "B"), c = num(v, "c", "C");
    return { stats: [S("X", g((b * c) / a))], notes: [`${g(a)} : ${g(b)} = ${g(c)} : X, so X = B \u00d7 C \u00f7 A.`] };
  },
  "ratio-calculator": ({ values: v = {} }) => {
    const a = num(v, "a", "A", { allowZero: false }), b = num(v, "b", "B", { allowZero: false });
    const target = num(v, "target", "New A", { optional: true });
    return { stats: [S("Ratio", `1 : ${g(b / a)}`), S("Decimal (A \u00f7 B)", g(a / b)), ...(target ? [S(`B when A = ${g(target)}`, g((target * b) / a))] : [])] };
  },
  "gcd-calculator": ({ values: v = {} }) => {
    const ns = String(v.numbers ?? "").split(/[\s,;]+/).filter(Boolean).map((x, k) => big(x, `number ${k + 1}`));
    if (ns.length < 2) throw new ToolError("Enter at least two whole numbers.");
    return { stats: [S("Greatest common divisor", groupDigits(ns.reduce(gcd2).toString()))] };
  },
  "lcm-calculator": ({ values: v = {} }) => {
    const ns = String(v.numbers ?? "").split(/[\s,;]+/).filter(Boolean).map((x, k) => big(x, `number ${k + 1}`));
    if (ns.length < 2) throw new ToolError("Enter at least two whole numbers.");
    if (ns.some((x) => x === 0n)) return { stats: [S("Least common multiple", "0")] };
    return { stats: [S("Least common multiple", groupDigits(ns.reduce((a, b) => babs(a * b) / gcd2(a, b)).toString()))] };
  },
  "prime-checker": ({ values: v = {} }) => {
    const n = big(v.n, "Number");
    if (n > 10n ** 24n) throw new ToolError("Enter a number up to 10²⁴ for a guaranteed answer.");
    const p = isPrime(n);
    const ds = (x: bigint) => groupDigits(x.toString());
    const stats = [S("Prime", p ? "Yes ✓" : "No")];
    const notes: string[] = [];
    if (n < 2n) notes.push(n === 1n ? "1 is not prime: a prime needs exactly two divisors (1 and itself), and 1 has only one." : "Primes are whole numbers greater than 1, so 0 and negative numbers are never prime.");
    else if (p) notes.push(`${ds(n)} has exactly two divisors: 1 and ${ds(n)}.`);
    else {
      try {
        const f = factorize(n);
        stats.push(S("Smallest factor", ds(f[0])));
        const pw = new Map<bigint, number>();
        for (const x of f) pw.set(x, (pw.get(x) ?? 0) + 1);
        stats.push(S("Prime factorization", [...pw].map(([b, e]) => (e > 1 ? `${ds(b)}^${e}` : ds(b))).join(" × ")));
        notes.push(`${ds(n)} = ${ds(f[0])} × ${ds(n / f[0])}, so it has divisors other than 1 and itself.`);
      } catch {
        stats.push(S("Smallest factor", "Too large to find quickly (no factor below ~10¹⁰)"));
      }
    }
    // nearest primes: gaps below 10^24 are under ~1,500, so this is a few hundred fast tests at most
    if (n > 2n) {
      let q = n - 1n;
      while (q >= 2n && !isPrime(q)) q--;
      if (q >= 2n) stats.push(S("Previous prime", ds(q)));
    }
    let r = n < 2n ? 2n : n + 1n;
    while (!isPrime(r)) r++;
    stats.push(S("Next prime", ds(r)));
    notes.push("Uses a deterministic Miller–Rabin test, exact for every number up to 3.3 × 10²⁴.");
    return { stats, notes };
  },
  "prime-number-generator": ({ values: v = {} }) => {
    const a = Math.max(0, Math.floor(num(v, "from", "From"))), b = Math.floor(num(v, "to", "To"));
    if (b - a > 10_000_000) throw new ToolError("Keep the range under 10 million numbers.");
    if (b < a) throw new ToolError("\u201cTo\u201d must be greater than \u201cFrom\u201d.");
    const sieve = new Uint8Array(b + 1);
    const out: number[] = [];
    for (let k = 2; k <= b; k++) {
      if (sieve[k]) continue;
      if (k >= a) out.push(k);
      for (let j = k * k; j <= b; j += k) sieve[j] = 1;
    }
    return { text: out.slice(0, 100000).join(", "), stats: [S("Primes found", out.length.toLocaleString("en-US"))], notes: out.length > 100000 ? ["Showing the first 100,000."] : [] };
  },
  "prime-factorization": ({ values: v = {} }) => {
    const n = big(v.n, "Number");
    if (babs(n) < 2n) throw new ToolError("Enter a whole number of 2 or more.");
    const fs = factorize(n);
    const counts = new Map<string, number>();
    for (const p of fs) counts.set(p.toString(), (counts.get(p.toString()) ?? 0) + 1);
    const sup = (k: number) => String(k).split("").map((d) => "\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079"[Number(d)]).join("");
    return { stats: [S("Prime factors", [...counts].map(([p, k]) => (k > 1 ? `${p}${sup(k)}` : p)).join(" \u00d7 ")), S("Expanded", fs.join(" \u00d7 ")), S("Number of divisors", String([...counts.values()].reduce((a, k) => a * (k + 1), 1)))] };
  },
  "factor-calculator": ({ values: v = {} }) => {
    const n = big(v.n, "Number");
    const x = babs(n);
    if (x === 0n) throw new ToolError("Every number divides 0; enter a non-zero number.");
    if (x > 10n ** 15n) throw new ToolError("Enter a number up to 10\u00b9\u2075.");
    const small: bigint[] = [], large: bigint[] = [];
    for (let d = 1n; d * d <= x; d++) if (x % d === 0n) {
      small.push(d);
      if (d * d !== x) large.unshift(x / d);
    }
    const all = [...small, ...large];
    return { text: all.join(", "), stats: [S("Number of factors", String(all.length)), S("Factor pairs", small.map((d) => `${d} \u00d7 ${x / d}`).join(", "))] };
  },
  "fibonacci-generator": ({ values: v = {} }) => {
    const n = Math.floor(num(v, "count", "How many", { min: 1 }));
    if (n > 5000) throw new ToolError("Generate up to 5,000 terms at a time.");
    const out: bigint[] = [0n, 1n];
    while (out.length < n) out.push(out[out.length - 1] + out[out.length - 2]);
    return { text: out.slice(0, n).join(", "), stats: [S(`Term ${n}`, out[n - 1].toString().length > 60 ? out[n - 1].toString().slice(0, 60) + "\u2026" : out[n - 1].toString())] };
  },
  "factorial-calculator": ({ values: v = {} }) => {
    const n = Number(big(v.n, "n"));
    if (n < 0) throw new ToolError("Factorial is defined for whole numbers 0 and up.");
    if (n > 20000) throw new ToolError("Enter n up to 20,000.");
    let r = 1n;
    for (let k = 2n; k <= BigInt(n); k++) r *= k;
    const s = r.toString();
    return { text: s, stats: [S(`${n}!`, s.length > 40 ? `${s.slice(0, 1)}.${s.slice(1, 12)} \u00d7 10^${s.length - 1}` : groupDigits(s)), S("Digits", String(s.length)), S("Trailing zeros", String(s.length - s.replace(/0+$/, "").length))] };
  },
  "permutation-calculator": ({ values: v = {} }) => {
    const n = big(v.n, "n"), r = big(v.r, "r");
    if (r > n || r < 0n || n < 0n) throw new ToolError("Need 0 \u2264 r \u2264 n.");
    let p = 1n;
    for (let k = n - r + 1n; k <= n; k++) p *= k;
    return { stats: [S("nPr (order matters)", groupDigits(p.toString())), S("With repetition (n^r)", groupDigits((n ** r).toString()))], notes: ["nPr = n! \u00f7 (n \u2212 r)!"] };
  },
  "combination-calculator": ({ values: v = {} }) => {
    const n = big(v.n, "n"), r0 = big(v.r, "r");
    if (r0 > n || r0 < 0n || n < 0n) throw new ToolError("Need 0 \u2264 r \u2264 n.");
    const r = r0 > n - r0 ? n - r0 : r0;
    let c = 1n;
    for (let k = 1n; k <= r; k++) c = (c * (n - r + k)) / k;
    let rep = 1n;
    const nn = n + r0 - 1n;
    const rr = r0 > nn - r0 ? nn - r0 : r0;
    for (let k = 1n; k <= rr; k++) rep = (rep * (nn - rr + k)) / k;
    return { stats: [S("nCr (order doesn't matter)", groupDigits(c.toString())), S("With repetition", groupDigits(rep.toString()))], notes: ["nCr = n! \u00f7 (r! (n \u2212 r)!)"] };
  },
  "number-base-converter": ({ values: v = {} }, _o, ctx) => {
    const from = Number(ctx.params.from ?? v.from ?? 10), to = ctx.params.to !== undefined ? Number(ctx.params.to) : undefined;
    const n = parseBase(String(v.value ?? ""), from);
    if (to !== undefined) return { stats: [S(`Base ${to}`, toBase(n, to))] };
    return { stats: [S("Binary (2)", toBase(n, 2)), S("Octal (8)", toBase(n, 8)), S("Decimal (10)", n.toString()), S("Hexadecimal (16)", toBase(n, 16).toUpperCase()), S("Base 36", toBase(n, 36)), ...(Number(v.custom) >= 2 && Number(v.custom) <= 36 ? [S(`Base ${v.custom}`, toBase(n, Number(v.custom)))] : [])] };
  },
  "roman-numeral-converter": ({ values: v = {} }) => {
    const s = String(v.value ?? "").trim();
    if (!s) throw new ToolError("Enter a number (1\u20133999) or a Roman numeral.");
    if (/^\d+$/.test(s)) return { stats: [S("Roman numeral", toRoman(Number(s)))] };
    return { stats: [S("Number", String(fromRoman(s))), S("Valid", "Yes \u2713")] };
  },
  "number-to-words": ({ values: v = {} }) => {
    const s = normalizeNumber(v.value) ?? "";
    const m = s.match(/^(-?\d+)(?:\.(\d+))?$/);
    if (!m) throw new ToolError("Enter a number like 1234 or 1234.56.");
    let w = toWords(BigInt(m[1]), v.system === "indian" ? "indian" : "intl");
    if (m[2]) w += " point " + m[2].split("").map((d) => ONES[Number(d)]).join(" ");
    const cheque = m[2] && m[2].length <= 2 ? `${toWords(BigInt(m[1]), v.system === "indian" ? "indian" : "intl")} and ${m[2].padEnd(2, "0")}/100` : null;
    return { text: w, stats: [S("In words", w), ...(cheque ? [S("Cheque style", cheque.charAt(0).toUpperCase() + cheque.slice(1))] : []), S("Capitalised", w.replace(/\b\w/g, (c) => c.toUpperCase()))] };
  },
  "words-to-number": (i) => {
    const lines = T(i).split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    if (lines.length > 1) return { text: lines.map((l) => fromWords(l).toString()).join("\n"), stats: [S("Lines converted", String(lines.length))] };
    const r = fromWords(T(i));
    return { text: r.toString(), stats: [S("Number", groupDigits(r.toString()))] };
  },
  "scientific-notation-converter": ({ values: v = {} }) => {
    const x = num(v, "value", "Number");
    if (x === 0) return { stats: [S("Scientific", "0 \u00d7 10\u2070"), S("E notation", "0e0")] };
    const e = Math.floor(Math.log10(Math.abs(x)));
    const m = x / Math.pow(10, e);
    const sup = (k: number) => String(k).replace("-", "\u207b").split("").map((d) => (d === "\u207b" ? d : "\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079"[Number(d)])).join("");
    return { stats: [S("Scientific", `${Number(m.toPrecision(12))} \u00d7 10${sup(e)}`), S("E notation", x.toExponential()), S("Engineering", `${Number((x / Math.pow(10, 3 * Math.floor(e / 3))).toPrecision(12))} \u00d7 10${sup(3 * Math.floor(e / 3))}`), S("Decimal", x.toLocaleString("en-US", { maximumFractionDigits: 20 }))] };
  },
  "significant-figures-calculator": ({ values: v = {} }) => {
    const raw = String(v.value ?? "").trim();
    if (!/^-?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(raw)) throw new ToolError("Enter a number like 0.004560 or 1.20e3.");
    const mant = raw.replace(/^-/, "").split(/e/i)[0];
    const digits = mant.replace(".", "").replace(/^0+/, "");
    const count = mant.includes(".") ? digits.length : digits.replace(/0+$/, "").length || 1;
    const sig = Math.floor(num(v, "sig", "Round to", { optional: true }));
    const stats = [S("Significant figures", String(count))];
    if (sig > 0) stats.push(S(`Rounded to ${sig} s.f.`, Number(raw).toPrecision(sig)));
    return { stats, notes: mant.includes(".") ? [] : ["Trailing zeros in a whole number without a decimal point are treated as not significant (e.g. 1200 has 2)."] };
  },
  "rounding-calculator": ({ values: v = {} }) => {
    const x = num(v, "value", "Number");
    const d = Math.floor(num(v, "places", "Decimal places", { optional: true }));
    const k = Math.pow(10, d);
    const half = (y: number) => Math.sign(y) * Math.round(Math.abs(y));
    const bankers = (y: number) => {
      const r = Math.round(y);
      return Math.abs(y % 1) === 0.5 ? (r % 2 === 0 ? r : r - 1) : r;
    };
    const fx = (y: number) => Number((y / k).toFixed(Math.max(0, d)));
    return { stats: [S("Round half away from zero", String(fx(half(Number((x * k).toPrecision(15)))))), S("Round half to even (banker's)", String(fx(bankers(Number((x * k).toPrecision(15)))))), S("Round up (ceiling)", String(fx(Math.ceil(Number((x * k).toPrecision(15)))))), S("Round down (floor)", String(fx(Math.floor(Number((x * k).toPrecision(15)))))), S("Truncate", String(fx(Math.trunc(Number((x * k).toPrecision(15))))))] };
  },
  "scientific-calculator": (i, o) => {
    const lines = T(i).split(/\n/).map((l) => l.trim()).filter(Boolean);
    if (!lines.length) return { text: "" };
    const res = lines.map((l) => {
      try {
        return `${l} = ${fmtCalc(evaluate(l, o.angle === "deg" ? "deg" : "rad"))}`;
      } catch (e) {
        if (lines.length === 1) throw e;
        return `${l} = \u26a0 ${(e as Error).message}`;
      }
    });
    const last = lines.length === 1 ? fmtCalc(evaluate(lines[0], o.angle === "deg" ? "deg" : "rad")) : undefined;
    return { text: last ?? res.join("\n"), stats: last !== undefined ? [S("Result", last)] : undefined };
  },
  "matrix-calculator": (i, o) => {
    const A = parseMatrix(T(i), "Matrix A");
    const B = parseMatrix(i.text2 ?? "", "Matrix B");
    const op = String(o.op || "multiply");
    let R: number[][];
    if (op === "add" || op === "subtract") {
      if (A.length !== B.length || A[0].length !== B[0].length) throw new ToolError(`To ${op} matrices they must be the same size (A is ${A.length}\u00d7${A[0].length}, B is ${B.length}\u00d7${B[0].length}).`);
      R = A.map((r, i2) => r.map((x, j) => (op === "add" ? x + B[i2][j] : x - B[i2][j])));
    } else {
      if (A[0].length !== B.length) throw new ToolError(`A's columns (${A[0].length}) must equal B's rows (${B.length}) to multiply.`);
      R = A.map((r) => B[0].map((_x, j) => r.reduce((s, a, k) => s + a * B[k][j], 0)));
    }
    return { text: mStr(R) };
  },
  "matrix-determinant": (i) => {
    const m = square(parseMatrix(T(i)));
    return { stats: [S("Determinant", fmtCalc(det(m)))] };
  },
  "matrix-transpose": (i) => {
    const m = parseMatrix(T(i));
    return { text: mStr(m[0].map((_x, j) => m.map((r) => r[j]))) };
  },
  "matrix-inverse": (i) => {
    const m = square(parseMatrix(T(i)));
    return { text: mStr(inverse(m)), stats: [S("Determinant", fmtCalc(det(m)))] };
  },
  "quadratic-equation-solver": ({ values: v = {} }) => {
    const a = num(v, "a", "a", { allowZero: false }), b = num(v, "b", "b"), c = num(v, "c", "c");
    const D = b * b - 4 * a * c;
    const vx = -b / (2 * a);
    if (D >= 0) {
      const r1 = (-b + Math.sqrt(D)) / (2 * a), r2 = (-b - Math.sqrt(D)) / (2 * a);
      return { stats: [S("x\u2081", fmtCalc(r1)), S("x\u2082", fmtCalc(r2)), S("Discriminant", fmtCalc(D)), S("Vertex", `(${fmtCalc(vx)}, ${fmtCalc(a * vx * vx + b * vx + c)})`)] };
    }
    const im = Math.sqrt(-D) / (2 * a);
    return { stats: [S("x\u2081", `${fmtCalc(vx)} + ${fmtCalc(Math.abs(im))}i`), S("x\u2082", `${fmtCalc(vx)} \u2212 ${fmtCalc(Math.abs(im))}i`), S("Discriminant", fmtCalc(D))], notes: ["Negative discriminant: the roots are complex."] };
  },
  "linear-equation-solver": ({ values: v = {} }) => {
    const a1 = num(v, "a1", "a\u2081"), b1 = num(v, "b1", "b\u2081"), c1 = num(v, "c1", "c\u2081"), a2 = num(v, "a2", "a\u2082"), b2 = num(v, "b2", "b\u2082"), c2 = num(v, "c2", "c\u2082");
    const d = a1 * b2 - a2 * b1;
    if (Math.abs(d) < 1e-14) throw new ToolError("These equations have no single solution (they're parallel or the same line).");
    return { stats: [S("x", fmtCalc((c1 * b2 - c2 * b1) / d)), S("y", fmtCalc((a1 * c2 - a2 * c1) / d))], notes: ["Solved with Cramer's rule for a\u2081x + b\u2081y = c\u2081 and a\u2082x + b\u2082y = c\u2082."] };
  },
  "circle-calculator": ({ values: v = {} }) => {
    const val = num(v, "value", "Value", { min: 0 });
    const by = String(v.by || "radius");
    const r = by === "radius" ? val : by === "diameter" ? val / 2 : by === "circumference" ? val / (2 * Math.PI) : Math.sqrt(val / Math.PI);
    return { stats: [S("Radius", g(r)), S("Diameter", g(2 * r)), S("Circumference", g(2 * Math.PI * r)), S("Area", g(Math.PI * r * r))] };
  },
  "triangle-calculator": ({ values: v = {} }) => {
    const a = num(v, "a", "Side a", { min: 0 }), b = num(v, "b", "Side b", { min: 0 }), c = num(v, "c", "Side c", { min: 0 });
    if (a + b <= c || a + c <= b || b + c <= a) throw new ToolError("Those sides can't make a triangle: any two sides must add up to more than the third.");
    const s = (a + b + c) / 2;
    const area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
    const ang = (x: number, y: number, z: number) => (Math.acos((y * y + z * z - x * x) / (2 * y * z)) * 180) / Math.PI;
    const A = ang(a, b, c), B = ang(b, a, c), C = 180 - A - B;
    const type = Math.abs(Math.max(A, B, C) - 90) < 1e-9 ? "right" : Math.max(A, B, C) > 90 ? "obtuse" : "acute";
    return { stats: [S("Area", g(area)), S("Perimeter", g(a + b + c)), S("Angle A", `${f(A, 4)}\u00b0`), S("Angle B", `${f(B, 4)}\u00b0`), S("Angle C", `${f(C, 4)}\u00b0`), S("Type", `${a === b && b === c ? "Equilateral" : a === b || b === c || a === c ? "Isosceles" : "Scalene"}, ${type}`)] };
  },
  "rectangle-calculator": ({ values: v = {} }) => {
    const w = num(v, "w", "Width", { min: 0 }), h = num(v, "h", "Height", { min: 0 });
    return { stats: [S("Area", g(w * h)), S("Perimeter", g(2 * (w + h))), S("Diagonal", g(Math.hypot(w, h)))] };
  },
  "square-calculator": ({ values: v = {} }) => {
    const s = num(v, "side", "Side", { min: 0 });
    return { stats: [S("Area", g(s * s)), S("Perimeter", g(4 * s)), S("Diagonal", g(s * Math.SQRT2))] };
  },
  "pythagorean-calculator": ({ values: v = {} }) => {
    const a = num(v, "a", "a", { optional: true, min: 0 }), b = num(v, "b", "b", { optional: true, min: 0 }), c = num(v, "c", "c (hypotenuse)", { optional: true, min: 0 });
    const known = [a, b, c].filter((x) => x > 0).length;
    if (known !== 2) throw new ToolError("Fill in exactly two of a, b and c; leave the one to find blank.");
    if (!c) return { stats: [S("c (hypotenuse)", g(Math.hypot(a, b)))] };
    const leg = a || b;
    if (leg >= c) throw new ToolError("The hypotenuse must be the longest side.");
    return { stats: [S(a ? "b" : "a", g(Math.sqrt(c * c - leg * leg)))] };
  },
  "volume-calculator": ({ values: v = {} }) => {
    const shape = String(v.shape || "cube");
    const x = num(v, "x", "Dimension 1", { min: 0 }), y = num(v, "y", "Dimension 2", { optional: true, min: 0 }), z = num(v, "z", "Dimension 3", { optional: true, min: 0 });
    const V: Record<string, () => number> = { cube: () => x ** 3, box: () => x * y * z, sphere: () => (4 / 3) * Math.PI * x ** 3, cylinder: () => Math.PI * x * x * y, cone: () => (Math.PI * x * x * y) / 3, pyramid: () => (x * y * z) / 3, hemisphere: () => (2 / 3) * Math.PI * x ** 3 };
    if (!V[shape]) throw new ToolError("Pick a shape.");
    return { stats: [S("Volume", g(V[shape]()))] };
  },
  "surface-area-calculator": ({ values: v = {} }) => {
    const shape = String(v.shape || "cube");
    const x = num(v, "x", "Dimension 1", { min: 0 }), y = num(v, "y", "Dimension 2", { optional: true, min: 0 }), z = num(v, "z", "Dimension 3", { optional: true, min: 0 });
    const A: Record<string, () => number> = { cube: () => 6 * x * x, box: () => 2 * (x * y + y * z + x * z), sphere: () => 4 * Math.PI * x * x, cylinder: () => 2 * Math.PI * x * (x + y), cone: () => Math.PI * x * (x + Math.hypot(x, y)), hemisphere: () => 3 * Math.PI * x * x };
    if (!A[shape]) throw new ToolError("Pick a shape.");
    return { stats: [S("Surface area", g(A[shape]()))] };
  },
  "logarithm-calculator": ({ values: v = {} }) => {
    const x = num(v, "x", "Number"), b = num(v, "base", "Base", { optional: true }) || 10;
    if (x <= 0) throw new ToolError("Logarithms are only defined for positive numbers.");
    if (b <= 0 || b === 1) throw new ToolError("The base must be positive and not 1.");
    return { stats: [S(`log${b === 10 ? "\u2081\u2080" : `_${g(b)}`}(${g(x)})`, fmtCalc(Math.log(x) / Math.log(b))), S("Natural log ln", fmtCalc(Math.log(x))), S("log\u2082", fmtCalc(Math.log2(x)))] };
  },
  "exponent-calculator": ({ values: v = {} }) => {
    const b = num(v, "base", "Base"), e = num(v, "exp", "Exponent");
    return { stats: [S(`${g(b)}^${g(e)}`, fmtCalc(Math.pow(b, e)))] };
  },
  "root-calculator": ({ values: v = {} }) => {
    const x = num(v, "x", "Number"), n = num(v, "n", "Root degree", { allowZero: false }) || 2;
    if (x < 0 && n % 2 === 0) throw new ToolError("Even roots of negative numbers aren't real numbers.");
    const r = x < 0 ? -Math.pow(-x, 1 / n) : Math.pow(x, 1 / n);
    return { stats: [S(n === 2 ? "Square root" : n === 3 ? "Cube root" : `${n}th root`, fmtCalc(r)), S("Perfect power", Number.isInteger(Number(r.toPrecision(12))) ? "Yes" : "No")] };
  },
  "percent-error-calculator": ({ values: v = {} }) => {
    const m = num(v, "measured", "Measured value"), t = num(v, "actual", "Actual value", { allowZero: false });
    return { stats: [S("Percent error", `${f((Math.abs(m - t) / Math.abs(t)) * 100, 4)}%`), S("Absolute error", g(Math.abs(m - t)))] };
  },
  "average-speed-calculator": ({ values: v = {} }) => {
    const mode = String(v.solve || "speed");
    if (mode === "speed") return { stats: [S("Speed", g(num(v, "distance", "Distance") / num(v, "time", "Time", { allowZero: false })))] };
    if (mode === "distance") return { stats: [S("Distance", g(num(v, "speed", "Speed") * num(v, "time", "Time")))] };
    return { stats: [S("Time", g(num(v, "distance", "Distance") / num(v, "speed", "Speed", { allowZero: false })))] };
  },
  "pace-calculator": ({ values: v = {} }) => {
    const d = num(v, "distance", "Distance", { allowZero: false });
    const t = String(v.time ?? "");
    const parts = t.split(":").map(Number);
    if (!parts.length || parts.some((x) => !Number.isFinite(x))) throw new ToolError("Enter the time as h:mm:ss or mm:ss.");
    const secs = parts.reduce((a, x) => a * 60 + x, 0);
    const pace = secs / d;
    const fmt = (s: number) => `${Math.floor(s / 3600) ? Math.floor(s / 3600) + ":" : ""}${String(Math.floor((s % 3600) / 60)).padStart(Math.floor(s / 3600) ? 2 : 1, "0")}:${String(Math.round(s % 60)).padStart(2, "0")}`;
    const unit = v.unit === "mi" ? "mi" : "km";
    return { stats: [S(`Pace per ${unit}`, fmt(pace)), S("Speed", `${f(d / (secs / 3600), 2)} ${unit}/h`), ...(unit === "km" ? [S("Pace per mile", fmt(pace * 1.609344))] : [S("Pace per km", fmt(pace / 1.609344))])] };
  },
};
