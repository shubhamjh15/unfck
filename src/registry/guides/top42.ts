import type { Guide } from "./types";

/** Batch 42 (YAML and schema examples are real outputs). */
export const TOP_GUIDES_42: Record<string, Guide> = {
  "base32-decoder": {
    title: "Base32 Decoder: Decode RFC 4648 Base32 to Text",
    description: "Decode Base32 (RFC 4648, A–Z and 2–7) back to readable UTF-8 text. NBSWY3DP decodes to hello. For TOTP secrets, onion addresses and encoded IDs. Private.",
    intro: [
      "Paste Base32 text, made of the letters A–Z and the digits 2–7 with optional = padding, and get the decoded UTF-8 text. NBSWY3DP decodes to hello.",
      "Base32 appears in two-factor authentication secrets (the key behind a TOTP QR code), Tor onion addresses, some file-sharing hashes and case-insensitive IDs. Decoding happens in your browser, which matters for secrets.",
    ],
    steps: ["Paste the Base32 string.", "Read the decoded text.", "To encode text, use the Base32 Encoder."],
    sections: [
      {
        h: "Base32 vs Base64",
        body: [
          {
            table: {
              columns: ["", "Base32", "Base64"],
              rows: [
                ["Alphabet", "A–Z, 2–7 (32 symbols)", "A–Z, a–z, 0–9, + / (64)"],
                ["Case-sensitive", "No", "Yes"],
                ["Size overhead", "+60%", "+33%"],
                ["Used for", "TOTP secrets, onion addresses, human-typed codes", "Email attachments, data URLs, JWTs"],
              ],
            },
          },
          "Base32 avoids 0, 1 and 8 so they aren't confused with O, I and B, which makes it good for codes people type. For Base64 strings, use the Base64 Decoder.",
        ],
      },
      {
        h: "Decoding 2FA secrets",
        body: [
          "A TOTP secret like JBSWY3DPEHPK3PXP is Base32-encoded random bytes, not readable text, so decoding it shows unreadable characters. That's expected: authenticator apps use the bytes directly. Never paste live 2FA secrets into sites you don't trust; this one runs locally, but treat any exposed secret as compromised.",
        ],
      },
    ],
    faq: [
      { q: "How do I decode Base32?", a: "Paste it here; padding (=) and lowercase letters are accepted." },
      { q: "Why does my decoded text look like gibberish?", a: "The data is binary, such as a 2FA secret or a hash, not text." },
      { q: "What characters does Base32 use?", a: "A–Z and 2–7, plus = for padding (RFC 4648)." },
      { q: "Is Base32 encryption?", a: "No, anyone can decode it." },
      { q: "Is my text uploaded?", a: "No." },
    ],
  },

  "json-to-yaml": {
    title: "JSON to YAML Converter: Clean YAML Output",
    description: "Convert JSON to clean, readable YAML with 2 or 4-space indentation and no line wrapping. For Kubernetes, Docker Compose, GitHub Actions and config files.",
    intro: [
      "Paste JSON and get the same data as YAML, the format most configuration files use. Objects become indented keys, arrays become - lists, and long strings aren't wrapped. Choose 2 or 4-space indentation.",
      "Conversion runs in your browser with js-yaml, so configs with secrets aren't uploaded.",
    ],
    steps: ["Paste the JSON.", "Choose the indentation.", "Copy or download the YAML."],
    sections: [
      {
        h: "Example",
        body: [
          { code: "{\"name\": \"Ada\", \"age\": 36, \"tags\": [\"admin\", \"ops\"],\n \"address\": {\"city\": \"London\", \"zip\": null}, \"active\": true}\n\n→\nname: Ada\nage: 36\ntags:\n  - admin\n  - ops\naddress:\n  city: London\n  zip: null\nactive: true" },
          "YAML is a superset of JSON, so the data is identical; it's just easier to read and edit by hand, and it allows comments.",
        ],
      },
      {
        h: "Related",
        body: [
          "Convert back with YAML to JSON, check YAML syntax with the YAML Validator, and tidy indentation with the YAML Formatter. Invalid JSON? The JSON Validator shows where.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert JSON to YAML?", a: "Paste the JSON here and copy the YAML." },
      { q: "Will strings that look like numbers stay strings?", a: "Yes, they're quoted in the YAML so they aren't read as numbers or booleans." },
      { q: "Can I add comments?", a: "JSON has no comments, so none are created, but you can add # comments to the YAML afterwards." },
      { q: "2 or 4 spaces?", a: "2 is the convention for Kubernetes, Compose and GitHub Actions." },
      { q: "Is my JSON uploaded?", a: "No." },
    ],
  },

  "schema-markup-generator": {
    title: "Schema Markup Generator: JSON-LD for SEO",
    description: "Generate valid JSON-LD schema markup for Organization, Article, Product, FAQ, Breadcrumbs, LocalBusiness, Event, Person and WebSite. Ready to paste.",
    intro: [
      "Choose a schema type, fill in the fields (name, URL, image, description, author, dates, price, address, phone, FAQ pairs or breadcrumbs as needed) and get a ready-to-paste <script type=\"application/ld+json\"> block. Types covered: Organization, Article, Product, FAQPage, BreadcrumbList, LocalBusiness, Event, Person and WebSite.",
      "Structured data helps search engines and AI assistants understand what a page is about and can make it eligible for rich results. Everything is generated in your browser.",
    ],
    steps: [
      "Pick the type.",
      "Fill in the fields; for FAQ use \"Question | Answer\" lines, for breadcrumbs \"Name | URL\".",
      "Copy the script tag into your page's <head> or body, then test it.",
    ],
    sections: [
      {
        h: "FAQ example",
        body: [
          { code: "<script type=\"application/ld+json\">\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"FAQPage\",\n  \"mainEntity\": [\n    {\n      \"@type\": \"Question\",\n      \"name\": \"Is it free?\",\n      \"acceptedAnswer\": { \"@type\": \"Answer\", \"text\": \"Yes, completely free.\" }\n    }\n  ]\n}\n</script>" },
        ],
      },
      {
        h: "Which type for which page",
        body: [
          {
            table: {
              columns: ["Page", "Type"],
              rows: [
                ["Home page", "Organization + WebSite"],
                ["Blog post or news", "Article"],
                ["Product page", "Product (with price and currency)"],
                ["Shop, restaurant, clinic", "LocalBusiness (with address and phone)"],
                ["Q&A section", "FAQPage"],
                ["Any page in a hierarchy", "BreadcrumbList"],
                ["Concert, webinar", "Event"],
                ["About the author", "Person"],
              ],
            },
          },
          "Mark up only what's visible on the page. Google now shows FAQ rich results mainly for authoritative government and health sites, but FAQ markup still helps machines understand Q&A content. Validate with Google's Rich Results Test or the Schema.org validator. Pair it with tags from the Meta Tag Generator and check the whole page with the On-Page SEO Checker.",
        ],
      },
    ],
    faq: [
      { q: "What is JSON-LD?", a: "A JSON format for structured data that sits in a script tag, separate from your HTML. Google recommends it." },
      { q: "Where do I put the schema code?", a: "Anywhere in the page's HTML, usually the <head>. In WordPress, use a header-code plugin or your SEO plugin's custom schema option." },
      { q: "Does schema markup improve rankings?", a: "Not directly, but it can earn rich results and helps search engines and AI tools understand your content." },
      { q: "Can I use several types on one page?", a: "Yes, add multiple script blocks, such as Organization and BreadcrumbList." },
      { q: "Is my data sent anywhere?", a: "No, the markup is generated in your browser." },
    ],
  },

  "compare-pdf": {
    title: "Compare Two PDFs: Find Text Differences",
    description: "Compare two versions of a PDF and see exactly which words were added and removed, highlighted inline, with counts. For contracts and drafts. No upload.",
    intro: [
      "Drop two PDFs (an old and a new version of a contract, report or draft) and see every text change: added words highlighted in one colour, removed words in another, with a count of each and whether the text is identical. It compares the words, so reflowed paragraphs don't show up as false changes.",
      "Text is extracted with PDF.js and compared in your browser, so confidential documents never leave your device.",
    ],
    steps: ["Drop the original PDF and the changed PDF.", "Wait while the text is extracted.", "Review added and removed words."],
    sections: [
      {
        h: "What it catches, and what it doesn't",
        body: [
          {
            table: {
              columns: ["Detected", "Not detected"],
              rows: [
                ["Added, removed and changed words", "Layout, fonts and colours"],
                ["Changed numbers, dates and amounts", "Images and charts"],
                ["Moved text (as removed + added)", "Scanned pages without a text layer"],
              ],
            },
          },
          "For scanned PDFs, the pages are images, so there's no text to compare. For plain text or Word documents, paste the text into the Text Diff Checker.",
        ],
      },
      {
        h: "Reviewing contracts",
        body: [
          "Pay attention to small removals, numbers and words like \"not\", \"may\" and \"shall\". If someone sends you a \"final\" version, compare it with the last version you agreed before signing. To extract the full text for your own records, use PDF to Text.",
        ],
      },
    ],
    faq: [
      { q: "How do I compare two PDF files for differences?", a: "Drop both here and review the highlighted added and removed words." },
      { q: "Does it compare images or formatting?", a: "No, only the text." },
      { q: "Can it compare scanned PDFs?", a: "Only if they have a text layer (OCR). Pure image scans have no text to compare." },
      { q: "Is this like Adobe Acrobat's Compare Files?", a: "It covers text comparison, privately and free. Acrobat also compares images and formatting." },
      { q: "Are my PDFs uploaded?", a: "No." },
    ],
  },

  "gif-frame-extractor": {
    title: "GIF Frame Extractor: Save Every Frame as PNG",
    description: "Split an animated GIF into its frames and save each one as a PNG, with transparency kept, downloaded as a ZIP. For editing, thumbnails and sprites. No upload.",
    intro: [
      "Drop an animated GIF and get every frame as a separate PNG image, fully composited so each frame looks exactly as it appears in the animation, with transparency kept. Download them together as a ZIP.",
      "Use the frames to pick the best still, edit individual frames, build a sprite sheet or make thumbnails. Nothing is uploaded.",
    ],
    steps: ["Drop the GIF.", "Wait while frames are extracted.", "Download the PNGs as a ZIP."],
    sections: [
      {
        h: "Related",
        body: [
          {
            list: [
              "Only need the first frame? GIF to PNG.",
              "Need JPGs (smaller, no transparency)? GIF to JPG Frames.",
              "All frames on one image for games or CSS animation? GIF to Sprite Sheet.",
              "Edited the frames and want a GIF again? Images to GIF.",
              "Starting from a video? Video to GIF.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "How do I extract frames from a GIF?", a: "Drop it here and download the ZIP of PNG frames." },
      { q: "Does it keep transparency?", a: "Yes, PNG frames keep the GIF's transparency." },
      { q: "Why do frames look complete and not partial?", a: "GIFs often store only the changed part of each frame; frames here are composited so each is a full image." },
      { q: "How many frames can it handle?", a: "Hundreds; very large GIFs depend on your device's memory." },
      { q: "Is my GIF uploaded?", a: "No." },
    ],
  },

  "excel-sheet-viewer": {
    updated: "2026-12-29",
    title: "Excel Viewer: Open XLSX Files Online, Free",
    description: "Open and read Excel (.xlsx, .xls) and OpenDocument (.ods) files in your browser without Excel. See any sheet as a table, with the list of sheets and row count.",
    intro: [
      "Drop an .xlsx, .xls, .ods or .csv file and read it as a table right in your browser, with no Excel, no Google account and no upload. The first sheet opens by default, and all sheet names are listed so you can open any other by name. You also see the row count.",
      "Formulas show their last calculated values. Charts, images, macros and most formatting aren't displayed; it's a fast, private way to see the data.",
    ],
    steps: [
      "Choose a workbook and leave the sheet name empty to preview the first tab.",
      "Read All sheets above the table. For another tab, copy its exact name into Sheet name and run the viewer again.",
      "The first nonempty row supplies the column names. For larger sheets, use Filter preview rows or Next to search within the first 5,000 nonempty data rows.",
    ],
    sections: [
      {
        h: "When it's handy",
        body: [
          {
            list: [
              "Checking an attachment on a computer without Office.",
              "Peeking inside a file before importing it.",
              "Opening a spreadsheet on a locked-down work machine or a Chromebook.",
              "Viewing sensitive data without uploading it to a cloud viewer.",
            ],
          },
          "Next steps: convert with Excel to CSV or Excel to JSON, check workbook details with the Spreadsheet Metadata Viewer, or merge several sheets with Combine Excel Sheets into One.",
        ],
      },
    ],
    faq: [
      { q: "How do I open an Excel file without Excel?", a: "Drop it here: it opens as a table in your browser." },
      { q: "Can I edit the spreadsheet?", a: "No, it's a viewer. Edit in Excel, LibreOffice or Google Sheets." },
      { q: "Does it show formulas?", a: "It shows each formula's last calculated value." },
      { q: "Can it open password-protected files?", a: "No; remove the password in Excel first." },
      { q: "Is my file uploaded?", a: "No." },
    ],
  },
};
