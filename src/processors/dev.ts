import { ToolError, type EngineModule, type ToolInput, type ToolOutput } from "@/registry/types";
import { duplicateKeys, formatJson, inferValue, isExact, isMarked, markInexact, markNumber, stringifyKeep, unmark } from "@/runtime/json";
import { b64ToBytes, bytesToB64 } from "./encode";

const T = (i: ToolInput) => i.text ?? "";
const need = (s: string, what = "Paste some input first.") => {
  if (!s.trim()) throw new ToolError(what);
  return s;
};

/* ---------- JSON helpers ---------- */
export function parseJSON(s: string): unknown {
  need(s, "Paste JSON to work with.");
  try {
    return JSON.parse(s);
  } catch (e) {
    const msg = (e as Error).message;
    const m = msg.match(/position (\d+)/) ?? msg.match(/column (\d+)/);
    let where = "";
    const pos = msg.match(/position (\d+)/) ? Number(msg.match(/position (\d+)/)![1]) : NaN;
    if (Number.isFinite(pos)) {
      const before = s.slice(0, pos);
      const line = before.split("\n").length;
      const col = pos - before.lastIndexOf("\n");
      where = ` (line ${line}, column ${col})`;
    } else if (m) where = "";
    throw new ToolError(`Invalid JSON${where}: ${msg.replace(/^JSON\.parse: /, "")}`);
  }
}
/** Like parseJSON, but numbers JavaScript would round (long ids, 1e400) stay as marked text. Print with stringifyKeep or unmark. */
export function parseKeep(s: string): unknown {
  const v = parseJSON(s);
  const kept = markInexact(s);
  return kept === s ? v : JSON.parse(kept);
}
const quoted = (keys: string[]) => keys.slice(0, 5).map((k) => `\u201c${k}\u201d`).join(", ") + (keys.length > 5 ? ` and ${keys.length - 5} more` : "");
/** For tools that rebuild the data: a repeated key can only keep one value there. */
export function repeatedKeyWarning(...srcs: string[]): string[] {
  const d = [...new Set(srcs.flatMap(duplicateKeys))];
  return d.length ? [`${quoted(d)} ${d.length > 1 ? "appear" : "appears"} more than once in the same object. Only the last value is used here.`] : [];
}
const repeatedKeyKept = (src: string): string[] => {
  const d = duplicateKeys(src);
  return d.length ? [`${quoted(d)} ${d.length > 1 ? "appear" : "appears"} more than once in the same object. Everything is kept here, but most programs read only the last value.`] : [];
};
const indentOf = (o: Record<string, any>) => (o.indent === "tab" ? "\t" : Number(o.indent ?? 2));
function jsonPaths(v: unknown, base = "$", out: { path: string; type: string; value: string }[] = []) {
  const type = Array.isArray(v) ? "array" : v === null ? "null" : isMarked(v) ? "number" : typeof v;
  if (type === "object") for (const [k, x] of Object.entries(v as object)) jsonPaths(x, /^[A-Za-z_$][\w$]*$/.test(k) ? `${base}.${k}` : `${base}[${JSON.stringify(k)}]`, out);
  else if (type === "array") (v as unknown[]).forEach((x, i) => jsonPaths(x, `${base}[${i}]`, out));
  else out.push({ path: base, type, value: stringifyKeep(v) });
  return out;
}

/* ---------- prettier ---------- */
async function pretty(code: string, parser: string, o: Record<string, any> = {}) {
  const prettier = await import("prettier/standalone");
  const plugins: any[] = [];
  if (["babel", "json", "json5"].includes(parser)) plugins.push(await import("prettier/plugins/babel"), await import("prettier/plugins/estree"));
  if (parser === "typescript") plugins.push(await import("prettier/plugins/typescript"), await import("prettier/plugins/estree"));
  if (["css", "scss", "less"].includes(parser)) plugins.push(await import("prettier/plugins/postcss"));
  if (["html", "vue", "angular"].includes(parser)) plugins.push(await import("prettier/plugins/html"), await import("prettier/plugins/postcss"), await import("prettier/plugins/babel"), await import("prettier/plugins/estree"));
  if (parser === "markdown") plugins.push(await import("prettier/plugins/markdown"));
  if (parser === "yaml") plugins.push(await import("prettier/plugins/yaml"));
  if (parser === "graphql") plugins.push(await import("prettier/plugins/graphql"));
  try {
    return await prettier.format(code, {
      parser,
      plugins,
      tabWidth: o.indent === "tab" ? 2 : Number(o.indent ?? 2),
      useTabs: o.indent === "tab",
      printWidth: Number(o.printWidth ?? 80),
      semi: o.semi !== false,
      singleQuote: !!o.singleQuote,
    });
  } catch (e) {
    throw new ToolError(`Couldn't parse this ${parser.toUpperCase()}: ${String((e as Error).message).split("\n")[0]}`);
  }
}

/* ---------- XML ---------- */
async function xmlParse(s: string, o: Record<string, any> = {}) {
  const { XMLParser, XMLValidator } = await import("fast-xml-parser");
  need(s, "Paste XML to work with.");
  const v = XMLValidator.validate(s);
  if (v !== true) throw new ToolError(`Invalid XML at line ${v.err.line}, column ${v.err.col}: ${v.err.msg}`);
  return new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: o.attrPrefix ?? "@_",
    parseTagValue: false,
    // 5 and true get their type; 00501, +49... and 16-digit ids stay text
    tagValueProcessor: (_tag: string, v: string) => (o.parseValues === false ? v : inferValue(v)) as string,
    textNodeName: "#text",
  }).parse(s);
}
function xmlFormat(xml: string, indent: string) {
  const tokens = xml.replace(/>\s+</g, "><").trim().match(/<!\[CDATA\[[\s\S]*?\]\]>|<!--[\s\S]*?-->|<[^>]+>|[^<]+/g) ?? [];
  let depth = 0;
  const out: string[] = [];
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (/^<\//.test(t)) {
      depth = Math.max(0, depth - 1);
      out.push(indent.repeat(depth) + t);
    } else if (/^<[^!?][^>]*[^/]>$/.test(t) || /^<[a-zA-Z][^>]*>$/.test(t) && !/\/>$/.test(t)) {
      // open tag: inline short text content
      const next = tokens[i + 1];
      const close = tokens[i + 2];
      if (next && !next.startsWith("<") && close && close.startsWith("</")) {
        out.push(indent.repeat(depth) + t + next.trim() + close);
        i += 2;
      } else {
        out.push(indent.repeat(depth) + t);
        depth++;
      }
    } else out.push(indent.repeat(depth) + t.trim());
  }
  return out.filter((l) => l.trim()).join("\n");
}

