import { tool } from "../define";
import type { ToolDef } from "../types";

/**
 * Studio-class tools: full editors with a tool rail, canvas, inspector,
 * undo/redo and export. Each is a lazily-loaded custom component.
 */
const studio = (s: Parameters<typeof tool>[0]): ToolDef =>
  tool({ processingMode: "browser-api", capabilities: ["canvas"], isFeatured: true, layout: "studio", ...s, testSuiteId: `studio:${s.id}` });

export const studioTools: ToolDef[] = [
  studio({
    id: "screenshot-studio",
    name: "Screenshot Studio",
    description: "Turn screenshots into polished visuals: backgrounds, window frames, 3D tilt, shadows, arrows, redaction and exact social sizes.",
    category: "image",
    kind: "custom",
    engine: "image",
    component: "screenshot-studio",
    keywords: ["screenshot beautifier", "mockup", "window frame", "shadow", "gradient background", "annotate screenshot", "redact", "social image", "tweet image", "3d tilt"],
    aliases: ["screenshot editor", "screenshot beautifier", "beautiful screenshots", "screenshot mockup", "pika alternative", "screenshot background"],
    inputFormats: ["png", "jpg", "webp", "avif", "gif"],
    outputFormats: ["png", "jpg", "webp"],
    related: ["photo-editor", "image-annotator", "image-compressor", "image-resizer"],
    about:
      "A full screenshot editor that runs in your tab. Wrap a screenshot in a macOS, Windows, browser, phone or glass frame, put it on a mesh, gradient, solid, blurred or custom background, add a real soft shadow, tilt it in 3D with true perspective, then mark it up with arrows, boxes, highlights, numbered steps, text and pixelation that permanently redacts. Export pixel-exact sizes for X, LinkedIn, Open Graph, Instagram, Product Hunt or Dribbble at up to 4x.",
    how: ["Paste a screenshot (Ctrl+V), drop it, or open a file.", "Pick a Look, or set background, frame, layout and perspective in the panel on the right.", "Use the tools on the left to add arrows, boxes, text, steps or redaction. Shift snaps angles.", "Export as PNG, JPG or WebP, or copy straight to your clipboard."],
    limitations: ["Very large exports (over ~16,000 px per side) can exceed what your browser can allocate; pick a smaller scale."],
  }),
  studio({
    id: "photo-editor",
    name: "Photo Editor",
    description: "Edit photos at full resolution: light, color, 14 filters, auto-enhance, crop, straighten, text, arrows and redaction.",
    category: "image",
    kind: "custom",
    engine: "image",
    component: "photo-editor",
    keywords: ["photo editor", "image editor", "adjust brightness", "contrast", "saturation", "crop photo", "straighten", "filters", "vignette", "grain", "histogram", "lightroom alternative"],
    aliases: ["online photo editor", "edit photo", "picture editor", "photoshop alternative", "lightroom online", "image adjustments"],
    inputFormats: ["jpg", "png", "webp", "avif", "gif"],
    outputFormats: ["jpg", "png", "webp"],
    related: ["screenshot-studio", "image-compressor", "image-resizer"],
    about:
      "A real photo editor in your browser. Adjust exposure, contrast, highlights, shadows, whites and blacks; set temperature, tint, vibrance, saturation and hue; sharpen with an unsharp mask, soften, add vignette, film grain and fade. Pick one of 14 filters with live thumbnails, or let Auto enhance stretch the levels and correct colour casts. Crop to any ratio, rotate, flip and straighten with automatic zoom so no empty corners appear. Add text, arrows, boxes and pixelation. Edits preview live and are applied to the full-resolution original on export.",
    how: [
      "Open, drop or paste a photo.",
      "Start with Auto enhance or a filter, then fine-tune Light, Color and Effects. Double-click a slider to reset it.",
      "Press C to crop and straighten; Enter applies.",
      "Hold Before (or press the backslash key) to compare with the original, then export at full or reduced size.",
    ],
    limitations: ["EXIF metadata (camera, GPS) is not copied to the exported file, deliberately, for privacy.", "RAW camera files aren't supported; export them to JPG or PNG first."],
  }),
  studio({
    id: "pdf-organizer",
    name: "PDF Organizer",
    description: "See every page, then drag to reorder, rotate, delete, duplicate, insert blanks, merge files, split and extract.",
    category: "pdf",
    kind: "custom",
    engine: "pdf",
    component: "pdf-organizer",
    keywords: ["organize pdf", "rearrange pdf pages", "reorder pages", "rotate pdf pages", "delete pdf pages", "merge pdf", "split pdf", "extract pages", "insert blank page", "pdf to images"],
    aliases: ["organize pdf", "pdf page organizer", "rearrange pdf", "sort pdf pages", "pdf arranger", "ilovepdf organize alternative"],
    inputFormats: ["pdf", "jpg", "png", "webp"],
    outputFormats: ["pdf", "zip"],
    related: ["merge-pdf", "split-pdf", "pdf-editor", "compress-pdf", "reorder-pdf-pages"],
    about:
      "A visual page organizer. Drop one or more PDFs (and images, which become pages) and every page appears as a thumbnail rendered by PDF.js in your tab. Drag pages to reorder them, select several with Shift or Ctrl and move, rotate, duplicate or delete them together, insert blank pages, reverse the order, then save one clean PDF. You can also extract the selection, split into a ZIP of PDFs every N pages, or export pages as JPG or PNG images at the resolution you choose. Text, links and quality are preserved because pages are copied, not re-rendered.",
    how: ["Drop PDFs or images, or open them with Ctrl+O. Add more files at any time.", "Drag thumbnails to reorder. Click, Shift-click and Ctrl-click to select.", "Use R to rotate, Del to delete and Ctrl+D to duplicate, or the buttons on each page.", "Save PDF, or split, extract or export images from the panel."],
    limitations: ["Password-protected PDFs must be unlocked first.", "Form fields and bookmarks from the source files are not carried over when pages are rearranged."],
  }),
];
