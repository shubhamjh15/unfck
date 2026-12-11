import type { Guide } from "./types";

/** Batch 32 (CMYK examples are real outputs). */
export const TOP_GUIDES_32: Record<string, Guide> = {
  "rgb-to-cmyk": {
    title: "RGB to CMYK Converter: Screen to Print Colors",
    description: "Convert RGB or hex colours to CMYK percentages for print. Accepts any CSS colour. Explains why screen colours shift in print and when you need an ICC profile.",
    intro: [
      "Paste a colour (rgb(), hex, hsl() or any CSS colour) and get its CMYK percentages: cyan, magenta, yellow and black. Pure red #ff0000 is cmyk(0%, 100%, 100%, 0%); rgb(124, 255, 196) is cmyk(51%, 0%, 23%, 0%); #1da1f2 is cmyk(88%, 33%, 0%, 5%).",
      "This is the standard mathematical conversion, good for briefs, mock-ups and rough matches. For professional print jobs, your printer's ICC profile gives exact values for their press and paper.",
    ],
    steps: ["Paste the colour.", "Read the CMYK percentages.", "Send them to your designer or printer, along with the original hex."],
    sections: [
      {
        h: "How the conversion works",
        body: [
          { code: "R', G', B' = R, G, B ÷ 255\nK = 1 − max(R', G', B')\nC = (1 − R' − K) ÷ (1 − K)\nM = (1 − G' − K) ÷ (1 − K)\nY = (1 − B' − K) ÷ (1 − K)" },
          "Screens mix light (RGB, additive); printers mix inks (CMYK, subtractive). Many bright RGB colours, especially vivid greens, blues and neon tones, are outside what CMYK inks can print, so they come out duller on paper.",
        ],
      },
      {
        h: "Tips for print",
        body: [
          {
            list: [
              "Ask your printer which profile they use (for example FOGRA39 in Europe or GRACoL/SWOP in the US).",
              "Rich black for large areas is often C 60 M 40 Y 40 K 100; use plain K 100 for small text.",
              "For brand colours, specify a Pantone spot colour as well as CMYK.",
              "Check contrast for the screen versions with the Color Contrast Checker.",
            ],
          },
          "To see every format at once, use the Color Converter; to go from hex specifically, HEX to CMYK; the reverse direction is CMYK to HEX.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert RGB to CMYK?", a: "Paste the colour here for the standard conversion. For production, convert in your design app using the printer's ICC profile." },
      { q: "Why do my colours look dull when printed?", a: "Bright screen colours often lie outside the CMYK gamut, so they're mapped to the nearest printable colour." },
      { q: "What is K in CMYK?", a: "Key, meaning black ink. Using black instead of mixing C, M and Y gives deeper blacks and saves ink." },
      { q: "Is this conversion exact?", a: "It's the standard formula without a colour profile. Real presses vary, so use it as a starting point." },
      { q: "Can I convert CMYK back to RGB?", a: "Yes, paste cmyk(…) into the Color Converter or use CMYK to HEX." },
    ],
  },

  "color-blindness-simulator": {
    title: "Color Blindness Simulator: Test Images and Charts",
    description: "See how images, charts, maps and designs look with deuteranopia, protanopia, tritanopia or achromatopsia, using the Machado 2009 model. Batch, private.",
    intro: [
      "Drop an image (a chart, a UI screenshot, a map, a poster) and see how it looks to people with each main type of colour vision deficiency: deuteranopia (green-blind), protanopia (red-blind), tritanopia (blue-blind) and achromatopsia (no colour). Choose one or view all four at once, and download the simulations as PNG.",
      "Colour blindness affects about 1 in 12 men and 1 in 200 women. Simulations use the Machado, Oliveira and Fernandes (2009) model in linear light, a widely used research model. Images stay on your device.",
    ],
    steps: ["Drop your images.", "Choose a deficiency, or All four.", "Compare and download the simulated versions."],
    sections: [
      {
        h: "The types",
        body: [
          {
            table: {
              columns: ["Type", "Affects", "Confuses", "Prevalence (men)"],
              rows: [
                ["Deuteranopia / deuteranomaly", "Green cones", "Red and green, brown and green", "About 6%"],
                ["Protanopia / protanomaly", "Red cones", "Red and green; reds look darker", "About 2%"],
                ["Tritanopia", "Blue cones", "Blue and green, yellow and pink", "Rare"],
                ["Achromatopsia", "All cones", "Sees no colour", "Very rare"],
              ],
            },
          },
          "The simulator shows the full (-anopia) forms; milder -anomaly forms are more common and look partway between.",
        ],
      },
      {
        h: "Designing for colour blindness",
        body: [
          {
            list: [
              "Don't rely on colour alone: add labels, patterns, icons or line styles to charts and status messages.",
              "Avoid red-versus-green pairs for good/bad; blue and orange work for most people.",
              "Keep strong lightness contrast between colours that must be told apart. Check text with the Color Contrast Checker.",
              "Build palettes with even lightness steps in the Color Palette Generator.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "What do colour-blind people see?", a: "Drop a colourful image here and choose a type to see an approximation." },
      { q: "Which colours are worst for colour-blind users?", a: "Red/green, green/brown, blue/purple and green/grey combinations, especially with similar lightness." },
      { q: "How accurate is the simulation?", a: "It's a well-established model and a good approximation, but individual vision varies." },
      { q: "Can I test a website?", a: "Take a screenshot and drop it here." },
      { q: "Are my images uploaded?", a: "No." },
    ],
  },

  "pdf-to-webp": {
    title: "PDF to WebP Converter: Pages as WebP Images",
    description: "Convert PDF pages to WebP images at 72, 150 or 300 DPI with adjustable quality. All pages or a selection, downloaded as a ZIP. Rendered with PDF.js, no upload.",
    intro: [
      "Drop a PDF and turn every page, or just the pages you choose, into WebP images. Pick the resolution (72 DPI for screen thumbnails, 150 for sharp web images, 300 for print-quality detail) and the quality. With more than one page, download them all as a ZIP.",
      "Pages are rendered with Mozilla's PDF.js, so they look exactly as in a PDF viewer. WebP files are usually much smaller than PNG or JPG at the same quality, ideal for putting document pages on a website. Your PDF isn't uploaded.",
    ],
    steps: ["Drop your PDF.", "Choose the pages (all, 1-3, 5…), resolution and quality.", "Convert and download the images or the ZIP."],
    sections: [
      {
        h: "Choosing a resolution",
        body: [
          {
            table: {
              columns: ["DPI", "A4 page size", "Use for"],
              rows: [
                ["72", "about 595 × 842 px", "Thumbnails, previews"],
                ["150", "about 1,240 × 1,754 px", "Web pages, documentation, sharing"],
                ["300", "about 2,480 × 3,508 px", "Print, zooming into fine detail"],
              ],
            },
          },
          "Need a different format? Use PDF to PNG for lossless images or PDF to JPG for the widest compatibility. To pull out the original embedded photos instead of whole pages, Extract Images from PDF.",
        ],
      },
    ],
    faq: [
      { q: "Can I convert only some pages?", a: "Yes. Enter pages like 1-3, 5 or last; leave it as all for every page." },
      { q: "Why WebP?", a: "It's typically 25–35% smaller than JPG at similar quality and supported by all modern browsers." },
      { q: "Is the text still selectable?", a: "No, each page becomes an image. Use PDF to Text if you need the text." },
      { q: "Can I convert password-protected PDFs?", a: "Remove the password first with Unlock PDF." },
      { q: "Is my PDF uploaded?", a: "No, pages are rendered in your browser." },
    ],
  },

  "reorder-pdf-pages": {
    title: "Reorder PDF Pages: Rearrange or Reverse a PDF",
    description: "Rearrange PDF pages in any order, reverse all pages, or put odd pages before even. Text, fonts and vector graphics stay exactly as they were. Free, no upload.",
    intro: [
      "Type the new page order (for example 3, 1, 2, or ranges like 5-8, 1-4), or choose Reverse all pages or Odd pages then even, and download the rearranged PDF. Pages you don't list can be added at the end automatically, so nothing is lost by accident.",
      "Pages are moved, not re-rendered: text stays selectable and fonts, links and vector graphics are untouched. Everything happens in your browser.",
    ],
    steps: ["Drop your PDF.", "Choose Custom order and type it, or pick Reverse or Odd-then-even.", "Download the reordered PDF."],
    sections: [
      {
        h: "Examples",
        body: [
          {
            table: {
              columns: ["You want", "Setting"],
              rows: [
                ["Move the last page (10) to the front", "Custom: 10, 1-9"],
                ["Swap pages 2 and 3", "Custom: 1, 3, 2, 4-10 (or 1, 3, 2 with Add unlisted pages on)"],
                ["Back-to-front scan", "Reverse all pages"],
                ["Group odd pages first", "Odd pages, then even"],
              ],
            },
          },
        ],
      },
      {
        h: "Related PDF tools",
        body: [
          "For drag-and-drop reordering with page thumbnails, use the PDF Organizer. If you scanned a double-sided document as all fronts and then all backs, Interleave PDFs (Fix Duplex Scans) shuffles them into the right order. To fix sideways pages, Rotate PDF; to remove pages, Delete PDF Pages.",
        ],
      },
    ],
    faq: [
      { q: "How do I rearrange pages in a PDF?", a: "Type the new order here, or use the PDF Organizer to drag thumbnails." },
      { q: "Does reordering reduce quality?", a: "No, pages are copied as they are." },
      { q: "What happens to pages I don't list?", a: "With Add unlisted pages at the end on, they're appended in their original order; off, they're dropped." },
      { q: "Can I duplicate a page?", a: "Listing a page twice includes it twice. The Duplicate PDF Pages tool is purpose-built for this." },
      { q: "Is my PDF uploaded?", a: "No." },
    ],
  },

  "image-to-base64": {
    title: "Image to Base64 Converter: Data URL, CSS, img",
    description: "Encode an image as Base64: a data URL, raw Base64, a CSS background or a ready <img> tag. For inline images in HTML, CSS, email and JSON. Runs locally.",
    intro: [
      "Drop an image and get it encoded as Base64 in the form you need: a data URL (data:image/png;base64,…), raw Base64, a CSS background-image rule, or a complete HTML <img> tag. Paste it straight into HTML, CSS, a Markdown file, JSON or an API request.",
      "Base64 makes a file about 33% larger than the original, so it's best for small images: icons, logos, tiny backgrounds and placeholders. The image is encoded in your browser.",
    ],
    steps: ["Drop an image.", "Choose Data URL, Raw Base64, CSS background or HTML <img>.", "Copy the output."],
    sections: [
      {
        h: "Output formats",
        body: [
          { code: "Data URL:  data:image/png;base64,iVBORw0KGgo…\nCSS:       background-image: url(\"data:image/png;base64,…\");\nHTML:      <img src=\"data:image/png;base64,…\" alt=\"\">\nRaw:       iVBORw0KGgo…" },
        ],
      },
      {
        h: "When to inline images",
        body: [
          {
            table: {
              columns: ["Good idea", "Bad idea"],
              rows: [
                ["Icons and logos under a few KB", "Photos and large images"],
                ["Single-file HTML reports and emails", "Images used on many pages (they can't be cached separately)"],
                ["Embedding images in JSON or Markdown to PDF", "Anything you'll update often"],
              ],
            },
          },
          "Shrink the image first with the Image Compressor. To decode Base64 back to an image, use Base64 to Image; for text, the Base64 Encoder.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert an image to Base64?", a: "Drop it here and copy the data URL or raw Base64." },
      { q: "Why is the Base64 bigger than my image?", a: "Base64 uses 4 characters for every 3 bytes, adding about 33%." },
      { q: "Do data URLs work in email?", a: "Some clients (notably Gmail and Outlook) block or strip them. Linked or attached images are more reliable in email." },
      { q: "Which formats are supported?", a: "PNG, JPG, WebP, AVIF, GIF, SVG, BMP, TIFF and HEIC." },
      { q: "Is my image uploaded?", a: "No." },
    ],
  },

  "csv-formatter": {
    title: "CSV Formatter: Clean, Re-Quote, Change Delimiter",
    description: "Clean up CSV files: trim spaces in cells, normalise quoting, convert between comma, semicolon and tab delimiters, and set Windows line endings. Runs locally.",
    intro: [
      "Paste CSV or open a .csv, .tsv or .txt file and get a tidy version: spaces trimmed from every cell, quoting made consistent (only where needed, or every field), the delimiter converted (comma, semicolon, tab and more) and optional Windows line endings. The input delimiter is detected automatically.",
      "It fixes the everyday problems that make CSVs fail to import: European semicolon files, stray spaces, inconsistent quotes. Your data stays in your browser.",
    ],
    steps: ["Paste the CSV or open the file.", "Choose the output delimiter, trimming, quoting and line endings.", "Copy or download the cleaned CSV."],
    sections: [
      {
        h: "Common fixes",
        body: [
          {
            table: {
              columns: ["Problem", "Setting"],
              rows: [
                ["Excel in Europe exports with semicolons", "Output delimiter: comma"],
                ["Import tool expects semicolons", "Output delimiter: semicolon"],
                ["Spaces around values break matching", "Trim spaces in cells"],
                ["Importer needs every field quoted", "Quote every field"],
                ["Old Windows software wants CRLF", "Windows line endings"],
              ],
            },
          },
        ],
      },
      {
        h: "More CSV tools",
        body: [
          "Check structure and row lengths with the CSV Validator; remove empty rows, duplicates and junk with the CSV Cleaner; view it as a table in the CSV Viewer; convert to Excel with CSV to Excel or to JSON with CSV to JSON.",
        ],
      },
    ],
    faq: [
      { q: "How do I change a CSV from semicolons to commas?", a: "Paste it, set the output delimiter to comma and download. Quoting is adjusted so commas inside values stay safe." },
      { q: "Does it change my data?", a: "Only whitespace (if trimming is on), quoting and separators. Values are kept." },
      { q: "Why does Excel open my CSV in one column?", a: "Your system's list separator doesn't match the file's delimiter. Convert the file to the delimiter your Excel expects." },
      { q: "Can it handle commas and line breaks inside quotes?", a: "Yes, quoted fields are parsed correctly." },
      { q: "Is my CSV uploaded?", a: "No, it's processed in your browser." },
    ],
  },
};
