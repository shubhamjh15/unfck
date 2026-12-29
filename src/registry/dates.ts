import { GUIDES } from "@/registry/guides";

/**
 * The one "last updated" date for a tool page, used by the page byline, its structured data and the sitemap,
 * so the three never disagree. A tool page changes when its guide does or when the shared template does.
 * Bump TEMPLATE_UPDATED only when every tool page's content really changes.
 */
export const TEMPLATE_UPDATED = "2026-12-27"; // New task-specific introductions, revised guides and verified examples

const later = (a: string, b: string) => (a > b ? a : b);
// Dates of substantial changes to the tool or its worked example.
const revisions = new Set([
  "3gp-to-mp4", "add-audio-to-video", "avi-to-mp4", "crop-video",
  "flv-to-mp4", "m4v-to-mp4", "mkv-to-mp4", "mov-to-mp4",
  "mp4-to-mov", "mp4-to-webm", "mute-video", "reverse-video",
  "rotate-video", "video-compressor", "video-converter", "video-info",
  "video-merger", "video-resizer", "video-speed-changer", "video-to-frames",
  "video-to-gif", "video-to-mp3", "video-trimmer", "webm-to-mp4",
  "wmv-to-mp4",
  "compare-pdf", "interleave-pdf", "file-compare",
]);
export const toolUpdated = (id: string): string =>
  later(GUIDES[id]?.updated ?? TEMPLATE_UPDATED, (id === "prime-checker" || revisions.has(id)) ? "2026-12-29" : TEMPLATE_UPDATED);
