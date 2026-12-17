/** File type by extension, matching what browsers report for a picked file (tools read File.type). */
const TYPES: Record<string, string> = {
  txt: "text/plain", text: "text/plain", log: "text/plain", md: "text/markdown", markdown: "text/markdown",
  csv: "text/csv", tsv: "text/tab-separated-values", json: "application/json", xml: "text/xml",
  html: "text/html", htm: "text/html", css: "text/css", js: "text/javascript", mjs: "text/javascript",
  ts: "video/mp2t", yaml: "application/yaml", yml: "application/yaml", toml: "application/toml",
  srt: "application/x-subrip", vtt: "text/vtt", rtf: "application/rtf", svg: "image/svg+xml",
  png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", jfif: "image/jpeg", gif: "image/gif",
  webp: "image/webp", avif: "image/avif", bmp: "image/bmp", ico: "image/x-icon", tif: "image/tiff",
  tiff: "image/tiff", heic: "image/heic", heif: "image/heif", psd: "image/vnd.adobe.photoshop",
  pdf: "application/pdf", zip: "application/zip", gz: "application/gzip", gzip: "application/gzip",
  tgz: "application/gzip", tar: "application/x-tar", epub: "application/epub+zip",
  doc: "application/msword", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xls: "application/vnd.ms-excel", xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ppt: "application/vnd.ms-powerpoint", pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  odt: "application/vnd.oasis.opendocument.text", ods: "application/vnd.oasis.opendocument.spreadsheet",
  mp3: "audio/mpeg", wav: "audio/wav", ogg: "audio/ogg", oga: "audio/ogg", opus: "audio/ogg", flac: "audio/flac",
  m4a: "audio/mp4", aac: "audio/aac", weba: "audio/webm", mid: "audio/midi", midi: "audio/midi",
  mp4: "video/mp4", m4v: "video/mp4", mov: "video/quicktime", webm: "video/webm", mkv: "video/x-matroska",
  avi: "video/x-msvideo", wmv: "video/x-ms-wmv", flv: "video/x-flv", "3gp": "video/3gpp", mpeg: "video/mpeg", mpg: "video/mpeg",
  woff: "font/woff", woff2: "font/woff2", ttf: "font/ttf", otf: "font/otf", wasm: "application/wasm",
};

export function mimeOf(name: string): string {
  const ext = name.toLowerCase().split(".").pop() ?? "";
  return name.includes(".") ? (TYPES[ext] ?? "") : "";
}
