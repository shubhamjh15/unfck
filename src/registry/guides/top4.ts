import type { Guide } from "./types";

/** Highest-demand tools, batch 4: generators and studios. */
export const TOP_GUIDES_4: Record<string, Guide> = {
  "barcode-generator": {
    title: "Free Barcode Generator: Code 128, EAN, UPC",
    description: "Create barcodes free: Code 128, EAN-13, EAN-8, UPC-A, Code 39, ITF-14, Codabar and more. Check digits calculated for you. Download PNG or SVG.",
    intro: [
      "Choose a barcode type, type the value and download a crisp barcode as PNG for documents or SVG for print and labels. Set the bar height, bar width and colour, and show or hide the human-readable text underneath.",
      "For EAN and UPC codes the check digit is calculated for you, and if you type a full code with a wrong check digit, the generator catches it instead of silently printing a barcode that won't scan at the till.",
    ],
    steps: [
      "Pick the type: Code 128 for any text, EAN-13 or UPC-A for retail products, ITF-14 for cartons.",
      "Type the value. For EAN-13 you can enter 12 digits and let the check digit be added.",
      "Adjust height, bar width and colour, then download PNG or SVG.",
    ],
    sections: [
      {
        h: "Which barcode type should I use?",
        body: [
          {
            table: {
              columns: ["Type", "Holds", "Used for"],
              rows: [
                ["Code 128", "Any ASCII text and numbers", "Shipping labels, inventory, asset tags, general use"],
                ["EAN-13", "13 digits", "Retail products worldwide (and ISBN books)"],
                ["EAN-8", "8 digits", "Small retail packages"],
                ["UPC-A", "12 digits", "Retail products in the US and Canada"],
                ["Code 39", "A–Z, 0–9 and - . $ / + % space", "Industry, ID badges, older systems"],
                ["ITF-14", "14 digits", "Outer cartons and cases of retail goods"],
                ["ITF (Interleaved 2 of 5)", "Even number of digits", "Warehousing, distribution"],
                ["Codabar", "Digits and - $ : / . +", "Libraries, blood banks, older logistics"],
                ["MSI", "Digits", "Shelf labels and inventory"],
                ["Pharmacode", "A number from 3 to 131070", "Pharmaceutical packaging control"],
              ],
            },
          },
          "If you're not selling through a retailer, Code 128 is the safe default: compact, scannable by every reader, and it accepts letters.",
        ],
      },
      {
        h: "Barcodes for products you sell",
        body: [
          "Retailers and marketplaces like Amazon and Walmart require a registered GS1 number for EAN-13 and UPC-A codes. This generator draws the barcode for any number correctly, but it can't issue official product numbers: buy those from GS1 in your country, then generate the image here. Numbers from cheap resellers may be rejected because they're registered to another company.",
          "For books, use the ISBN Barcode Generator; dedicated pages also exist for the EAN-13 Barcode Generator, UPC-A Barcode Generator and ITF-14 Barcode Generator.",
        ],
      },
      {
        h: "Printing barcodes that scan",
        body: [
          {
            list: [
              "Use SVG for print: it stays sharp at any size. PNG is fine for screens and documents.",
              "Keep dark bars on a light background. Black on white is most reliable; red bars won't scan with red-light scanners.",
              "Leave a clear margin (the quiet zone) on both sides, about 10 times the width of the narrowest bar.",
              "Don't squash the height too much, and don't scale the width below what your printer can reproduce: try Bar width 2 or 3 for labels.",
              "Test with a phone scanner app before printing hundreds.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Is this barcode generator free for commercial use?", a: "Yes. The barcode images are yours to use on products, labels and documents, with no watermark." },
      { q: "How do I get a barcode for my product?", a: "Get a GS1 company prefix and assign a number to each product, then generate the EAN-13 or UPC-A image here. Retailers check numbers against the GS1 registry." },
      { q: "What's the difference between a barcode and a QR code?", a: "A barcode is one-dimensional and holds a short number or text read by laser or camera scanners. A QR code is two-dimensional, holds much more (like a URL) and is read by phone cameras. Use the QR Code Generator for those." },
      { q: "Can I make a barcode from text, not just numbers?", a: "Yes, with Code 128 (any text) or Code 39 (capital letters, digits and a few symbols). EAN and UPC are digits only." },
      { q: "Why does it say my check digit is wrong?", a: "The last digit of EAN and UPC codes is calculated from the others. If yours doesn't match, there's a typo in the number. Enter it without the last digit and the correct one is added." },
      { q: "How do I make barcodes in Excel or Word?", a: "Generate the PNG or SVG here and insert it as a picture. For many barcodes, generate each value and keep the files named by value." },
    ],
  },

  "meme-generator": {
    title: "Meme Generator: Make Memes, No Watermark",
    description: "Make memes from your own images: top and bottom text, caption bars, 2-panel and 4-panel layouts, draggable text. Free, no watermark, no sign-up.",
    intro: [
      "Pick a layout, drop in your image and type. You get the classic meme style with outlined top and bottom text, a white caption bar above the picture (the Twitter/X style), two panels stacked or side by side, a 2×2 grid, or a blank coloured card. Add as many text boxes as you like and drag them anywhere.",
      "Text wraps automatically, snaps to the centre, and can be outlined, shadowed or rotated, in a condensed meme typeface, a bold sans or a serif. Export JPG, PNG or WebP, or copy straight to your clipboard. There's never a watermark, and your images stay on your device.",
    ],
    steps: [
      "Pick a layout, then click a panel (or drop an image onto it) to fill it.",
      "Type the text for each box; drag text on the canvas to move it.",
      "Add more text with +. Ctrl + D duplicates a text box and Delete removes it.",
      "Export as JPG, PNG or WebP, or copy to the clipboard and paste into a chat.",
    ],
    sections: [
      {
        h: "Layouts and when to use them",
        body: [
          {
            table: {
              columns: ["Layout", "Best for"],
              rows: [
                ["Top and bottom text", "Classic image macros: setup on top, punchline at the bottom"],
                ["Caption bar", "Modern \"when you…\" memes with a white bar above the picture"],
                ["2 panels, stacked", "Before/after, expectation vs reality, Drake-style choice memes"],
                ["2 panels, side by side", "Comparisons and reaction pairs"],
                ["2×2 grid", "Four-step escalations and \"starter pack\" collections"],
                ["Blank card", "Text-only memes and quote cards"],
              ],
            },
          },
        ],
      },
      {
        h: "Using famous meme templates",
        body: [
          "This generator works with your own images rather than shipping a template library, so you're never limited to what's included. To use a well-known template, save the blank template image (search the template's name plus \"blank template\"), then drop it in here. For a two-choice meme, use the 2-panel stacked layout with one reaction image per row.",
        ],
      },
      {
        h: "Tips for memes that land",
        body: [
          {
            list: [
              "Keep it short: the bottom text should read in under two seconds.",
              "Use the outline when text sits on a busy photo; the caption bar when it doesn't.",
              "Square (1:1) or 4:5 images fill the feed on Instagram; check sizes in the Image Resizer.",
              "Export JPG for the smallest file, PNG when text must stay razor-sharp.",
              "For screenshots with arrows and highlights rather than memes, the Screenshot Studio is better suited; for adjusting the photo first, the Photo Editor.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Does the meme generator add a watermark?", a: "No. Exports are clean, at the full resolution of your image." },
      { q: "Can I make a GIF meme?", a: "Not animated: an animated GIF is used as a still frame. To make a short clip into a GIF, use Video to GIF first." },
      { q: "Can I use my own photos?", a: "Yes, that's the main way it works: drop or paste any JPG, PNG, WebP or GIF. Your photo isn't uploaded." },
      { q: "What font do memes use?", a: "Classic memes use Impact, white with a black outline. The condensed meme face here gives the same look and works on every device." },
      { q: "Can I add more than two lines of text?", a: "Yes. Press + to add as many text boxes as you need and drag each one into place." },
      { q: "How do I post the meme?", a: "Export it, or use Copy to put it on your clipboard and paste it into WhatsApp, Discord, Slack or a social post." },
    ],
  },

  "photo-editor": {
    title: "Free Online Photo Editor: Full Resolution",
    description: "Edit photos in your browser at full resolution: exposure, colour, 14 filters, auto-enhance, crop, straighten, text and redaction. No upload, no watermark.",
    intro: [
      "A real photo editor that runs in your browser. Adjust exposure, contrast, highlights, shadows, whites and blacks; set temperature, tint, vibrance, saturation and hue; sharpen, soften, add a vignette, film grain or fade. Start from one of 14 filters with live thumbnails, or press Auto enhance to stretch the levels and correct colour casts in one click.",
      "Crop to any ratio, rotate, flip and straighten with automatic zoom so no empty corners appear, then add text, arrows, boxes or pixelation to hide details. Edits preview live and are applied to the full-resolution original when you export, and your photo is never uploaded. Camera location and other EXIF metadata are deliberately left out of the exported file.",
    ],
    steps: [
      "Open, drop or paste a photo.",
      "Start with Auto enhance or a filter, then fine-tune Light, Color and Effects. Double-click any slider to reset it.",
      "Press C to crop and straighten; Enter applies.",
      "Hold Before (or press \\) to compare with the original, then export at full or reduced size.",
    ],
    sections: [
      {
        h: "What each adjustment does",
        body: [
          {
            table: {
              columns: ["Slider", "Use it to"],
              rows: [
                ["Exposure", "Brighten or darken the whole photo"],
                ["Contrast", "Add punch, or flatten harsh light"],
                ["Highlights / Shadows", "Recover a bright sky; lift detail out of dark areas"],
                ["Whites / Blacks", "Set the brightest and darkest points"],
                ["Temperature / Tint", "Fix a yellow (indoor) or blue (shade) cast"],
                ["Vibrance / Saturation", "Boost muted colours (vibrance protects skin tones)"],
                ["Sharpen", "Unsharp mask for crisper detail; don't overdo it"],
                ["Vignette / Grain / Fade", "Film-style looks and focus on the subject"],
              ],
            },
          },
        ],
      },
      {
        h: "A quick editing order",
        body: [
          {
            list: [
              "Crop and straighten first, so you judge the light on the final frame.",
              "Fix white balance with Temperature and Tint.",
              "Set Exposure, then Highlights and Shadows.",
              "Add Contrast and Vibrance to taste.",
              "Sharpen last, and check at 100%.",
            ],
            ordered: true,
          },
        ],
      },
      {
        h: "Next steps after editing",
        body: [
          "Need a smaller file for a website or email? Export at reduced size here, or run it through the Image Compressor. Need exact pixel dimensions for a profile picture or a print? Use the Image Resizer. Making a meme from the edited photo? Open it in the Meme Generator.",
        ],
      },
    ],
    faq: [
      { q: "Is this a free Photoshop or Lightroom alternative?", a: "For everyday edits (light, colour, crop, filters, text and redaction), yes. It doesn't do layers, masks, healing brushes or RAW files." },
      { q: "Does it reduce my photo's quality?", a: "No. Edits are applied to the full-resolution original on export. Choose PNG for lossless output or JPG/WebP with high quality for smaller files." },
      { q: "Are my photos uploaded?", a: "No. The photo is decoded and edited on your device, and you can check in your browser's Network tab that it's never sent." },
      { q: "Can I edit RAW files from my camera?", a: "Not directly. Export them from your camera software as JPG or PNG first." },
      { q: "Why is the location missing from my exported photo?", a: "EXIF metadata, including GPS and camera details, is deliberately not copied, so you don't share your location by accident. Remove EXIF Metadata does just that step for photos you don't edit." },
      { q: "Can I blur a face or number plate?", a: "Yes, use pixelation over the area. Pixelate Image and Blur Image also do this for whole images." },
    ],
  },

  "online-whiteboard": {
    title: "Free Online Whiteboard: Draw, Notes, Export",
    description: "An infinite, private online whiteboard: draw, type, sticky notes, shapes, arrows and images. Autosaves in your browser; export PNG, JPG or SVG. No sign-up.",
    intro: [
      "Open the board and start thinking. Sketch with a smoothed pen or a highlighter, draw rectangles, ellipses, lines and arrows (hold Shift to snap), type text, add colourful sticky notes, and paste or drop in images. The canvas is infinite: pan with Space or the hand tool and zoom with Ctrl + scroll.",
      "Select several things with a drag, move, resize, duplicate and reorder them, and undo anything. The board autosaves in this browser only, with no account, and exports as a crisp PNG or JPG or a fully scalable SVG.",
    ],
    steps: [
      "Pick a tool in the top bar: P pen, R rectangle, A arrow, T text, N sticky note.",
      "Draw on the board; double-click text or a note to edit it.",
      "Press V to select; drag a box around things to select several, then move them.",
      "Export PNG, JPG or SVG when you're done.",
    ],
    sections: [
      {
        h: "Keyboard shortcuts",
        body: [
          {
            table: {
              columns: ["Key", "Tool or action"],
              rows: [
                ["V", "Select and move"],
                ["P", "Pen"],
                ["R", "Rectangle"],
                ["A", "Arrow"],
                ["T", "Text"],
                ["N", "Sticky note"],
                ["Space + drag", "Pan the board"],
                ["Ctrl + scroll", "Zoom"],
                ["Shift (while drawing)", "Snap lines and arrows to angles"],
                ["Arrow keys", "Nudge the selection"],
                ["Ctrl + Z", "Undo"],
              ],
            },
          },
        ],
      },
      {
        h: "What it's good for",
        body: [
          {
            list: [
              "Brainstorms and mind maps with sticky notes and arrows.",
              "Teaching and explaining: share your screen and draw as you talk.",
              "Wireframes, flowcharts and quick diagrams, exported as SVG for documents.",
              "Annotating screenshots: paste an image and draw over it. For polished screenshots, try the Screenshot Studio.",
              "Planning a work session; pair it with the Pomodoro Timer.",
            ],
          },
        ],
      },
      {
        h: "Private by design",
        body: [
          "The board lives only in your browser's storage. Nothing is uploaded, so it's fine for sensitive sketches, and nobody can open it from a link. That also means there's no real-time collaboration: to share, export an image or present your screen. Clearing your browser data deletes the autosave, so export anything you want to keep.",
        ],
      },
    ],
    faq: [
      { q: "Is this whiteboard free?", a: "Yes, with no account, no board limit and no watermark on exports." },
      { q: "Can several people draw on it at once?", a: "No. It's a private, single-user board. Share your screen in a call, or export the board and send it." },
      { q: "Is my board saved?", a: "It autosaves in this browser on this device. Boards with many large images may be too big to autosave, so export those to keep a copy." },
      { q: "Can I export to PDF?", a: "Export PNG or JPG, then convert it with JPG to PDF. SVG export is best for crisp diagrams in documents." },
      { q: "Does it work on an iPad or tablet?", a: "Yes, in the browser, with touch drawing." },
      { q: "Is it an alternative to Miro or Excalidraw?", a: "For solo sketching and diagramming, yes. Miro and Excalidraw add shared boards and live collaboration." },
    ],
  },
};
