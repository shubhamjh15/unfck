import type { Guide } from "./types";

/** Batch 49 (week and gitignore examples are real outputs). */
export const TOP_GUIDES_49: Record<string, Guide> = {
  "ratio-simplifier": {
    title: "Ratio Simplifier: Reduce Ratios to Lowest Terms",
    description: "Simplify any ratio to its lowest whole numbers: 1920:1080 = 16:9, 4:6:10 = 2:3:5, 1.5:2 = 3:4. Works with three or more parts and with decimals.",
    intro: [
      "Type a ratio with two or more parts and get it in lowest whole-number terms, plus each part as a fraction of the whole. 1920:1080 simplifies to 16:9; 4:6:10 to 2:3:5 (that's 2/10, 3/10 and 5/10 of the total); and decimals work too, so 1.5:2 becomes 3:4.",
      "Exact integer arithmetic means there's no rounding, however big the numbers.",
    ],
    steps: ["Type the ratio with colons, like 12:18 or 4:6:10.", "Read the simplified ratio and the fractions of the whole."],
    sections: [
      {
        h: "How it works",
        body: [
          "Divide every part by their greatest common divisor. For 1920:1080, the GCD is 120: 1920 ÷ 120 = 16 and 1080 ÷ 120 = 9. Decimals are first scaled up to whole numbers (1.5:2 → 3:4).",
          {
            table: {
              columns: ["Ratio", "Simplified", "Where you see it"],
              rows: [
                ["1920:1080", "16:9", "Widescreen video"],
                ["1080:1350", "4:5", "Instagram portrait posts"],
                ["2560:1080", "64:27", "Ultrawide monitors (often called 21:9)"],
                ["6000:4000", "3:2", "Camera photos"],
                ["750:1000", "3:4", "Recipes and mixtures"],
              ],
            },
          },
          "Find the GCD on its own with the GCD Calculator. To scale a ratio up or down, use the Ratio Calculator; to solve a missing value, the Proportion Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How do I simplify a ratio?", a: "Divide all parts by their greatest common divisor. 12:18 ÷ 6 = 2:3." },
      { q: "Can I simplify a ratio with three parts?", a: "Yes: 4:6:10 becomes 2:3:5." },
      { q: "What about decimals?", a: "They're converted to whole numbers first: 0.5:1.25 = 2:5." },
      { q: "What is 1920 by 1080 as a ratio?", a: "16:9." },
      { q: "Can I type fractions like 1/2?", a: "Use colons between parts and decimals for fractions (0.5), since the slash is treated as a separator." },
    ],
  },

  "gitignore-generator": {
    title: ".gitignore Generator: Templates for Any Stack",
    description: "Generate a .gitignore by ticking your languages, tools and OS: Node, Python, Java, Go, Rust, .NET, PHP, Ruby, Swift, Android, Unity, VS Code and more.",
    intro: [
      "Tick the languages, frameworks, editors and operating systems in your project and get one combined .gitignore, with each section labelled. Options include Node.js, Python, Java, Go, Rust, .NET, PHP, Ruby, Swift/Xcode, Android, Unity, Terraform, VS Code, JetBrains, macOS, Windows and Linux.",
      "It keeps build output, dependencies, caches, local environment files and OS clutter out of your repository.",
    ],
    steps: ["Tick everything your project uses (language, editor, OS).", "Copy the result.", "Save it as .gitignore in your repository root."],
    sections: [
      {
        h: "Example: Node.js + macOS",
        body: [
          { code: "# Node\nnode_modules/\nnpm-debug.log*\ndist/\nbuild/\ncoverage/\n.env\n.env.*.local\n.next/\n*.tsbuildinfo\n\n# macOS\n.DS_Store\n.AppleDouble\n._*\n.Spotlight-V100" },
        ],
      },
      {
        h: "Good practice",
        body: [
          {
            list: [
              "Always ignore .env files with secrets; commit an .env.example instead.",
              "Ignore build output and dependencies; they can be recreated.",
              "Put personal editor and OS files in your global gitignore (git config --global core.excludesFile) so every repo benefits.",
              "Already committed a file? Adding it to .gitignore isn't enough: run git rm --cached file, then commit.",
            ],
          },
          "Setting up a project? The Dockerfile Generator and Nginx Config Generator create other common config files.",
        ],
      },
    ],
    faq: [
      { q: "Where does .gitignore go?", a: "In the root of your repository; subfolders can have their own too." },
      { q: "Why is a file still tracked after adding it to .gitignore?", a: "It was committed before. Run git rm --cached <file> and commit." },
      { q: "Can I combine several languages?", a: "Yes, tick them all; sections are merged into one file." },
      { q: "Should I commit .gitignore?", a: "Yes, so the whole team shares the same rules." },
      { q: "How do I ignore a folder?", a: "Add its name with a trailing slash, like logs/." },
    ],
  },

  "trim-lines": {
    title: "Trim Lines: Remove Spaces at Both Ends",
    description: "Remove leading and trailing spaces and tabs from every line of text at once, keeping the lines themselves. For lists, code, CSV columns and copied text.",
    intro: [
      "Paste text and every line has the whitespace at its start and end removed, while the line breaks and the text in between are kept. Indented lists, copied columns and lines with stray trailing spaces come out clean.",
    ],
    steps: ["Paste the text.", "Copy the trimmed result."],
    sections: [
      {
        h: "When it helps",
        body: [
          {
            list: [
              "Lists copied from PDFs, emails or web pages that carry indentation.",
              "Values with trailing spaces that break matching, lookups or deduplication.",
              "Code or config where trailing whitespace shows in diffs.",
            ],
          },
          {
            table: {
              columns: ["Need", "Tool"],
              rows: [
                ["Only the start of lines", "Remove Leading Spaces"],
                ["Only the end of lines", "Remove Trailing Spaces"],
                ["Double spaces inside lines too", "Remove Extra Spaces"],
                ["Hidden characters and curly quotes", "Text Cleaner"],
                ["Blank lines", "Remove Empty Lines"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "Does it remove spaces between words?", a: "No, only at the start and end of each line." },
      { q: "Are tabs removed?", a: "Yes, leading and trailing tabs and other whitespace are trimmed." },
      { q: "Does it remove blank lines?", a: "No; blank lines stay, empty. Use Remove Empty Lines for that." },
      { q: "How do I trim in Excel?", a: "=TRIM(A1) removes leading, trailing and doubled spaces." },
      { q: "Is my text uploaded?", a: "No." },
    ],
  },

  "remove-emoji": {
    title: "Emoji Remover: Strip Emoji From Text",
    description: "Remove all emoji from text, including flags, skin tones and combined emoji like 👨‍👩‍👧, while keeping letters, numbers, punctuation and accents. Instant.",
    intro: [
      "Paste text and every emoji is removed, including multi-part ones: flags, skin-tone variants and family or profession emoji joined with zero-width joiners. Letters in any language, numbers, punctuation and accents are kept, and double spaces left behind are tidied.",
      "Useful for cleaning social posts, chat exports, product titles, usernames and data before importing it into systems that can't handle emoji.",
    ],
    steps: ["Paste the text.", "Copy the cleaned result."],
    sections: [
      {
        h: "Why emoji cause problems",
        body: [
          {
            list: [
              "Older databases (like MySQL with utf8 instead of utf8mb4) reject 4-byte characters.",
              "Character limits: one emoji can count as 2 or more characters (see the Character Counter).",
              "Search, sorting and exports to CSV or old Excel versions can garble them.",
              "Screen readers announce each emoji's name, which clutters text.",
            ],
          },
          "For other cleanups, use the Text Cleaner (invisible characters, curly quotes) or the Punctuation Remover.",
        ],
      },
    ],
    faq: [
      { q: "Does it remove symbols like © or ™?", a: "Yes. ©, ®, ™ and ★ are classed as emoji-capable pictographs in Unicode, so they're removed too; plain symbols like ✓, # and & are kept." },
      { q: "Does it remove emoji flags?", a: "Yes, flags made of regional indicator letters are removed." },
      { q: "What happens to spaces?", a: "Double spaces left by removed emoji are collapsed to one." },
      { q: "Can it remove emoji from a CSV?", a: "Yes, paste the CSV text, then copy it back." },
      { q: "Is my text uploaded?", a: "No." },
    ],
  },

  "image-compare": {
    title: "Image Compare: Before/After Slider and Diff",
    description: "Compare two images with a before/after slider, side by side, blink mode, or a pixel-difference map showing the % changed. Zoom up to 6×. No upload.",
    intro: [
      "Load a before and an after image and compare them four ways: a slider that wipes between them (horizontal or vertical), side by side, blink (flipping back and forth so tiny changes jump out), and a difference map that highlights every changed pixel with the percentage changed and the mean difference. Zoom up to 6× for detail.",
      "Use it to check compression quality, review photo edits, catch visual regressions in screenshots, or spot the difference. Images stay on your device.",
    ],
    steps: ["Load the before and after images.", "Choose slider, side by side, blink or difference.", "Zoom in to inspect."],
    sections: [
      {
        h: "Which mode when",
        body: [
          {
            table: {
              columns: ["Mode", "Best for"],
              rows: [
                ["Slider", "Before/after edits, retouching, showing clients"],
                ["Side by side", "Overall look and colour"],
                ["Blink", "Small shifts in layout or position"],
                ["Difference", "Exact changes, compression artefacts, QA"],
              ],
            },
          },
          "Images of different sizes are compared as displayed; for pixel-exact diffs, use images with the same dimensions. Check sizes with Image Dimensions & Info, compress with the Image Compressor, and edit with the Photo Editor.",
        ],
      },
    ],
    faq: [
      { q: "How do I compare two images for differences?", a: "Load both and choose Difference: changed pixels are highlighted with the % changed." },
      { q: "Can I make a before/after slider?", a: "Yes, the slider mode wipes between the two images." },
      { q: "Do the images need to be the same size?", a: "For accurate pixel differences, yes." },
      { q: "Can I compare screenshots of web pages?", a: "Yes, it's a handy visual regression check." },
      { q: "Are my images uploaded?", a: "No." },
    ],
  },

  "week-number-calculator": {
    title: "Week Number Calculator: What Week Is It?",
    description: "Find the ISO week number for any date, plus the US Sunday-start week, day of the year, quarter and the week's Monday–Sunday range. 2026 has 53 ISO weeks.",
    intro: [
      "Pick a date and see its ISO 8601 week number (used across Europe and in business software), the US-style Sunday-start week number, the day of the year, the quarter and the exact date range of that week. 11 December 2026 is ISO week 50 (2026-W50-5), day 345 of 365, in Q4, in the week running 7–13 December.",
      "Watch the edges of the year: 1 January 2027 belongs to ISO week 53 of 2026, because 2026 is one of the years with 53 ISO weeks.",
    ],
    steps: ["Pick a date (today is the default).", "Read the ISO week, US week, day of year, quarter and week range."],
    sections: [
      {
        h: "ISO weeks vs US weeks",
        body: [
          {
            table: {
              columns: ["", "ISO 8601", "US style"],
              rows: [
                ["Week starts", "Monday", "Sunday"],
                ["Week 1 is", "The week containing the first Thursday", "The week containing 1 January"],
                ["Weeks per year", "52 or 53", "52 or 53 (partial weeks at the ends)"],
                ["Used by", "Europe, ISO standards, Excel ISOWEEKNUM", "US calendars, Excel WEEKNUM default"],
              ],
            },
          },
        ],
      },
      {
        h: "In spreadsheets and code",
        body: [
          { code: "Excel / Sheets: =ISOWEEKNUM(A1)  (US style: =WEEKNUM(A1))\nPython: date.isocalendar().week\nJavaScript: no built-in; use a date library or this tool" },
          "For the weekday of any date use the Day of the Week Calculator; to add or subtract weeks, the Date Calculator (Add / Subtract); for working days, the Business Days Calculator.",
        ],
      },
    ],
    faq: [
      { q: "What week number is it today?", a: "Open the tool: today's ISO and US week numbers are shown." },
      { q: "Why does 1 January show week 52 or 53?", a: "In ISO weeks, early January days belong to the previous year's last week if that week has its Thursday in the old year." },
      { q: "How many weeks are in a year?", a: "52 or 53 ISO weeks. 2026 has 53." },
      { q: "What is a Kalenderwoche (KW)?", a: "The German name for the ISO calendar week." },
      { q: "What's the quarter of a date?", a: "Q1 is January–March, Q2 April–June, Q3 July–September and Q4 October–December." },
    ],
  },
};
