// Tool search shared by the popup and the address-bar keyword.
// TOOLS rows are [id, name, description, category, terms] (see build.mjs).
import { TOOLS, CATEGORIES } from "./catalog.js";

export const SITE = "https://unfck.site";
export const toolUrl = (id) => `${SITE}/tools/${id}`;
export const categoryUrl = (id) => `${SITE}/categories/${id}`;

export const norm = (s) =>
  String(s)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const INDEX = TOOLS.map(([id, name, desc, cat, terms, featured]) => {
  const n = norm(name);
  return { id, name, desc, cat, featured: !!featured, n, nw: n.split(" "), t: ` ${norm(terms)} `, d: norm(desc), i: id.replace(/-/g, " ") };
});

export const byId = new Map(INDEX.map((t) => [t.id, t]));
export const categoryName = (id) => CATEGORIES[id]?.[0] ?? id;
export const TOTAL = INDEX.length;

/** Every word of the query must match the name, id, search terms or description. */
export function search(query, limit = 40) {
  const q = norm(query);
  if (!q) return [];
  const words = q.split(" ");
  const out = [];
  for (const t of INDEX) {
    let s = 0;
    if (t.n === q) s += 100;
    else if (t.n.startsWith(q)) s += 60;
    else if (t.n.includes(q)) s += 40;
    let ok = true;
    for (const w of words) {
      if (t.nw.some((x) => x.startsWith(w))) s += 12;
      else if (t.i.includes(w)) s += 5;
      else if (t.t.includes(` ${w}`)) s += 6;
      else if (t.d.includes(w)) s += 2;
      else {
        ok = false;
        break;
      }
    }
    if (!ok) continue;
    if (t.featured) s += 3;
    out.push([s, t]);
  }
  out.sort((a, b) => b[0] - a[0] || a[1].name.length - b[1].name.length);
  return out.slice(0, limit).map((x) => x[1]);
}

// File extension -> the shelf whose tools open that kind of file.
const EXT_SHELF = {
  pdf: "pdf",
  jpg: "image", jpeg: "image", png: "image", webp: "image", gif: "image", heic: "image", heif: "image", avif: "image", bmp: "image", tif: "image", tiff: "image", svg: "image", ico: "image",
  mp4: "video", webm: "video", mov: "video", mkv: "video", avi: "video", m4v: "video", "3gp": "video", flv: "video", wmv: "video",
  mp3: "audio", wav: "audio", ogg: "audio", oga: "audio", flac: "audio", m4a: "audio", aac: "audio", opus: "audio", wma: "audio",
  zip: "files", "7z": "files", rar: "files", tar: "files", gz: "files", tgz: "files",
  csv: "data", tsv: "data", xlsx: "data", xls: "data", json: "data", xml: "data", yaml: "data", yml: "data",
  docx: "document", doc: "document", odt: "document", rtf: "document", epub: "document", md: "document", txt: "document", html: "document", htm: "document",
};

export function shelfForUrl(url, fallback) {
  try {
    const path = new URL(url).pathname.toLowerCase();
    const ext = path.includes(".") ? path.split(".").pop() : "";
    return EXT_SHELF[ext] ?? fallback ?? null;
  } catch {
    return fallback ?? null;
  }
}
