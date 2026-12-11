import type { Guide } from "./types";

/** Batch 55 (examples are real outputs). */
export const TOP_GUIDES_55: Record<string, Guide> = {
  "graphql-formatter": {
    title: "GraphQL Formatter: Beautify Queries and Schemas",
    description: "Format GraphQL queries, mutations, fragments and schema SDL with Prettier: consistent indentation and one field per line. Paste or open a .graphql file.",
    intro: [
      "Paste a GraphQL query, mutation, fragment or schema (SDL) and get it formatted by Prettier, with one field per line and consistent indentation. A one-line query like query{user(id:1){name posts(first:2){title}}} becomes neatly nested and easy to read.",
      "The query is parsed in your browser, never sent to any API.",
    ],
    steps: ["Paste GraphQL or open a .graphql / .gql file.", "Format.", "Copy or download."],
    sections: [
      {
        h: "Example",
        body: [
          { code: "query{user(id:1){name posts(first:2){title}}}\n\n→\nquery {\n  user(id: 1) {\n    name\n    posts(first: 2) {\n      title\n    }\n  }\n}" },
          "Formatting fails on invalid syntax, which makes it a quick syntax check too. For JSON responses, use the JSON Formatter; to explore response data, the JSONPath Tester.",
        ],
      },
    ],
    faq: [
      { q: "Can it format schema files?", a: "Yes, type definitions (SDL) as well as operations." },
      { q: "Does it validate against my schema?", a: "No, it checks syntax only. Your GraphQL server or IDE validates against the schema." },
      { q: "Are comments kept?", a: "Yes." },
      { q: "Can it minify GraphQL?", a: "No, it pretty-prints." },
      { q: "Is my query uploaded?", a: "No." },
    ],
  },

  "uuid-validator": {
    title: "UUID Validator: Check a UUID and Its Version",
    description: "Check whether a string is a valid UUID or GUID and see its version (1–8, nil, max), its variant and, for UUID v7, the embedded creation time.",
    intro: [
      "Paste a UUID or GUID and find out whether it's valid (32 hex digits in 8-4-4-4-12 groups), which version it is, and its variant. For version 7 UUIDs, the embedded creation timestamp is decoded so you can see when it was generated. Braces ({…}) and the urn:uuid: prefix are accepted.",
    ],
    steps: ["Paste the UUID.", "Read whether it's valid, its version and variant, and the time for v7."],
    sections: [
      {
        h: "Reading a UUID",
        body: [
          { code: "3f2b8c1e-9a4d-4e7b-8c2f-1d6a5e9b0c47\n              ^    ^\n       version 4    variant 8 (RFC 9562)" },
          {
            table: {
              columns: ["Version", "Based on"],
              rows: [
                ["1", "Timestamp and MAC address (legacy)"],
                ["3 / 5", "MD5 / SHA-1 hash of a name"],
                ["4", "Random"],
                ["7", "Unix millisecond timestamp + random (sortable)"],
                ["Nil / Max", "All zeros / all fs (special values)"],
              ],
            },
          },
          "Generate new ones with the UUID Generator, or shorter IDs with the ULID Generator or Nano ID Generator.",
        ],
      },
    ],
    faq: [
      { q: "How do I check if a string is a UUID?", a: "Paste it here: it must be 32 hexadecimal digits in 8-4-4-4-12 groups." },
      { q: "How do I tell the UUID version?", a: "The first digit of the third group: 4 in xxxxxxxx-xxxx-4xxx-… means version 4." },
      { q: "Can I get the creation time from a UUID?", a: "For version 7, yes: it's shown. Version 1 also contains a timestamp, but in a different format." },
      { q: "Is a GUID the same as a UUID?", a: "Yes, GUID is Microsoft's name for it." },
      { q: "Is uppercase valid?", a: "Yes, UUIDs are case-insensitive." },
    ],
  },

  "hex-to-hsv": {
    title: "HEX to HSV Converter: Hue, Saturation, Value",
    description: "Convert HEX colours to HSV (also called HSB), the model used in Photoshop and most colour pickers: #0b6e4f is hsv(161.2, 90%, 43.1%). Accepts any CSS colour.",
    intro: [
      "Paste a hex colour (or any CSS colour) and get its HSV values: hue, saturation and value (brightness). #7cffc4 is hsv(153, 51.4%, 100%); #ff0000 is hsv(0, 100%, 100%); #0b6e4f is hsv(161.2, 90%, 43.1%).",
      "HSV is the same as HSB, used by the colour pickers in Photoshop, Figma, Illustrator and most design tools, so these values can be typed straight in.",
    ],
    steps: ["Paste the hex code.", "Copy the HSV values into your design tool."],
    sections: [
      {
        h: "HSV vs HSL",
        body: [
          "Both share the same hue. In HSV, value 100% is the full-strength colour (pure red is 100% value); in HSL, pure colours sit at 50% lightness and 100% is always white. Design tools mostly use HSV/HSB; CSS uses HSL (hsl()). For HSL, use HEX to HSL; for every format, the Color Converter.",
        ],
      },
    ],
    faq: [
      { q: "Is HSV the same as HSB?", a: "Yes, B (brightness) and V (value) mean the same thing." },
      { q: "Can I use HSV in CSS?", a: "No, CSS has no hsv() function. Convert to hsl(), rgb() or hex." },
      { q: "What does value mean?", a: "How bright the colour is, from 0% (black) to 100% (full colour)." },
      { q: "Why does Figma show different numbers?", a: "Check it's set to HSB; small rounding differences are normal." },
      { q: "Is anything uploaded?", a: "No." },
    ],
  },

  "zip-viewer": {
    title: "ZIP Viewer: See Inside a ZIP Without Extracting",
    description: "Look inside a ZIP file without extracting it: every file's size, compressed size, space saved and compression method, plus the overall ratio. Zip-bomb safe.",
    intro: [
      "Drop a .zip and see a list of everything inside: each entry's original size, packed size, space saved and compression method, plus the archive's overall compression ratio. Nothing is extracted, so it's a safe way to check an attachment or download before opening it.",
      "Archives are read in memory with fflate, with limits that refuse suspicious zip bombs (anything that would expand beyond 2 GB or compress implausibly well). Nothing is uploaded.",
    ],
    steps: ["Drop the ZIP file.", "Review the list of entries.", "Extract with Unzip / Extract ZIP if you want the files."],
    sections: [
      {
        h: "What to look for",
        body: [
          {
            list: [
              "Unexpected executables (.exe, .scr, .js, .vbs) in an archive that should hold documents.",
              "Double extensions like invoice.pdf.exe.",
              "Huge expansion ratios, a warning sign of a zip bomb.",
              "Nested archives, which can hide content.",
            ],
          },
          "Check a file's real type by its bytes with the File Type Identifier. To build your own archive, use Create ZIP.",
        ],
      },
    ],
    faq: [
      { q: "How do I see what's in a ZIP without unzipping it?", a: "Drop it here; the file list appears without extracting anything." },
      { q: "Does it open password-protected ZIPs?", a: "Encrypted archives aren't supported; open them with 7-Zip or your system's archive tool and the password." },
      { q: "What do the compression methods mean?", a: "Deflate is standard compression; Stored means the file wasn't compressed (common for images and videos)." },
      { q: "Can it open RAR or 7z?", a: "No, ZIP only." },
      { q: "Is my file uploaded?", a: "No." },
    ],
  },

  "link-extractor": {
    title: "Link Extractor: Get All Links From HTML",
    description: "Extract every link from HTML or text with its anchor text, rel attribute (nofollow, sponsored) and internal or external type. Great for SEO audits.",
    intro: [
      "Paste a page's HTML (or plain text) and get every link: the URL, its anchor text, its rel attribute (nofollow, sponsored, ugc) and whether it's internal or external. Enter the page's URL so relative links like /about are resolved to full addresses. Duplicates can be removed.",
      "It analyses only what you paste; nothing is fetched or sent, so it works on staging pages and private HTML.",
    ],
    steps: ["Paste the HTML (view source with Ctrl + U).", "Enter the page URL to resolve relative links.", "Review or copy the table of links."],
    sections: [
      {
        h: "SEO checks you can do",
        body: [
          {
            list: [
              "Find links with empty or generic anchor text (\"click here\").",
              "See which external links are nofollow or sponsored.",
              "Count internal links pointing to key pages.",
              "Spot links to http:// pages on an https site.",
            ],
          },
          "For bare URLs in any text, the URL Extractor is simpler. Check titles, headings and meta tags with the On-Page SEO Checker, and clean tracking parameters with the Tracking Parameter Remover.",
        ],
      },
    ],
    faq: [
      { q: "How do I extract all links from a web page?", a: "Copy the page source and paste it here, with the page URL to resolve relative links." },
      { q: "Does it fetch the page?", a: "No, paste the HTML yourself." },
      { q: "What counts as internal?", a: "Links on the same host as the page URL you enter." },
      { q: "Does it show nofollow links?", a: "Yes, the rel value is shown for every link." },
      { q: "Is my HTML uploaded?", a: "No." },
    ],
  },

  "excel-sheets-to-one": {
    title: "Combine Excel Sheets Into One Sheet",
    description: "Stack all the sheets of an Excel workbook into a single sheet, with a column showing which sheet each row came from. Download as .xlsx. No macros, no upload.",
    intro: [
      "Drop a workbook (.xlsx, .xls or .ods) whose sheets share the same columns, such as one sheet per month or per region, and get a single combined sheet with every row stacked underneath one header row. A sheet column is added so you can see where each row came from (untick it if you don't want it). Download the result as .xlsx.",
      "No VBA macros or Power Query needed, and the file stays on your computer.",
    ],
    steps: ["Drop the workbook.", "Choose whether to add the source sheet column.", "Download the combined .xlsx."],
    sections: [
      {
        h: "Before you combine",
        body: [
          {
            list: [
              "The first row of the first sheet becomes the header; make sure every sheet has the same columns in the same order.",
              "The first row of each other sheet is treated as its header and skipped.",
              "Empty sheets are ignored.",
              "Formulas come across as their calculated values.",
            ],
          },
          "To merge several separate workbook files, use the Excel Workbook Merger. To pull out one sheet, the Excel Sheet Extractor. For CSV files, the CSV Merger.",
        ],
      },
    ],
    faq: [
      { q: "How do I combine multiple sheets into one in Excel?", a: "Drop the workbook here and download the combined sheet; in Excel itself you'd need Power Query or a macro." },
      { q: "What if sheets have different columns?", a: "Rows are stacked by position, so columns must match in order. Reorder them first." },
      { q: "Can I see which sheet a row came from?", a: "Yes, the sheet column shows the source." },
      { q: "Does it work with .ods files?", a: "Yes." },
      { q: "Is my workbook uploaded?", a: "No." },
    ],
  },
};
