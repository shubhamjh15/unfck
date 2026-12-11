import type { Guide } from "./types";

/** Batch 48. */
export const TOP_GUIDES_48: Record<string, Guide> = {
  "url-parser": {
    title: "URL Parser: Break a URL Into Its Parts",
    description: "Split any URL into protocol, hostname, port, path, query, fragment and origin, with every query parameter listed and decoded. For debugging links and tracking.",
    intro: [
      "Paste a full URL and see it broken into its parts: protocol, username (and a masked password, if present), hostname, port, decoded path, query string, fragment and origin. Every query parameter is listed separately with its decoded value, which makes long tracking and API URLs readable.",
      "It uses the browser's standard URL parser, so results match how browsers and JavaScript read the link. Nothing is fetched.",
    ],
    steps: ["Paste a complete URL including https://.", "Read the parts and parameters."],
    sections: [
      {
        h: "Anatomy of a URL",
        body: [
          { code: "https://user@shop.example.com:8443/products/red-shoes?size=9&utm_source=mail#reviews\n\nProtocol  https:\nUsername  user\nHostname  shop.example.com\nPort      8443\nPath      /products/red-shoes\nQuery     ?size=9&utm_source=mail\n  ?size        9\n  ?utm_source  mail\nFragment  #reviews\nOrigin    https://shop.example.com:8443" },
        ],
      },
      {
        h: "Related",
        body: [
          "Build or edit query strings with the Query String Builder, decode %XX text with the URL Decoder, encode values with the URL Encoder, and remove tracking parameters with the Tracking Parameter Remover.",
        ],
      },
    ],
    faq: [
      { q: "What are the parts of a URL?", a: "Protocol, optional credentials, hostname, optional port, path, query string and fragment." },
      { q: "Why does it say the URL isn't complete?", a: "It needs a scheme like https://. Add it in front." },
      { q: "Is the fragment sent to the server?", a: "No, the part after # stays in the browser." },
      { q: "Why is the port shown as default?", a: "No port was written, so the default is used: 443 for https, 80 for http." },
      { q: "Is the URL fetched?", a: "No, it's only parsed." },
    ],
  },

  "file-splitter": {
    title: "File Splitter: Split Large Files Into Parts",
    description: "Split any large file into numbered parts of a set size (.001, .002…) for email limits, uploads or FAT32 drives. Join them back later. Works locally, no upload.",
    intro: [
      "Drop any file (a video, archive, disk image or backup) and choose a part size in MB, and it's cut into numbered parts (.001, .002, .003…) that you can email, upload past size limits or copy onto FAT32 drives (which can't hold files over 4 GB). The file is read in pieces, so even very large files don't need to fit in memory.",
      "Rejoin the parts with the File Joiner, or with standard command-line tools. Nothing is uploaded.",
    ],
    steps: ["Drop the file.", "Set the part size in MB.", "Download the numbered parts."],
    sections: [
      {
        h: "Joining the parts again",
        body: [
          {
            table: {
              columns: ["Where", "Command"],
              rows: [
                ["UNFCK", "File Joiner: drop all parts"],
                ["Windows", "copy /b file.zip.001 + file.zip.002 + file.zip.003 file.zip"],
                ["macOS / Linux", "cat file.zip.0* > file.zip"],
                ["7-Zip", "Right-click the .001 part → Combine files"],
              ],
            },
          },
          "Check the rebuilt file matches the original with the SHA-256 File Checksum.",
        ],
      },
      {
        h: "Common part sizes",
        body: [
          {
            table: {
              columns: ["Limit", "Part size"],
              rows: [["Gmail attachments", "24 MB"], ["Outlook / many webmail", "19 MB"], ["Discord free uploads", "9 MB"], ["FAT32 drives", "4,000 MB"]],
            },
          },
          "For many small files, putting them in an archive with Create ZIP is usually tidier than splitting.",
        ],
      },
    ],
    faq: [
      { q: "Can the parts be opened on their own?", a: "No, each part is a slice of bytes. Join them first." },
      { q: "Is there a size limit?", a: "No set limit; the file is processed in chunks." },
      { q: "Does splitting change or compress the data?", a: "No, joining the parts gives back the identical file." },
      { q: "How do I send a large file by email?", a: "Split it into parts under the attachment limit, or use a cloud link." },
      { q: "Is my file uploaded?", a: "No." },
    ],
  },

  "duplicate-pdf-pages": {
    title: "Duplicate PDF Pages: Repeat Pages in Place",
    description: "Duplicate pages in a PDF: repeat every page, or chosen pages, 1 to 50 extra times in place, e.g. to print two copies of a form. No upload, no quality loss.",
    intro: [
      "Choose which pages to duplicate (all, or ranges like 1, 3-4) and how many extra copies, and each chosen page is repeated right after itself. A 3-page PDF with all pages and 1 copy becomes 1, 1, 2, 2, 3, 3.",
      "Pages are copied as they are, so text, fonts and vector graphics are untouched. Everything runs in your browser.",
    ],
    steps: ["Drop the PDF.", "Choose pages and the number of extra copies (1–50).", "Download the result."],
    sections: [
      {
        h: "Uses",
        body: [
          {
            list: [
              "Printing two copies of a form on one print run (customer and office copy).",
              "Making a single handout page into a stack of copies.",
              "Duplicating a cover or separator page for printing.",
              "Repeating label sheets.",
            ],
          },
          "To put pages in a new order instead, use Reorder PDF Pages; for blank separator pages, Add Blank Pages to PDF; to print several pages on one sheet, N-up PDF (Pages per Sheet).",
        ],
      },
    ],
    faq: [
      { q: "Where do the copies go?", a: "Right after the original page, so copies stay together." },
      { q: "Can I duplicate only one page?", a: "Yes, enter its number, like 2." },
      { q: "Does it lose quality?", a: "No, pages are copied unchanged." },
      { q: "How many copies can I make?", a: "Up to 50 extra copies of each page." },
      { q: "Is my PDF uploaded?", a: "No." },
    ],
  },

  "add-blank-pages-to-pdf": {
    title: "Add Blank Pages to PDF: Insert Empty Pages",
    description: "Insert blank pages into a PDF at the start, at the end, after every page, or after chosen pages. Fix double-sided printing and add note pages. Free, no upload.",
    intro: [
      "Choose where blank pages go (at the start, at the end, after every page, or after specific pages) and how many, and download the PDF with them inserted. Existing pages are copied as they are.",
      "Typical uses: making a chapter start on a right-hand page for double-sided printing, adding note pages after each slide, or padding a booklet to a multiple of 4 pages.",
    ],
    steps: ["Drop the PDF.", "Choose where to add pages (and which pages, if after specific ones).", "Set how many and download."],
    sections: [
      {
        h: "Common jobs",
        body: [
          {
            table: {
              columns: ["Goal", "Setting"],
              rows: [
                ["Note page after every slide", "After every page, 1"],
                ["Chapter starts on a right-hand page", "After specific pages (the page before the chapter), 1"],
                ["Booklet needs 16 pages, PDF has 14", "At the end, 2"],
                ["Blank inside front cover", "After specific pages: 1"],
              ],
            },
          },
          "To repeat existing pages instead, use Duplicate PDF Pages; to rearrange visually, the PDF Organizer; to remove pages, Delete PDF Pages.",
        ],
      },
    ],
    faq: [
      { q: "How do I add a blank page to a PDF?", a: "Drop it here, choose where and how many, and download." },
      { q: "Can I add blank pages after every page?", a: "Yes, choose After every page." },
      { q: "Does it change existing pages?", a: "No, they're copied unchanged." },
      { q: "Can I add more than one blank page at a time?", a: "Yes, set How many." },
      { q: "Is my PDF uploaded?", a: "No." },
    ],
  },

  "pdf-metadata-viewer": {
    title: "PDF Metadata Viewer: Author, Dates, Producer",
    description: "See a PDF's hidden metadata: title, author, subject, keywords, producing software, creation and modification dates, and page count. Check before sharing.",
    intro: [
      "Drop a PDF and see the document properties stored inside it: title, author, subject, keywords, the software that produced it, when it was created and last modified, and how many pages it has.",
      "Metadata often reveals more than people expect: the author's name from their computer account, the company template, or an old creation date on a \"new\" document. Check before you send a PDF outside your organisation. The file stays in your browser.",
    ],
    steps: ["Drop the PDF.", "Read the metadata table.", "Edit or clear anything sensitive before sharing."],
    sections: [
      {
        h: "What to look out for",
        body: [
          {
            list: [
              "Author showing a personal or colleague's name.",
              "Title left over from a template or an earlier client's document.",
              "Producer revealing internal software and versions.",
              "Creation date far older than the document claims.",
            ],
          },
          "Change or remove these with Edit PDF Metadata. For document details like page sizes and PDF version, see PDF Document Info.",
        ],
      },
    ],
    faq: [
      { q: "How do I see a PDF's author?", a: "Drop it here; the Author field shows what's stored." },
      { q: "Can I trust the dates?", a: "They're whatever the software wrote and can be edited, so they're a clue, not proof." },
      { q: "How do I remove PDF metadata?", a: "Use Edit PDF Metadata to clear or change the fields." },
      { q: "Why is a field empty?", a: "The software that made the PDF didn't set it." },
      { q: "Is my PDF uploaded?", a: "No." },
    ],
  },

  "csv-splitter": {
    title: "CSV Splitter: Split a Large CSV Into Files",
    description: "Split a large CSV into smaller files of N rows each, with the header row repeated in every file. For import limits, email and Excel. No upload.",
    intro: [
      "Paste or open a large CSV, choose how many data rows go in each file (1,000 by default), and download the parts as part-001.csv, part-002.csv and so on. The header row is repeated at the top of every file, so each part imports on its own.",
      "The delimiter is detected automatically and quoted fields are handled correctly. Your data isn't uploaded.",
    ],
    steps: ["Paste the CSV or open the file.", "Set rows per file.", "Download the parts."],
    sections: [
      {
        h: "Why split a CSV",
        body: [
          {
            list: [
              "Import tools and CRMs with row limits (often 5,000, 10,000 or 50,000 rows).",
              "Email attachment size limits.",
              "Excel's limit of 1,048,576 rows.",
              "Processing in smaller batches to find a bad row.",
            ],
          },
          "Merge parts back with the CSV Merger, check each part with the CSV Validator, or count rows first with the CSV Row Counter.",
        ],
      },
    ],
    faq: [
      { q: "Is the header kept in every file?", a: "Yes, each part starts with the header row." },
      { q: "How many rows should each file have?", a: "Whatever your import limit allows; 1,000 is the default." },
      { q: "Does it handle quoted commas and line breaks?", a: "Yes, rows are parsed properly, not split on raw lines." },
      { q: "How do I split a CSV in Excel?", a: "Excel has no built-in splitter; copy ranges into new files, or use this tool." },
      { q: "Is my file uploaded?", a: "No." },
    ],
  },
};