/* ---------- JWT ---------- */
const b64urlJson = (part: string, what: string) => {
  try {
    return JSON.parse(markInexact(new TextDecoder().decode(b64ToBytes(part))));
  } catch {
    throw new ToolError(`The JWT ${what} isn't valid Base64URL-encoded JSON.`);
  }
};
const b64url = (b: Uint8Array) => bytesToB64(b).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

/* ---------- cron ---------- */
function cronField(f: string, min: number, max: number, names?: string[]): Set<number> {
  const set = new Set<number>();
  const norm = (x: string) => {
    if (names) {
      const k = names.indexOf(x.toLowerCase().slice(0, 3));
      if (k >= 0) return k + min;
    }
    const n = Number(x);
    if (!Number.isInteger(n) || n < min || n > max + (max === 6 ? 1 : 0)) throw new ToolError(`\u201c${x}\u201d is out of range (${min}\u2013${max}).`);
    return max === 6 && n === 7 ? 0 : n;
  };
  for (const part of f.split(",")) {
    const [range, stepS] = part.split("/");
    const step = stepS ? Number(stepS) : 1;
    if (!Number.isInteger(step) || step < 1) throw new ToolError(`Bad step \u201c/${stepS}\u201d.`);
    let a = min, b = max;
    if (range !== "*" && range !== "?") {
      const [x, y] = range.split("-");
      a = norm(x);
      b = y !== undefined ? norm(y) : stepS ? max : a;
    }
    for (let v = a; v <= b; v += step) set.add(v);
  }
  return set;
}
export function cronNext(expr: string, from: Date, count: number) {
  const MACROS: Record<string, string> = { "@yearly": "0 0 1 1 *", "@annually": "0 0 1 1 *", "@monthly": "0 0 1 * *", "@weekly": "0 0 * * 0", "@daily": "0 0 * * *", "@midnight": "0 0 * * *", "@hourly": "0 * * * *" };
  const e = MACROS[expr.trim()] ?? expr.trim();
  const f = e.split(/\s+/);
  if (f.length !== 5) throw new ToolError("A cron expression needs 5 fields: minute hour day-of-month month day-of-week.");
  const MON = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
  const DOW = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  const mi = cronField(f[0], 0, 59), hr = cronField(f[1], 0, 23), dom = cronField(f[2], 1, 31), mon = cronField(f[3], 1, 12, MON), dow = cronField(f[4], 0, 6, DOW);
  const domStar = f[2] === "*" || f[2] === "?", dowStar = f[4] === "*" || f[4] === "?";
  const out: Date[] = [];
  const d = new Date(from.getTime());
  d.setSeconds(0, 0);
  d.setMinutes(d.getMinutes() + 1);
  let guard = 0;
  while (out.length < count && guard++ < 600000) {
    if (!mon.has(d.getMonth() + 1)) {
      d.setMonth(d.getMonth() + 1, 1);
      d.setHours(0, 0);
      continue;
    }
    const dayOk = domStar && dowStar ? true : domStar ? dow.has(d.getDay()) : dowStar ? dom.has(d.getDate()) : dom.has(d.getDate()) || dow.has(d.getDay());
    if (!dayOk) {
      d.setDate(d.getDate() + 1);
      d.setHours(0, 0);
      continue;
    }
    if (!hr.has(d.getHours())) {
      d.setHours(d.getHours() + 1, 0);
      continue;
    }
    if (!mi.has(d.getMinutes())) {
      d.setMinutes(d.getMinutes() + 1);
      continue;
    }
    out.push(new Date(d.getTime()));
    d.setMinutes(d.getMinutes() + 1);
  }
  return out;
}

/* ---------- reference data ---------- */
import { HTTP_STATUS, MIME_TYPES, PORTS } from "./reference-data";

function tableSearch(rows: string[][], q: string, columns: string[]): ToolOutput {
  const t = q.trim().toLowerCase();
  const r = t ? rows.filter((row) => row.some((c) => c.toLowerCase().includes(t))) : rows;
  return { table: { columns, rows: r }, stats: [{ label: "Matches", value: String(r.length) }] };
}

/* ---------- JSON \u2192 TypeScript ---------- */
function jsonToTs(v: unknown, root: string): string {
  const defs: string[] = [];
  const seen = new Map<string, string>();
  const pascal = (s: string) => (s.replace(/[^A-Za-z0-9]+(.)?/g, (_m, c) => (c ? c.toUpperCase() : "")).replace(/^./, (c) => c.toUpperCase()) || "Item").replace(/^\d/, "_$&");
  const typeOf = (x: unknown, name: string): string => {
    if (x === null) return "null";
    if (Array.isArray(x)) {
      if (!x.length) return "unknown[]";
      const types = [...new Set(x.map((e) => typeOf(e, name.replace(/s$/, "") || name)))];
      const inner = types.join(" | ");
      return types.length > 1 ? `(${inner})[]` : `${inner}[]`;
    }
    if (typeof x === "object") {
      const body = Object.entries(x as object).map(([k, val]) => `  ${/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k)}: ${typeOf(val, pascal(k))};`).join("\n");
      if (seen.has(body)) return seen.get(body)!;
      let n = pascal(name);
      while (defs.some((d) => d.startsWith(`export interface ${n} `))) n += "2";
      seen.set(body, n);
      defs.push(`export interface ${n} {\n${body}\n}`);
      return n;
    }
    return typeof x;
  };
  const top = typeOf(v, root);
  if (!(v && typeof v === "object" && !Array.isArray(v))) defs.push(`export type ${pascal(root)} = ${top};`);
  return defs.join("\n\n");
}

