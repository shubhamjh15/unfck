import { TOOLS } from "@/registry";
import type { Block, Guide } from "@/registry/guides";

/**
 * Contextual internal links. Guides name sibling tools in prose ("use the Base64 Decoder");
 * this turns the first mention of each tool on a page into a link, which is what builds the
 * topic clusters: every spoke links to its siblings with descriptive anchor text.
 *
 * Matching is case-sensitive on the tool's display name (and the name without a trailing
 * parenthetical, e.g. "JWT Generator (HS256)" -> "JWT Generator"), whole words only, and
 * only for multi-word names, so ordinary prose ("compress", "merge") never matches.
 */
export type Piece = string | { id: string; text: string } | { code: string };

let cache: { re: RegExp; byPhrase: Map<string, string> } | null = null;

function index() {
  if (cache) return cache;
  const byPhrase = new Map<string, string>();
  const add = (p: string, id: string) => {
    const s = p.trim();
    if (s.split(/\s+/).length < 2 || byPhrase.has(s)) return;
    byPhrase.set(s, id);
  };
  for (const t of TOOLS) {
    add(t.name, t.id);
    const bare = t.name.replace(/\s*\([^)]*\)\s*$/, "");
    if (bare !== t.name) add(bare, t.id);
  }
  const phrases = [...byPhrase.keys()].sort((a, b) => b.length - a.length);
  const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`(?<![\\p{L}\\p{N}_-])(?:${phrases.map(esc).join("|")})(?![\\p{L}\\p{N}_-])`, "gu");
  cache = { re, byPhrase };
  return cache;
}

/**
 * Split text into plain strings, links and inline code. `seen` is shared across a page so each
 * tool links once. Backtick spans (`like this`) are inline code and are never linked.
 */
export function splitLinks(text: string, selfId: string, seen: Set<string>): Piece[] {
  const out: Piece[] = [];
  text.split(/`([^`]+)`/).forEach((chunk, k) => {
    if (k % 2) return void out.push({ code: chunk });
    if (chunk) out.push(...linkProse(chunk, selfId, seen));
  });
  return out;
}

function linkProse(text: string, selfId: string, seen: Set<string>): Piece[] {
  const { re, byPhrase } = index();
  const out: Piece[] = [];
  let last = 0;
  re.lastIndex = 0;
  for (let m: RegExpExecArray | null; (m = re.exec(text)); ) {
    const id = byPhrase.get(m[0])!;
    if (id === selfId || seen.has(id)) continue;
    seen.add(id);
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push({ id, text: m[0] });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** Plain text with backticks removed, for JSON-LD and meta where markup can't go. */
export const plainText = (s: string) => s.replace(/\*\*([^*\n]+?)\*\*/g, "$1").replace(/`([^`]+)`/g, "$1");

const blockText = (b: Block): string[] =>
  typeof b === "string" ? [b] : "list" in b ? b.list : "code" in b ? [] : b.table.rows.flat().map(String);

/** Every tool a guide names, in order of first mention. */
export function mentionedTools(g: Guide, selfId: string): string[] {
  const seen = new Set<string>();
  const texts = [...g.intro, ...(g.steps ?? []), ...g.sections.flatMap((s) => s.body.flatMap(blockText)), ...g.faq.map((f) => f.a)];
  for (const t of texts) splitLinks(t, selfId, seen);
  return [...seen];
}
