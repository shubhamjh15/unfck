import type { CatalogItem } from "@/registry/search";
import { signatureAllowed, type Sniffed } from "./sniff";

/** In-memory, single-use and scoped to the tool the visitor chose. */
let pending: { files: File[]; id: string } | null = null;
export function setHandoff(files: File[], id: string) {
  pending = files.length ? {files, id} : null;
}
export function takeHandoff(id?: string): File[] | null {
  const handoff = pending;
  pending = null;
  return handoff && handoff.id === id ? handoff.files : null;
}

/** The last tool's output files on this page, so "Continue with" can carry them to the next tool. */
let last: File[] | null = null;
export const setLastOutput = (files: File[] | null) => {
  last = files;
  if (typeof window !== "undefined") window.dispatchEvent(new Event("unfck:output"));
};
export const lastOutput = () => last;

/** Does a file satisfy an <input accept> string? */
export function accepts(accept: string | undefined, f: File) {
  if (!accept || accept === "*/*" || accept === "*") return true;
  const name = f.name.toLowerCase();
  return accept.split(",").some((raw) => {
    const a = raw.trim().toLowerCase();
    if (!a) return false;
    if (a.startsWith(".")) return name.endsWith(a);
    if (a.endsWith("/*")) return f.type.startsWith(a.slice(0, -1));
    return f.type === a;
  });
}

export const MAX_TEXT_BYTES = 50 * 1024 * 1024;
export const TEXT_ACCEPT = ".txt,text/*,.json,.csv,.md,.xml,.html,.yaml,.yml,.toml,.sql,.js,.ts,.css,.log";
export function handoffFiles(tool: {accept?: string; maxFiles?: number}, files: File[] | null) {
  if (!tool.accept || !files?.length || (tool.maxFiles && files.length > tool.maxFiles)) return [];
  // Never silently discard a file to make a group fit.
  return files.every(f => accepts(tool.accept, f)) ? files : [];
}

export function fileKind(file: File, signature: Sniffed | null) {
  const suffix = file.name.includes(".") ? file.name.split(".").pop()!.toLowerCase() : "";
  // A workbook and a ZIP have the same signature. Keep the extension to
  // distinguish container types without reading or decompressing the archive.
  const office = signature?.ext === "zip" && /^(xlsx|docx|pptx|epub|ods|odt)$/.test(suffix);
  const ext = office ? suffix : signature?.ext ?? suffix;
  return {ext, label: office ? suffix.toUpperCase() : signature?.label || file.type || "File"};
}

/** Catalogue search includes output formats. A dropped file needs an input
 * that the destination can actually open. Prefer specialized readers, then
 * generic tools like File Info. A drop never transmits a file or its name. */
export function fileChoices(items: CatalogItem[], file: File, signature: Sniffed | null, limit = 16) {
  const {ext} = fileKind(file, signature);
  const candidates: {item: CatalogItem; score: number}[] = [];
  const label = ext === "jpeg" ? "jpg" : ext;
  for (const item of items) {
    const picker = item.picker;
    if (!picker || (picker.text && file.size > MAX_TEXT_BYTES)) continue;
    const pattern = picker.accept || TEXT_ACCEPT;
    if (!accepts(pattern, file) || !signatureAllowed(pattern, signature, file.name).ok) continue;
    const generic = pattern === "*/*" || pattern === "*";
    const format = item.id.split("-").includes(label);
    if (picker.text && !picker.accept && !format && label !== "txt" && label !== "text" && !item.formats.includes(label)) continue;
    const score = (generic ? -100 : 0) + (item.featured ? 20 : 0) +
      (format ? 7 : 0) + (pattern.split(",").includes(`.${label}`) ? 4 : 0) + (picker.text && !picker.accept ? -2 : 0) +
      (item.id === "file-type-identifier" ? 1 : 0);
    candidates.push({item, score});
  }
  return candidates.sort((a,b) => b.score - a.score).slice(0, limit).map(x => x.item);
}
