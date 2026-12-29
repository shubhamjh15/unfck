import { ToolError, type EngineModule, type OutFile, type ToolInput, type ToolOutput } from "@/registry/types";
import { inferValue, stringifyKeep, unmark } from "@/runtime/json";
import { parseKeep, repeatedKeyWarning } from "./dev";

type Row = string[];

/* ---------- CSV via Papa Parse ---------- */
async function papa() {
  return (await import("papaparse")).default;
}
const delimOf = (o: Record<string, any>, key = "delimiter") => {
  const d = String(o[key] ?? "auto");
  return d === "auto" ? "" : d === "tab" ? "\t" : d === "\\t" ? "\t" : d;
};

/** Reads table text from the text box or the first file (CSV/TSV/TXT). */
async function sourceText(i: ToolInput): Promise<string> {
  if (i.files?.length) return decodeText(await i.files[0].arrayBuffer());
  return i.text ?? "";
}
function decodeText(buf: ArrayBuffer, enc = "utf-8") {
  const b = new Uint8Array(buf);
  if (b[0] === 0xef && b[1] === 0xbb && b[2] === 0xbf) return new TextDecoder("utf-8").decode(b.subarray(3));
  if (b[0] === 0xff && b[1] === 0xfe) return new TextDecoder("utf-16le").decode(b.subarray(2));
  if (b[0] === 0xfe && b[1] === 0xff) return new TextDecoder("utf-16be").decode(b.subarray(2));
  return new TextDecoder(enc).decode(b);
}

export async function parseCsv(text: string, o: Record<string, any> = {}): Promise<{ rows: Row[]; delimiter: string }> {
  if (!text.trim()) throw new ToolError("Paste CSV or open a .csv file first.");
  const P = await papa();
  const r = P.parse<string[]>(text.replace(/^\ufeff/, ""), { delimiter: delimOf(o), skipEmptyLines: o.skipEmpty === false ? false : "greedy" });
  const fatal = r.errors.find((e) => e.type === "Quotes");
  if (fatal) throw new ToolError(`CSV problem on row ${(fatal.row ?? 0) + 1}: ${fatal.message}. Check for an unclosed quote.`);
  return { rows: r.data, delimiter: r.meta.delimiter };
}
export async function toCsv(rows: unknown[][], delimiter = ",", o: Record<string, any> = {}) {
  const P = await papa();
  return P.unparse(rows as any, { delimiter, quotes: !!o.quoteAll, newline: o.crlf ? "\r\n" : "\n" });
}

const headerAndBody = (rows: Row[], hasHeader = true) => {
  if (!rows.length) throw new ToolError("The table is empty.");
  return hasHeader ? { header: rows[0], body: rows.slice(1) } : { header: Array.from({ length: widest(rows) }, (_c, k) => `Column ${k + 1}`), body: rows };
};
const widest = (rows: Row[]) => rows.reduce((n, r) => Math.max(n, r.length), 0);
/**
 * Gives every column its own name, so nothing is lost when rows become records: cells beyond the header get column_3,
 * a repeated name gets _2, and fully empty unnamed columns (trailing commas) go away.
 */
function nameColumns(rows: Row[]): { rows: Row[]; warnings: string[] } {
  if (!rows.length) throw new ToolError("The table is empty.");
  const width = widest(rows), had = rows[0].length;
  const used = new Set(rows[0].filter((h) => h.trim()));
  const seen = new Set<string>();
  const header: string[] = [], keep: number[] = [], extra: string[] = [], renamed: string[] = [];
  for (let k = 0; k < width; k++) {
    let h = rows[0][k] ?? "";
    if (!h.trim()) {
      if (rows.every((r) => !(r[k] ?? "").trim())) continue;
      h = `column_${k + 1}`;
      while (used.has(h)) h += "_";
      used.add(h);
      extra.push(h);
    } else if (seen.has(h)) {
      let n = 2;
      while (used.has(`${h}_${n}`)) n++;
      h = `${h}_${n}`;
      used.add(h);
      renamed.push(h);
    }
    seen.add(h);
    header.push(h);
    keep.push(k);
  }
  const warnings: string[] = [];
  const list = (a: string[]) => a.slice(0, 5).join(", ") + (a.length > 5 ? ` and ${a.length - 5} more` : "");
  if (extra.length) {
    const row = rows.findIndex((r, k) => k > 0 && r.slice(had).some((x) => x.trim()));
    warnings.push(row > 0 ? `Row ${row + 1} has more cells than the header. The extra values are kept as ${list(extra)}. An unquoted comma is the usual cause.` : `Columns without a name are called ${list(extra)}.`);
  }
  if (renamed.length) warnings.push(`Some column names repeat, so the later ones are called ${list(renamed)}.`);
  if (keep.length === had && width === had && !extra.length && !renamed.length) return { rows, warnings };
  return { rows: [header, ...rows.slice(1).map((r) => keep.map((k) => r[k] ?? ""))], warnings };
}
const colIndex = (header: Row, spec: string) => {
  const s = spec.trim();
  if (/^\d+$/.test(s)) {
    const n = Number(s) - 1;
    if (n < 0 || n >= header.length) throw new ToolError(`Column ${s} doesn't exist; the table has ${header.length} columns.`);
    return n;
  }
  const k = header.findIndex((h) => h.trim().toLowerCase() === s.toLowerCase());
  if (k < 0) throw new ToolError(`No column named \u201c${s}\u201d. Columns are: ${header.join(", ")}.`);
  return k;
};
const colList = (header: Row, spec: string) => spec.split(",").map((x) => x.trim()).filter(Boolean).map((x) => colIndex(header, x));

const tableOut = (rows: Row[], max = 500): ToolOutput["table"] => {
  if (!rows.length) return { columns: [], rows: [] };
  return { columns: rows[0], rows: rows.slice(1, max + 1) };
};
const csvResult = async (rows: Row[], o: Record<string, any>, delimiter = ","): Promise<ToolOutput> => ({
  text: await toCsv(rows, delimiter, o),
  table: tableOut(rows),
  stats: [{ label: "Rows", value: Math.max(0, rows.length - 1).toLocaleString("en-US") + " (+ header)" }, { label: "Columns", value: String(rows[0]?.length ?? 0) }],
});

