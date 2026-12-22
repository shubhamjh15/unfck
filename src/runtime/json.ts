/**
 * Lossless JSON. JSON.parse turns every number into a double, so 12345678901234567890 comes back as
 * 12345678901234567000, 1E400 as null, and all but the last of a repeated key disappear. Formatting must never
 * change data, so these work on the text itself. Input must already have passed JSON.parse.
 */
type Node = { t: "lit"; raw: string } | { t: "arr"; items: Node[] } | { t: "obj"; entries: [string, Node][] };

const TOKEN = /"(?:[^"\\]|\\.)*"|-?\d+(?:\.\d+)?(?:[eE][-+]?\d+)?|true|false|null|[{}[\]:,]/g;

/** Iterative, so deeply nested input can't overflow the stack. */
function parseTree(src: string): Node {
  const stack: (Node & { t: "arr" | "obj" })[] = [];

  let root: Node | null = null, key: string | null = null;
  const put = (n: Node) => {
    const top = stack[stack.length - 1];
    if (!top) root = n;
    else if (top.t === "arr") top.items.push(n);
    else {
      top.entries.push([key!, n]);
      key = null;
    }
  };
  TOKEN.lastIndex = 0;
  for (let m = TOKEN.exec(src); m; m = TOKEN.exec(src)) {
    const k = m[0];
    if (k === "{" || k === "[") {
      const n: Node = k === "{" ? { t: "obj", entries: [] } : { t: "arr", items: [] };
      put(n);
      stack.push(n);

    } else if (k === "}" || k === "]") stack.pop();
    else if (k === ":" || k === ",") continue;
    else if (stack[stack.length - 1]?.t === "obj" && key === null) key = k;
    else put({ t: "lit", raw: k });
  }
  return root!;
}

const name = (raw: string) => (raw.includes("\\") ? (JSON.parse(raw) as string) : raw.slice(1, -1));

/** Re-spaces JSON, token by token. Numbers, escapes, key order and repeated keys come out exactly as written. */
export function formatJson(src: string, { indent = 2, sort = false }: { indent?: number | string; sort?: boolean } = {}): string {
  if (sort) src = sortedJson(src);
  const unit = typeof indent === "number" ? " ".repeat(indent) : indent;
  const pads = ["\n"];
  const nl = (d: number) => {
    if (!unit) return "";
    while (pads.length <= d) pads.push(pads[pads.length - 1] + unit);
    return pads[d];
  };
  const colon = unit ? ": " : ":";
  let out = "", depth = 0, opened = false;
  TOKEN.lastIndex = 0;
  for (let m = TOKEN.exec(src); m; m = TOKEN.exec(src)) {
    const k = m[0], c = k[0];
    if (c === "}" || c === "]") {
      depth--;
      out += (opened ? "" : nl(depth)) + c; // {} and [] stay on one line
      opened = false;
      continue;
    }
    if (opened) out += nl(depth);
    opened = false;
    if (c === "{" || c === "[") {
      out += c;
      depth++;
      opened = true;
    } else if (c === ",") out += "," + nl(depth);
    else out += c === ":" ? colon : k;
  }
  return out;
}

/** Same document with every object's keys in alphabetical order; repeated keys all stay, in their order. */
function sortedJson(src: string): string {
  const out: string[] = [];
  const jobs: (string | Node)[] = [parseTree(src)];
  while (jobs.length) {
    const n = jobs.pop()!;
    if (typeof n === "string") out.push(n);
    else if (n.t === "lit") out.push(n.raw);
    else if (n.t === "arr") {
      out.push("[");
      jobs.push("]");
      for (let k = n.items.length - 1; k >= 0; k--) {
        jobs.push(n.items[k]);
        if (k) jobs.push(",");
      }
    } else {
      const kids = n.entries.map(([raw, v]) => ({ raw, name: name(raw), v }));
      kids.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
      out.push("{");
      jobs.push("}");
      for (let k = kids.length - 1; k >= 0; k--) jobs.push(kids[k].v, `${k ? "," : ""}${kids[k].raw}:`);
    }
  }
  return out.join("");
}

/** Keys that occur more than once inside the same object. */
export function duplicateKeys(src: string): string[] {
  const found = new Set<string>();
  const stack: (Set<string> | null)[] = [];
  let key = false;
  TOKEN.lastIndex = 0;
  for (let m = TOKEN.exec(src); m; m = TOKEN.exec(src)) {
    const c = m[0][0];
    if (c === "{") {
      stack.push(new Set());
      key = true;
    } else if (c === "[") {
      stack.push(null);
      key = false;
    } else if (c === "}" || c === "]") {
      stack.pop();
      key = false;
    } else if (c === ",") key = !!stack[stack.length - 1];
    else if (key) {
      const seen = stack[stack.length - 1]!, s = name(m[0]);
      if (seen.has(s)) found.add(s);
      seen.add(s);
      key = false;
    }
  }
  return [...found];
}

const digits = (raw: string): string => {
  const m = raw.replace(/^-/, "").match(/^(\d*)(?:\.(\d*))?(?:e([-+]?\d+))?$/i);
  if (!m) return raw;
  const frac = m[2] ?? "";
  let d = (m[1] + frac).replace(/^0+/, ""), e = Number(m[3] ?? 0) - frac.length;
  const z = d.match(/0+$/)?.[0].length ?? 0;
  if (z) {
    d = d.slice(0, -z);
    e += z;
  }
  return d ? `${d}e${e}` : "0";
};
/** True when a JavaScript number holds exactly the value written. */
export const isExact = (raw: string) => {
  const n = Number(raw);
  return Number.isFinite(n) && digits(String(n)) === digits(raw);
};

/** Private-use marks around a number that a double can't hold, so it survives as text and prints as a number again. */
const MARK = "\ue0f1";
export const markNumber = (raw: string) => MARK + raw + MARK;
export const isMarked = (v: unknown): v is string => typeof v === "string" && v[0] === MARK;
/** Takes the marks off again, for output that is plain text anyway. */
export const unmark = (s: string) => s.replaceAll(MARK, "");
const NUMBER = /"(?:[^"\\]|\\.)*"|-?\d+(?:\.\d+)?(?:[eE][-+]?\d+)?/g;
const replaceInexact = (src: string, f: (raw: string) => string) => src.replace(NUMBER, (m) => (m[0] === '"' || isExact(m) ? m : f(m)));

/** Inexact numbers become marked strings; print the result with stringifyKeep. */
export const markInexact = (src: string) => replaceInexact(src, (m) => `"${markNumber(m)}"`);
export const stringifyKeep = (v: unknown, indent?: number | string) => (JSON.stringify(v, null, indent) ?? "").replace(new RegExp(`"${MARK}([^${MARK}"]*)${MARK}"`, "g"), "$1");

/** Typed value from a table cell or an XML text: codes that only look like numbers (00501, 16+ digits) stay text. */
export function inferValue(v: string): unknown {
  const t = v.trim();
  if (t === "") return "";
  if (/^-?(0|[1-9]\d*)(\.\d+)?([eE][-+]?\d+)?$/.test(t) && t.length < 16 && Number.isFinite(Number(t))) return Number(t);
  if (/^(true|false)$/i.test(t)) return t.toLowerCase() === "true";
  if (/^null$/i.test(t)) return null;
  return v;
}
