import { readFileSync } from "node:fs";
import { join } from "node:path";
import { DIST } from "./paths";
import { UnfckError } from "./errors";
import type { Tool } from "./types";

/** A manifest entry: the public Tool plus what the engines need to run it. */
export interface ToolEntry extends Tool {
  _engine: string;
  _processor?: string;
  _params?: Record<string, unknown>;
}

interface Manifest {
  generated: string;
  tools: ToolEntry[];
  categories: { id: string; name: string; description: string; count: number }[];
  interactiveOnly: { id: string; name: string }[];
  excluded: { id: string; name: string; why: string }[];
}

let cache: { m: Manifest; byId: Map<string, ToolEntry>; alias: Map<string, string> } | null = null;

function load() {
  if (cache) return cache;
  const m = JSON.parse(readFileSync(join(DIST, "manifest.json"), "utf8")) as Manifest;
  const byId = new Map(m.tools.map((t) => [t.id, t]));
  // friendly ids: "json-formatter" also answers to "json formatter" and "JSON_Formatter"
  const alias = new Map<string, string>();
  for (const t of m.tools) alias.set(norm(t.name), t.id);
  cache = { m, byId, alias };
  return cache;
}

const norm = (s: string) => s.toLowerCase().trim().replace(/[\s_]+/g, "-");

const strip = ({ _engine, _processor, _params, ...pub }: ToolEntry): Tool => {
  void _engine, _processor, _params;
  return structuredClone(pub);
};

export function listTools(): Tool[] {
  return load().m.tools.map(strip);
}

export function listCategories() {
  return structuredClone(load().m.categories);
}

export function interactiveOnly() {
  return structuredClone(load().m.interactiveOnly);
}

export function entry(id: string): ToolEntry {
  const { byId, alias, m } = load();
  const key = norm(String(id ?? ""));
  const hit = byId.get(key) ?? byId.get(alias.get(key) ?? "");
  if (hit) return hit;
  const site = m.interactiveOnly.find((t) => t.id === key);
  if (site) throw new UnfckError("UNKNOWN_TOOL", `“${site.name}” is interactive (it needs a person at the screen), so it's only on the site: https://unfck.site/tools/${site.id}`);
  const ex = m.excluded.find((t) => t.id === key);
  if (ex) throw new UnfckError("UNKNOWN_TOOL", `\u201c${ex.name}\u201d isn't in the package because ${ex.why}. It's on the site: https://unfck.site/tools/${ex.id}`);
  const near = suggest(key, [...byId.keys()]);
  throw new UnfckError("UNKNOWN_TOOL", `There's no tool “${id}”.${near.length ? ` Did you mean ${near.map((n) => `“${n}”`).join(" or ")}?` : ""} List them with \`unfck list\` or listTools().`);
}

export function getTool(id: string): Tool {
  return strip(entry(id));
}

/** closest ids by edit distance, then by shared words */
export function suggest(key: string, ids: string[], n = 3): string[] {
  const words = new Set(key.split("-").filter((w) => w.length > 2));
  const scored = ids.map((id) => {
    const d = lev(key, id);
    const shared = id.split("-").filter((w) => words.has(w)).length;
    return { id, s: d - shared * 4 };
  });
  scored.sort((a, b) => a.s - b.s);
  return scored.filter((x) => x.s <= Math.max(3, key.length / 2)).slice(0, n).map((x) => x.id);
}

function lev(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 12) return 99;
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cur = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
  }
  return row[b.length];
}
