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
];
