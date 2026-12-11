import type { Guide } from "./types";

/** Batch 34 (gradient and weekday examples are real outputs). */
export const TOP_GUIDES_34: Record<string, Guide> = {
  "code-to-image": {
    title: "Code to Image: Beautiful Code Screenshots, Free",
    description: "Turn code into a crisp image: syntax highlighting for 28 languages, 8 themes, window frames, line highlights, up to 4x export. A free Carbon alternative.",
    intro: [
      "Paste code and get a sharp, shareable image for posts, slides, docs and tutorials. The language is detected automatically (28 languages via Prism), the code is set in IBM Plex Mono, and the image is drawn on a canvas, so exports are pixel-sharp at 1x to 4x.",
      "Pick one of 8 original themes, a macOS or Windows window with a file name, a gradient, solid or transparent background, line numbers starting at any number, and highlighted lines (like 2, 4-6) to point at what matters. Export PNG, JPG or WebP, or copy straight to the clipboard. Your code isn't uploaded.",
    ],
    steps: [
      "Paste your code; the language is detected.",
      "Pick a theme, window style and background.",
      "Highlight lines (for example 2, 4-6) if you want to draw attention.",
      "Export a 2x PNG for social posts, or copy to the clipboard.",
    ],
    sections: [
      {
        h: "Settings that look good",
        body: [
          {
            table: {
              columns: ["Where it's going", "Settings"],
              rows: [
                ["X / LinkedIn post", "2x PNG, gradient background, under ~25 lines"],
                ["Slides", "Large padding, transparent background on dark slides"],
                ["Docs and blog posts", "Window frame with file name, line numbers on"],
                ["Dark-mode sites", "Transparent PNG so it blends with the page"],
              ],
            },
          },
          "Very long lines aren't wrapped; break them in the editor so the image doesn't get too wide. Format the code first with the JSON Formatter or HTML Formatter for tidy indentation.",
        ],
      },
      {
        h: "Accessibility",
        body: [
          "An image of code can't be copied or read by screen readers. When posting, include the code as text too (a gist or the post's alt text), so people can use it. For screenshots of apps with arrows and annotations, use the Screenshot Studio.",
        ],
      },
    ],
    faq: [
      { q: "Is this like Carbon or ray.so?", a: "Yes: it makes similar code images, with no account, and the code never leaves your browser." },
      { q: "Which languages are supported?", a: "28 common languages including JavaScript, TypeScript, Python, Java, C, C++, C#, Go, Rust, PHP, Ruby, SQL, HTML, CSS, JSON, YAML, Bash and Markdown, detected automatically." },
      { q: "Can I export a transparent background?", a: "Yes, choose transparent and export PNG or WebP." },
      { q: "What resolution should I use?", a: "2x for social media and most screens; 3–4x for print or very large displays." },
      { q: "Is my code uploaded?", a: "No, the image is drawn in your browser." },
    ],
  },

  "css-gradient-generator": {
    title: "CSS Gradient Generator: Linear, Radial, Conic",
    description: "Make CSS linear, radial and conic gradients from any colours, with an angle and optional OKLCH interpolation for vivid midpoints. CSS with a fallback.",
    intro: [
      "Enter two or more colours, pick linear, radial or conic and set the angle, and copy ready-to-use CSS with evenly spaced stops and a solid fallback colour first. Choose OKLCH interpolation to keep the middle of the gradient vivid instead of greyish.",
      "#7cffc4 to #0b6e4f at 135° gives background: linear-gradient(135deg, #7cffc4 0%, #0b6e4f 100%), with background: #7cffc4 as the fallback.",
    ],
    steps: ["Type colours separated by commas.", "Choose type, angle and interpolation (sRGB or OKLCH).", "Copy the CSS."],
    sections: [
      {
        h: "Example output",
        body: [
          { code: "background: #ff3b30;\nbackground: linear-gradient(90deg in oklch, #ff3b30 0%, #0a84ff 100%);" },
          "The \"in oklch\" part tells the browser to blend in the OKLCH colour space, supported by all current browsers. Older browsers ignore that line and use the solid fallback above it.",
        ],
      },
      {
        h: "Gradient types",
        body: [
          {
            table: {
              columns: ["Type", "Looks like", "Use for"],
              rows: [
                ["Linear", "Bands along a line at the chosen angle", "Hero backgrounds, buttons, overlays"],
                ["Radial", "Circles spreading from the centre", "Spotlights, vignettes"],
                ["Conic", "Colours sweeping around a point", "Pie-style charts, colour wheels"],
              ],
            },
          },
          "Angles: 0deg points up, 90deg right, 180deg down. Find good colour pairs with the Color Palette Generator, preview a single blend in the Color Mixer, or add depth with the Box Shadow Generator.",
        ],
      },
    ],
    faq: [
      { q: "How do I make a gradient in CSS?", a: "Use background: linear-gradient(angle, colour1, colour2). Generate the exact line here and paste it." },
      { q: "Why does my gradient look grey in the middle?", a: "sRGB blending dulls the midpoint between distant hues. Switch to OKLCH interpolation." },
      { q: "Can I use more than two colours?", a: "Yes, list as many as you like; stops are spaced evenly." },
      { q: "How do I put a gradient on text?", a: "Apply the gradient as background, then add background-clip: text and color: transparent." },
      { q: "Does it work in all browsers?", a: "Linear, radial and conic gradients do. OKLCH interpolation needs a current browser; the fallback covers the rest." },
    ],
  },

  "day-of-the-week-calculator": {
    title: "Day of the Week Calculator: What Day Was It?",
    description: "Find the day of the week for any date, past or future, plus how far it is from today and whether it's a leap year. 20 July 1969 was a Sunday.",
    intro: [
      "Pick any date and see which day of the week it falls on, how many days ago or ahead it is from today, and whether that year is a leap year. 20 July 1969 (the Moon landing) was a Sunday; 1 January 2000 was a Saturday; 25 December 2026 is a Friday.",
      "It works for any date in the Gregorian calendar, including dates far in the past or future.",
    ],
    steps: ["Pick or type a date.", "Read the day of the week, distance from today and leap-year status."],
    sections: [
      {
        h: "What people look up",
        body: [
          {
            list: [
              "The day you were born, and the weekday of your birthday this year.",
              "Which day a holiday, deadline or event falls on.",
              "Historical dates for research and trivia.",
              "Checking dates on old documents.",
            ],
          },
          "To count days between two dates, use the Date Difference Calculator; for your exact age, the Age Calculator; for the ISO week number, the Week Number Calculator.",
        ],
      },
      {
        h: "Working it out in your head (Doomsday rule)",
        body: [
          "Some dates fall on the same weekday every year: 4/4, 6/6, 8/8, 10/10, 12/12, 5/9, 9/5, 7/11, 11/7 and the last day of February. In 2026 they're all Saturdays, so 25 December 2026 (12/12 + 13 days) is a Friday. Find the year's \"doomsday\" and count from the nearest one.",
        ],
      },
    ],
    faq: [
      { q: "What day of the week was I born?", a: "Enter your birth date here." },
      { q: "Does it work for dates before 1900?", a: "Yes, using the Gregorian calendar extended backwards. Countries switched from the Julian calendar at different times (Britain in 1752), so historical records may differ." },
      { q: "How do I find the day of the week in Excel?", a: "=TEXT(A1, \"dddd\") shows the name; =WEEKDAY(A1) gives a number." },
      { q: "What day will Christmas be this year?", a: "Enter 25 December of the year." },
      { q: "How is the leap year determined?", a: "Divisible by 4, except century years not divisible by 400 (2000 was a leap year, 1900 wasn't)." },
    ],
  },

  "image-metadata-viewer": {
    title: "EXIF Viewer: See Photo Metadata and GPS Location",
    description: "Read the hidden EXIF, GPS, camera, IPTC and XMP metadata in a photo: date taken, camera and lens, settings and location. Warns you if GPS is present. Private.",
    intro: [
      "Drop a photo and see everything stored inside it: dimensions and file size, date and time taken, camera and lens model, exposure settings (aperture, shutter speed, ISO, focal length), software used, IPTC captions and copyright, XMP data, and GPS coordinates if present.",
      "If the photo contains its location, you get a clear warning: anyone you send the original file to can see where it was taken. The photo is read in your browser and never uploaded.",
    ],
    steps: ["Drop a photo (JPG, HEIC, PNG, WebP, TIFF and more).", "Read the metadata table.", "If GPS is shown and you're sharing, remove it first."],
    sections: [
      {
        h: "What metadata can reveal",
        body: [
          {
            table: {
              columns: ["Field", "What it tells you"],
              rows: [
                ["GPS latitude / longitude", "Exactly where the photo was taken, often your home"],
                ["DateTimeOriginal", "When it was taken"],
                ["Make / Model / LensModel", "The phone or camera and lens"],
                ["FNumber, ExposureTime, ISO", "Camera settings, useful for learning photography"],
                ["Software", "Apps that edited it"],
                ["Artist / Copyright (IPTC)", "Who owns the image"],
              ],
            },
          },
        ],
      },
      {
        h: "Protecting your privacy",
        body: [
          "Many social networks strip GPS when you post, but email, messaging apps sending \"original quality\", cloud links and forums often keep it. Remove EXIF Metadata strips it in one step; the Photo Editor and most converters here also drop metadata when they re-save an image.",
        ],
      },
    ],
    faq: [
      { q: "How do I see where a photo was taken?", a: "Drop it here. If it has GPS data, the coordinates are shown and flagged." },
      { q: "Why is there no metadata?", a: "It was removed by an app or website, or the image was a screenshot or export that never had any." },
      { q: "Does WhatsApp remove EXIF?", a: "Images sent normally are re-compressed and usually stripped; documents and some \"HD\" sends keep the original file. Check with this tool." },
      { q: "Can I edit EXIF here?", a: "No, it's read-only. Use Remove EXIF Metadata to strip it." },
      { q: "Is my photo uploaded?", a: "No, metadata is read in your browser." },
    ],
  },

  "csv-viewer": {
    title: "CSV Viewer: Open CSV Files as a Table Online",
    description: "Open a CSV or TSV file as a readable table in your browser, with row and column counts. Auto-detects the delimiter; shows up to 5,000 rows. No Excel needed.",
    intro: [
      "Open a .csv, .tsv or .txt file, or paste CSV text, and see it as a clean, scrollable table with the number of rows and columns. The delimiter (comma, semicolon, tab, pipe) is detected automatically, and quoted fields with commas or line breaks inside are handled correctly.",
      "It's the quick way to look inside an export without Excel, and it's private: the file is read in your browser. The table shows the first 5,000 rows.",
    ],
    steps: ["Open the file or paste the CSV.", "Check the detected delimiter, or set it.", "Scroll the table; the row and column counts are above it."],
    sections: [
      {
        h: "Why CSVs look wrong in Excel",
        body: [
          {
            list: [
              "Everything in one column: the delimiter doesn't match your system's list separator (common with semicolon files in Europe).",
              "Leading zeros disappear: Excel turns 00123 into 123. Import via Data → From Text/CSV and set the column to Text.",
              "Accents garbled: the file is UTF-8 without a BOM. The viewer here reads UTF-8 correctly.",
              "Long numbers in E notation: Excel converts big IDs to 1.23E+15.",
            ],
          },
        ],
      },
      {
        h: "Next steps",
        body: [
          "Fix delimiters and quoting with the CSV Formatter; check the structure with the CSV Validator; convert with CSV to Excel or CSV to JSON. Big file? Split it with the CSV Splitter.",
        ],
      },
    ],
    faq: [
      { q: "How do I open a CSV file without Excel?", a: "Open it here: it's shown as a table in your browser. Google Sheets and Numbers also open CSVs." },
      { q: "How many rows can it show?", a: "The table shows the first 5,000 rows; the row count covers the whole file." },
      { q: "Does it handle semicolon CSVs?", a: "Yes, the delimiter is detected automatically, or you can set it." },
      { q: "Can I edit the data?", a: "It's a viewer. Edit in a spreadsheet, or clean it with the CSV Formatter and CSV Cleaner." },
      { q: "Is my file uploaded?", a: "No." },
    ],
  },

  "pressure-converter": {
    title: "Pressure Converter: bar, psi, kPa, atm, mmHg",
    description: "Convert pressure between pascals, kPa, MPa, bar, millibar, atmospheres, psi, mmHg, inHg and torr, and see every unit at once. Tyres, weather, blood pressure.",
    intro: [
      "Enter a pressure, pick its unit and the unit you want, and see the result plus the same pressure in every other unit: Pa, kPa, MPa, bar, mbar, atm, psi, mmHg, inHg and torr. 1 bar is 14.504 psi, 100 kPa and 0.987 atm.",
    ],
    steps: ["Enter the pressure.", "Choose the units to convert from and to.", "Read the result and the full list."],
    sections: [
      {
        h: "Where each unit is used",
        body: [
          {
            table: {
              columns: ["Unit", "Used for", "Equals"],
              rows: [
                ["psi", "US tyres, compressors", "6.895 kPa"],
                ["bar", "European tyres, scuba, espresso machines", "100 kPa = 14.504 psi"],
                ["kPa", "Tyres in Canada and Australia, engineering", "1,000 Pa"],
                ["atm", "Chemistry, standard conditions", "101.325 kPa"],
                ["mbar / hPa", "Weather maps", "1 mbar = 1 hPa = 100 Pa"],
                ["mmHg", "Blood pressure", "133.32 Pa"],
                ["inHg", "US weather and aviation altimeters", "3.386 kPa"],
              ],
            },
          },
          "Standard sea-level air pressure is 1013.25 mbar = 29.92 inHg = 760 mmHg. For tyre pressure specifically, PSI to Bar and Bar to PSI have charts.",
        ],
      },
    ],
    faq: [
      { q: "How many psi is 1 bar?", a: "14.504 psi." },
      { q: "How do I convert kPa to psi?", a: "Divide by 6.895: 220 kPa ≈ 31.9 psi." },
      { q: "What is 120 mmHg in kPa?", a: "About 16.0 kPa." },
      { q: "Is mbar the same as hPa?", a: "Yes: 1 millibar = 1 hectopascal." },
      { q: "What's the difference between gauge and absolute pressure?", a: "Gauge pressure (psig) is measured above atmospheric pressure, as tyre gauges show; absolute (psia) includes the atmosphere." },
    ],
  },
};