function typeName(v: string): string {
  const t = v.trim();
  if (!t) return "empty";
  if (/^-?\d+$/.test(t)) return "integer";
  if (/^-?\d*\.\d+([eE][-+]?\d+)?$|^-?\d+[eE][-+]?\d+$/.test(t)) return "decimal";
  if (/^(true|false|yes|no)$/i.test(t)) return "boolean";
  if (/^\d{4}-\d{2}-\d{2}([T ]\d{2}:\d{2}(:\d{2})?)?/.test(t) || /^\d{1,2}[/.-]\d{1,2}[/.-]\d{2,4}$/.test(t)) return "date";
  if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(t)) return "email";
  if (/^https?:\/\//i.test(t)) return "url";
  if (/^-?[$\u20ac\u00a3\u20b9\u00a5]\s?[\d,]+(\.\d+)?$|^-?[\d,]+(\.\d+)?\s?[$\u20ac\u00a3\u20b9\u00a5]$/.test(t)) return "currency";
  if (/^-?\d+(\.\d+)?%$/.test(t)) return "percent";
  return "text";
}

/* ---------- JSON <-> rows ---------- */
function flatten(obj: unknown, prefix = "", out: Record<string, unknown> = {}, sep = "."): Record<string, unknown> {
  if (obj && typeof obj === "object" && !Array.isArray(obj)) {
    const entries = Object.entries(obj as object);
    if (!entries.length && prefix) out[prefix] = "";
    for (const [k, v] of entries) flatten(v, prefix ? `${prefix}${sep}${k}` : k, out, sep);
  } else if (Array.isArray(obj) && obj.some((x) => x && typeof x === "object")) {
    obj.forEach((v, k) => flatten(v, `${prefix}${sep}${k}`, out, sep));
  } else out[prefix] = Array.isArray(obj) ? obj.join("; ") : obj;
  return out;
}
function unflatten(rec: Record<string, unknown>, sep = "."): Record<string, unknown> {
  const out: Record<string, any> = {};
  for (const [k, v] of Object.entries(rec)) {
    const parts = k.split(sep);
    let cur = out;
    parts.forEach((p, idx) => {
      if (idx === parts.length - 1) cur[p] = v;
      else cur = cur[p] = cur[p] && typeof cur[p] === "object" ? cur[p] : {};
    });
  }
  // objects whose keys are exactly 0..n-1 came from arrays (orders.0.id): turn them back into arrays
  const arrays = (x: unknown): unknown => {
    if (!x || typeof x !== "object") return x;
    const o = x as Record<string, unknown>;
    for (const k of Object.keys(o)) o[k] = arrays(o[k]);
    const keys = Object.keys(o);
    return keys.length && keys.every((k, i) => k === String(i)) ? keys.map((k) => o[k]) : o;
  };
  return arrays(out) as Record<string, unknown>;
}
function jsonToRows(v: unknown, o: Record<string, any> = {}): Row[] {
  let arr: unknown[];
  if (Array.isArray(v)) arr = v;
  else if (v && typeof v === "object") {
    const firstArr = Object.values(v as object).find(Array.isArray);
    arr = firstArr ?? [v];
  } else throw new ToolError("JSON must be an array of objects (or an object containing one).");
  const recs = arr.map((x) => (x && typeof x === "object" && !Array.isArray(x) ? (o.flatten === false ? (x as Record<string, unknown>) : flatten(x)) : { value: x }));
  const cols: string[] = [];
  for (const r of recs) for (const k of Object.keys(r)) if (!cols.includes(k)) cols.push(k);
  const cell = (x: unknown) => (x === null || x === undefined ? "" : typeof x === "object" ? stringifyKeep(x) : unmark(String(x)));
  return [cols, ...recs.map((r) => cols.map((c) => cell(r[c])))];
}
function rowsToJson(rows: Row[], o: Record<string, any> = {}) {
  const named = o.header === false ? { rows, warnings: [] } : nameColumns(rows);
  const { header, body } = headerAndBody(named.rows, o.header !== false);
  const data = body.map((r) => {
    const rec = Object.fromEntries(header.map((h, k) => [h, o.inferTypes !== false ? inferValue(r[k] ?? "") : r[k] ?? ""]));
    return o.unflatten ? unflatten(rec) : rec;
  });
  return { data, warnings: named.warnings };
}

