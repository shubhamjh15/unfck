import type { Guide } from "./types";

/** Batch 38. */
export const TOP_GUIDES_38: Record<string, Guide> = {
  "md5-file-checksum": {
    title: "MD5 Checksum Calculator: Hash Any File Online",
    description: "Calculate the MD5 checksum of any file, like md5sum, to verify a download or copy. Several files at once, any size, computed locally without uploading.",
    intro: [
      "Drop one or more files of any type and get each file's MD5 checksum, the same 32-character value md5sum, certutil and Get-FileHash produce. Compare it with the checksum a website publishes to confirm your download is complete and uncorrupted, or check two copies of a file are identical.",
      "The file is hashed in your browser with a WebAssembly MD5 implementation, so even large or private files never leave your device.",
    ],
    steps: ["Drop your files.", "Read each MD5 checksum (tick Uppercase if you need it).", "Compare it with the published value: every character must match."],
    sections: [
      {
        h: "Known values to test with",
        body: [
          {
            table: {
              columns: ["Content", "MD5"],
              rows: [
                ["An empty file", "d41d8cd98f00b204e9800998ecf8427e"],
                ["The text hello (no newline)", "5d41402abc4b2a76b9719d911017c592"],
              ],
            },
          },
        ],
      },
      {
        h: "MD5 is for corruption, not security",
        body: [
          "MD5 reliably catches accidental damage, but it's broken for security: attackers can create two different files with the same MD5. If you're verifying software against tampering, use SHA-256 with the SHA-256 File Checksum, and prefer signatures where available. To compare against several algorithms at once, use the File Hash Generator; to check a file against a published value directly, the Checksum Verifier.",
          {
            table: {
              columns: ["System", "Command"],
              rows: [
                ["Windows (PowerShell)", "Get-FileHash file.iso -Algorithm MD5"],
                ["Windows (cmd)", "certutil -hashfile file.iso MD5"],
                ["macOS", "md5 file.iso"],
                ["Linux", "md5sum file.iso"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "How do I check the MD5 of a file?", a: "Drop it here and compare the result with the published checksum." },
      { q: "Is there a file size limit?", a: "No server limit, since nothing is uploaded. Files are read in chunks, so large files work; speed depends on your device." },
      { q: "Is MD5 secure?", a: "Not against deliberate tampering. Use SHA-256 for security; MD5 is fine for detecting accidental corruption." },
      { q: "Why doesn't my checksum match?", a: "The file is different: an incomplete download, a different version, or corruption. Download it again." },
      { q: "Can I hash text instead of a file?", a: "Yes, use the MD5 Hash Generator for text." },
    ],
  },

  "js-formatter": {
    title: "JavaScript Formatter: Beautify JS and JSX",
    description: "Beautify JavaScript and JSX with Prettier: indentation, semicolons, quotes and line width your way. Comments kept, code parsed but never run. Private.",
    intro: [
      "Paste minified or messy JavaScript (or JSX) and get it formatted by Prettier, the formatter most JavaScript teams use. Choose 2 or 4-space indentation, semicolons or none, single or double quotes, and the line width. Comments are kept.",
      "The code is parsed in your browser and never executed, so it's safe to paste code from anywhere, and nothing is uploaded.",
    ],
    steps: ["Paste JavaScript or open a .js, .jsx or .mjs file.", "Set indent, semicolons, quotes and line width.", "Format, then copy or download."],
    sections: [
      {
        h: "When to use it",
        body: [
          {
            list: [
              "Read minified production code or a bundled snippet.",
              "Clean up a script before sharing it or committing it.",
              "Match your team's Prettier settings before pasting into a PR.",
            ],
          },
          "If formatting fails, the code has a syntax error; find it with the JavaScript Syntax Checker. TypeScript? Use the TypeScript Formatter. Shrink it back for production with the JavaScript Minifier.",
        ],
      },
    ],
    faq: [
      { q: "Is this Prettier?", a: "Yes, Prettier running in your browser." },
      { q: "Does it support JSX?", a: "Yes. For TypeScript and TSX, use the TypeScript Formatter." },
      { q: "Can it un-minify code?", a: "It restores layout and indentation. Variable names shortened by a minifier can't be recovered." },
      { q: "Is my code run?", a: "No, it's only parsed and reprinted." },
      { q: "How do I format JavaScript in VS Code?", a: "Shift + Alt + F (Windows) or Shift + Option + F (Mac), or install the Prettier extension." },
    ],
  },

  "json-schema-validator": {
    title: "JSON Schema Validator: Validate JSON Online",
    description: "Validate JSON data against a JSON Schema (drafts 4, 7, 2019-09, 2020-12) and see every error with its path and rule. Runs locally, nothing uploaded.",
    intro: [
      "Paste your JSON data in one box and a JSON Schema in the other, and see whether the data is valid. If not, every problem is listed with its path (like /user/email) and the reason, such as a missing required property or a wrong type. All errors are reported at once, not just the first.",
      "Validation uses @cfworker/json-schema, which reads the draft from your schema's $schema (drafts 4, 7, 2019-09 and 2020-12; 2020-12 when it is missing). Both documents stay in your browser.",
    ],
    steps: ["Paste the JSON data.", "Paste the JSON Schema.", "Read Valid ✓, or the table of errors by path."],
    sections: [
      {
        h: "Example",
        body: [
          { code: "Schema:\n{\n  \"type\": \"object\",\n  \"required\": [\"id\", \"email\"],\n  \"properties\": {\n    \"id\": { \"type\": \"integer\" },\n    \"email\": { \"type\": \"string\", \"format\": \"email\" },\n    \"age\": { \"type\": \"integer\", \"minimum\": 0 }\n  }\n}\n\nData: { \"id\": \"7\", \"age\": -1 }" },
          {
            table: {
              columns: ["Path", "Problem"],
              rows: [["(root)", "must have required property 'email'"], ["/id", "must be integer"], ["/age", "must be >= 0"]],
            },
          },
          "Formats like \"email\" and \"date-time\" are treated as annotations here unless your schema relies on stricter tooling, so check those in your application's validator too.",
        ],
      },
      {
        h: "Related JSON tools",
        body: [
          "Check basic syntax first with the JSON Validator. Generate types from sample data with JSON to TypeScript. Compare two versions of a document with JSON Diff.",
        ],
      },
    ],
    faq: [
      { q: "Which JSON Schema version is supported?", a: "Drafts 4, 7, 2019-09 and 2020-12. The draft comes from the schema's $schema keyword; without one, 2020-12 is used." },
      { q: "Does it show all errors?", a: "Yes, every validation error is listed with its path." },
      { q: "What if my schema itself is invalid?", a: "You get an error explaining what's wrong with the schema." },
      { q: "Can I validate API responses?", a: "Yes, paste the response and the API's schema. Nothing is sent anywhere." },
      { q: "What's the difference from the JSON Validator?", a: "The JSON Validator checks syntax only; this checks the data's structure, types and rules against a schema." },
    ],
  },

  "hex-to-cmyk": {
    title: "HEX to CMYK Converter: Print Colours From Hex",
    description: "Convert a HEX colour code to CMYK percentages for print: #ff0000 is cmyk(0%, 100%, 100%, 0%). Accepts any CSS colour. Tips for accurate print colour.",
    intro: [
      "Paste a hex colour like #1da1f2 and get its CMYK percentages for print: cmyk(88%, 33%, 0%, 5%). Short hex, 8-digit hex and any other CSS colour also work. Pure black #000000 becomes cmyk(0%, 0%, 0%, 100%) and pure red #ff0000 cmyk(0%, 100%, 100%, 0%).",
      "It's the standard mathematical conversion, ideal for briefs and mock-ups; your print shop's ICC profile gives press-accurate values.",
    ],
    steps: ["Paste the hex code.", "Read the CMYK values.", "Give them to your printer along with the hex."],
    sections: [
      {
        h: "Examples",
        body: [
          {
            table: {
              columns: ["HEX", "CMYK"],
              rows: [
                ["#ff0000", "0%, 100%, 100%, 0%"],
                ["#1da1f2", "88%, 33%, 0%, 5%"],
                ["#7cffc4", "51%, 0%, 23%, 0%"],
                ["#000000", "0%, 0%, 0%, 100%"],
              ],
            },
          },
          "Bright screen colours like #7cffc4 may print noticeably duller, because inks can't reach every colour a screen can show.",
        ],
      },
      {
        h: "Related",
        body: [
          "From rgb() values, use RGB to CMYK; back from print values, CMYK to HEX; every format at once, the Color Converter. For a contrast check of the on-screen colour, the Color Contrast Checker.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert hex to CMYK?", a: "Paste the hex here. For production, convert in your design software with the printer's ICC profile." },
      { q: "Why does my colour look different in print?", a: "Screens and ink use different colour ranges; vivid screen colours are mapped to the nearest printable ones." },
      { q: "Is CMYK the same as Pantone?", a: "No. Pantone is a set of premixed spot inks; CMYK mixes four process inks. Brands often specify both." },
      { q: "Do I include the # sign?", a: "Either way works." },
      { q: "What's rich black?", a: "A deeper black for large areas, such as 60/40/40/100, instead of plain 0/0/0/100." },
    ],
  },

  "app-icon-generator": {
    title: "App Icon Generator: All iOS and Android Sizes",
    description: "Generate every iOS and Android app icon size from one image: the 1024 px App Store icon, iPhone and iPad sizes, mipmap launcher icons and Play Store icon.",
    intro: [
      "Drop one square image (1024 × 1024 px or larger is best) and get the full set of app icons as PNGs: iOS sizes from 40 to 180 px plus 76, 152, 167 and the 1024 px App Store icon, and Android launcher icons for mdpi to xxxhdpi (48–192 px) plus the 512 px Play Store icon. Choose iOS, Android or both.",
      "iOS icons are flattened onto a background colour you choose, because the App Store rejects icons with transparency; Android icons keep it. Everything is generated in your browser.",
    ],
    steps: ["Drop a square image, ideally 1024 px.", "Choose platforms and the iOS background colour.", "Download the PNGs and add them to your project."],
    sections: [
      {
        h: "Sizes generated",
        body: [
          {
            table: {
              columns: ["Platform", "File", "Size (px)"],
              rows: [
                ["iOS", "AppIcon-20@2x / @3x", "40 / 60"],
                ["iOS", "AppIcon-29@2x / @3x", "58 / 87"],
                ["iOS", "AppIcon-40@2x / @3x", "80 / 120"],
                ["iOS", "AppIcon-60@2x / @3x", "120 / 180"],
                ["iPad", "AppIcon-76, 76@2x, 83.5@2x", "76 / 152 / 167"],
                ["App Store", "AppIcon-1024", "1024"],
                ["Android", "mipmap-mdpi … xxxhdpi ic_launcher", "48 / 72 / 96 / 144 / 192"],
                ["Play Store", "playstore-icon", "512"],
              ],
            },
          },
          "Files are named with the folder in the file name (for example android_mipmap-hdpi_ic_launcher.png) so they don't collide in one download; move them into the matching folders in your project.",
        ],
      },
      {
        h: "Designing a good icon",
        body: [
          {
            list: [
              "Start square: non-square images are stretched to fit.",
              "Keep it simple and recognisable at 40 px.",
              "Don't round the corners yourself; iOS and Android apply their own masks.",
              "Leave padding around the main shape for Android adaptive icons.",
            ],
          },
          "For website icons (favicon.ico, Apple touch icon, web manifest), use the Favicon Generator. To crop your source to a square first, the Image Cropper.",
        ],
      },
    ],
    faq: [
      { q: "What size should an app icon be?", a: "Design at 1024 × 1024 px; the smaller sizes are generated from it." },
      { q: "Why does my iOS icon have a background?", a: "The App Store rejects transparent icons, so iOS sizes are flattened onto the colour you choose." },
      { q: "Does it create Contents.json for Xcode?", a: "No. Drag the PNGs into the matching slots of your AppIcon set, or use Xcode's single-size 1024 px icon option." },
      { q: "Does it create Android adaptive icons?", a: "It creates the standard ic_launcher PNGs. Adaptive icons need separate foreground and background layers made in Android Studio." },
      { q: "Is my image uploaded?", a: "No." },
    ],
  },

  "split-bill-calculator": {
    title: "Split Bill Calculator: Divide a Bill With Tip",
    description: "Split a restaurant bill between friends, with tax and tip added, each share rounded up to the cent so the bill is always covered. Free and instant.",
    intro: [
      "Enter the bill total, the number of people, tax (if it isn't already included) and the tip percentage, and see what each person pays, the full total and the small rounding surplus. Shares are rounded up to the cent, so together you always cover the bill.",
      "A 120 bill for 4 people with a 10% tip comes to 132, so 33 each.",
    ],
    steps: ["Enter the bill total.", "Enter the number of people, tax % (if not included) and tip %.", "Read each person's share."],
    sections: [
      {
        h: "How it's calculated",
        body: [
          { code: "Total = bill × (1 + tax%) × (1 + tip%)\nEach = total ÷ people, rounded up to the cent\n\n100 + 8% tax + 20% tip = 129.60; for 3 people that's 43.20 each" },
          "The tip is applied after tax here. If you prefer to tip on the pre-tax amount, enter tax as 0 and add it to the bill yourself, or use the Tip Calculator for the tip alone.",
        ],
      },
      {
        h: "Splitting fairly",
        body: [
          {
            list: [
              "Even split: quickest when everyone ordered similarly.",
              "Itemised: if orders differ a lot, add up each person's items, then apply the same tax and tip percentage to each subtotal.",
              "Shared starters or bottles: split those evenly and add to each person's items.",
            ],
          },
          "For percentages in general, the Percentage Calculator; to add sales tax to a price first, the Sales Tax Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How do I split a bill evenly?", a: "Enter the total and the number of people. Tax and tip are added, then divided." },
      { q: "Why is there a rounding surplus?", a: "Shares are rounded up to the cent so the total is always covered; the surplus is a few cents at most." },
      { q: "Should tax be included?", a: "Leave tax at 0 if the bill already includes it (as in most of Europe); enter your rate if it's added at the end (as in the US)." },
      { q: "Can I split unevenly?", a: "Work out each person's subtotal, then apply the tax and tip percentages to it." },
      { q: "Which currency does it use?", a: "Any; set the symbol or leave it blank." },
    ],
  },
};
