/**
 * File signature ("magic bytes") detection. Never trust the extension alone (PRD \u00a76.1).
 */
export interface Sniffed {
  ext: string;
  mime: string;
  label: string;
}

const SIGS: { ext: string; mime: string; label: string; test: (b: Uint8Array, s: string) => boolean }[] = [
  { ext: "png", mime: "image/png", label: "PNG image", test: (b) => b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 },
  { ext: "jpg", mime: "image/jpeg", label: "JPEG image", test: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  { ext: "gif", mime: "image/gif", label: "GIF image", test: (_b, s) => s.startsWith("GIF87a") || s.startsWith("GIF89a") },
  { ext: "webp", mime: "image/webp", label: "WebP image", test: (_b, s) => s.startsWith("RIFF") && s.slice(8, 12) === "WEBP" },
  { ext: "wav", mime: "audio/wav", label: "WAV audio", test: (_b, s) => s.startsWith("RIFF") && s.slice(8, 12) === "WAVE" },
  { ext: "avi", mime: "video/x-msvideo", label: "AVI video", test: (_b, s) => s.startsWith("RIFF") && s.slice(8, 11) === "AVI" },
  { ext: "bmp", mime: "image/bmp", label: "BMP image", test: (_b, s) => s.startsWith("BM") },
  { ext: "ico", mime: "image/x-icon", label: "ICO icon", test: (b) => b[0] === 0 && b[1] === 0 && b[2] === 1 && b[3] === 0 },
  { ext: "tiff", mime: "image/tiff", label: "TIFF image", test: (_b, s) => s.startsWith("II*\0") || s.startsWith("MM\0*") },
  { ext: "avif", mime: "image/avif", label: "AVIF image", test: (_b, s) => s.slice(4, 8) === "ftyp" && /avi[fs]/.test(s.slice(8, 12)) },
  { ext: "heic", mime: "image/heic", label: "HEIC image", test: (_b, s) => s.slice(4, 8) === "ftyp" && /hei[cx]|hevc|mif1|msf1/.test(s.slice(8, 12)) },
  { ext: "mov", mime: "video/quicktime", label: "QuickTime video", test: (_b, s) => s.slice(4, 8) === "ftyp" && s.slice(8, 10) === "qt" },
  { ext: "m4a", mime: "audio/mp4", label: "M4A audio", test: (_b, s) => s.slice(4, 8) === "ftyp" && /M4A|M4B/.test(s.slice(8, 12)) },
  { ext: "mp4", mime: "video/mp4", label: "MP4 video", test: (_b, s) => s.slice(4, 8) === "ftyp" },
  { ext: "webm", mime: "video/webm", label: "WebM/Matroska", test: (b) => b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3 },
  { ext: "pdf", mime: "application/pdf", label: "PDF document", test: (_b, s) => s.includes("%PDF-") },
  { ext: "zip", mime: "application/zip", label: "ZIP archive (also DOCX/XLSX/EPUB)", test: (b) => b[0] === 0x50 && b[1] === 0x4b && (b[2] === 3 || b[2] === 5 || b[2] === 7) },
  { ext: "gz", mime: "application/gzip", label: "GZIP archive", test: (b) => b[0] === 0x1f && b[1] === 0x8b },
  { ext: "7z", mime: "application/x-7z-compressed", label: "7-Zip archive", test: (_b, s) => s.startsWith("7z\xBC\xAF\x27\x1C") },
  { ext: "rar", mime: "application/vnd.rar", label: "RAR archive", test: (_b, s) => s.startsWith("Rar!") },
  { ext: "bz2", mime: "application/x-bzip2", label: "BZip2 archive", test: (_b, s) => s.startsWith("BZh") },
  { ext: "xz", mime: "application/x-xz", label: "XZ archive", test: (b) => b[0] === 0xfd && b[1] === 0x37 && b[2] === 0x7a },
  { ext: "mp3", mime: "audio/mpeg", label: "MP3 audio", test: (b, s) => s.startsWith("ID3") || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0 && (b[1] & 0x06) !== 0) },
  { ext: "flac", mime: "audio/flac", label: "FLAC audio", test: (_b, s) => s.startsWith("fLaC") },
  { ext: "ogg", mime: "audio/ogg", label: "Ogg audio/video", test: (_b, s) => s.startsWith("OggS") },
  { ext: "aiff", mime: "audio/aiff", label: "AIFF audio", test: (_b, s) => s.startsWith("FORM") && /AIF[FC]/.test(s.slice(8, 12)) },
  { ext: "mid", mime: "audio/midi", label: "MIDI", test: (_b, s) => s.startsWith("MThd") },
  { ext: "woff2", mime: "font/woff2", label: "WOFF2 font", test: (_b, s) => s.startsWith("wOF2") },
  { ext: "woff", mime: "font/woff", label: "WOFF font", test: (_b, s) => s.startsWith("wOFF") },
  { ext: "ttf", mime: "font/ttf", label: "TrueType font", test: (b) => b[0] === 0 && b[1] === 1 && b[2] === 0 && b[3] === 0 },
  { ext: "otf", mime: "font/otf", label: "OpenType font", test: (_b, s) => s.startsWith("OTTO") },
  { ext: "wasm", mime: "application/wasm", label: "WebAssembly", test: (b) => b[0] === 0 && b[1] === 0x61 && b[2] === 0x73 && b[3] === 0x6d },
  { ext: "exe", mime: "application/x-msdownload", label: "Windows executable", test: (_b, s) => s.startsWith("MZ") },
  { ext: "elf", mime: "application/x-elf", label: "ELF executable", test: (_b, s) => s.startsWith("\x7fELF") },
  { ext: "sqlite", mime: "application/vnd.sqlite3", label: "SQLite database", test: (_b, s) => s.startsWith("SQLite format 3") },
  { ext: "psd", mime: "image/vnd.adobe.photoshop", label: "Photoshop document", test: (_b, s) => s.startsWith("8BPS") },
  { ext: "rtf", mime: "application/rtf", label: "RTF document", test: (_b, s) => s.startsWith("{\\rtf") },
  { ext: "doc", mime: "application/msword", label: "Legacy Office (OLE)", test: (b) => b[0] === 0xd0 && b[1] === 0xcf && b[2] === 0x11 && b[3] === 0xe0 },
  { ext: "tar", mime: "application/x-tar", label: "TAR archive", test: (_b, s) => s.slice(257, 262) === "ustar" },
  { ext: "svg", mime: "image/svg+xml", label: "SVG image", test: (_b, s) => /^\s*(<\?xml[^>]*>\s*)?(<!--[\s\S]*?-->\s*)*(<!DOCTYPE svg[^>]*>\s*)?<svg[\s>]/i.test(s) },
  { ext: "xml", mime: "application/xml", label: "XML document", test: (_b, s) => /^\s*<\?xml/.test(s) },
  { ext: "html", mime: "text/html", label: "HTML document", test: (_b, s) => /^\s*(<!doctype html|<html)/i.test(s) },
  { ext: "json", mime: "application/json", label: "JSON", test: (_b, s) => /^\s*[[{]/.test(s) && (() => { try { JSON.parse(s); return true; } catch { return false; } })() },
];

export async function sniff(file: Blob): Promise<Sniffed | null> {
  const head = new Uint8Array(await file.slice(0, 1024).arrayBuffer());
  let s = "";
  for (let i = 0; i < head.length; i++) s += String.fromCharCode(head[i]);
  for (const sig of SIGS) if (sig.test(head, s)) return { ext: sig.ext, mime: sig.mime, label: sig.label };
  return null;
}

/** Families of signatures that satisfy an accept token. */
const ACCEPT_ALIASES: Record<string, string[]> = {
  jpeg: ["jpg"],
  jpg: ["jpg"],
  tif: ["tiff"],
  docx: ["zip"],
  xlsx: ["zip"],
  pptx: ["zip"],
  odt: ["zip"],
  ods: ["zip"],
  epub: ["zip"],
  m4a: ["m4a", "mp4"],
  m4v: ["mp4"],
  aac: ["mp4", "m4a", "mp3"],
  mkv: ["webm"],
  oga: ["ogg"],
  ogv: ["ogg"],
  opus: ["ogg"],
  aif: ["aiff"],
  xls: ["doc", "zip"],
  heif: ["heic"],
  ico: ["ico", "png"],
};

/**
 * Checks a sniffed signature against the tool's accept list. Text-like formats
 * (csv, txt, md\u2026) have no reliable signature and are accepted when no binary
 * signature contradicts them.
 */
export function signatureAllowed(accept: string | undefined, sniffed: Sniffed | null, fileName: string): { ok: boolean; reason?: string } {
  if (!accept || accept === "*/*" || accept === "*") return { ok: true };
  const tokens = accept.split(",").map((t) => t.trim().toLowerCase());
  const exts = new Set<string>();
  let anyImage = false, anyAudio = false, anyVideo = false, anyText = false;
  for (const t of tokens) {
    if (t.startsWith(".")) exts.add(t.slice(1));
    else if (t === "image/*") anyImage = true;
    else if (t === "audio/*") anyAudio = true;
    else if (t === "video/*") anyVideo = true;
    else if (t.startsWith("text/")) anyText = true;
    else if (t.includes("/")) {
      const sub = t.split("/")[1].replace("jpeg", "jpg").replace("svg+xml", "svg").replace("x-icon", "ico").replace("vnd.microsoft.icon", "ico");
      exts.add(sub);
    }
  }
  const textLike = ["txt", "csv", "tsv", "md", "markdown", "json", "xml", "html", "htm", "svg", "css", "js", "ts", "yaml", "yml", "toml", "rtf", "srt", "vtt", "log", "ini", "sql"];
  if (!sniffed) {
    const ext = fileName.split(".").pop()?.toLowerCase() ?? "";
    if (anyText || [...exts].some((e) => textLike.includes(e))) return { ok: true };
    // unknown binary: allow if the extension is declared (some formats have no stable magic, e.g. TGA, raw AAC)
    if (exts.has(ext)) return { ok: true };
    return { ok: false, reason: `This file's contents don't match any supported format (${[...exts].map((e) => e.toUpperCase()).join(", ") || accept}).` };
  }
  const e = sniffed.ext;
  if (anyImage && sniffed.mime.startsWith("image/")) return { ok: true };
  if (anyAudio && (sniffed.mime.startsWith("audio/") || ["mp4", "webm", "ogg", "m4a"].includes(e))) return { ok: true };
  if (anyVideo && (sniffed.mime.startsWith("video/") || ["mp4", "webm", "ogg", "mov", "avi", "gif"].includes(e))) return { ok: true };
  for (const x of exts) {
    if (x === e) return { ok: true };
    if ((ACCEPT_ALIASES[x] ?? []).includes(e)) return { ok: true };
    if (textLike.includes(x) && ["json", "xml", "html", "svg"].includes(e)) return { ok: true };
  }
  return { ok: false, reason: `This is a ${sniffed.label}, but this tool needs ${[...exts].map((x) => x.toUpperCase()).join(", ") || accept}. Renaming a file doesn't change its format.` };
}