/* ---------- XLSX via SheetJS ---------- */
async function xlsx() {
  return await import("xlsx");
}
async function readBook(f: File) {
  const X = await xlsx();
  try {
    return X.read(await f.arrayBuffer(), { type: "array", cellDates: true, cellFormula: true });
  } catch (e) {
    throw new ToolError(`Couldn't read \u201c${f.name}\u201d as a spreadsheet: ${(e as Error).message}`);
  }
}
function chooseSheet(names: string[], selected?: string) {
  if (!names.length) throw new ToolError("This workbook has no sheets.");
  if (!selected) return names[0];
  if (names.includes(selected)) return selected;
  throw new ToolError(`Sheet “${selected}” was not found. Available sheets include ${names.slice(0, 10).join(", ")}.`);
}
async function sheetRows(f: File, sheet?: string): Promise<{ rows: Row[]; name: string; names: string[] }> {
  const X = await xlsx();
  const wb = await readBook(f);
  const name = chooseSheet(wb.SheetNames, sheet);
  const rows = X.utils.sheet_to_json<Row>(wb.Sheets[name], { header: 1, raw: false, defval: "", blankrows: false }) as Row[];
  return { rows, name, names: wb.SheetNames };
}
async function bookBlob(sheets: { name: string; rows: unknown[][] }[], type: "xlsx" | "ods" = "xlsx") {
  const X = await xlsx();
  const wb = X.utils.book_new();
  const used = new Set<string>();
  for (const s of sheets) {
    let n = s.name.replace(/[\\/?*[\]:]/g, "_").slice(0, 31) || "Sheet";
    while (used.has(n)) n = n.slice(0, 28) + "_" + used.size;
    used.add(n);
    X.utils.book_append_sheet(wb, X.utils.aoa_to_sheet(s.rows), n);
  }
  const out = X.write(wb, { type: "array", bookType: type });
  return new Blob([out], { type: type === "xlsx" ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" : "application/vnd.oasis.opendocument.spreadsheet" });
}
const base = (name: string) => name.replace(/\.[^.]+$/, "");
const fileOf = (i: ToolInput) => {
  const f = i.files?.[0];
  if (!f) throw new ToolError("Choose a spreadsheet file first.");
  return f;
};

async function rowsFrom(i: ToolInput, o: Record<string, any>) {
  return (await parseCsv(await sourceText(i), o)).rows;
}

interface LocatedRow { number: number; values: Row }

/** CSV rows are records, including blank ones. A newline inside a quoted cell
 * does not increment a spreadsheet's row number. SheetJS object mode retains
 * the original worksheet row index even if the used range starts below A1. */
async function locatedRows(f: File, selected: string): Promise<{ rows: LocatedRow[]; source: string }> {
  if (!/\.(xlsx|xls|ods)$/i.test(f.name)) {
    if (selected) throw new ToolError("Text files have no worksheet tabs. Clear the workbook sheet field to read this file.");
    const text = decodeText(await f.arrayBuffer());
    if (!text.trim()) throw new ToolError("The file is empty. Choose a file with data rows.");
    const { rows } = await parseCsv(text, { skipEmpty: false, delimiter: /\.tsv$/i.test(f.name) ? "\t" : "auto" });
    return { rows: rows.map((values, i) => ({ number: i + 1, values })), source: "CSV and text row numbers count records, including blank rows. A line break inside quoted text stays in the same record." };
  }
  const X = await xlsx();
  const wb = await readBook(f);
  const name = chooseSheet(wb.SheetNames, selected);
  const sheet = wb.Sheets[name];
  if (!sheet?.["!ref"]) throw new ToolError(`Sheet “${name}” is empty.`);
  const cols = X.utils.decode_range(sheet["!ref"]).e.c + 1;
  const keys = Array.from({length: cols}, (_, i) => X.utils.encode_col(i));
  const raw = X.utils.sheet_to_json<Record<string, string> & { __rowNum__: number }>(sheet, { header: "A", raw: false, blankrows: false });
  const rows = raw.map(r => ({ number: r.__rowNum__ + 1, values: keys.map(key => String(r[key] ?? "")) }));
  return { rows, source: `Checked the displayed values on sheet “${name}”. Row numbers refer to that sheet, including gaps.${wb.SheetNames.length > 1 ? " Other sheets were not compared." : ""}` };
}

function duplicateColumns(header: Row, spec: string, hasHeader: boolean) {
  if (!spec.trim()) return null;
  return spec.split(",").map(part => {
    const key = part.trim();
    if (!key || (!hasHeader && !/^\d+$/.test(key)))
      throw new ToolError("Use column numbers starting at 1, separated by commas, or leave the entire field blank.");
    if (!/^\d+$/.test(key) && header.filter(h => h.trim().toLowerCase() === key.toLowerCase()).length > 1)
      throw new ToolError(`The heading “${key}” appears more than once. Enter the column number instead.`);
    return colIndex(header, key);
  });
}

async function findDuplicates(f: File, opts: Record<string, unknown>): Promise<ToolOutput> {
  const { rows, source } = await locatedRows(f, String(opts.sheet ?? ""));
  const entries = rows.filter(r => r.values.some(c => c.trim()));
  const hasHeader = opts.header !== false;
  if (entries.length <= Number(hasHeader)) throw new ToolError("No data rows to compare. Check the sheet and the heading setting.");
  const header = hasHeader ? entries[0].values : Array.from({length: entries.reduce((m, r) => Math.max(m, r.values.length), 0)}, (_, i) => String(i + 1));
  const cols = duplicateColumns(header, String(opts.columns ?? ""), hasHeader);
  const grouped = new Map<string, { rows: number[]; value: string }>();
  let skipped = 0;
  for (let i = Number(hasHeader); i < entries.length; i++) {
    const {values, number} = entries[i];
    const raw = cols ? cols.map(c => values[c] ?? "") : values;
    const cells = raw.map(c => opts.caseSensitive ? c.trim() : c.trim().toLowerCase());
    if (opts.skipBlankKeys !== false && !cells.some(Boolean)) { skipped++; continue; }
    // A missing trailing cell and a trailing empty field look the same in the grid.
    if (!cols) while (cells.at(-1) === "") cells.pop();
    const key = JSON.stringify(cells);
    const existing = grouped.get(key);
    if (existing) existing.rows.push(number);
    else grouped.set(key, { rows: [number], value: raw.join(" | ") });
  }
  const groups = [...grouped.values()].filter(group => group.rows.length > 1);
  const involved = groups.reduce((n, group) => n + group.rows.length, 0);
  const notes = [source];
  if (skipped) notes.push(`Skipped ${skipped} ${skipped === 1 ? "row" : "rows"} with blank comparison fields.`);
  if (groups.length > 500) notes.push(`Previewing 500 of ${groups.length} groups. The CSV includes all groups.`);
  if (groups.length) notes.push("The CSV contains group and row numbers and the size of each group. It leaves out cell contents. Review the original rows before removing any.");
  else notes.push("No duplicates found using these settings. The original file is unchanged.");
  const files = groups.length ? [{
    name: "duplicate-rows.csv",
    blob: new Blob(["Group,Row,Group size\r\n", ...groups.map((group, i) => group.rows.map(n => `${i + 1},${n},${group.rows.length}\r\n`).join(""))], {type: "text/csv;charset=utf-8"}),
  }] : undefined;
  return {
    stats: [
      { label: "Duplicate groups", value: String(groups.length) },
      { label: "Rows involved", value: String(involved) },
      { label: "Rows compared", value: String(entries.length - Number(hasHeader) - skipped) },
      { label: "Repeats after first", value: String(involved - groups.length) },
    ],
    table: { columns: ["Original rows", "Comparison values from first row"], rows: groups.slice(0, 500).map(g => [g.rows.join(", "), g.value]) },
    files, notes,
  };
}

/* ---------- table text (markdown / html) ---------- */
function parseMarkdownTable(s: string): Row[] {
  const lines = s.split(/\r?\n/).map((l) => l.trim()).filter((l) => l.startsWith("|") || l.includes("|"));
  const rows = lines.filter((l) => !/^\|?\s*:?-{2,}/.test(l.replace(/\s/g, "").replace(/^\|/, ""))).map((l) => l.replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, "|")));
  if (!rows.length) throw new ToolError("No Markdown table found. Rows should look like | a | b |.");
  return rows;
}
function parseHtmlTable(s: string): Row[] {
  if (typeof DOMParser === "undefined") throw new ToolError("HTML parsing needs a browser.");
  const doc = new DOMParser().parseFromString(s, "text/html");
  const t = doc.querySelector("table");
  if (!t) throw new ToolError("No <table> found in that HTML.");
  return Array.from(t.querySelectorAll("tr")).map((tr) => Array.from(tr.querySelectorAll("th,td")).map((c) => (c.textContent ?? "").trim().replace(/\s+/g, " ")));
}
const escHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export function markdownTable(rows: Row[], align: string = "left") {
  if (!rows.length) return "";
  const w = Array.from({ length: widest(rows) }, (_c, k) => Math.max(3, ...rows.map((r) => (r[k] ?? "").replace(/\|/g, "\\|").length)));
  const line = (r: Row) => "| " + w.map((n, k) => (r[k] ?? "").replace(/\|/g, "\\|").padEnd(n)).join(" | ") + " |";
  const sep = "| " + w.map((n) => (align === "center" ? ":" + "-".repeat(n - 2) + ":" : align === "right" ? "-".repeat(n - 1) + ":" : "-".repeat(n))).join(" | ") + " |";
  return [line(rows[0]), sep, ...rows.slice(1).map(line)].join("\n");
}
export function htmlTable(rows: Row[], header = true) {
  if (!rows.length) return "";
  const [h, ...b] = header ? rows : [[], ...rows];
  const thead = header ? `  <thead>\n    <tr>${h.map((c) => `<th>${escHtml(c)}</th>`).join("")}</tr>\n  </thead>\n` : "";
  return `<table>\n${thead}  <tbody>\n${b.map((r) => `    <tr>${r.map((c) => `<td>${escHtml(c)}</td>`).join("")}</tr>`).join("\n")}\n  </tbody>\n</table>`;
}

