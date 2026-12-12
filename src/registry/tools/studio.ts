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
    related: ["photo-editor", "image-compressor", "image-resizer"],
    about:
      "A full screenshot editor that runs in your tab. Wrap a screenshot in a macOS, Windows, browser, phone or glass frame, put it on a mesh, gradient, solid, blurred or custom background, add a real soft shadow, tilt it in 3D with true perspective, then mark it up with arrows, boxes, highlights, numbered steps, text and pixelation that permanently redacts. Export pixel-exact sizes for X, LinkedIn, Open Graph, Instagram, Product Hunt or Dribbble at up to 4x.",
    how: ["Paste a screenshot (Ctrl+V), drop it, or open a file.", "Pick a Look, or set background, frame, layout and perspective in the panel on the right.", "Use the tools in the top bar to add arrows, boxes, text, steps or redaction. Shift snaps angles.", "Export as PNG, JPG or WebP, or copy straight to your clipboard."],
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
  studio({
    id: "pdf-editor",
    name: "PDF Editor",
    description: "Add text, sign, fill forms, insert images, draw shapes, highlight, white out and permanently redact PDFs.",
    category: "pdf",
    kind: "custom",
    engine: "pdf",
    component: "pdf-editor",
    keywords: ["edit pdf", "sign pdf", "fill pdf form", "add text to pdf", "pdf signature", "redact pdf", "whiteout pdf", "annotate pdf", "highlight pdf", "insert image into pdf", "e-sign"],
    aliases: ["pdf editor", "sign pdf online", "fill and sign", "pdf annotator", "docusign alternative", "adobe acrobat alternative", "smallpdf edit alternative"],
    inputFormats: ["pdf"],
    outputFormats: ["pdf"],
    related: ["pdf-organizer", "merge-pdf", "compress-pdf", "protect-pdf"],
    about:
      "Edit PDFs directly in your browser. Click to add text in Helvetica, Times or Courier, sign with a drawn, typed or uploaded signature (white backgrounds are removed automatically), insert images, tick boxes with check and cross marks, stamp today's date, draw rectangles, ellipses, lines, arrows and freehand ink, highlight passages, and white out content. Redact permanently: pages with redactions are flattened on save, so the text underneath is really gone from the file, not just covered. Fillable forms are detected and can be filled and optionally flattened. Everything is written into the real PDF with pdf-lib, including on rotated pages.",
    how: [
      "Open or drop a PDF.",
      "Pick a tool in the top bar (T text, S signature, R rectangle, H highlight, W whiteout, B redact\u2026) and click or drag on a page. Press ? for every tool and shortcut.",
      "Select anything to move or resize it; double-click text to type. Arrow keys nudge, Delete removes.",
      "Fill form fields in the panel if the PDF has them, then Save PDF.",
    ],
    limitations: [
      "Existing text in the PDF can't be retyped in place; cover it with Whiteout and add new text on top.",
      "Characters outside Latin-1 (e.g. Chinese, emoji) are embedded as a sharp image of the text, so they aren't selectable in the saved PDF.",
      "Redacted pages become images, so their remaining text is no longer selectable or searchable.",
    ],
  }),
  studio({
    "id": "code-to-image",
    "name": "Code to Image",
    "description": "Turn code into a beautiful image: syntax highlighting for 28 languages, 8 themes, window frames, line highlights, up to 4x.",
    "category": "developer",
    "kind": "custom",
    "engine": "dev",
    "component": "code-to-image",
    "keywords": [
      "code screenshot",
      "code image",
      "syntax highlighting image",
      "share code",
      "code snippet image",
      "carbon alternative",
      "beautiful code"
    ],
    "aliases": [
      "code screenshot generator",
      "carbon alternative",
      "ray.so alternative",
      "code snippet to png",
      "code beautifier image"
    ],
    "inputFormats": [
      "text"
    ],
    "outputFormats": [
      "png",
      "jpg",
      "webp"
    ],
    "related": [
      "screenshot-studio",
      "json-formatter",
      "html-formatter"
    ],
    "about": "Paste code and get a crisp, shareable image. Syntax highlighting comes from Prism (28 languages, auto-detected), set in IBM Plex Mono and drawn on a canvas so the export is pixel-sharp at 1x to 4x. Choose from 8 original themes, a macOS or Windows window with a file name, gradient, solid or transparent backgrounds, line numbers starting at any number, and highlighted lines to draw attention. Copy straight to the clipboard to paste into a post or slide.",
    "how": [
      "Paste your code into the panel; the language is detected automatically.",
      "Pick a theme, window and background.",
      "Highlight lines like 2, 4-6 to point at what matters.",
      "Export PNG at 2x for social posts, or copy to clipboard."
    ],
    "limitations": [
      "Very long lines are not wrapped; break them in the editor if the image gets too wide."
    ]
  }),
  studio({
    "id": "meme-generator",
    "name": "Meme Generator",
    "description": "Make memes from your own images: classic top/bottom text, caption bars, 2-panel and 4-panel layouts, draggable text.",
    "category": "image",
    "kind": "custom",
    "engine": "image",
    "component": "meme-generator",
    "keywords": [
      "meme maker",
      "meme generator",
      "add text to image",
      "caption image",
      "impact font",
      "two panel meme",
      "comic layout"
    ],
    "aliases": [
      "meme creator",
      "make a meme",
      "imgflip alternative",
      "caption maker",
      "add caption to photo",
      "meme maker",
      "meme builder"
    ],
    "inputFormats": [
      "jpg",
      "png",
      "webp",
      "gif"
    ],
    "outputFormats": [
      "jpg",
      "png",
      "webp"
    ],
    "related": [
      "photo-editor",
      "screenshot-studio",
      "image-resizer"
    ],
    "about": "A meme maker that works with your own pictures and never adds a watermark. Choose a classic layout with outlined top and bottom text, a white caption bar above the image, two panels stacked or side by side, a 2\u00d72 grid, or a blank coloured card. Add as many text layers as you like and drag them anywhere; text wraps automatically, snaps to the centre, and can be outlined, shadowed, rotated or set in a condensed meme face, a bold sans or a serif. Export JPG, PNG or WebP.",
    "how": [
      "Pick a layout, then click a panel (or drop an image) to fill it.",
      "Edit the text in the panel; drag text on the canvas to move it.",
      "Add more text with the + button. Ctrl+D duplicates, Delete removes.",
      "Export, or copy to your clipboard."
    ],
    "limitations": [
      "Animated GIFs are used as a still frame."
    ]
  }),
  studio({
    "id": "invoice-generator",
    "name": "Invoice Generator",
    "description": "Create professional invoices, quotes, receipts and purchase orders as real PDFs, with tax, discounts and any currency.",
    "category": "productivity",
    "kind": "custom",
    "engine": "pdf",
    "component": "invoice-generator",
    "keywords": [
      "invoice generator",
      "invoice maker",
      "free invoice template",
      "quote generator",
      "estimate",
      "receipt maker",
      "purchase order",
      "proforma invoice",
      "billing",
      "freelance invoice"
    ],
    "aliases": [
      "invoice template",
      "create invoice pdf",
      "bill generator",
      "receipt generator",
      "quote maker",
      "estimate maker",
      "invoice simple alternative"
    ],
    "inputFormats": [
      "values"
    ],
    "outputFormats": [
      "pdf",
      "json"
    ],
    "related": [
      "pdf-editor",
      "pdf-organizer",
      "percentage-calculator"
    ],
    "about": "Make invoices, quotes, receipts, purchase orders and proforma invoices without an account or a watermark. Add your logo and details, the client, line items with quantity, price and per-line tax, a percentage or fixed discount, shipping and amounts already paid; totals, tax per rate and the balance due are calculated for you in any of 160+ currencies with local number formatting. The preview is the actual PDF, rendered as you type, so what you see is exactly what you download: a vector PDF with selectable text in A4 or US Letter that continues onto new pages with repeated table headers. Your details and drafts can be remembered in this browser, or saved as a .json file to reuse later.",
    "how": [
      "Choose the document type and set the number, dates and currency.",
      "Fill in your details (add a logo) and the client's.",
      "Add items; totals update live in the preview.",
      "Download the PDF. Use Next number for the next invoice to the same client."
    ],
    "limitations": [
      "PDF standard fonts cover Latin-1; other scripts (e.g. Hindi, Chinese) are replaced and flagged. Currency symbols outside Latin-1 are shown as their ISO code (e.g. INR)."
    ]
  }),
  studio({
    "id": "audio-editor",
    "name": "Audio Editor",
    "description": "Cut, trim, fade, normalize, amplify, reverse and change the speed of audio, then export MP3 or WAV.",
    "category": "audio",
    "kind": "custom",
    "engine": "media",
    "component": "audio-editor",
    "capabilities": [
      "webaudio"
    ],
    "keywords": [
      "audio editor",
      "edit mp3",
      "trim audio",
      "cut mp3",
      "audio cutter",
      "fade in fade out",
      "normalize audio",
      "mp3 cutter",
      "ringtone maker",
      "remove silence"
    ],
    "aliases": [
      "online audio editor",
      "mp3 editor",
      "audacity online",
      "audio trimmer",
      "cut audio online",
      "wav editor"
    ],
    "inputFormats": [
      "mp3",
      "wav",
      "ogg",
      "m4a",
      "flac",
      "webm",
      "mp4"
    ],
    "outputFormats": [
      "mp3",
      "wav"
    ],
    "related": [
      "mic-test",
      "tone-generator",
      "voice-recorder"
    ],
    "about": "A waveform audio editor in your browser. Open MP3, WAV, M4A, OGG, FLAC or the soundtrack of a video, then zoom in, select a region by dragging and cut, copy, paste, delete or keep just the selection. Apply equal-power fades, normalize to -1 dB, amplify, reverse, change speed, remove low rumble with an 80 Hz high-pass, soften hiss, trim silence from both ends, or convert between mono and stereo. Insert another file at the cursor to join recordings. Every step can be undone, and you export a 16/24/32-bit WAV or an MP3 at 96\u2013320 kbps, all encoded on your device.",
    "how": [
      "Drop an audio file (or a video to edit its sound).",
      "Drag on the waveform to select; Space plays from the cursor or selection.",
      "Use Edit and Effects on the selection (or the whole file).",
      "Export MP3 or WAV, the whole file or just the selection."
    ],
    "limitations": [
      "Speed changes also change pitch.",
      "Very long files (over about an hour) can use a lot of memory, since the editor keeps uncompressed audio for undo."
    ]
  }),
  studio({
    "id": "online-whiteboard",
    "name": "Whiteboard",
    "description": "An infinite, private whiteboard: draw, write, sticky notes, shapes, arrows and images. Export PNG or SVG.",
    "category": "productivity",
    "kind": "custom",
    "engine": "generate",
    "component": "whiteboard",
    "keywords": [
      "online whiteboard",
      "whiteboard",
      "drawing board",
      "sketch",
      "sticky notes",
      "brainstorm",
      "diagram",
      "excalidraw alternative",
      "miro alternative"
    ],
    "aliases": [
      "free whiteboard",
      "digital whiteboard",
      "draw online",
      "scribble board",
      "virtual whiteboard"
    ],
    "inputFormats": [
      "png",
      "jpg"
    ],
    "outputFormats": [
      "png",
      "svg",
      "jpg"
    ],
    "related": [
      "screenshot-studio",
      "pomodoro-timer",
      "meme-generator"
    ],
    "about": "A fast, infinite canvas for thinking. Sketch with a smoothed pen and a highlighter, erase strokes, draw rectangles, ellipses, lines and arrows (Shift snaps), type text, add colourful sticky notes, and paste or drop images. Select several things with a drag, move and resize them, duplicate, reorder and nudge with the arrow keys; everything can be undone. Pan with Space or the hand tool and zoom with Ctrl+scroll. The board autosaves in this browser only, and exports as a crisp PNG, JPG or a fully scalable SVG.",
    "how": [
      "Pick a tool in the top bar (P pen, R rectangle, A arrow, T text, N sticky note\u2026). Press ? for every shortcut.",
      "Draw on the board; double-click text or notes to edit them.",
      "Select with V and drag to move; drag a box around things to select several.",
      "Export PNG or SVG when you're done."
    ],
    "limitations": [
      "Boards with many large images may be too big to autosave; export them to keep a copy.",
      "There's no real-time collaboration: the board lives only in your browser."
    ]
  }),
];
