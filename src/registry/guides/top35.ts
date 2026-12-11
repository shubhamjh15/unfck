import type { Guide } from "./types";

/** Batch 35. */
export const TOP_GUIDES_35: Record<string, Guide> = {
  "stone-to-kg": {
    title: "Stone to kg Converter: Stones and Pounds to kg",
    description: "Convert stone to kilograms: 1 st = 6.35 kg. Body weight chart from 8 to 20 stone, plus how to convert stones and pounds together. Exact UK definition.",
    intro: [
      "Enter a weight in stone and get kilograms. One stone is exactly 14 pounds, which is 6.35029318 kg. 10 stone is 63.5 kg and 12 stone is 76.2 kg.",
      "Stones are still the everyday unit for body weight in the UK and Ireland, while doctors, gyms and the rest of the world use kilograms.",
    ],
    steps: ["Enter the weight in stone (decimals allowed, e.g. 11.5).", "Read the kilograms.", "For stones and pounds, see the method below."],
    sections: [
      {
        h: "Stone to kg chart",
        body: [
          {
            table: {
              columns: ["Stone", "kg", "Stone", "kg"],
              rows: [
                [8, "50.80", 14, "88.90"],
                [9, "57.15", 15, "95.25"],
                [10, "63.50", 16, "101.60"],
                [11, "69.85", 17, "107.95"],
                [12, "76.20", 18, "114.31"],
                [13, "82.55", 20, "127.01"],
              ],
            },
          },
        ],
      },
      {
        h: "Stones and pounds to kg",
        body: [
          { code: "kg = (stone × 14 + pounds) × 0.45359237\n\n11 st 6 lb = 160 lb = 72.57 kg" },
          "Going the other way? kg to Stone. For pounds alone, lbs to kg; for every weight unit, the Weight Converter. Tracking your health? The BMI Calculator takes kg or pounds.",
        ],
      },
    ],
    faq: [
      { q: "How many kg is 1 stone?", a: "6.35 kg (exactly 6.35029318 kg)." },
      { q: "How many pounds in a stone?", a: "14." },
      { q: "What is 10 stone in kg?", a: "63.5 kg." },
      { q: "How do I convert 12 stone 7 lb to kg?", a: "12 × 14 + 7 = 175 lb, × 0.4536 = 79.38 kg." },
      { q: "Is stone used outside the UK?", a: "Mainly in the UK and Ireland for body weight. Elsewhere, kilograms or pounds are used." },
    ],
  },

  "mode-calculator": {
    title: "Mode Calculator: Most Frequent Value in a List",
    description: "Find the mode of a list of numbers: the value that appears most often, with how many times. Handles several modes and lists with no mode. Examples and Excel.",
    intro: [
      "Paste numbers in any order and get the mode (the value that occurs most often) and how many times it appears. If two or more values tie, all of them are listed (bimodal or multimodal); if every value appears once, there's no mode, and the calculator says so.",
      "For 3, 7, 7, 2, 9, 7, 2 the mode is 7, appearing 3 times.",
    ],
    steps: ["Paste the numbers.", "Read the mode and its count."],
    sections: [
      {
        h: "Examples",
        body: [
          {
            table: {
              columns: ["Data", "Mode", "Why"],
              rows: [
                ["3, 7, 7, 2, 9, 7, 2", "7", "Appears 3 times"],
                ["1, 2, 2, 3, 3", "2, 3", "Tie: bimodal"],
                ["4, 8, 15, 16, 23, 42", "No mode", "Every value appears once"],
                ["5, 5, 5, 5", "5", "Only value"],
              ],
            },
          },
        ],
      },
      {
        h: "When the mode is useful",
        body: [
          "The mode is the only average that works for categories (the most common shoe size, survey answer or product sold). For numbers, it shows the most typical value, but it can sit far from the centre. Compare it with the mean in the Average Calculator and the middle value in the Median Calculator, or see all three in the Statistics Calculator. To count how often every value appears, the Word Frequency Counter works on any list.",
          { code: "Excel: =MODE.SNGL(A1:A20) (one mode), =MODE.MULT(A1:A20) (all modes)" },
        ],
      },
    ],
    faq: [
      { q: "How do I find the mode?", a: "Count how many times each value appears; the one with the highest count is the mode." },
      { q: "Can there be more than one mode?", a: "Yes. Two modes is bimodal, more is multimodal; all are listed." },
      { q: "What if no number repeats?", a: "Then there's no mode." },
      { q: "Can the mode be a decimal?", a: "Yes, if that decimal value repeats most." },
      { q: "Mean, median or mode: which should I use?", a: "Mean for symmetric data, median for skewed data like incomes, mode for the most common value or category." },
    ],
  },

  "number-base-converter": {
    title: "Number Base Converter: Binary, Octal, Decimal, Hex",
    description: "Convert numbers between binary, octal, decimal, hexadecimal, base 36 and any base from 2 to 36, all at once. Exact for huge numbers with BigInt.",
    intro: [
      "Enter a number, choose the base it's written in, and see it in binary, octal, decimal, hexadecimal and base 36 at once, plus any other base from 2 to 36 you ask for. 255 in decimal is 11111111 in binary, 377 in octal, FF in hex and 73 in base 36.",
      "Conversions use BigInt, so numbers of any size stay exact, and negative numbers are supported. Prefixes like 0x and 0b are accepted, and spaces or underscores between digit groups are ignored.",
    ],
    steps: ["Enter the number.", "Choose its base (2, 8, 10, 16 or any 2–36).", "Read every conversion, and optionally add another base."],
    sections: [
      {
        h: "Bases at a glance",
        body: [
          {
            table: {
              columns: ["Base", "Digits", "Used for", "255 is"],
              rows: [
                ["2 (binary)", "0–1", "Bits, flags, low-level code", "11111111"],
                ["8 (octal)", "0–7", "Unix file permissions (chmod 755)", "377"],
                ["10 (decimal)", "0–9", "Everyday numbers", "255"],
                ["16 (hex)", "0–9, A–F", "Bytes, colours, memory addresses", "FF"],
                ["36", "0–9, A–Z", "Short IDs and URL slugs", "73"],
              ],
            },
          },
        ],
      },
      {
        h: "How base conversion works",
        body: [
          "To convert from decimal, divide by the target base repeatedly and read the remainders backwards. To convert to decimal, multiply each digit by the base raised to its position: FF = 15 × 16 + 15 = 255.",
          "For single conversions with charts, use Decimal to Binary, Decimal to Hex, Binary to Decimal or Hex to Decimal. For text rather than numbers, Text to Binary.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert binary to decimal?", a: "Set the input base to 2 and enter the binary number; the decimal value is shown with the others." },
      { q: "What is base 36?", a: "A base using 0–9 then A–Z, the most compact case-insensitive alphanumeric base." },
      { q: "Can I convert fractions?", a: "No, whole numbers only." },
      { q: "Is there a size limit?", a: "No practical limit; BigInt keeps every digit exact." },
      { q: "What does chmod 755 mean in binary?", a: "Each octal digit is 3 bits: 7 = 111 (read, write, execute), 5 = 101 (read, execute)." },
    ],
  },

  "markdown-table-generator": {
    title: "Markdown Table Generator: Empty Table Template",
    description: "Generate an empty Markdown table with the rows and columns you need, aligned left, centre or right. Ready for GitHub, READMEs, Notion and docs.",
    intro: [
      "Choose the number of rows and columns and the alignment, and get a ready-made Markdown table skeleton to fill in: header row, separator row and body rows, neatly laid out. Paste it into a GitHub README, issue, pull request, Notion page, Obsidian note or docs site.",
      "Already have the data in a spreadsheet? CSV to Markdown Table converts it directly.",
    ],
    steps: ["Set rows, columns and alignment.", "Copy the table.", "Fill in the cells in your editor."],
    sections: [
      {
        h: "Markdown table syntax",
        body: [
          { code: "| Name  | Role   | Score |\n| :---- | :----: | ----: |\n| Ada   | Admin  |    98 |\n| Linus | Editor |    87 |" },
          {
            table: {
              columns: ["Separator", "Alignment"],
              rows: [[":---", "Left"], [":---:", "Centre"], ["---:", "Right"], ["---", "Default (usually left)"]],
            },
          },
          "Cells don't need to line up for the table to work, but aligned pipes are easier to edit. Escape a pipe inside a cell as \\|.",
        ],
      },
      {
        h: "Related tools",
        body: [
          "Tidy an existing table with the Markdown Formatter, convert spreadsheet data with CSV to Markdown Table, or turn an HTML table into CSV with HTML Table to CSV. For an HTML table instead, the HTML Table Generator.",
        ],
      },
    ],
    faq: [
      { q: "How do I make a table in Markdown?", a: "Use pipes for columns and a separator row of dashes under the header. Generate the skeleton here." },
      { q: "Does GitHub support Markdown tables?", a: "Yes, GitHub Flavored Markdown supports them in READMEs, issues, PRs and comments." },
      { q: "Can I merge cells?", a: "No, Markdown tables don't support merged cells. Use an HTML table for that." },
      { q: "How do I add a line break inside a cell?", a: "Use <br> inside the cell; plain newlines end the row." },
      { q: "Can I convert Excel to a Markdown table?", a: "Save or copy it as CSV and use CSV to Markdown Table." },
    ],
  },

  "underline-text-generator": {
    title: "Underline Text Generator: Copy and Paste",
    description: "Underline text with Unicode combining marks to paste into Instagram, X, Facebook, bios and posts where formatting isn't available. Works with any characters.",
    intro: [
      "Type text and get an underlined version, made by adding a Unicode \"combining low line\" under every character, so it works with letters, numbers and symbols alike. Paste it into social bios, captions, comments and titles where there's no formatting toolbar.",
      "The look varies a little by app and font: in some the line is continuous, in others it shows small gaps between letters.",
    ],
    steps: ["Type or paste your text.", "Copy the underlined result.", "Paste it into your post or bio."],
    sections: [
      {
        h: "Use it sparingly",
        body: [
          {
            list: [
              "On the web, underlined text looks like a link; use it for headings or emphasis, not long passages.",
              "Screen readers may skip or misread the combining marks, so don't use it for essential information.",
              "Search can't reliably match underlined words.",
            ],
          },
          "Other text effects: Strikethrough Text Generator, Bold Text Generator and Italic Text Generator.",
        ],
      },
    ],
    faq: [
      { q: "How do I underline text on Instagram?", a: "Generate it here and paste it into your caption or bio." },
      { q: "Why are there gaps in the underline?", a: "Each character gets its own mark, and some fonts don't join them up perfectly." },
      { q: "How do I underline in Word or Google Docs?", a: "Ctrl + U (Cmd + U on Mac)." },
      { q: "Does it work in WhatsApp?", a: "Yes, the Unicode marks paste into WhatsApp, which has no native underline." },
      { q: "Can I underline emoji?", a: "The mark is added, but it rarely lines up well under emoji." },
    ],
  },

  "json-minifier": {
    title: "JSON Minifier: Compress JSON to One Line",
    description: "Minify JSON by removing all unnecessary whitespace and line breaks, and see how many characters you saved. Validates as it goes. Runs privately in your browser.",
    intro: [
      "Paste formatted JSON and get it minified to a single line with all unnecessary whitespace removed, plus how many characters you saved. The JSON is parsed first, so invalid JSON is caught with an error instead of being mangled.",
      "Use it to shrink payloads, embed JSON in config files, environment variables or HTML attributes, or paste compact JSON into a chat. Nothing is uploaded.",
    ],
    steps: ["Paste the JSON.", "Copy the minified result.", "Check how many characters were saved."],
    sections: [
      {
        h: "Example",
        body: [
          { code: "{\n  \"name\": \"Ada\",\n  \"tags\": [\n    \"admin\",\n    \"ops\"\n  ]\n}\n\n→ {\"name\":\"Ada\",\"tags\":[\"admin\",\"ops\"]}" },
          "Spaces inside string values are kept: only whitespace between tokens is removed, so the data is identical.",
        ],
      },
      {
        h: "When to minify (and when not)",
        body: [
          {
            list: [
              "APIs and files served over the web are usually gzip- or Brotli-compressed, which removes most of the whitespace saving anyway; minify for config, storage or embedding.",
              "Keep a formatted copy for humans and version control.",
              "To read minified JSON, expand it again with the JSON Formatter; check syntax with the JSON Validator.",
            ],
          },
          "For JavaScript, CSS and HTML, use the JavaScript Minifier, CSS Minifier and HTML Minifier.",
        ],
      },
    ],
    faq: [
      { q: "Does minifying change the data?", a: "No, only whitespace between tokens is removed." },
      { q: "Can I un-minify JSON?", a: "Yes, paste it into the JSON Formatter." },
      { q: "Does it remove comments?", a: "Strict JSON can't contain comments, so JSON with comments is reported as invalid. Remove them first." },
      { q: "How much smaller will it be?", a: "Typically 10–30% for pretty-printed JSON, depending on indentation and nesting." },
      { q: "Is my JSON uploaded?", a: "No." },
    ],
  },
};