/* ---------- HTML \u2192 JSX ---------- */
function htmlToJsx(html: string) {
  const ATTR: Record<string, string> = { class: "className", for: "htmlFor", tabindex: "tabIndex", readonly: "readOnly", maxlength: "maxLength", colspan: "colSpan", rowspan: "rowSpan", contenteditable: "contentEditable", crossorigin: "crossOrigin", autocomplete: "autoComplete", autofocus: "autoFocus", "accept-charset": "acceptCharset", "http-equiv": "httpEquiv", srcset: "srcSet", enctype: "encType", novalidate: "noValidate", "stroke-width": "strokeWidth", "stroke-linecap": "strokeLinecap", "stroke-linejoin": "strokeLinejoin", "fill-rule": "fillRule", "clip-rule": "clipRule", "clip-path": "clipPath", "stroke-dasharray": "strokeDasharray", "stroke-opacity": "strokeOpacity", "fill-opacity": "fillOpacity", "stop-color": "stopColor", "font-size": "fontSize", "text-anchor": "textAnchor", viewbox: "viewBox", "xlink:href": "xlinkHref" };
  const VOID = /<(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)(\b[^>]*?)\s*\/?>/gi;
  return html
    .replace(/<!--([\s\S]*?)-->/g, "{/*$1*/}")
    .replace(/<([a-zA-Z][\w:-]*)([^>]*)>/g, (_m, tag, attrs: string) => {
      const a = attrs.replace(/([\w:-]+)(?:\s*=\s*("[^"]*"|'[^']*'|[^\s"'>]+))?/g, (_x, name: string, val?: string) => {
        if (name === "/") return name;
        const low = name.toLowerCase();
        let n = ATTR[low] ?? (low.startsWith("on") ? "on" + low[2].toUpperCase() + low.slice(3) : name);
        if (low.startsWith("data-") || low.startsWith("aria-")) n = name;
        if (low === "style" && val) {
          const css = val.slice(1, -1);
          const obj = css.split(";").map((d) => d.trim()).filter(Boolean).map((d) => {
            const [p, ...rest] = d.split(":");
            const prop = p.trim().replace(/^-ms-/, "ms-").replace(/-([a-z])/g, (_q, c) => c.toUpperCase());
            return `${prop}: ${JSON.stringify(rest.join(":").trim())}`;
          });
          return `style={{ ${obj.join(", ")} }}`;
        }
        if (val === undefined) return `${n}`;
        return `${n}=${val.startsWith("'") ? JSON.stringify(val.slice(1, -1)) : val.startsWith('"') ? val : JSON.stringify(val)}`;
      });
      return `<${tag}${a}>`;
    })
    .replace(VOID, (_m, tag, attrs) => `<${tag}${attrs.replace(/\s*\/$/, "")} />`);
}

