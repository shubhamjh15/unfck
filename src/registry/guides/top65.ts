import type { Guide } from "./types";

/** Batch 65 (cron, Lab, fuel and CSS outputs are real). */
export const TOP_GUIDES_65: Record<string, Guide> = {
  "cron-expression-explainer": {
    title: "Cron Expression Explainer: Plain English",
    description: "Paste a cron expression and read it in plain English, with the next run times in your time zone. Handles 5-field crontab, @macros and Quartz/Spring formats.",
    intro: [
      "Cron expressions are compact and cryptic. Is 0 */6 * * * every six minutes or every six hours? Does 30 2 1 * * run daily or monthly? Getting it wrong means a backup that never runs, or a report that emails everyone every minute.",
      "Paste an expression and get a plain-English description, plus the next run times as dates in your device's time zone. That's the fastest way to confirm a schedule does what you think before you deploy it.",
    ],
    steps: [
      "Paste the expression, such as */15 9-17 * * 1-5.",
      "Read the description: “Every 15 minutes, between 09:00 and 17:59, Monday through Friday”.",
      "Check the next runs (5 by default) to confirm the actual dates and times.",
      "Untick 24-hour times if you prefer 9:00 AM style.",
    ],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          {
            table: {
              columns: ["Expression", "Plain English"],
              rows: [
                ["*/15 9-17 * * 1-5", "Every 15 minutes, between 09:00 and 17:59, Monday through Friday"],
                ["0 0 * * *", "At 00:00, every day"],
                ["0 */6 * * *", "On the hour, every 6 hours, every day"],
                ["30 2 1 * *", "At 02:30, on day 1 of the month"],
                ["0 9 * * MON", "At 09:00, only on Monday"],
                ["@hourly", "Every hour, every day"],
                ["0 0 12 ? * MON-FRI * (Quartz)", "At 12:00, Monday through Friday"],
              ],
            },
          },
          "Note the first one: 9-17 in the hour field means every hour from 9 through 17, so the last run is at 17:45, not 17:00.",
        ],
      },
      {
        h: "The five fields",
        body: [
          { code: "┌───────────── minute        0–59\n│ ┌─────────── hour          0–23\n│ │ ┌───────── day of month  1–31\n│ │ │ ┌─────── month         1–12 or JAN–DEC\n│ │ │ │ ┌───── day of week   0–6 (Sunday = 0) or SUN–SAT\n│ │ │ │ │\n*  *  *  *  *" },
          {
            table: {
              columns: ["Symbol", "Meaning", "Example"],
              rows: [
                ["*", "Every value", "* in hour = every hour"],
                [",", "A list", "1,15 in day = the 1st and the 15th"],
                ["-", "A range", "1-5 in weekday = Monday to Friday"],
                ["/", "A step", "*/10 in minute = every 10 minutes"],
                ["@daily, @hourly, @weekly, @monthly, @yearly", "Shortcuts", "@daily = 0 0 * * *"],
              ],
            },
          },
          "A classic trap: if you set both day-of-month and day-of-week, standard cron runs when either matches. 0 9 1 * 1 runs on the 1st of every month and on every Monday, not only on Mondays that fall on the 1st. The next-run list here uses the same OR rule, so you can see it happen.",
        ],
      },
      {
        h: "Quartz, Spring and AWS formats",
        body: [
          {
            table: {
              columns: ["Flavour", "Fields", "Works here?"],
              rows: [
                ["Unix crontab, Kubernetes CronJob, GitHub Actions", "5: min hour day month weekday", "Yes, with next runs"],
                ["Spring @Scheduled", "6: sec min hour day month weekday", "Description, yes; next runs, no"],
                ["Quartz", "6–7: sec min hour day month weekday [year], uses ?", "Description, yes; next runs, no"],
                ["AWS EventBridge cron(…)", "6: min hour day month weekday year", "Add a leading 0 for seconds first (see below)"],
              ],
            },
          },
          "AWS's six fields start with minutes, but six-field expressions are read here as seconds-first, the Spring/Quartz convention. To explain an AWS expression, put “0 ” in front so it becomes a seven-field Quartz expression: cron(0 12 * * ? *) becomes 0 0 12 * * ? *, which reads “At 12:00”. Remember that AWS schedules run in UTC unless you set a time zone.",
        ],
      },
      {
        h: "Time zones and next runs",
        body: [
          "Next runs are calculated in your device's time zone. Servers often run cron in UTC, so a job set to 0 9 * * * on a UTC server runs at 09:00 UTC, which may be 04:00 or 10:00 where you are. Compare the times with the Time Zone Converter, or check a timestamp with the Unix Timestamp Converter. To build an expression from dropdowns instead of decoding one, use the Cron Expression Generator.",
        ],
      },
    ],
    faq: [
      { q: "What is a cron expression?", a: "A string of five fields (minute, hour, day of month, month, day of week) that defines a repeating schedule for the cron scheduler on Unix and Linux. Kubernetes, GitHub Actions, cloud schedulers and many apps use the same format. For example, 0 3 * * * means “every day at 03:00”." },
      { q: "What does */5 mean in cron?", a: "“Every 5th value.” In the minute field, */5 runs at minutes 0, 5, 10 … 55, which is every five minutes. In the hour field, */5 runs at hours 0, 5, 10, 15 and 20." },
      { q: "How do I read a cron expression?", a: "Read the fields left to right: minute, hour, day of month, month, day of week. * means every, a-b a range, a,b a list, and */n every nth. Or paste it here to get the plain-English meaning and the next run times." },
      { q: "Does it support Quartz and Spring cron?", a: "The description does: six- and seven-field expressions with seconds, ? and an optional year are explained. Next-run times are calculated for standard five-field expressions only." },
      { q: "How do I explain an AWS cron expression?", a: "AWS uses six fields starting with minutes and ending with year. Add “0 ” in front to make it seconds-first: cron(0 12 * * ? *) becomes 0 0 12 * * ? *, which this tool reads correctly as “At 12:00”." },
      { q: "Why did my cron job run on the wrong day?", a: "If both day-of-month and day-of-week are set (not *), cron runs when either one matches. 0 0 13 * 5 runs on every 13th and on every Friday, not just on Friday the 13th. Use only one of the two fields, or check the date in your script." },
    ],
  },

  "hex-to-lab": {
    title: "HEX to Lab Color Converter (CIELAB)",
    description: "Convert a HEX colour to CIE L*a*b* instantly: #ff0000 is L 53.2, a 80.1, b 67.2. Paste any CSS colour, and see RGB, HSL, CMYK and OKLCH alongside.",
    intro: [
      "Lab, or CIELAB, describes colour the way people see it: L for lightness from 0 (black) to 100 (white), a for green to red, and b for blue to yellow. Designers use it to match colours across print and screen, adjust lightness without shifting hue, and measure how different two colours look. Printers, colour-measuring devices and quality-control software all speak Lab.",
      "Paste a HEX code, or any CSS colour (rgb(), hsl(), a name like teal), and get the Lab values instantly, with every other format alongside.",
    ],
    steps: [
      "Paste or type the colour: #7cffc4, rgb(124 255 196), or a name such as coral.",
      "Read the Lab value, shown as lab(L% a b).",
      "Copy it, or use any of the other formats listed below it.",
    ],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          {
            table: {
              columns: ["HEX", "Lab (L, a, b)", "What it shows"],
              rows: [
                ["#ffffff", "100, 0, 0", "White: full lightness, no colour"],
                ["#000000", "0, 0, 0", "Black"],
                ["#808080", "53.6, 0, 0", "Mid grey: a and b are 0 for any neutral grey"],
                ["#ff0000", "53.2, 80.1, 67.2", "Red: strongly positive a (red) and b (yellow)"],
                ["#0000ff", "32.3, 79.2, −107.9", "Blue: dark, with strongly negative b (blue)"],
                ["#7cffc4", "91.6, −49.5, 17.3", "Mint: very light, negative a (green)"],
              ],
            },
          },
          "The values use the D65 white point, the standard for sRGB screens, and match most online colour calculators. Photoshop and the CSS lab() function use D50, which gives slightly different numbers for the same colour (red is about 54.3, 80.8, 69.9 in D50). If you're entering values into Photoshop or writing CSS lab(), expect small differences.",
        ],
      },
      {
        h: "How to read Lab values",
        body: [
          {
            list: [
              "**L (lightness), 0–100:** how light the colour looks to the eye. Unlike HSL's lightness, equal steps in L look like equal steps. Pure yellow and pure blue both have 50% lightness in HSL, but L is about 97 for yellow and 32 for blue.",
              "**a, roughly −128 to +127:** negative is green, positive is red or magenta.",
              "**b, roughly −128 to +127:** negative is blue, positive is yellow.",
              "**Neutral greys** have a = 0 and b = 0, so Lab is handy for checking whether a “grey” has a colour cast.",
            ],
          },
        ],
      },
      {
        h: "Why use Lab?",
        body: [
          {
            list: [
              "**Colour difference (ΔE):** the distance between two Lab values estimates how different they look. A ΔE under about 1 is invisible to most people, and 2–3 is noticeable side by side. Print and manufacturing specs often require a ΔE under 2.",
              "**Print matching:** spectrophotometers report Lab, and Pantone publishes Lab values for its colours. Converting your brand HEX to Lab gives the print shop a device-independent target.",
              "**Even palettes:** stepping L in equal increments gives tints and shades that look evenly spaced.",
              "**Modern CSS:** browsers support lab() and the newer oklch(). For web palettes, OKLCH is usually nicer to work with. Use HEX to OKLCH for that.",
            ],
          },
          "For every format at once, use the Color Converter. To check text readability, which is based on luminance rather than Lab, use the Color Contrast Checker. To explore and tweak a colour visually, use Color Studio.",
        ],
      },
      {
        h: "Converting Lab back to HEX",
        body: [
          "Paste a CSS lab() value, such as lab(53.2% 80.1 67.2), into the Color Converter to get the HEX code back. Note that Lab can describe colours that sRGB screens can't display, such as some very saturated cyans and greens. Those are clipped to the nearest displayable colour when converted to HEX.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert HEX to Lab?", a: "Paste the HEX code into this tool and it shows the CIE L*a*b* values instantly. Behind the scenes, the HEX becomes sRGB, is linearised into XYZ, and is then converted to Lab using the D65 white point." },
      { q: "What is the Lab value of red (#FF0000)?", a: "With the D65 white point it's about L 53.2, a 80.1, b 67.2. With D50, the white point Photoshop and CSS lab() use, it's about L 54.3, a 80.8, b 69.9." },
      { q: "What do L, a and b mean?", a: "L is perceived lightness from 0 (black) to 100 (white). a runs from green (negative) to red (positive). b runs from blue (negative) to yellow (positive). A neutral grey has a and b both at 0." },
      { q: "Why are my Lab values different from Photoshop's?", a: "Photoshop uses the D50 white point, while this tool, like most web calculators, uses D65. The same colour gets slightly different Lab numbers under each. Rounding and colour profiles can add small differences too." },
      { q: "What is CIELAB used for?", a: "Measuring and matching colour: print and packaging quality control, paint and textile matching, and colour-difference (ΔE) calculations. It's also used in image editing to change lightness without changing hue." },
      { q: "Is Lab the same as LCH or OKLCH?", a: "LCH is Lab in polar form: lightness, chroma (colourfulness) and hue angle. OKLab and OKLCH are a newer, more perceptually even version, popular in CSS. All describe the same idea in different coordinates." },
    ],
  },

  "glassmorphism-generator": {
    title: "Glassmorphism CSS Generator (Frosted Glass)",
    description: "Generate glassmorphism CSS for frosted-glass panels: translucent tint, backdrop blur, border and radius, with the Safari -webkit- prefix and a Tailwind version.",
    intro: [
      "Glassmorphism is the frosted-glass look of macOS, iOS and Windows 11: a translucent panel that blurs whatever sits behind it, with a faint light border so it reads as a sheet of glass. It works well for cards, nav bars, modals and hero overlays on top of colourful or photographic backgrounds.",
      "Set the tint colour, fill opacity, blur, border opacity and corner radius, and copy a complete .glass rule. It includes the -webkit-backdrop-filter line Safari needs, a slight saturation boost so colours behind the glass stay vivid, and a soft shadow for depth.",
    ],
    steps: [
      "Pick a tint colour: white for light glass, or a dark or brand colour for tinted glass.",
      "Set Fill opacity (18% by default). Lower is clearer; higher is more frosted and more readable.",
      "Set Blur (14 px by default) and Border opacity (30%).",
      "Set the Radius, copy the CSS, and put class=\"glass\" on your element.",
    ],
    sections: [
      {
        h: "Default output (real)",
        body: [
          { code: ".glass {\n  background: rgba(255, 255, 255, 0.18);\n  backdrop-filter: blur(14px) saturate(160%);\n  -webkit-backdrop-filter: blur(14px) saturate(160%);\n  border: 1px solid rgba(255, 255, 255, 0.3);\n  border-radius: 16px;\n  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);\n}" },
          {
            table: {
              columns: ["Property", "What it does"],
              rows: [
                ["background: rgba(…, 0.18)", "The translucent tint. Without some transparency there's no glass effect"],
                ["backdrop-filter: blur()", "Blurs what's behind the element. This is the frosted part"],
                ["saturate(160%)", "Boosts the blurred colours so they don't look washed out"],
                ["-webkit-backdrop-filter", "Required for Safari on macOS and iOS"],
                ["border: 1px rgba(…)", "The thin light edge that makes the panel read as glass"],
                ["box-shadow", "Lifts the panel off the background"],
              ],
            },
          },
        ],
      },
      {
        h: "Making it look good",
        body: [
          {
            list: [
              "**It needs something behind it.** Glass over a flat white page is invisible. Use a photo, a gradient (try the CSS Gradient Generator) or blurred colour blobs.",
              "**Readability first.** Text on glass over a busy photo can fail contrast checks. Raise the fill opacity to 30–50%, or use dark glass with white text, and test with a contrast checker.",
              "**Subtle borders.** A 1 px border at 20–40% opacity looks like a glass edge; a thicker one looks like a frame.",
              "**Don't overdo it.** One or two glass layers per screen. Stacked blur layers are heavy for low-end phones to render.",
              "**Provide a fallback** for browsers without backdrop-filter support (rare now) using @supports.",
            ],
          },
          { code: "@supports not (backdrop-filter: blur(1px)) {\n  .glass { background: rgba(255, 255, 255, 0.85); }\n}" },
        ],
      },
      {
        h: "Tailwind, Figma, Canva and Photoshop",
        body: [
          "**Tailwind CSS:** the same effect with utility classes:",
          { code: "<div class=\"bg-white/20 backdrop-blur-md backdrop-saturate-150\n            border border-white/30 rounded-2xl shadow-xl\">\n  …\n</div>" },
          {
            table: {
              columns: ["Tool", "How to make glass"],
              rows: [
                ["Figma", "Shape with a white fill at 10–25% → Effects → Background blur (20–40) → a 1 px white stroke at 30–50% opacity"],
                ["Canva", "There's no live background blur. Duplicate the background image, blur the copy, crop it to the card's shape, and add a white box at about 20% transparency on top"],
                ["Photoshop", "Copy the background area under the card, apply Filter → Blur → Gaussian Blur, clip it to a rounded rectangle, then add a white fill layer at 15–25% and a thin white stroke"],
                ["Illustrator", "Use a rasterised blurred copy of the background inside a clipping mask, plus a translucent white shape with a light stroke"],
              ],
            },
          },
          "For softer, layered shadows to go with the glass, use the Box Shadow Generator.",
        ],
      },
    ],
    faq: [
      { q: "How do I create glassmorphism in CSS?", a: "Give the element a semi-transparent background, such as rgba(255,255,255,0.18), then backdrop-filter: blur(14px) and the -webkit- prefixed version, a 1 px translucent border, and a border-radius. Put it over a colourful background. This generator writes the full rule for you." },
      { q: "Why isn't backdrop-filter working?", a: "The usual causes: the background is fully opaque, so add transparency; there's nothing interesting behind the element; Safari needs the -webkit-backdrop-filter line, which is included here; or a parent has overflow or transform settings that create a new stacking context. Check the background first." },
      { q: "How do I do glassmorphism in Tailwind?", a: "Combine bg-white/20 (translucent fill), backdrop-blur-md (blur), border border-white/30 (light edge), rounded-2xl and shadow-xl. Add backdrop-saturate-150 for richer colours behind the glass." },
      { q: "How do I make glassmorphism in Figma?", a: "Draw a shape with a white fill at 10–25% opacity, add Effects → Background blur, about 20–40, and give it a 1 px white stroke at about 40%. Place it over a colourful image or gradient." },
      { q: "Is glassmorphism bad for accessibility?", a: "It can be. Text over a changing, blurred background may not have enough contrast. Use a higher fill opacity, or dark glass with light text, keep important text large, and check contrast against the busiest part of the background." },
      { q: "Does glassmorphism hurt performance?", a: "backdrop-filter costs more to render than a plain background, especially for large or many overlapping elements on low-end phones. One or two glass panels are fine. Avoid animating them or stacking many blurred layers." },
    ],
  },

  "pdf-n-up": {
    title: "N-up PDF: Multiple Pages per Sheet",
    description: "Put 2, 4, 6 or 9 PDF pages on each A4 or Letter sheet to save paper for handouts, notes and proofs. Text stays sharp vector. Free and private, in your browser.",
    intro: [
      "Printing lecture slides, a long report or a set of proofs one page per sheet wastes paper. N-up layout puts several pages on each sheet: 2-up for readable side-by-side pages, 4-up for slide handouts, and 6- or 9-up for an overview of a whole document.",
      "Choose your PDF, pick 2, 4, 6 or 9 pages per sheet and A4 or US Letter, and download a new PDF with the pages arranged in a grid. The original pages are placed as vector content, not screenshots, so text stays sharp at any zoom and prints crisply. Nothing is uploaded.",
    ],
    steps: [
      "Choose the PDF.",
      "Pick the pages per sheet: 2, 4, 6 or 9.",
      "Pick the sheet size, A4 or US Letter.",
      "Download the file, named like report-4-up.pdf. The stats show how many sheets it has.",
    ],
    sections: [
      {
        h: "Layouts",
        body: [
          {
            table: {
              columns: ["Pages per sheet", "Grid", "Sheet", "Good for"],
              rows: [
                ["2", "2 across × 1 down", "Landscape", "Reading documents side by side, like an open book"],
                ["4", "2 × 2", "Portrait", "Slide handouts, notes"],
                ["6", "3 across × 2 down", "Landscape", "Wide slides (16:9) handouts"],
                ["9", "3 × 3", "Portrait", "Overview or proof of a long document"],
              ],
            },
          },
          "Pages go left to right, then top to bottom. Each one is scaled to fit its cell with a small margin, keeping its proportions, and centred. Portrait and landscape pages can be mixed. A 30-page document becomes 15 sheets at 2-up, 8 at 4-up and 4 at 9-up. The last sheet may be partly empty.",
        ],
      },
      {
        h: "How readable will it be?",
        body: [
          "Each page shrinks by the scale needed to fit its cell. At 2-up on A4, a portrait A4 page prints at about 70% of its size, which is comfortable to read; this is the same as two A5 pages. At 4-up it's about 50%, which is fine for slides but small for body text. At 9-up it's about 33%, which shows layout and images but not readable text. For text documents, 2-up is the most you'd want to read; use higher counts for slides and overviews.",
        ],
      },
      {
        h: "Saving paper even more",
        body: [
          {
            list: [
              "**Print double-sided:** 4-up and double-sided puts 8 pages on one sheet of paper.",
              "**Remove pages you don't need first** with Delete PDF Pages, such as blank pages, title slides or appendices.",
              "**Change the order** with Reorder PDF Pages before you lay them out.",
              "**Combine several files** into one with Merge PDF, then lay them out together.",
            ],
          },
          "To change the page size without combining pages, for example A4 to Letter, use Change PDF Page Size.",
        ],
      },
      {
        h: "Or use your print dialog",
        body: [
          "Most print dialogs can do N-up for paper output. In Adobe Reader, choose Print → Multiple → Pages per sheet. On a Mac, use Print → Layout → Pages per Sheet. In Chrome's print preview, use More settings → Pages per sheet. Use this tool when you need the N-up layout saved as a PDF to share, upload to a print shop, or print later from any device.",
        ],
      },
    ],
    faq: [
      { q: "How do I put multiple PDF pages on one page?", a: "Choose the PDF here, pick 2, 4, 6 or 9 pages per sheet and the paper size, and download the new PDF. The pages are arranged in a grid on each sheet, as sharp vector content, ready to print or share." },
      { q: "How do I print 2 pages per sheet?", a: "Make a 2-up PDF here. It uses landscape sheets with two pages side by side. Or use your print dialog: in Adobe Reader, Print → Multiple → 2 pages per sheet; on a Mac, Print → Layout → Pages per Sheet: 2." },
      { q: "Will the text be blurry?", a: "No. The pages are embedded as vector content, the same text and drawings scaled down, not converted to images. Zoom in on screen and the text stays sharp. Small text may just be too small to read comfortably at 6- or 9-up." },
      { q: "What does N-up mean?", a: "A printing term for placing N pages on one sheet: 2-up, 4-up and so on. Print shops also use it for imposition, arranging pages so that they come out in the right order once the sheet is printed, folded and cut." },
      { q: "Can I make a booklet with this?", a: "Not directly. A booklet needs the pages reordered (for example 8-1, 2-7 …) so they read correctly when folded. This tool keeps the original order. For simple handouts and side-by-side reading, 2-up as it is works well." },
      { q: "Is my PDF uploaded?", a: "No. The PDF is read and the new layout is built in your browser. Nothing is sent to a server, so confidential documents stay on your device." },
    ],
  },

  "avif-compressor": {
    title: "AVIF Compressor: Make Images Much Smaller",
    description: "Compress JPG, PNG, WebP or HEIC into small AVIF files, often half the size of JPEG at similar quality. Adjust the quality and batch-convert. In-browser.",
    intro: [
      "AVIF is the most efficient image format browsers support. At the same visual quality, an AVIF is typically much smaller than a JPEG and noticeably smaller than a WebP, which means faster pages, better Core Web Vitals and less bandwidth. Chrome, Edge, Firefox and Safari 16+ all display it.",
      "Drop in images in any format and get AVIF files at the quality you choose (55% by default, a good balance for photos). The browser's built-in AVIF encoder is used where there is one; otherwise a WebAssembly build of the libavif encoder runs locally. Your images are never uploaded.",
    ],
    steps: [
      "Drop images: JPG, PNG, WebP, HEIC, GIF, TIFF, BMP or SVG.",
      "Set Quality. 50–60% is great for photos; use 70–80% for images with text or fine detail.",
      "Compress. The stats show how much space was saved.",
      "Download the .avif files, named like photo-min.avif.",
    ],
    sections: [
      {
        h: "Choosing a quality",
        body: [
          {
            table: {
              columns: ["Quality", "Use it for"],
              rows: [
                ["35–45%", "Thumbnails, backgrounds, hero images where tiny file size matters most"],
                ["50–60% (default 55%)", "Most photos on websites. Usually indistinguishable from the original at normal size"],
                ["65–80%", "Product photos, screenshots, images with text, graphics with sharp edges"],
                ["85%+", "Archival or near-lossless needs. Files grow quickly and the savings shrink"],
              ],
            },
          },
          "AVIF quality numbers aren't the same as JPEG's: 55% AVIF often looks like 80–85% JPEG. Compare the result with the original at 100% zoom before you swap them on a live site. Encoding AVIF is slower than JPEG or WebP, so large batches take a little while, especially on phones.",
        ],
      },
      {
        h: "AVIF vs WebP vs JPEG",
        body: [
          {
            table: {
              columns: ["", "AVIF", "WebP", "JPEG"],
              rows: [
                ["File size at similar quality", "Smallest", "~25–35% smaller than JPEG", "Baseline"],
                ["Transparency", "Yes", "Yes", "No"],
                ["HDR / wide colour", "Yes (10/12-bit)", "No", "No"],
                ["Browser support", "All current major browsers (Safari 16+)", "All current", "Universal"],
                ["Encoding speed", "Slow", "Fast", "Fastest"],
                ["Opens in older apps", "Sometimes not (older Windows Photos, some editors)", "Mostly", "Everywhere"],
              ],
            },
          },
          "For websites, serve AVIF with a fallback. The <picture> element lets each browser pick the best format it supports:",
          { code: "<picture>\n  <source srcset=\"photo.avif\" type=\"image/avif\">\n  <source srcset=\"photo.webp\" type=\"image/webp\">\n  <img src=\"photo.jpg\" alt=\"…\" width=\"1200\" height=\"800\">\n</picture>" },
          "Make the WebP fallback with the WebP Compressor and the JPEG with the JPG Compressor. To keep the same format and just shrink it, use the Image Compressor.",
        ],
      },
      {
        h: "Good to know",
        body: [
          {
            list: [
              "**Metadata is removed.** EXIF data, including GPS location, isn't copied into the AVIF, which is good for privacy and size.",
              "**Transparency is kept** for PNG and WebP sources.",
              "**It isn't always smaller.** An already heavily compressed JPEG can sometimes come out bigger as AVIF. Check the saved figure, and keep whichever file is smaller.",
              "**Animated GIFs** become a still AVIF of the first frame.",
            ],
          },
          "For straight format conversion with format-specific defaults, use JPG to AVIF, PNG to AVIF or WebP to AVIF. To go back, for apps that can't open AVIF, use AVIF to JPG or AVIF to PNG.",
        ],
      },
    ],
    faq: [
      { q: "How do I compress an image to AVIF?", a: "Drop the image into this tool, choose a quality (55% is a good default for photos) and download the .avif file. JPG, PNG, WebP, HEIC and more are accepted, and everything is encoded in your browser." },
      { q: "Is AVIF better than WebP?", a: "For file size, usually yes: AVIF is often 20–30% smaller than WebP at similar quality, and it supports HDR. WebP encodes faster and works in a few more apps. Many sites serve AVIF with a WebP or JPEG fallback using <picture>." },
      { q: "What quality should I use for AVIF?", a: "50–60% for photos, 65–80% for screenshots, text and sharp graphics. AVIF holds up well at low settings, so 55% AVIF often looks as good as 80%+ JPEG. Check at full size before publishing." },
      { q: "Do all browsers support AVIF?", a: "All current major browsers do: Chrome and Edge, Firefox, Opera, and Safari 16 or later (macOS Ventura, iOS 16). Very old browsers don't, which is why a JPEG or WebP fallback in <picture> is still recommended." },
      { q: "Why is AVIF compression slow?", a: "AVIF uses the AV1 video codec's intra-frame coding, which searches harder for savings than JPEG or WebP. That makes it slower to encode, but files are smaller and decode quickly. Large photos can take a few seconds each." },
      { q: "Are my images uploaded?", a: "No. Encoding happens on your device, using the browser's own AVIF encoder or a local WebAssembly encoder. No image leaves your computer." },
    ],
  },

  "fuel-efficiency-converter": {
    title: "Fuel Efficiency Converter: MPG to L/100 km",
    description: "Convert fuel economy between US MPG, UK MPG, L/100 km and km/L. 30 US mpg = 7.84 L/100 km. Exact formulas, and why higher MPG but lower L/100 km is better.",
    intro: [
      "Car reviews, window stickers and dashboards use different fuel economy units depending on the country. The US uses miles per US gallon. The UK uses miles per imperial gallon, which is bigger. Europe, Canada and Australia use litres per 100 km, and India and much of Asia use km per litre. Comparing a US review with a European spec sheet means converting.",
      "Enter a value, pick From and To, and get the conversion plus the same figure in every other unit. It uses exact unit definitions: 1 mile = 1.609344 km, 1 US gallon = 3.785411784 L, 1 UK gallon = 4.54609 L. For distance or volume on their own, use Miles to Kilometers or Gallons to Liters.",
    ],
    steps: [
      "Enter the fuel economy, such as 30.",
      "Choose From, such as MPG (US), and To, such as L/100 km.",
      "Read the result and the table showing every other unit.",
    ],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          {
            table: {
              columns: ["Convert", "Result"],
              rows: [
                ["30 mpg (US) → L/100 km", "7.84 L/100 km"],
                ["30 mpg (UK) → L/100 km", "9.42 L/100 km"],
                ["6 L/100 km → mpg (US)", "39.2 mpg"],
                ["6 L/100 km → mpg (UK)", "47.08 mpg"],
                ["15 km/L → L/100 km", "6.67 L/100 km"],
                ["40 mpg (US) → km/L", "17.01 km/L"],
                ["5 L/100 km → km/L", "20 km/L"],
              ],
            },
          },
          "The same car is 39.2 mpg in the US and 47.1 mpg in the UK, because the UK gallon is about 20% bigger. Check which gallon a review uses before comparing.",
        ],
      },
      {
        h: "The formulas",
        body: [
          { code: "L/100 km = 235.215 ÷ mpg (US)\nL/100 km = 282.481 ÷ mpg (UK)\nkm/L     = mpg (US) × 0.425144\nkm/L     = 100 ÷ (L/100 km)\nmpg (UK) = mpg (US) × 1.20095" },
          "MPG and km/L measure distance per fuel, so higher is better. L/100 km measures fuel per distance, so lower is better. Because one is the inverse of the other, converting between them isn't a simple multiplication, and equal steps in MPG aren't equal savings.",
        ],
      },
      {
        h: "The MPG illusion",
        body: [
          "Going from 10 to 20 mpg saves far more fuel than going from 30 to 50 mpg. Over 100 miles:",
          {
            table: {
              columns: ["Upgrade", "Fuel per 100 miles", "Saved"],
              rows: [
                ["10 → 20 mpg", "10 gal → 5 gal", "5 gallons"],
                ["20 → 30 mpg", "5 gal → 3.33 gal", "1.67 gallons"],
                ["30 → 50 mpg", "3.33 gal → 2 gal", "1.33 gallons"],
              ],
            },
          },
          "L/100 km shows savings directly, which is one reason most of the world uses it. When comparing cars, convert to L/100 km or gallons per 100 miles to see the real difference in fuel and cost. To turn that into money, use the Fuel Cost Calculator.",
        ],
      },
      {
        h: "Typical figures",
        body: [
          {
            list: [
              "Full-size pickup or large SUV: 15–22 mpg (US), about 11–16 L/100 km.",
              "Mid-size petrol car: 28–35 mpg (US), about 6.7–8.4 L/100 km.",
              "Hybrid: 45–55 mpg (US), about 4.3–5.2 L/100 km.",
              "Small car or scooter common in India: 18–25 km/L for cars, 40–60 km/L for 125 cc scooters.",
            ],
          },
          "Real-world figures are usually 10–25% worse than official ratings, because of speed, air conditioning, cold weather, short trips and tyre pressure. Smooth driving, steady speeds of about 50–60 mph (80–100 km/h), correct tyre pressure and less weight make the biggest difference.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert MPG to L/100 km?", a: "Divide 235.215 by the US MPG figure: 30 mpg → 7.84 L/100 km. For UK MPG, divide 282.481 by it: 30 UK mpg → 9.42 L/100 km. Or enter the value here." },
      { q: "How do I convert L/100 km to MPG?", a: "Divide 235.215 by L/100 km for US MPG: 6 L/100 km → 39.2 mpg. For UK MPG, divide 282.481 by it: 6 L/100 km → 47.1 UK mpg." },
      { q: "Why are UK MPG figures higher than US MPG?", a: "A UK (imperial) gallon is 4.546 L, while a US gallon is 3.785 L, about 20% smaller. The same car goes further on a UK gallon, so its UK MPG is about 1.2 times its US MPG." },
      { q: "Is a higher or lower L/100 km better?", a: "Lower. L/100 km is how many litres it takes to drive 100 km, so 5 L/100 km is twice as efficient as 10. For MPG and km/L, higher is better." },
      { q: "How do I convert km/L to L/100 km?", a: "Divide 100 by km/L: 15 km/L → 6.67 L/100 km, and 20 km/L → 5 L/100 km. The same formula works the other way: 100 ÷ L/100 km = km/L." },
      { q: "How do I calculate my car's actual fuel efficiency?", a: "Fill the tank and reset the trip meter. At the next fill-up, note the distance and how much fuel it took. Then L/100 km = litres ÷ km × 100, or MPG = miles ÷ gallons. Average over several tanks for a reliable figure." },
    ],
  },
};
