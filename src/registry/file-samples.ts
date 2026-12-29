import type { ToolDef } from "./types";

/** Read-only exercise files built by scripts/sample-files.mjs. Only fetch on request. */
const sampleMap: Record<string, string[]> = {
  "add-audio-to-video": ["counter.mp4", "sweep.wav"],
  "video-merger": ["counter.webm", "counter.mp4"],
  "avif-compressor": ["proof.avif"],
  "merge-pdf": ["order.pdf","revision.pdf"],
  "compare-pdf": ["order.pdf","revision.pdf"],
  "interleave-pdf": ["order.pdf","revision.pdf"],
  "flatten-pdf-form": ["review.pdf"],
  "pdf-form-field-viewer": ["review.pdf"],
  "pdf-page-counter": ["order.pdf","revision.pdf"],
  "images-to-pdf": ["proof.jpg","dusk.jpg"],
  "image-contact-sheet": ["proof.jpg","dusk.jpg"],
  "qr-code-reader": ["code.png"],
  "unzip-files": ["orders.zip"],
  "zip-viewer": ["orders.zip"],
  "gzip-decompress": ["print.csv.gz"],
  "tar-extract": ["orders.tar.gz"],
  "file-type-identifier": ["proof.jpg"],
  "csv-encoding-converter": ["print.csv"],
  "csv-merger": ["print.csv","mail.csv"],
  "spreadsheet-duplicate-finder": ["duplicates.xlsx"],
  "excel-sheet-merger": ["orders.xlsx","dispatch.xlsx"],
  "audio-joiner": ["sweep.wav","sweep.wav"],
  "rtf-to-text": ["notes.rtf"],
  "make-background-transparent": ["proof.jpg"],
  "image-background-color": ["proof.png"],
  "image-to-base64": ["code.png"],
  "gzip-compress": ["print.csv"],
  "hex-viewer": ["print.csv"],
  "duplicate-file-checker": ["print.csv","mail.csv","print.csv"],
};
const skip = new Set([
  "unlock-pdf", "protect-pdf", "remove-background", "passport-photo-maker",
  "signature-resizer", "checksum-verifier", "mp3-to-midi", "file-splitter",
  "image-metadata-viewer","remove-exif-metadata", "file-joiner",
]);

export function samplesFor(t: ToolDef): string[] {
  if (t.kind !== "file" || t.component || skip.has(t.id)) return [];
  if (sampleMap[t.id]) return sampleMap[t.id];
  if (t.engine === "video") return [`counter.${t.params?.to ? t.inputFormats[0] : "webm"}`];
  const accept = t.accept ?? "";
  if (accept.startsWith(".pdf")) return ["order.pdf"];
  if (accept.startsWith(".docx")) return ["notes.docx"];
  if (accept.startsWith(".xlsx")) return ["orders.xlsx"];
  if (accept.startsWith("audio/") || accept.startsWith(".wav")) return ["sweep.wav"];
  if (t.engine === "archive" && accept === "*/*") return ["print.csv","mail.csv"];
  if (t.engine === "hash") return t.minFiles === 2 ? ["print.csv","mail.csv"] : ["print.csv"];
  if ((t.minFiles ?? 1) > 1 && accept.includes("image/*")) return ["proof.jpg","dusk.jpg"];
  if (accept.startsWith(".png")) return ["proof.png"];
  if (accept.startsWith(".webp")) return ["proof.webp"];
  if (accept.startsWith(".avif")) return ["proof.avif"];
  if (accept.startsWith(".svg")) return ["proof.svg"];
  if (accept.startsWith(".tif")) return ["proof.tiff"];
  if (accept.startsWith("image/*") || accept.startsWith(".jpg") || accept.startsWith(".jfif")) return ["proof.jpg"];
  return [];
}
const mime: Record<string,string> = {
  webm:"video/webm", mp4:"video/mp4", mov:"video/quicktime", mkv:"video/x-matroska", avi:"video/x-msvideo",
  m4v:"video/x-m4v", "3gp":"video/3gpp", wmv:"video/x-ms-wmv", flv:"video/x-flv",
  pdf:"application/pdf",jpg:"image/jpeg",png:"image/png",webp:"image/webp",svg:"image/svg+xml",avif:"image/avif",tiff:"image/tiff",
  csv:"text/csv",rtf:"application/rtf",docx:"application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xlsx:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",wav:"audio/wav",gz:"application/gzip",zip:"application/zip",
};
export function sampleType(name:string) {
  return mime[name.split(".").pop() ?? ""] ?? "application/octet-stream";
}
