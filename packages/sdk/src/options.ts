import { UnfckError } from "./errors";
import { suggest, type ToolEntry } from "./manifest";
import type { ToolOption } from "./types";
import { parseNumber } from "@/runtime/number";

const SETTING_TYPES = new Set(["select", "checkbox", "range", "color"]);
const TRUE = new Set(["true", "1", "yes", "on"]);
const FALSE = new Set(["false", "0", "no", "off"]);

function coerce(tool: ToolEntry, spec: ToolOption, raw: unknown): unknown {
  const bad = (why: string) => new UnfckError("BAD_OPTION", `${tool.id}: option “${spec.id}” ${why}`);
  switch (spec.type) {
    case "checkbox": {
      if (typeof raw === "boolean") return raw;
      const s = String(raw).toLowerCase();
      if (TRUE.has(s)) return true;
      if (FALSE.has(s)) return false;
      throw bad(`must be true or false, got ${JSON.stringify(raw)}.`);
    }
    case "number":
    case "range": {
      if (raw === "" || raw === null) return "";
      const n = parseNumber(raw); // "1,234.5", "1,5" and "½" too, as on the site
      if (!Number.isFinite(n)) throw bad(`must be a number, got ${JSON.stringify(raw)}.`);
      if (spec.min !== undefined && n < spec.min) throw bad(`must be at least ${spec.min}${spec.unit ? ` ${spec.unit}` : ""}, got ${n}.`);
      if (spec.max !== undefined && n > spec.max) throw bad(`must be at most ${spec.max}${spec.unit ? ` ${spec.unit}` : ""}, got ${n}.`);
      return n;
    }
    case "select": {
      const choices = spec.choices ?? [];
      const hit = choices.find((c) => String(c.value) === String(raw)) ?? choices.find((c) => c.label.toLowerCase() === String(raw).toLowerCase());
      if (!hit) throw bad(`must be one of ${choices.map((c) => JSON.stringify(c.value)).join(", ")}; got ${JSON.stringify(raw)}.`);
      return hit.value;
    }
    default:
      if (raw === null || raw === undefined) return "";
      if (typeof raw === "object") throw bad(`must be text, got an object.`);
      return String(raw);
  }
}

/**
 * Checks the caller's options against the tool's specs and builds what the site's runner gets:
 * form tools take everything as `values` (with defaults filled in); other tools take `opts`.
 */
export function prepareOptions(tool: ToolEntry, given: Record<string, unknown> = {}): { values?: Record<string, unknown>; opts: Record<string, unknown> } {
  if (given === null || typeof given !== "object" || Array.isArray(given)) throw new UnfckError("BAD_OPTION", `${tool.id}: options must be an object of option ids to values.`);
  const specs = new Map<string, ToolOption>();
  for (const s of [...tool.options, ...tool.fields]) specs.set(s.id, s);
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(given)) {
    if (v === undefined) continue;
    const spec = specs.get(k);
    if (!spec) {
      const ids = [...specs.keys()];
      const near = suggest(k, ids, 1);
      throw new UnfckError("BAD_OPTION", ids.length ? `${tool.id}: there's no option “${k}”.${near.length ? ` Did you mean “${near[0]}”?` : ""} Options: ${ids.join(", ")}.` : `${tool.id} takes no options; got “${k}”.`);
    }
    out[k] = coerce(tool, spec, v);
  }
  if (tool.kind === "form") {
    // The site pre-fills form fields with example numbers, dates and text ("Days: 30"). A caller who
    // leaves a field out means "not given", so only real settings keep their defaults: menus,
    // switches, sliders and colours.
    const values: Record<string, unknown> = {};
    for (const s of specs.values()) if (s.default !== undefined && SETTING_TYPES.has(s.type)) values[s.id] = s.default;
    Object.assign(values, out);
    const missing = tool.fields.filter((f) => f.required && (values[f.id] === undefined || values[f.id] === "") && visible(f, values));
    if (missing.length) throw new UnfckError("BAD_OPTION", `${tool.id}: ${missing.map((m) => `“${m.id}” (${m.label})`).join(", ")} ${missing.length > 1 ? "are" : "is"} required.`);
    return { values, opts: {} };
  }
  return { opts: out };
}

function visible(spec: ToolOption, values: Record<string, unknown>): boolean {
  if (!spec.showIf) return true;
  const want = Array.isArray(spec.showIf.is) ? spec.showIf.is : [spec.showIf.is];
  return want.map(String).includes(String(values[spec.showIf.id]));
}
