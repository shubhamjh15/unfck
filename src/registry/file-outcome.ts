import type { ToolDef } from "./types";

// Several tools return a report, a set of files or a selectable image type.
// An empty outputFormats array cannot be interpreted as "same as input".
const reports: Record<string, string> = {
  "file-hash-generator": "Checksums",
  "sha256-file-checksum": "SHA-256 checksum",
  "sha512-file-checksum": "SHA-512 checksum",
  "md5-file-checksum": "MD5 checksum",
  "checksum-verifier": "Checksum match result",
  "file-hash-comparator": "File hashes and match result",
  "duplicate-file-checker": "Groups of matching files",
  "audio-info": "Duration, channels and levels",
  "video-info": "Duration, dimensions and codecs",
  "unzip-files": "Extracted files",
  "zip-viewer": "File list and sizes",
  "gzip-decompress": "Decompressed file",
  "tar-extract": "Extracted files",
  "file-type-identifier": "Detected file type",
  "file-splitter": "Numbered parts",
  "file-joiner": "One joined file",
  "file-compare": "First difference and byte counts",
  "remove-exif-metadata": "Cleaned image",
  "dominant-color-extractor": "Dominant and average colors",
  "image-to-base64": "Base64, data URL, CSS or HTML",
  "excel-sheet-viewer": "Sheet preview and row count",
  "spreadsheet-info": "Workbook summary",
  "spreadsheet-formula-viewer": "Cell addresses and formulas",
  "spreadsheet-duplicate-finder": "Matching rows and CSV row index",
  "pdf-info": "PDF details",
  "pdf-page-counter": "Page count",
  "pdf-page-size-checker": "Page dimensions",
  "pdf-metadata-viewer": "Document metadata",
  "pdf-form-field-viewer": "Field names and values",
  "compare-pdf": "Added and removed text",
  "image-info": "Image details",
  "image-metadata-viewer": "Image metadata",
};

function formats(values: string[], compact: boolean) {
  if (values.includes("any")) return "Any file";
  const shown = compact ? values.slice(0, 3) : values;
  return shown.map(x => x.toUpperCase()).join(", ") + (shown.length < values.length ? ` +${values.length - shown.length}` : "");
}

export function fileOutcome(t: ToolDef, compact = false) {
  const input = t.id === "add-audio-to-video" ? "Video and audio" : formats(t.inputFormats, compact);
  const formatsOut = t.outputFormats.filter(x => x !== "info");
  const choices = t.options?.find(o => o.id === "format")?.options?.map(o => o.value).filter(v => v !== "same") ?? [];
  const output = reports[t.id] ?? formats(formatsOut.length ? formatsOut : choices, compact);
  const min = t.minFiles ?? 1;
  const count = t.maxFiles === min ? `Exactly ${min}` : min > 1 ? `At least ${min}` : t.multiple ? "One or more" : "One";
  return { input, output, count };
}
