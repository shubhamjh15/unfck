import type { Guide } from "./types";

/** Batch 52 (extractor and punctuation examples are real outputs). */
export const TOP_GUIDES_52: Record<string, Guide> = {
  "gzip-compress": {
    title: "GZIP Compress Online: Make .gz Files",
    description: "Compress files to .gz with GZIP at maximum, normal or fast level, keeping the original file name in the header. For logs, web assets and backups. No upload.",
    intro: [
      "Drop one or more files and get each one compressed as a .gz file, the standard GZIP format used for logs, web assets, data dumps and .tar.gz archives. Choose Maximum, Normal or Fast compression. The original file name is stored inside, so decompressing restores it.",
      "Compression happens in your browser; your files aren't uploaded.",
    ],
    steps: ["Drop the files.", "Choose the compression level.", "Download the .gz files."],
    sections: [
      {
        h: "GZIP vs ZIP vs TAR.GZ",
        body: [
          {
            table: {
              columns: ["Format", "Holds", "Use"],
              rows: [
                [".gz", "One file each", "Logs, CSV and SQL dumps, pre-compressed web files"],
                [".tar.gz", "Many files and folders", "Releases, backups, Linux servers"],
                [".zip", "Many files", "Sharing with Windows and Mac users"],
              ],
            },
          },
          "Text, CSV, JSON, logs and SQL compress very well (often 70–90% smaller); images, videos and PDFs barely shrink because they're already compressed. To bundle several files into one compressed archive, use Create .tar.gz or Create ZIP. To open a .gz, GZIP Decompress (.gz). Measure the saving with the Compression Ratio Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How do I create a .gz file?", a: "Drop the file here and download the .gz." },
      { q: "Can a .gz hold several files?", a: "No, one file per .gz. Use .tar.gz for several." },
      { q: "Which level should I use?", a: "Maximum for the smallest file; Fast if speed matters more. The difference is usually a few percent." },
      { q: "How do I open a .gz on Windows?", a: "Use GZIP Decompress (.gz) here, 7-Zip, or tar -xf in a terminal for .tar.gz." },
      { q: "Are my files uploaded?", a: "No." },
    ],
  },

  "pdf-to-black-and-white": {
    title: "PDF to Black and White: Pure B/W Pages",
    description: "Convert a PDF to pure black and white (no greys), ideal for scanned documents, forms and printing. Choose 150, 200 or 300 DPI. Free, in your browser, no upload.",
    intro: [
      "Drop a PDF and every page is converted to pure black and white: each pixel becomes black or white, with no greys. Scanned documents become crisp and clean, faint backgrounds and paper tint disappear, and printing uses only black ink.",
      "Pages are re-rendered as images at the resolution you choose (150, 200 or 300 DPI), so text in the result can't be selected. Everything happens in your browser.",
    ],
    steps: ["Drop the PDF.", "Choose the resolution (200 DPI suits most documents).", "Convert and download."],
    sections: [
      {
        h: "Black & white or grayscale?",
        body: [
          {
            table: {
              columns: ["", "Black & white (this tool)", "Grayscale"],
              rows: [
                ["Pixels", "Only black or white", "Shades of grey"],
                ["Best for", "Text documents, forms, signatures, faxes", "Documents with photos, charts or shading"],
                ["Look", "High contrast, crisp text", "Smooth, closer to the original"],
              ],
            },
          },
          "If photos or light colours vanish, use PDF to Grayscale instead. To make the file smaller afterwards, Compress PDF; to extract the text from a scan, you'd need OCR, which this tool doesn't do.",
        ],
      },
    ],
    faq: [
      { q: "How do I make a PDF black and white?", a: "Drop it here and download the converted copy." },
      { q: "Why is my text no longer selectable?", a: "Pages are re-rendered as images to convert them. Keep the original if you need text." },
      { q: "Will it save ink?", a: "Yes, printers use only black ink, and light backgrounds become white." },
      { q: "Which DPI should I choose?", a: "200 for most documents, 300 for small print, 150 for a smaller file." },
      { q: "Is my PDF uploaded?", a: "No." },
    ],
  },

  "change-pdf-page-size": {
    title: "Change PDF Page Size: Resize to A4 or Letter",
    description: "Resize every page of a PDF to A4, US Letter, Legal, A3 or A5, matching each page's orientation or forcing portrait or landscape. Content stays sharp vector.",
    intro: [
      "Drop a PDF and fit every page onto a standard size: A4, US Letter, Legal, A3 or A5. Orientation can match each page or be forced to portrait or landscape. Content is scaled to fit and centred, and nothing is rasterised: text stays selectable and graphics stay sharp.",
      "It's the fix for mixed-size documents, US Letter files that must be A4 for a European printer (or the reverse), and scans that come out at odd sizes.",
    ],
    steps: ["Drop the PDF.", "Choose the target size and orientation.", "Download the resized PDF."],
    sections: [
      {
        h: "Paper sizes",
        body: [
          {
            table: {
              columns: ["Size", "mm", "inches", "Used in"],
              rows: [
                ["A4", "210 × 297", "8.27 × 11.69", "Most of the world"],
                ["US Letter", "216 × 279", "8.5 × 11", "US, Canada"],
                ["Legal", "216 × 356", "8.5 × 14", "US legal documents"],
                ["A3", "297 × 420", "11.69 × 16.54", "Posters, drawings"],
                ["A5", "148 × 210", "5.83 × 8.27", "Booklets, notebooks"],
              ],
            },
          },
          "Check current sizes first with the PDF Page Size Checker. To trim margins instead of resizing, use Crop PDF; to put several pages on one sheet, N-up PDF (Pages per Sheet).",
        ],
      },
    ],
    faq: [
      { q: "How do I change a PDF from Letter to A4?", a: "Choose A4 here; each page is scaled to fit A4." },
      { q: "Will content be stretched?", a: "No, it's scaled proportionally and centred, so there may be a small margin." },
      { q: "Does it reduce quality?", a: "No, nothing is rasterised; text and vectors stay sharp." },
      { q: "Can I resize only some pages?", a: "All pages are resized. Split out the pages you need first with Split PDF if necessary." },
      { q: "Is my PDF uploaded?", a: "No." },
    ],
  },

  "csv-to-tsv": {
    title: "CSV to TSV Converter: Commas to Tabs",
    description: "Convert CSV (comma, semicolon or other delimiter) to tab-separated TSV, with quoted fields handled correctly. Paste into spreadsheets cleanly. Runs locally.",
    intro: [
      "Paste or open a CSV and get a TSV (tab-separated values) version. The input delimiter is detected automatically (comma, semicolon, pipe), and quoted fields with commas or line breaks inside are parsed correctly, so data doesn't shift between columns.",
      "TSV pastes straight into Excel and Google Sheets as columns, and many databases and bioinformatics tools prefer it. Nothing is uploaded.",
    ],
    steps: ["Paste the CSV or open the file.", "Check the detected delimiter.", "Copy or download the TSV."],
    sections: [
      {
        h: "Why TSV",
        body: [
          {
            list: [
              "Tabs rarely appear in real data, so fewer fields need quoting than with commas.",
              "Pasting TSV into a spreadsheet splits it into columns automatically.",
              "Many command-line tools (cut, awk) and data tools default to tabs.",
            ],
          },
          "Going the other way? TSV to CSV. For other delimiters, the CSV Delimiter Converter; to clean the data first, the CSV Formatter.",
        ],
      },
    ],
    faq: [
      { q: "What's the difference between CSV and TSV?", a: "Only the separator: commas versus tab characters." },
      { q: "Does it handle commas inside quotes?", a: "Yes, quoted fields are parsed properly." },
      { q: "Can I paste the result into Excel?", a: "Yes, tab-separated text pastes into separate columns." },
      { q: "What about semicolon CSVs?", a: "They're detected automatically." },
      { q: "Is my data uploaded?", a: "No." },
    ],
  },

  "punctuation-remover": {
    title: "Punctuation Remover: Strip Punctuation From Text",
    description: "Remove punctuation marks from text (full stops, commas, quotes, brackets, dashes) while optionally keeping apostrophes. Letters, numbers and symbols stay.",
    intro: [
      "Paste text and every punctuation mark is removed: full stops, commas, question and exclamation marks, quotes, brackets, colons, dashes and the rest, in any language. Keep apostrophes ticked to leave words like it's and don't intact. Letters, numbers, spaces and symbols such as $ + = are kept.",
      "\"Hello, world! It's $5 #1 (ok) — yes? a+b=c\" becomes \"Hello world It's $5 1 ok  yes a+b=c\".",
    ],
    steps: ["Paste the text.", "Choose whether to keep apostrophes.", "Copy the result."],
    sections: [
      {
        h: "Uses",
        body: [
          {
            list: [
              "Preparing text for word counts, word-frequency analysis or keyword research.",
              "Cleaning data for matching and deduplication.",
              "Normalising text for search or NLP experiments.",
              "Word games and puzzles.",
            ],
          },
          "Removing punctuation can leave double spaces; clean them with Remove Extra Spaces. To strip accents too, use the Diacritics Remover; for invisible characters, the Text Cleaner. Count what's left with the Word Frequency Counter.",
        ],
      },
    ],
    faq: [
      { q: "Which characters count as punctuation?", a: "Unicode punctuation: . , ; : ! ? ' \" ( ) [ ] { } - — … and similar marks in other scripts. Symbols like $ + = < > are kept." },
      { q: "Is # removed?", a: "Yes, # is classed as punctuation in Unicode." },
      { q: "Can I keep apostrophes?", a: "Yes, it's on by default so contractions stay readable." },
      { q: "Does it remove numbers?", a: "No, numbers stay." },
      { q: "Is my text uploaded?", a: "No." },
    ],
  },

  "number-extractor": {
    title: "Number Extractor: Pull All Numbers From Text",
    description: "Extract every number from text, one per line: integers, decimals, negatives, thousands separators and scientific notation, or whole numbers only. Private.",
    intro: [
      "Paste any text (an invoice, a report, a chat, a web page) and get every number in it, one per line, with a count. Decimals, negative numbers, numbers with thousands separators (1,200.50) and scientific notation (1.5e3) are kept whole. Tick Whole numbers only to extract just integers.",
      "From \"Total: $1,200.50 for 3 items on 2024-06-01 (–15% off), 1.5e3 units\" you get 1,200.50, 3, 2024, -06, -01, 15 and 1.5e3.",
    ],
    steps: ["Paste the text.", "Choose whole numbers only, if needed.", "Copy the numbers."],
    sections: [
      {
        h: "Things to watch",
        body: [
          {
            list: [
              "Hyphenated dates split into parts, and a hyphen before a number reads as a minus sign (2024-06-01 gives 2024, -06, -01).",
              "Currency symbols and % are dropped; only the number is kept.",
              "Numbers keep their thousands separators as written; remove commas before using them in a calculator.",
            ],
          },
          "Add up the results with the Sum Calculator or get averages with the Average Calculator. For phone numbers specifically, use the Phone Number Extractor.",
        ],
      },
    ],
    faq: [
      { q: "How do I extract numbers from text?", a: "Paste the text here; every number appears on its own line." },
      { q: "Does it handle decimals and negatives?", a: "Yes." },
      { q: "Can I extract only whole numbers?", a: "Yes, tick Whole numbers only." },
      { q: "How do I extract numbers in Excel?", a: "There's no simple built-in function; it takes nested TEXTSPLIT or REGEX formulas in newer Excel. Pasting the text here is quicker." },
      { q: "Is my text uploaded?", a: "No." },
    ],
  },
};