/* ---------- processors ---------- */
export const processors: EngineModule = {
  "csv-to-json": async (i, o) => {
    const rows = await rowsFrom(i, o);
    const { data, warnings } = rowsToJson(rows, o);
    return { text: JSON.stringify(data, null, 2), lang: "json", stats: [{ label: "Records", value: data.length.toLocaleString("en-US") }], warnings };
  },
  "json-to-csv": async (i, o) => {
    const src = await sourceText(i);
    const rows = jsonToRows(parseKeep(src), o);
    return { ...(await csvResult(rows, o, delimOf(o, "outDelimiter") || ",")), warnings: repeatedKeyWarning(src) };
  },
  "csv-to-tsv": async (i, o) => ({ text: await toCsv(await rowsFrom(i, o), "\t") }),
  "tsv-to-csv": async (i, o) => ({ text: await toCsv((await parseCsv(await sourceText(i), { ...o, delimiter: "\t" })).rows, ",", o) }),
  "csv-viewer": async (i, o) => {
    const rows = await rowsFrom(i, o);
    return { table: tableOut(rows, 5000), stats: [{ label: "Rows", value: Math.max(0, rows.length - 1).toLocaleString("en-US") }, { label: "Columns", value: String(rows[0]?.length ?? 0) }], notes: rows.length > 5001 ? ["Showing the first 5,000 rows."] : [] };
  },
  "csv-formatter": async (i, o) => {
    let rows = await rowsFrom(i, o);
    if (o.trim !== false) rows = rows.map((r) => r.map((c) => c.trim()));
    return csvResult(rows, o, delimOf(o, "outDelimiter") || ",");
  },
  "csv-validator": async (i, o) => {
    const text = await sourceText(i);
    if (!text.trim()) throw new ToolError("Paste CSV or open a .csv file first.");
    const P = await papa();
    const r = P.parse<string[]>(text.replace(/^\ufeff/, ""), { delimiter: delimOf(o), skipEmptyLines: "greedy" });
    const expected = r.data[0]?.length ?? 0;
    const issues: (string | number)[][] = r.errors.map((e) => [(e.row ?? 0) + 1, e.message]);
    r.data.forEach((row, k) => {
      if (row.length !== expected) issues.push([k + 1, `has ${row.length} fields; header has ${expected}`]);
    });
    const header = r.data[0] ?? [];
    const dupH = header.filter((h, k) => header.indexOf(h) !== k);
    if (dupH.length) issues.push([1, `duplicate column names: ${[...new Set(dupH)].join(", ")}`]);
    if (header.some((h) => !h.trim())) issues.push([1, "a column has an empty name"]);
    return { stats: [{ label: "Valid", value: issues.length ? "No \u2717" : "Yes \u2713" }, { label: "Rows", value: String(r.data.length) }, { label: "Delimiter", value: r.meta.delimiter === "\t" ? "Tab" : JSON.stringify(r.meta.delimiter) }], table: issues.length ? { columns: ["Row", "Problem"], rows: issues.slice(0, 500) } : undefined };
  },
  "csv-merger": async (i, o) => {
    const files = i.files ?? [];
    if (files.length < 2) throw new ToolError("Choose two or more CSV files to merge.");
    const all: Row[][] = [];
    for (const f of files) all.push((await parseCsv(decodeText(await f.arrayBuffer()), o)).rows);
    const cols: string[] = [];
    for (const t of all) for (const h of t[0] ?? []) if (!cols.includes(h)) cols.push(h);
    const merged: Row[] = [cols];
    for (const t of all) {
      const idx = cols.map((c) => (t[0] ?? []).indexOf(c));
      for (const r of t.slice(1)) merged.push(idx.map((k) => (k < 0 ? "" : r[k] ?? "")));
    }
    const text = await toCsv(merged);
    return { text, table: tableOut(merged), files: [{ name: "merged.csv", blob: new Blob([text], { type: "text/csv" }) }], stats: [{ label: "Rows", value: String(merged.length - 1) }, { label: "Columns (union)", value: String(cols.length) }] };
  },
  "csv-splitter": async (i, o) => {
    const rows = await rowsFrom(i, o);
    const per = Math.max(1, Number(o.rows ?? 1000));
    const [header, ...body] = rows;
    if (!body.length) throw new ToolError("There are no data rows to split.");
    const files: OutFile[] = [];
    for (let k = 0; k < body.length; k += per) files.push({ name: `part-${String(files.length + 1).padStart(3, "0")}.csv`, blob: new Blob([await toCsv([header, ...body.slice(k, k + per)])], { type: "text/csv" }) });
    return { files, stats: [{ label: "Files", value: String(files.length) }, { label: "Rows per file", value: String(per) }] };
  },
  "csv-duplicate-remover": async (i, o) => {
    const rows = await rowsFrom(i, o);
    const [h, ...b] = rows;
    const keyCols = String(o.columns ?? "").trim() ? colList(h, String(o.columns)) : null;
    const seen = new Set<string>();
    const kept = b.filter((r) => {
      const k = JSON.stringify(keyCols ? keyCols.map((c) => (o.caseSensitive ? r[c] : r[c]?.toLowerCase())) : o.caseSensitive ? r : r.map((x) => x.toLowerCase()));
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
    const res = await csvResult([h, ...kept], o);
    res.stats!.unshift({ label: "Duplicates removed", value: String(b.length - kept.length) });
    return res;
  },
  "csv-column-extractor": async (i, o) => {
    const rows = await rowsFrom(i, o);
    const cols = colList(rows[0], String(o.columns ?? "1"));
    return csvResult(rows.map((r) => cols.map((c) => r[c] ?? "")), o);
  },
  "csv-column-remover": async (i, o) => {
    const rows = await rowsFrom(i, o);
    const drop = new Set(colList(rows[0], String(o.columns ?? "")));
    if (!drop.size) throw new ToolError("List the columns to remove, by name or number.");
    return csvResult(rows.map((r) => r.filter((_c, k) => !drop.has(k))), o);
  },
  "csv-column-reorderer": async (i, o) => {
    const rows = await rowsFrom(i, o);
    const order = colList(rows[0], String(o.order ?? ""));
    if (!order.length) throw new ToolError("Enter the new column order, e.g. \u201cname, email, id\u201d.");
    const rest = rows[0].map((_c, k) => k).filter((k) => !order.includes(k));
    const all = o.keepRest === false ? order : [...order, ...rest];
    return csvResult(rows.map((r) => all.map((c) => r[c] ?? "")), o);
  },
  "csv-row-filter": async (i, o) => {
    const rows = await rowsFrom(i, o);
    const [h, ...b] = rows;
    const c = colIndex(h, String(o.column ?? "1"));
    const v = String(o.value ?? "");
    const op = String(o.op || "contains");
    const num = (x: string) => Number(String(x).replace(/[, ]/g, ""));
    const test = (x: string = "") => {
      const a = o.caseSensitive ? x : x.toLowerCase();
      const w = o.caseSensitive ? v : v.toLowerCase();
      switch (op) {
        case "equals": return a === w;
        case "not-equals": return a !== w;
        case "contains": return a.includes(w);
        case "not-contains": return !a.includes(w);
        case "starts": return a.startsWith(w);
        case "ends": return a.endsWith(w);
        case "gt": return num(x) > num(v);
        case "lt": return num(x) < num(v);
        case "gte": return num(x) >= num(v);
        case "lte": return num(x) <= num(v);
        case "empty": return !x.trim();
        case "not-empty": return !!x.trim();
      }
      return true;
    };
    const kept = b.filter((r) => test(r[c]));
    const res = await csvResult([h, ...kept], o);
    res.stats!.unshift({ label: "Matching rows", value: `${kept.length} of ${b.length}` });
    return res;
  },
  "csv-sorter": async (i, o) => {
    const rows = await rowsFrom(i, o);
    const [h, ...b] = rows;
    const c = colIndex(h, String(o.column ?? "1"));
    const numeric = o.type === "number" || (o.type !== "text" && b.every((r) => !r[c]?.trim() || !isNaN(Number(r[c].replace(/,/g, "")))));
    const col = new Intl.Collator(undefined, { numeric: o.type !== "text", sensitivity: "base" });
    b.sort((x, y) => (numeric ? (Number((x[c] ?? "").replace(/,/g, "")) || 0) - (Number((y[c] ?? "").replace(/,/g, "")) || 0) : col.compare(x[c] ?? "", y[c] ?? "")));
    if (o.order === "desc") b.reverse();
    return csvResult([h, ...b], o);
  },
  "csv-transposer": async (i, o) => {
    const rows = await rowsFrom(i, o);
    const w = Math.max(...rows.map((r) => r.length));
    const t: Row[] = Array.from({ length: w }, (_x, c) => rows.map((r) => r[c] ?? ""));
    return { text: await toCsv(t), table: tableOut(t) };
  },
  "csv-delimiter-converter": async (i, o) => {
    const rows = await rowsFrom(i, o);
    const out = delimOf(o, "outDelimiter") || ";";
    return { text: await toCsv(rows, out, o) };
  },
  "csv-encoding-converter": async (i, o) => {
    const f = i.files?.[0];
    if (!f) throw new ToolError("Choose a CSV or text file.");
    let text: string;
    try {
      text = new TextDecoder(String(o.from || "windows-1252"), { fatal: false }).decode(await f.arrayBuffer());
    } catch {
      throw new ToolError(`Your browser doesn't support the \u201c${o.from}\u201d encoding.`);
    }
    const bom = o.bom ? "\ufeff" : "";
    const name = base(f.name) + "-utf8." + (f.name.split(".").pop() || "csv");
    return { text, files: [{ name, blob: new Blob([bom + text], { type: "text/csv;charset=utf-8" }) }], notes: [`Decoded as ${o.from}, saved as UTF-8${o.bom ? " with BOM (Excel-friendly)" : ""}.`] };
  },
  "csv-empty-row-remover": async (i, o) => {
    const rows = (await parseCsv(await sourceText(i), { ...o, skipEmpty: false })).rows;
    if (rows.length && rows[rows.length - 1].length === 1 && rows[rows.length - 1][0] === "" ) rows.pop();
    const kept = rows.filter((r) => r.some((c) => c.trim()));
    const res = await csvResult(kept, o);
    res.stats!.unshift({ label: "Empty rows removed", value: String(rows.length - kept.length) });
    return res;
  },
  "csv-empty-column-remover": async (i, o) => {
    const rows = await rowsFrom(i, o);
    const keep = rows[0].map((_c, k) => k).filter((k) => rows.slice(1).some((r) => (r[k] ?? "").trim()));
    const res = await csvResult(rows.map((r) => keep.map((k) => r[k] ?? "")), o);
    res.stats!.unshift({ label: "Empty columns removed", value: String(rows[0].length - keep.length) });
    return res;
  },
  "csv-column-cleaner": async (i, o) => {
    const rows = await rowsFrom(i, o);
    const fix = (s: string) => {
      let x = s.replace(/[\u200b-\u200d\ufeff]/g, "").replace(/\s+/g, " ").trim();
      if (o.case === "lower") x = x.toLowerCase();
      if (o.case === "upper") x = x.toUpperCase();
      if (o.case === "title") x = x.replace(/\b\p{L}/gu, (c) => c.toUpperCase());
      return x;
    };
    const header = o.headers === "snake" ? rows[0].map((h) => h.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "_").replace(/^_|_$/g, "")) : rows[0].map((h) => h.trim());
    return csvResult([header, ...rows.slice(1).map((r) => r.map(fix))], o);
  },
  "csv-type-inspector": async (i, o) => {
    const rows = await rowsFrom(i, o);
    const [h, ...b] = rows;
    return {
      table: {
        columns: ["Column", "Detected type", "Filled", "Empty", "Unique", "Example"],
        rows: h.map((name, c) => {
          const vals = b.map((r) => r[c] ?? "");
          const types = vals.filter((v) => v.trim()).map(typeName);
          const counts = types.reduce<Record<string, number>>((m, t) => ((m[t] = (m[t] ?? 0) + 1), m), {});
          const top = Object.entries(counts).sort((a, x) => x[1] - a[1]);
          const mixed = top.length > 1 && !(top.length === 2 && top.every(([t]) => t === "integer" || t === "decimal"));
          return [name, top.length ? (mixed ? `mixed (${top.map(([t, n]) => `${t} ${n}`).join(", ")})` : top[0][0] === "integer" && counts.decimal ? "decimal" : top[0][0]) : "empty", types.length, vals.length - types.length, new Set(vals).size, vals.find((v) => v.trim()) ?? ""];
        }),
      },
    };
  },
  "csv-to-markdown-table": async (i, o) => ({ text: markdownTable(await rowsFrom(i, o), String(o.align || "left")), lang: "markdown" }),
  "csv-to-html-table": async (i, o) => ({ text: htmlTable(await rowsFrom(i, o), o.header !== false), lang: "html" }),
  "csv-to-sql": async (i, o) => {
    const { rows, warnings } = nameColumns(await rowsFrom(i, o));
    const [h, ...b] = rows;
    const table = String(o.table || "my_table").replace(/[^\w.]/g, "_");
    const q = (s: string) => (o.dialect === "mysql" ? `\`${s.replace(/`/g, "``")}\`` : `"${s.replace(/"/g, '""')}"`);
    // numbers are written exactly as in the file, and only in columns where every value is a number
    const val = (v: string, type: string) => {
      const t = v.trim();
      if (!t || /^null$/i.test(t)) return "NULL";
      if (type === "BOOLEAN") return /^(true|yes)$/i.test(t) ? "TRUE" : "FALSE";
      if (type !== "TEXT") return t;
      const s = o.dialect === "mysql" ? v.replace(/\\/g, "\\\\") : v; // MySQL reads a backslash as an escape
      return `'${s.replace(/'/g, "''")}'`;
    };
    const types = h.map((_c, k) => {
      const vals = b.map((r) => (r[k] ?? "").trim()).filter((v) => v && !/^null$/i.test(v));
      const ts = vals.map(typeName);
      if (!ts.length) return "TEXT";
      // 00501 and 20-digit ids are codes, not amounts
      if (ts.every((t) => t === "integer")) return vals.some((v) => /^-?0\d/.test(v) || v.length > 18) ? "TEXT" : vals.some((v) => Math.abs(Number(v)) > 2147483647) ? "BIGINT" : "INTEGER";
      if (ts.every((t) => t === "integer" || t === "decimal")) return vals.some((v) => /^-?0\d/.test(v)) ? "TEXT" : "NUMERIC";
      return ts.every((t) => t === "boolean") ? "BOOLEAN" : "TEXT";
    });
    const cols = h.map((c) => q(c.trim() || "col"));
    const stmts: string[] = [];
    if (o.create) stmts.push(`CREATE TABLE ${q(table)} (\n${cols.map((c, k) => `  ${c} ${types[k]}`).join(",\n")}\n);`);
    const batch = Math.max(1, Number(o.batch ?? 100));
    for (let k = 0; k < b.length; k += batch) stmts.push(`INSERT INTO ${q(table)} (${cols.join(", ")}) VALUES\n${b.slice(k, k + batch).map((r) => `  (${h.map((_c, j) => val(r[j] ?? "", types[j])).join(", ")})`).join(",\n")};`);
    return { text: stmts.join("\n\n"), lang: "sql", warnings };
  },
  "csv-to-xml": async (i, o) => {
    const { rows, warnings } = nameColumns(await rowsFrom(i, o));
    const [h, ...b] = rows;
    const tag = (s: string) => (s.trim().replace(/[^\w.-]/g, "_").replace(/^([^A-Za-z_])/, "_$1") || "field");
    const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return { text: `<?xml version="1.0" encoding="UTF-8"?>\n<${o.root || "rows"}>\n${b.map((r) => `  <${o.row || "row"}>\n${h.map((c, k) => `    <${tag(c)}>${esc(r[k] ?? "")}</${tag(c)}>`).join("\n")}\n  </${o.row || "row"}>`).join("\n")}\n</${o.root || "rows"}>`, lang: "xml", warnings };
  },
  "markdown-table-to-csv": async (i) => {
    const rows = parseMarkdownTable(i.text ?? "");
    return { text: await toCsv(rows), table: tableOut(rows) };
  },
  "html-table-to-csv": async (i) => {
    const rows = parseHtmlTable(i.text ?? "");
    return { text: await toCsv(rows), table: tableOut(rows) };
  },
  "table-to-json": async (i, o) => {
    const s = i.text ?? "";
    const rows = /<table/i.test(s) ? parseHtmlTable(s) : s.includes("|") ? parseMarkdownTable(s) : (await parseCsv(s, o)).rows;
    const { data, warnings } = rowsToJson(rows, o);
    return { text: JSON.stringify(data, null, 2), lang: "json", warnings };
  },
  "json-to-table": (i, o) => {
    const rows = jsonToRows(parseKeep(i.text ?? ""), o);
    return { table: tableOut(rows, 5000), text: markdownTable(rows) };
  },
  "json-array-flattener": (i, o) => {
    const v = parseKeep(i.text ?? "");
    const sep = String(o.separator || ".");
    const flat = Array.isArray(v) ? v.map((x) => (x && typeof x === "object" ? flatten(x, "", {}, sep) : x)) : flatten(v, "", {}, sep);
    return { text: stringifyKeep(flat, 2), lang: "json", warnings: repeatedKeyWarning(i.text ?? "") };
  },
  "json-unflattener": (i, o) => {
    const v = parseKeep(i.text ?? "");
    const sep = String(o.separator || ".");
    const r = Array.isArray(v) ? v.map((x) => (x && typeof x === "object" ? unflatten(x as Record<string, unknown>, sep) : x)) : unflatten(v as Record<string, unknown>, sep);
    return { text: stringifyKeep(r, 2), lang: "json", warnings: repeatedKeyWarning(i.text ?? "") };
  },
  "json-array-merger": (i, o) => {
    const a = parseKeep(i.text ?? "");
    const b = parseKeep(i.text2 ?? "");
    if (!Array.isArray(a) || !Array.isArray(b)) throw new ToolError("Both inputs must be JSON arrays.");
    let r = [...a, ...b];
    if (o.unique) {
      const seen = new Set<string>();
      r = r.filter((x) => {
        const k = JSON.stringify(x);
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      });
    }
    return { text: stringifyKeep(r, 2), lang: "json", stats: [{ label: "Items", value: String(r.length) }], warnings: repeatedKeyWarning(i.text ?? "", i.text2 ?? "") };
  },
  "json-object-merger": (i, o) => {
    const a = parseKeep(i.text ?? "");
    const b = parseKeep(i.text2 ?? "");
    const isObj = (x: unknown): x is Record<string, any> => !!x && typeof x === "object" && !Array.isArray(x);
    if (!isObj(a) || !isObj(b)) throw new ToolError("Both inputs must be JSON objects.");
    const deep = (x: any, y: any): any => {
      if (isObj(x) && isObj(y)) {
        const r: Record<string, any> = { ...x };
        for (const [k, v] of Object.entries(y)) r[k] = k in x ? deep(x[k], v) : v;
        return r;
      }
      if (Array.isArray(x) && Array.isArray(y) && o.arrays === "concat") return [...x, ...y];
      return y;
    };
    return { text: stringifyKeep(o.deep === false ? { ...a, ...b } : deep(a, b), 2), lang: "json", warnings: repeatedKeyWarning(i.text ?? "", i.text2 ?? "") };
  },
  "json-key-renamer": (i, o) => {
    const v = parseKeep(i.text ?? "");
    const map: Record<string, string> = {};
    for (const line of String(o.map ?? "").split(/\n|,/)) {
      const m = line.match(/^\s*([^=:>]+?)\s*(?:=>|=|:|->)\s*(.+?)\s*$/);
      if (m) map[m[1]] = m[2];
    }
    if (!Object.keys(map).length) throw new ToolError("Add renames like \u201cold_name = newName\u201d, one per line.");
    let n = 0;
    const walk = (x: any): any => {
      if (Array.isArray(x)) return x.map(walk);
      if (x && typeof x === "object") return Object.fromEntries(Object.entries(x).map(([k, val]) => (k in map ? (n++, [map[k], walk(val)]) : [k, walk(val)])));
      return x;
    };
    const r = walk(v);
    return { text: stringifyKeep(r, 2), lang: "json", stats: [{ label: "Keys renamed", value: String(n) }], warnings: repeatedKeyWarning(i.text ?? "") };
  },
  "json-key-remover": (i, o) => {
    const v = parseKeep(i.text ?? "");
    const keys = new Set(String(o.keys ?? "").split(",").map((s) => s.trim()).filter(Boolean));
    if (!keys.size) throw new ToolError("List keys to remove, separated by commas.");
    let n = 0;
    const walk = (x: any): any => {
      if (Array.isArray(x)) return x.map(walk);
      if (x && typeof x === "object") return Object.fromEntries(Object.entries(x).filter(([k]) => !(keys.has(k) && ++n)).map(([k, val]) => [k, walk(val)]));
      return x;
    };
    const r = walk(v);
    return { text: stringifyKeep(r, 2), lang: "json", stats: [{ label: "Keys removed", value: String(n) }], warnings: repeatedKeyWarning(i.text ?? "") };
  },
  "excel-to-csv": async (i, o) => {
    const f = fileOf(i);
    const { rows, name, names } = await sheetRows(f, o.sheet ? String(o.sheet) : undefined);
    const text = await toCsv(rows, delimOf(o, "outDelimiter") || ",");
    return { text, table: tableOut(rows), files: [{ name: `${base(f.name)}${names.length > 1 ? "-" + name : ""}.csv`, blob: new Blob(["\ufeff" + text], { type: "text/csv;charset=utf-8" }) }], stats: [{ label: "Sheet", value: name }, { label: "Sheets in file", value: names.join(", ") }], notes: ["The export uses saved formula results. Recalculate and save your workbook first if those values are missing or out of date.", ...(rows.length > 501 ? ["The preview shows 500 data rows. The CSV includes all nonempty rows."] : [])] };
  },
  "excel-to-json": async (i, o) => {
    const f = fileOf(i);
    const { rows, name } = await sheetRows(f, o.sheet ? String(o.sheet) : undefined);
    const { data, warnings } = rowsToJson(rows, o);
    const text = JSON.stringify(data, null, 2);
    return { text, lang: "json", files: [{ name: `${base(f.name)}.json`, blob: new Blob([text], { type: "application/json" }) }], stats: [{ label: "Sheet", value: name }, { label: "Records", value: String(data.length) }], warnings };
  },
  "csv-to-excel": async (i, o) => {
    const rows = await rowsFrom(i, o);
    const typed = rows.map((r, k) => (k === 0 || o.inferTypes === false ? r : r.map((c) => inferValue(c))));
    return { files: [{ name: `${i.files?.[0] ? base(i.files[0].name) : "data"}.xlsx`, blob: await bookBlob([{ name: "Sheet1", rows: typed }]) }], table: tableOut(rows) };
  },
  "json-to-excel": async (i, o) => {
    const src = await sourceText(i);
    const rows = jsonToRows(parseKeep(src), o);
    const typed = rows.map((r, k) => (k === 0 ? r : r.map((c) => inferValue(c))));
    return { files: [{ name: "data.xlsx", blob: await bookBlob([{ name: "Sheet1", rows: typed }]) }], table: tableOut(rows), warnings: repeatedKeyWarning(src) };
  },
  "excel-sheet-viewer": async (i, o) => {
    const f = fileOf(i);
    const { rows, name, names } = await sheetRows(f, o.sheet ? String(o.sheet) : undefined);
    return { table: tableOut(rows, 5000), notes: rows.length > 5001 ? [`Previewing the first 5,000 of ${(rows.length - 1).toLocaleString("en-US")} nonempty data rows. Use Excel to CSV for the full sheet.`] : undefined, stats: [{ label: "Sheet", value: name }, { label: "All sheets", value: names.join(", ") }, { label: "Rows", value: String(Math.max(0, rows.length - 1)) }] };
  },
  "excel-sheet-extractor": async (i) => {
    const f = fileOf(i);
    const X = await xlsx();
    const wb = await readBook(f);
    const files: OutFile[] = [];
    for (const n of wb.SheetNames) {
      const csv = X.utils.sheet_to_csv(wb.Sheets[n], { blankrows: false });
      files.push({ name: `${base(f.name)}-${n.replace(/[\\/:*?"<>|]/g, "_")}.csv`, blob: new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }) });
    }
    return { files, stats: [{ label: "Sheets", value: String(files.length) }] };
  },
  "excel-sheet-merger": async (i) => {
    const files = i.files ?? [];
    if (files.length < 1) throw new ToolError("Choose one or more spreadsheet files.");
    const X = await xlsx();
    const sheets: { name: string; rows: unknown[][] }[] = [];
    for (const f of files) {
      const wb = await readBook(f);
      for (const n of wb.SheetNames) sheets.push({ name: files.length > 1 ? `${base(f.name).slice(0, 15)}-${n}` : n, rows: X.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: true, defval: "" }) as unknown[][] });
    }
    return { files: [{ name: "merged.xlsx", blob: await bookBlob(sheets) }], stats: [{ label: "Sheets combined", value: String(sheets.length) }] };
  },
  "excel-sheets-to-one": async (i, o) => {
    const f = fileOf(i);
    const X = await xlsx();
    const wb = await readBook(f);
    const all: unknown[][] = [];
    let header: unknown[] | null = null;
    for (const n of wb.SheetNames) {
      const rows = X.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: true, defval: "" }) as unknown[][];
      if (!rows.length) continue;
      if (!header) {
        header = o.addSheetColumn !== false ? ["sheet", ...rows[0]] : rows[0];
        all.push(header);
      }
      for (const r of rows.slice(1)) all.push(o.addSheetColumn !== false ? [n, ...r] : r);
    }
    return { files: [{ name: `${base(f.name)}-combined.xlsx`, blob: await bookBlob([{ name: "Combined", rows: all }]) }], stats: [{ label: "Rows", value: String(all.length - 1) }] };
  },
  "spreadsheet-info": async (i) => {
    const f = fileOf(i);
    const X = await xlsx();
    const wb = await readBook(f);
    const rows = wb.SheetNames.map((n) => {
      const ws = wb.Sheets[n];
      const ref = ws["!ref"];
      const r = ref ? X.utils.decode_range(ref) : null;
      const formulas = Object.keys(ws).filter((k) => !k.startsWith("!") && (ws as any)[k]?.f).length;
      return [n, ref ?? "(empty)", r ? r.e.r - r.s.r + 1 : 0, r ? r.e.c - r.s.c + 1 : 0, formulas, ws["!merges"]?.length ?? 0];
    });
    const p = wb.Props ?? {};
    return { table: { columns: ["Sheet", "Range", "Rows", "Columns", "Formulas", "Merged cells"], rows }, stats: [{ label: "Sheets", value: String(wb.SheetNames.length) }, { label: "Author", value: p.Author || "\u2014" }, { label: "Created", value: p.CreatedDate ? new Date(p.CreatedDate).toISOString().slice(0, 10) : "\u2014" }, { label: "Modified by", value: p.LastAuthor || "\u2014" }] };
  },
  "spreadsheet-formula-viewer": async (i) => {
    const f = fileOf(i);
    const wb = await readBook(f);
    const rows: string[][] = [];
    for (const n of wb.SheetNames) {
      const ws = wb.Sheets[n] as any;
      for (const k of Object.keys(ws)) if (!k.startsWith("!") && ws[k]?.f) rows.push([n, k, "=" + ws[k].f, String(ws[k].w ?? ws[k].v ?? "")]);
    }
    return { table: { columns: ["Sheet", "Cell", "Formula", "Cached value"], rows: rows.slice(0, 5000) }, notes: rows.length > 5000 ? [`Showing 5,000 of ${rows.length.toLocaleString("en-US")} formulas. The count covers every sheet.`] : undefined, stats: [{ label: "Formulas", value: String(rows.length) }] };
  },
  "spreadsheet-duplicate-finder": async (i, o) => findDuplicates(fileOf(i), o),
  "csv-row-counter": async (i, o) => {
    const rows = await rowsFrom(i, o);
    return { stats: [{ label: "Data rows", value: Math.max(0, rows.length - 1).toLocaleString("en-US") }, { label: "Columns", value: String(rows[0]?.length ?? 0) }, { label: "Cells", value: (Math.max(0, rows.length - 1) * (rows[0]?.length ?? 0)).toLocaleString("en-US") }] };
  },
};
