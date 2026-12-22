/**
 * Reads a number the way people type it, in any locale. Returns NaN when it can't be sure.
 *
 *   1234.5   1,234.5   1.234,5   1 234,5   1,5   $1,200   1,50,000 (Indian grouping)   ½   2 1/2   1e3
 *
 * With both separators present, the last one is the decimal mark. A lone comma is a thousands separator only
 * when exactly three digits follow it ("1,234"), because this site is in English; otherwise it is a decimal
 * comma, so "1,5" is one and a half and never fifteen.
 */
export function parseNumber(raw: unknown): number {
  if (typeof raw === "number") return raw;
  const s = normalizeNumber(raw);
  if (s === null) return NaN;
  const frac = s.match(/^(-?)(?:(\d+) )?(\d+)\/(\d+)$/);
  if (frac) {
    const d = Number(frac[4]);
    return d === 0 ? NaN : (frac[1] ? -1 : 1) * (Number(frac[2] ?? 0) + Number(frac[3]) / d);
  }
  return s === "" ? NaN : Number(s);
}

/** The same reading as plain digits ("1.234,50" -> "1234.50"), for tools that need every digit. null: not a number. */
export function normalizeNumber(raw: unknown): string | null {
  let s = String(raw ?? "")
    .replace(/(\d)([\u00bc-\u00be\u2150-\u215e])/g, "$1 $2") // 2½ -> 2 ½, before ½ becomes 1/2
    .normalize("NFKC")
    .replace(/\u2044/g, "/")
    .replace(/[\u2212\u2013]/g, "-")
    .trim()
    .replace(/^([+-]?)\s*[$\u20ac\u00a3\u00a5\u20b9]\s*/, "$1")
    .replace(/\s*[%$\u20ac\u00a3\u00a5\u20b9]$/, "")
    .replace(/^\+/, "");
  if (/^-?(\d+\s+)?\d+\s*\/\s*\d+$/.test(s)) return s.replace(/\s*\/\s*/, "/").replace(/\s+/g, " ");
  // spaces and underscores only ever group digits
  if (/\s/.test(s) && !/^-?\d{1,3}(\s\d{2,3})+([.,]\d+)?$/.test(s)) return null;
  s = s.replace(/[\s_]/g, "");
  const m = s.match(/^(-?)([\d.,]*)(e[+-]?\d+)?$/i);
  if (!m || !/\d/.test(m[2])) return null;
  let b = m[2];
  const commas = b.split(",").length - 1, dots = b.split(".").length - 1;
  if (commas && dots) {
    const dec = b.lastIndexOf(",") > b.lastIndexOf(".") ? "," : ".";
    if (b.split(dec).length > 2) return null; // 1,2.3,4
    b = b.split(dec === "," ? "." : ",").join("").replace(",", ".");
  } else if (commas === 1) b = /^[1-9]\d{0,2},\d{3}$/.test(b) ? b.replace(",", "") : b.replace(",", ".");
  else if (commas > 1) {
    if (!/^\d{1,3}(,\d{2,3})*,\d{3}$/.test(b)) return null;
    b = b.replace(/,/g, "");
  } else if (dots > 1) {
    if (!/^\d{1,3}(\.\d{3})+$/.test(b)) return null;
    b = b.replace(/\./g, "");
  }
  return m[1] + b + (m[3] ?? "");
}