/* ---------- processors ---------- */
export const processors: EngineModule = {
  "json-formatter": (i, o) => {
    const s = T(i);
    parseJSON(s);
    return { text: formatJson(s, { indent: indentOf(o), sort: !!o.sortKeys }), lang: "json", warnings: repeatedKeyKept(s) };
  },
  "json-validator": (i) => {
    const v = parseJSON(T(i));
    const type = Array.isArray(v) ? `array of ${v.length}` : v === null ? "null" : typeof v === "object" ? `object with ${Object.keys(v as object).length} keys` : typeof v;
    return { stats: [{ label: "Valid JSON", value: "Yes \u2713" }, { label: "Top level", value: type }, { label: "Values (leaves)", value: String(jsonPaths(v).length) }], warnings: repeatedKeyKept(T(i)).map((w) => w.replace("Everything is kept here, but most programs read", "That is allowed, but most programs read")) };
  },
  "json-minifier": (i) => {
    parseJSON(T(i));
    const s = formatJson(T(i), { indent: 0 });
    return { text: s, lang: "json", stats: [{ label: "Saved", value: `${Math.max(0, T(i).length - s.length).toLocaleString("en-US")} characters` }] };
  },
  "json-sorter": (i, o) => {
    parseJSON(T(i));
    return { text: formatJson(T(i), { indent: indentOf(o), sort: true }), lang: "json", warnings: repeatedKeyKept(T(i)) };
  },
  "json-array-sorter": (i, o) => {
    const v = parseKeep(T(i));
    if (!Array.isArray(v)) throw new ToolError("The top level must be an array, like [ {\u2026}, {\u2026} ].");
    const key = String(o.key ?? "");
    const get = (x: any) => (key ? key.split(".").reduce((a, k) => (a == null ? a : a[k]), x) : x);
    const dir = o.order === "desc" ? -1 : 1;
    // missing/null values always sort last, in either direction
    const r = v.slice().sort((a, b) => {
      const x = get(a), y = get(b);
      if (x == null) return y == null ? 0 : 1;
      if (y == null) return -1;
      return dir * (typeof x === "number" && typeof y === "number" ? x - y : unmark(String(x)).localeCompare(unmark(String(y)), undefined, { numeric: true }));
    });
    return { text: stringifyKeep(r, 2), lang: "json", warnings: repeatedKeyWarning(T(i)) };
  },
  "json-key-extractor": (i) => {
    const p = jsonPaths(parseKeep(T(i)));
    return { table: { columns: ["Path", "Type", "Value"], rows: p.slice(0, 5000).map((x) => [x.path, x.type, x.value.length > 120 ? x.value.slice(0, 117) + "\u2026" : x.value]) }, text: p.map((x) => x.path).join("\n") };
  },
  "json-value-search": (i, o) => {
    const q = String(o.query ?? "").toLowerCase();
    if (!q) throw new ToolError("Type a value or key to search for.");
    const p = jsonPaths(parseKeep(T(i))).filter((x) => x.path.toLowerCase().includes(q) || x.value.toLowerCase().includes(q));
    return { table: { columns: ["Path", "Value"], rows: p.map((x) => [x.path, x.value]) }, stats: [{ label: "Matches", value: String(p.length) }] };
  },
  "json-duplicate-key-detector": (i) => {
    const s = need(T(i));
    parseJSON(s);
    // scan with a tiny tokenizer, tracking key sets per object depth
    const stack: Set<string>[] = [];
    const dups: string[] = [];
    let k = 0, line = 1;
    let expectKey = false;
    while (k < s.length) {
      const c = s[k];
      if (c === "\n") line++;
      if (c === "{") {
        stack.push(new Set());
        expectKey = true;
      } else if (c === "}") stack.pop();
      else if (c === "[") stack.push(new Set(["__array__"]));
      else if (c === "]") stack.pop();
      else if (c === ",") expectKey = !stack[stack.length - 1]?.has("__array__");
      else if (c === '"') {
        let j = k + 1;
        while (j < s.length && s[j] !== '"') j += s[j] === "\\" ? 2 : 1;
        const str = s.slice(k + 1, j);
        if (expectKey) {
          const cur = stack[stack.length - 1];
          if (cur.has(str)) dups.push(`\u201c${str}\u201d on line ${line}`);
          cur.add(str);
          expectKey = false;
        }
        k = j;
      }
      k++;
    }
    return { stats: [{ label: "Duplicate keys", value: String(dups.length) }], text: dups.join("\n"), notes: dups.length ? ["JSON.parse keeps only the LAST value of a duplicate key, silently dropping the others."] : ["No duplicate keys found."] };
  },
  "json-to-yaml": async (i, o) => {
    const yaml = await import("js-yaml");
    return { text: unmark(yaml.dump(parseKeep(T(i)), { indent: Number(o.indent ?? 2), lineWidth: -1, noRefs: true })), lang: "yaml", warnings: repeatedKeyWarning(T(i)) };
  },
  "yaml-to-json": async (i, o) => {
    const yaml = await import("js-yaml");
    need(T(i), "Paste YAML to convert.");
    try {
      let zeros = "", special = "";
      const int = yaml.defineScalarTag("tag:yaml.org,2002:int", {
        ...yaml.intCoreTag,
        resolve: (src: string, explicit: boolean, tag: string) => {
          if (/^0\d+$/.test(src)) zeros ||= src;
          const plain = src.replace(/^\+/, "").replace(/^(-?)0+(?=\d)/, "$1");
          return /^-?\d+$/.test(plain) && !isExact(plain) ? markNumber(plain) : yaml.intCoreTag.resolve(src, explicit, tag);
        },
      } as never);
      const float = yaml.defineScalarTag("tag:yaml.org,2002:float", {
        ...yaml.floatCoreTag,
        resolve: (src: string, explicit: boolean, tag: string) => {
          if (/^[-+]?\.(inf|nan)$/i.test(src)) special ||= src;
          return /^-?(0|[1-9]\d*)(\.\d+)?([eE][-+]?\d+)?$/.test(src) && !isExact(src) ? markNumber(src) : yaml.floatCoreTag.resolve(src, explicit, tag);
        },
      } as never);
      const docs = yaml.loadAll(T(i), { schema: yaml.CORE_SCHEMA.withTags(int, float) });
      const warnings: string[] = [];
      if (zeros) warnings.push(`YAML reads ${zeros} without quotes as the number ${Number(zeros)}. If it's a code, put it in quotes in your YAML to keep the zeros.`);
      if (special) warnings.push(`JSON has no way to write ${special}, so it became null.`);
      return { text: stringifyKeep(docs.length === 1 ? docs[0] : docs, indentOf(o)), lang: "json", warnings };
    } catch (e) {
      throw new ToolError(`Invalid YAML: ${(e as Error).message.split("\n")[0]}`);
    }
  },
  "yaml-formatter": async (i, o) => ({ text: await pretty(need(T(i)), "yaml", o), lang: "yaml" }),
  "yaml-validator": async (i) => {
    const yaml = await import("js-yaml");
    need(T(i), "Paste YAML to validate.");
    try {
      const docs = yaml.loadAll(T(i));
      return { stats: [{ label: "Valid YAML", value: "Yes \u2713" }, { label: "Documents", value: String(docs.length) }] };
    } catch (e) {
      throw new ToolError(`Invalid YAML: ${(e as Error).message.split("\n")[0]}`);
    }
  },
  "json-to-toml": async (i) => {
    const v = parseKeep(T(i));
    if (!v || typeof v !== "object" || Array.isArray(v)) throw new ToolError("TOML needs an object at the top level, like { \"key\": \"value\" }.");
    const { stringify } = await import("smol-toml");
    try {
      // TOML integers go up to 64 bits; anything longer stays text so no digit is lost
      const fits = (n: string) => /^-?\d+$/.test(n) && BigInt(n) <= 9223372036854775807n && BigInt(n) >= -9223372036854775808n;
      let long = false;
      const text = stringify(v as Record<string, unknown>).replace(/"\ue0f1([^\ue0f1"]*)\ue0f1"/g, (_m, n: string) => (fits(n) ? n : ((long = true), `"${n}"`)));
      const nulls = jsonPaths(v).filter((p) => p.type === "null").map((p) => p.path);
      const warnings = repeatedKeyWarning(T(i));
      if (nulls.length) warnings.push(`TOML has no null, so ${nulls.slice(0, 5).join(", ")}${nulls.length > 5 ? ` and ${nulls.length - 5} more` : ""} ${nulls.length > 1 ? "were" : "was"} left out.`);
      if (long) warnings.push("Numbers too long for TOML are written as text, so every digit is kept.");
      return { text, lang: "toml", warnings };
    } catch (e) {
      throw new ToolError(`Can't express this in TOML: ${(e as Error).message}`);
    }
  },
  "toml-to-json": async (i, o) => {
    const { parse } = await import("smol-toml");
    need(T(i), "Paste TOML to convert.");
    try {
      return { text: JSON.stringify(parse(T(i), { integersAsBigInt: "asNeeded" }), (_k, v) => (typeof v === "bigint" ? v.toString() : v), indentOf(o)), lang: "json" };
    } catch (e) {
      throw new ToolError(`Invalid TOML: ${(e as Error).message.split("\n")[0]}`);
    }
  },
  "toml-formatter": async (i) => {
    const { parse, stringify } = await import("smol-toml");
    need(T(i), "Paste TOML to format.");
    try {
      return { text: stringify(parse(T(i), { integersAsBigInt: "asNeeded" })), lang: "toml", notes: ["Comments are not preserved when reformatting TOML."] };
    } catch (e) {
      throw new ToolError(`Invalid TOML: ${(e as Error).message.split("\n")[0]}`);
    }
  },
  "json-to-xml": async (i, o) => {
    let v = parseKeep(T(i)) as any;
    const { XMLBuilder } = await import("fast-xml-parser");
    if (Array.isArray(v) || typeof v !== "object" || v === null || Object.keys(v).length !== 1) v = { [String(o.root || "root")]: Array.isArray(v) ? { item: v } : v };
    const xml = new XMLBuilder({ ignoreAttributes: false, attributeNamePrefix: "@_", format: true, indentBy: "  ", suppressEmptyNode: true }).build(v);
    return { text: unmark(`<?xml version="1.0" encoding="UTF-8"?>\n${xml}`.trim()), lang: "xml", warnings: repeatedKeyWarning(T(i)) };
  },
  "xml-to-json": async (i, o) => ({ text: JSON.stringify(await xmlParse(T(i), o), null, 2), lang: "json" }),
  "xml-formatter": async (i, o) => {
    await xmlParse(T(i));
    return { text: xmlFormat(T(i), o.indent === "tab" ? "\t" : " ".repeat(Number(o.indent ?? 2))), lang: "xml" };
  },
  "xml-minifier": async (i) => {
    await xmlParse(T(i));
    return { text: T(i).replace(/<!--[\s\S]*?-->/g, "").replace(/>\s+</g, "><").trim(), lang: "xml" };
  },
  "xml-validator": async (i) => {
    const { XMLValidator } = await import("fast-xml-parser");
    need(T(i), "Paste XML to validate.");
    const v = XMLValidator.validate(T(i));
    if (v !== true) throw new ToolError(`Invalid XML at line ${v.err.line}, column ${v.err.col}: ${v.err.msg}`);
    return { stats: [{ label: "Well-formed XML", value: "Yes \u2713" }], notes: ["Checks well-formedness (tags, nesting, attributes). It doesn't validate against a DTD or XSD schema."] };
  },
  "html-formatter": async (i, o) => ({ text: await pretty(need(T(i)), "html", o), lang: "html" }),
  "html-minifier": (i) => {
    const s = need(T(i));
    const keep: string[] = [];
    const protectedS = s.replace(/<(pre|textarea|script|style)\b[\s\S]*?<\/\1>/gi, (m) => {
      keep.push(m);
      return `\u0000${keep.length - 1}\u0000`;
    });
    const r = protectedS
      .replace(/<!--(?!\[if)[\s\S]*?-->/g, "")
      .replace(/\s+/g, " ")
      .replace(/>\s+</g, "><")
      .replace(/\s+>/g, ">")
      .trim()
      .replace(/\u0000(\d+)\u0000/g, (_m, k) => keep[Number(k)].replace(/^<(script|style)([^>]*)>([\s\S]*)<\/\1>$/i, (_x, t, a, body) => `<${t}${a}>${body.trim()}</${t}>`));
    return { text: r, lang: "html", stats: [{ label: "Saved", value: `${Math.max(0, s.length - r.length).toLocaleString("en-US")} characters (${s.length ? Math.round((1 - r.length / s.length) * 100) : 0}%)` }], notes: ["Whitespace inside <pre>, <textarea>, <script> and <style> is preserved."] };
  },
  "html-validator": (i) => {
    const s = need(T(i), "Paste HTML to check.");
    const issues: string[][] = [];
    const VOID = new Set("area base br col embed hr img input link meta source track wbr".split(" "));
    const OPTIONAL = new Set("li p td th tr thead tbody tfoot option dt dd colgroup".split(" "));
    const stack: { tag: string; line: number }[] = [];
    const lineAt = (idx: number) => s.slice(0, idx).split("\n").length;
    const re = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w-]*)([^>]*?)(\/?)>/g;
    let m: RegExpExecArray | null;
    const ids = new Map<string, number>();
    while ((m = re.exec(s))) {
      if (m[0].startsWith("<!--")) continue;
      const [, close, rawTag, attrs, selfClose] = m;
      const tag = rawTag.toLowerCase();
      const line = lineAt(m.index);
      if (!close) {
        const id = attrs.match(/\bid\s*=\s*["']?([^"'\s>]+)/i)?.[1];
        if (id) {
          if (ids.has(id)) issues.push([String(line), `Duplicate id="${id}" (first on line ${ids.get(id)})`]);
          else ids.set(id, line);
        }
        if (tag === "img" && !/\balt\s*=/.test(attrs)) issues.push([String(line), "<img> has no alt attribute"]);
        if (tag === "a" && /target\s*=\s*["']?_blank/i.test(attrs) && !/rel\s*=\s*["'][^"']*noopener/i.test(attrs)) issues.push([String(line), '<a target="_blank"> without rel="noopener"']);
        if (!VOID.has(tag) && !selfClose) stack.push({ tag, line });
      } else {
        if (VOID.has(tag)) {
          issues.push([String(line), `</${tag}> closes a void element that has no closing tag`]);
          continue;
        }
        let k = stack.length - 1;
        while (k >= 0 && stack[k].tag !== tag) k--;
        if (k < 0) issues.push([String(line), `</${tag}> has no matching opening tag`]);
        else {
          for (let j = stack.length - 1; j > k; j--) if (!OPTIONAL.has(stack[j].tag)) issues.push([String(stack[j].line), `<${stack[j].tag}> is never closed`]);
          stack.length = k;
        }
      }
    }
    for (const x of stack) if (!OPTIONAL.has(x.tag) && !["html", "body", "head"].includes(x.tag)) issues.push([String(x.line), `<${x.tag}> is never closed`]);
    return {
      stats: [{ label: "Issues", value: String(issues.length) }],
      table: issues.length ? { columns: ["Line", "Issue"], rows: issues.sort((a, b) => Number(a[0]) - Number(b[0])) } : undefined,
      notes: ["A practical linter for common mistakes (unclosed tags, duplicate ids, missing alt). It is not the full W3C validator."],
    };
  },
  "css-formatter": async (i, o) => ({ text: await pretty(need(T(i)), "css", o), lang: "css" }),
  "scss-formatter": async (i, o) => ({ text: await pretty(need(T(i)), "scss", o), lang: "scss" }),
  "less-formatter": async (i, o) => ({ text: await pretty(need(T(i)), "less", o), lang: "less" }),
  "css-minifier": async (i, o) => {
    const csso = await import("csso");
    const s = need(T(i));
    let r: string;
    try {
      r = csso.minify(s, { restructure: o.restructure !== false }).css;
    } catch (e) {
      throw new ToolError(`Couldn't parse this CSS: ${(e as Error).message}`);
    }
    return { text: r, lang: "css", stats: [{ label: "Saved", value: `${Math.max(0, s.length - r.length).toLocaleString("en-US")} characters (${Math.round((1 - r.length / s.length) * 100)}%)` }] };
  },
  "css-validator": async (i) => {
    const csso: any = await import("csso");
    const s = need(T(i), "Paste CSS to check.");
    const errors: string[][] = [];
    csso.syntax.parse(s, { positions: true, onParseError: (e: any) => errors.push([String(e.line ?? "?"), String(e.column ?? "?"), e.formattedMessage?.split("\n")[0] ?? e.message]) });
    const braces = (s.match(/{/g) ?? []).length - (s.match(/}/g) ?? []).length;
    if (braces) errors.push(["\u2014", "\u2014", braces > 0 ? `${braces} unclosed {` : `${-braces} extra }`]);
    return { stats: [{ label: "Syntax errors", value: String(errors.length) }], table: errors.length ? { columns: ["Line", "Column", "Error"], rows: errors } : undefined, notes: ["Checks CSS syntax. It doesn't flag unknown properties or browser support."] };
  },
  "js-formatter": async (i, o) => ({ text: await pretty(need(T(i)), "babel", o), lang: "javascript" }),
  "typescript-formatter": async (i, o) => ({ text: await pretty(need(T(i)), "typescript", o), lang: "typescript" }),
  "markdown-formatter": async (i, o) => ({ text: await pretty(need(T(i)), "markdown", o), lang: "markdown" }),
  "graphql-formatter": async (i, o) => ({ text: await pretty(need(T(i)), "graphql", o), lang: "graphql" }),
  "js-minifier": async (i, o) => {
    const { minify } = await import("terser");
    const s = need(T(i));
    try {
      const r = await minify(s, { compress: o.compress !== false, mangle: o.mangle !== false, format: { comments: o.keepLicense ? /@license|@preserve|^!/ : false } });
      const code = r.code ?? "";
      return { text: code, lang: "javascript", stats: [{ label: "Saved", value: `${Math.max(0, s.length - code.length).toLocaleString("en-US")} characters (${Math.round((1 - code.length / s.length) * 100)}%)` }] };
    } catch (e: any) {
      throw new ToolError(`Couldn't parse this JavaScript${e.line ? ` (line ${e.line}, col ${e.col})` : ""}: ${e.message}`);
    }
  },
  "js-validator": async (i) => {
    const s = need(T(i), "Paste JavaScript to check.");
    const prettier = await import("prettier/standalone");
    try {
      await prettier.format(s, { parser: "babel", plugins: [await import("prettier/plugins/babel"), await import("prettier/plugins/estree")] as any });
      return { stats: [{ label: "Valid syntax", value: "Yes \u2713" }], notes: ["Checks syntax only. The code is parsed, never run."] };
    } catch (e) {
      throw new ToolError(`Syntax error: ${String((e as Error).message).split("\n")[0]}`);
    }
  },
  "sql-formatter": async (i, o) => {
    const { format } = await import("sql-formatter");
    try {
      return { text: format(need(T(i)), { language: (o.dialect || "sql") as any, tabWidth: Number(o.indent ?? 2), keywordCase: (o.keywordCase || "upper") as any }), lang: "sql" };
    } catch (e) {
      throw new ToolError(`Couldn't parse this SQL: ${(e as Error).message.split("\n")[0]}`);
    }
  },
  "sql-minifier": (i) => {
    const s = need(T(i));
    const strings: string[] = [];
    const r = s
      .replace(/'(?:[^']|'')*'|"(?:[^"]|"")*"|`[^`]*`/g, (m) => {
        strings.push(m);
        return `\u0000${strings.length - 1}\u0000`;
      })
      .replace(/--[^\n]*/g, "")
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/\s+/g, " ")
      .replace(/\s*([,;()=<>+\-*/])\s*/g, "$1")
      .trim()
      .replace(/\u0000(\d+)\u0000/g, (_m, k) => strings[Number(k)]);
    return { text: r, lang: "sql" };
  },
  "jwt-decoder": (i) => {
    const tok = need(T(i), "Paste a JWT (three Base64URL parts separated by dots).").trim().replace(/^Bearer\s+/i, "");
    const parts = tok.split(".");
    if (parts.length !== 3 && parts.length !== 5) throw new ToolError("A JWT has three parts separated by dots: header.payload.signature.");
    if (parts.length === 5) throw new ToolError("This is an encrypted JWE (5 parts). Its payload can't be read without the decryption key.");
    const header = b64urlJson(parts[0], "header");
    const payload = b64urlJson(parts[1], "payload");
    const stats: { label: string; value: string }[] = [{ label: "Algorithm", value: String(header.alg ?? "\u2014") }];
    const now = Date.now() / 1000;
    const when = (t: number) => new Date(t * 1000).toISOString().replace("T", " ").replace(".000Z", " UTC");
    if (typeof payload.iat === "number") stats.push({ label: "Issued at (iat)", value: when(payload.iat) });
    if (typeof payload.nbf === "number") stats.push({ label: "Not before (nbf)", value: when(payload.nbf) });
    if (typeof payload.exp === "number") {
      const left = payload.exp - now;
      const human = Math.abs(left) > 86400 ? `${Math.round(Math.abs(left) / 86400)} days` : Math.abs(left) > 3600 ? `${Math.round(Math.abs(left) / 3600)} hours` : `${Math.round(Math.abs(left) / 60)} minutes`;
      stats.push({ label: "Expires (exp)", value: `${when(payload.exp)} (${left < 0 ? `expired ${human} ago` : `in ${human}`})` });
    }
    return {
      text: `// Header\n${stringifyKeep(header, 2)}\n\n// Payload\n${stringifyKeep(payload, 2)}`,
      lang: "json",
      stats,
      warnings: ["Decoded, not verified. Anyone can read a JWT; only the signing key can prove it wasn't forged."],
    };
  },
  "jwt-encoder": async (i, o) => {
    const payload = parseKeep(T(i));
    const secret = String(o.secret ?? "");
    if (!secret) throw new ToolError("Enter a secret to sign with (HS256/384/512).");
    const alg = String(o.alg || "HS256");
    const hash = { HS256: "SHA-256", HS384: "SHA-384", HS512: "SHA-512" }[alg]!;
    const enc = new TextEncoder();
    const head = b64url(enc.encode(JSON.stringify({ alg, typ: "JWT" })));
    const body = b64url(enc.encode(stringifyKeep(payload)));
    const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash }, false, ["sign"]);
    const sig = new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(`${head}.${body}`)));
    return { text: `${head}.${body}.${b64url(sig)}`, notes: ["For testing. Never paste production signing secrets into any website, including this one."] };
  },
  "regex-tester": (i, o) => {
    const pattern = String(o.pattern ?? "");
    if (!pattern) throw new ToolError("Type a regular expression in the Pattern box.");
    let flags = String(o.flags ?? "g").replace(/[^dgimsuyv]/g, "");
    if (!flags.includes("g")) flags += "g";
    let re: RegExp;
    try {
      re = new RegExp(pattern, flags);
    } catch (e) {
      throw new ToolError(`Invalid pattern: ${(e as Error).message}`);
    }
    const s = T(i);
    const rows: (string | number)[][] = [];
    let count = 0;
    for (const m of s.matchAll(re)) {
      if (++count > 1000) break;
      rows.push([count, m.index ?? 0, m[0], m.slice(1).map((g, k) => `$${k + 1}=${g ?? "\u2205"}`).join("  ") + (m.groups ? "  " + Object.entries(m.groups).map(([k, v]) => `${k}=${v}`).join("  ") : "")]);
    }
    return { stats: [{ label: "Matches", value: String(Math.min(count, 1000)) }], table: { columns: ["#", "Index", "Match", "Groups"], rows }, text: rows.map((r) => r[2]).join("\n") };
  },
  "regex-escape": (i) => ({ text: T(i).replace(/[.*+?^${}()|[\]\\/-]/g, "\\$&") }),
  "url-parser": (i) => {
    const s = need(T(i), "Paste a URL.").trim();
    let u: URL;
    try {
      u = new URL(s);
    } catch {
      throw new ToolError("That isn't a complete URL. Include the scheme, like https://example.com/path.");
    }
    const rows: string[][] = [["Protocol", u.protocol], ["Username", u.username], ["Password", u.password ? "\u2022\u2022\u2022" : ""], ["Hostname", u.hostname], ["Port", u.port || "(default)"], ["Path", decodeURIComponent(u.pathname)], ["Query", u.search], ["Fragment", u.hash], ["Origin", u.origin]].filter((r) => r[1] !== "");
    for (const [k, v] of u.searchParams) rows.push([`?${k}`, v]);
    return { table: { columns: ["Part", "Value"], rows } };
  },
  "query-string-parser": (i) => {
    const s = need(T(i), "Paste a query string or URL.").trim();
    const q = s.includes("?") ? s.slice(s.indexOf("?") + 1).split("#")[0] : s.replace(/^\?/, "");
    const params = new URLSearchParams(q);
    const obj: Record<string, string | string[]> = {};
    for (const [k, v] of params) obj[k] = k in obj ? ([] as string[]).concat(obj[k], v) : v;
    return { text: JSON.stringify(obj, null, 2), lang: "json", table: { columns: ["Key", "Value"], rows: [...params].map(([k, v]) => [k, v]) } };
  },
  "query-string-builder": (i, o) => {
    const v = parseKeep(T(i));
    if (!v || typeof v !== "object" || Array.isArray(v)) throw new ToolError("Enter a JSON object of keys and values, like {\"q\": \"cats\", \"page\": 2}.");
    const p = new URLSearchParams();
    for (const [k, val] of Object.entries(v)) {
      if (Array.isArray(val)) val.forEach((x) => p.append(k, x && typeof x === "object" ? stringifyKeep(x) : unmark(String(x))));
      else if (val !== null && val !== undefined) p.append(k, typeof val === "object" ? stringifyKeep(val) : unmark(String(val)));
    }
    const base = String(o.base ?? "").trim();
    return { text: base ? `${base}${base.includes("?") ? "&" : "?"}${p}` : p.toString() };
  },
  "json-schema-validator": async (i) => {
    const data = parseJSON(T(i));
    const schema = parseJSON(i.text2 ?? "");
    if (schema === null || (typeof schema !== "object" && typeof schema !== "boolean")) throw new ToolError("The schema itself is invalid: a JSON Schema must be an object (or true/false).");
    // @cfworker/json-schema interprets the schema directly (no code generation), so it runs under the site's CSP
    const { Validator } = await import("@cfworker/json-schema");
    const s0 = schema as Record<string, unknown>;
    const uri = typeof s0 === "object" ? String(s0.$schema ?? "") : "";
    const draft = /draft-04/.test(uri) ? "4" : /draft-07|draft-06/.test(uri) ? "7" : /2019-09/.test(uri) ? "2019-09" : "2020-12";
    let res;
    try {
      res = new Validator(schema as object, draft, false).validate(data);
    } catch (e) {
      throw new ToolError(`The schema itself is invalid: ${(e as Error).message}`);
    }
    const errs = res.errors.filter((e) => !/^(properties|items|allOf|anyOf|oneOf|\$ref|prefixItems|additionalProperties)$/.test(e.keyword) || res.errors.length === 1);
    return {
      stats: [{ label: "Valid", value: res.valid ? "Yes \u2713" : "No \u2717" }, { label: "Draft", value: draft === "4" ? "Draft 4" : draft === "7" ? "Draft 7" : draft }],
      table: res.valid ? undefined : { columns: ["Path", "Rule", "Problem"], rows: (errs.length ? errs : res.errors).map((e) => [e.instanceLocation.replace(/^#/, "") || "(root)", e.keyword, e.error]) },
      notes: ["Checks drafts 4, 7, 2019-09 and 2020-12. The draft is read from the schema's $schema, and 2020-12 is used when it is missing."],
    };
  },
  "json-diff": (i) => {
    const a = parseKeep(T(i));
    const b = parseKeep(i.text2 ?? "");
    const rows: string[][] = [];
    const walk = (x: any, y: any, path: string) => {
      if (stringifyKeep(x) === stringifyKeep(y)) return;
      const tx = Array.isArray(x) ? "array" : x === null ? "null" : typeof x;
      const ty = Array.isArray(y) ? "array" : y === null ? "null" : typeof y;
      if (tx === "object" && ty === "object") {
        for (const k of new Set([...Object.keys(x), ...Object.keys(y)])) {
          const p = `${path}.${k}`;
          if (!(k in y)) rows.push(["Removed", p, stringifyKeep(x[k]), ""]);
          else if (!(k in x)) rows.push(["Added", p, "", stringifyKeep(y[k])]);
          else walk(x[k], y[k], p);
        }
      } else if (tx === "array" && ty === "array") {
        const n = Math.max(x.length, y.length);
        for (let k = 0; k < n; k++) {
          const p = `${path}[${k}]`;
          if (k >= y.length) rows.push(["Removed", p, stringifyKeep(x[k]), ""]);
          else if (k >= x.length) rows.push(["Added", p, "", stringifyKeep(y[k])]);
          else walk(x[k], y[k], p);
        }
      } else rows.push(["Changed", path, stringifyKeep(x), stringifyKeep(y)]);
    };
    walk(a, b, "$");
    return { stats: [{ label: "Differences", value: String(rows.length) }], table: { columns: ["Change", "Path", "Left", "Right"], rows }, warnings: repeatedKeyWarning(T(i), i.text2 ?? "") };
  },
  "diff-checker": async (i, o) => {
    const Diff = await import("diff");
    const a = T(i), b = i.text2 ?? "";
    const mode = String(o.mode || "lines");
    const parts: { added?: boolean; removed?: boolean; value: string; count?: number }[] = (mode === "words" ? Diff.diffWords(a, b, { ignoreCase: !!o.ignoreCase }) : mode === "chars" ? Diff.diffChars(a, b) : Diff.diffLines(a, b, { ignoreWhitespace: !!o.ignoreWhitespace } as any)) ?? [];
    const diff = parts.map((p) => ({ type: p.added ? "add" : p.removed ? "del" : "same", value: p.value }) as const);
    const added = parts.filter((p) => p.added).reduce((n, p) => n + (p.count ?? 1), 0);
    const removed = parts.filter((p) => p.removed).reduce((n, p) => n + (p.count ?? 1), 0);
    const unit = mode === "lines" ? "lines" : mode === "words" ? "words" : "characters";
    return { diff: diff as ToolOutput["diff"], stats: [{ label: `Added ${unit}`, value: String(added) }, { label: `Removed ${unit}`, value: String(removed) }, { label: "Identical", value: a === b ? "Yes" : "No" }], text: Diff.createTwoFilesPatch("original", "changed", a, b) };
  },
  "json-path-tester": async (i, o) => {
    const data = parseJSON(T(i));
    const path = String(o.path ?? "$");
    const { JSONPath } = await import("jsonpath-plus");
    try {
      let r = JSONPath({ path, json: data as any, eval: false } as any);
      const kept = parseKeep(T(i));
      if (stringifyKeep(kept) !== JSON.stringify(data)) {
        // the filters need real numbers, the answer needs every digit: look the matches up again in the untouched copy
        const paths = JSONPath({ path, json: data as any, eval: false, resultType: "path" } as any) as string[];
        r = paths.map((p) => (JSONPath as any).toPathArray(p).slice(1).reduce((x: any, k: string) => x?.[k], kept));
      }
      return { text: stringifyKeep(r, 2), lang: "json", stats: [{ label: "Results", value: String((r as unknown[]).length) }] };
    } catch (e) {
      throw new ToolError(`Invalid JSONPath: ${(e as Error).message}`);
    }
  },
  "json-to-typescript": (i, o) => ({ text: jsonToTs(parseJSON(T(i)), String(o.root || "Root")), lang: "typescript" }),
  "html-to-jsx": (i) => ({ text: htmlToJsx(need(T(i), "Paste HTML to convert.")), lang: "jsx", notes: ["Converts attributes (class, for, style, event names, SVG attributes) and self-closes void tags. Inline scripts are not converted."] }),
  "cron-expression-explainer": async (i, o) => {
    const expr = need(T(i), "Type a cron expression, like */15 9-17 * * 1-5.").trim();
    const cronstrue = (await import("cronstrue")).default;
    let text: string;
    try {
      text = cronstrue.toString(expr, { use24HourTimeFormat: o.h24 !== false, verbose: true });
    } catch (e) {
      throw new ToolError(`Invalid cron expression: ${String(e).replace(/^Error: /, "")}`);
    }
    const isFiveField = expr.startsWith("@") || expr.split(/\s+/).length === 5;
    const next = isFiveField ? cronNext(expr, new Date(), Number(o.count ?? 5)) : [];
    return { text, stats: next.map((d, k) => ({ label: `Run ${k + 1}`, value: d.toLocaleString(undefined, { weekday: "short", year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) })), notes: isFiveField ? ["Next runs use your device's time zone."] : ["Next-run times are computed for standard 5-field expressions only."] };
  },
  "user-agent-parser": async (i) => {
    const ua = (T(i).trim() || (typeof navigator !== "undefined" ? navigator.userAgent : "")).trim();
    if (!ua) throw new ToolError("Paste a user-agent string.");
    // ua-parser-js 1.x is CommonJS (module.exports = UAParser, plus .UAParser); bundlers expose it differently
    const uaMod = (await import("ua-parser-js")) as unknown as { UAParser?: typeof import("ua-parser-js").UAParser; default?: typeof import("ua-parser-js").UAParser & { UAParser?: typeof import("ua-parser-js").UAParser } };
    const UAParser = uaMod.UAParser ?? uaMod.default?.UAParser ?? uaMod.default;
    if (typeof UAParser !== "function") throw new Error("the user-agent parser didn't load");
    const r = new UAParser(ua).getResult();
    const v = (x?: string) => x || "\u2014";
    return { table: { columns: ["Field", "Value"], rows: [["Browser", `${v(r.browser.name)} ${r.browser.version ?? ""}`.trim()], ["Engine", `${v(r.engine.name)} ${r.engine.version ?? ""}`.trim()], ["OS", `${v(r.os.name)} ${r.os.version ?? ""}`.trim()], ["Device", [r.device.vendor, r.device.model, r.device.type].filter(Boolean).join(" ") || "Desktop / unknown"], ["CPU", v(r.cpu.architecture)], ["Raw", ua]] }, notes: T(i).trim() ? [] : ["Showing your own browser's user agent. Paste another to parse it."] };
  },
  "mime-type-lookup": (i) => tableSearch(MIME_TYPES, T(i), ["Extension", "MIME type", "Description"]),
  "http-status-codes": (i) => tableSearch(HTTP_STATUS, T(i), ["Code", "Name", "Meaning"]),
  "port-number-reference": (i) => tableSearch(PORTS, T(i), ["Port", "Protocol", "Service"]),
  "uuid-validator": (i) => {
    const s = need(T(i), "Paste a UUID.").trim().replace(/^urn:uuid:/i, "").replace(/^\{|\}$/g, "");
    const ok = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s);
    if (!ok) return { stats: [{ label: "Valid UUID", value: "No \u2717" }], notes: ["Expected 32 hex digits in 8-4-4-4-12 groups."] };
    const ver = parseInt(s[14], 16);
    const variant = parseInt(s[19], 16);
    const vname = s === "00000000-0000-0000-0000-000000000000" ? "Nil UUID" : s.toLowerCase() === "ffffffff-ffff-ffff-ffff-ffffffffffff" ? "Max UUID" : `Version ${ver}`;
    const stats = [{ label: "Valid UUID", value: "Yes \u2713" }, { label: "Version", value: vname }, { label: "Variant", value: variant >= 8 && variant <= 11 ? "RFC 9562 (10xx)" : variant < 8 ? "NCS (legacy)" : "Microsoft / reserved" }];
    if (ver === 7) {
      const ms = parseInt(s.replace(/-/g, "").slice(0, 12), 16);
      stats.push({ label: "Embedded time", value: new Date(ms).toISOString() });
    }
    if (ver === 1) {
      const h = s.replace(/-/g, "");
      const t = BigInt("0x" + h.slice(13, 16) + h.slice(8, 12) + h.slice(0, 8));
      stats.push({ label: "Embedded time", value: new Date(Number((t - 122192928000000000n) / 10000n)).toISOString() });
    }
    return { stats };
  },
};
