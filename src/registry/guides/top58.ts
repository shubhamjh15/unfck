import type { Guide } from "./types";

/** Batch 58 (SQL, Base58 and shade examples are real outputs). */
export const TOP_GUIDES_58: Record<string, Guide> = {
  "base58-decoder": {
    title: "Base58 Decoder: Decode Bitcoin-Alphabet Base58",
    description: "Decode Base58 (the Bitcoin alphabet, no 0, O, I or l) back to text. Cn8eVZg decodes to hello. For crypto addresses, IPFS hashes and short IDs. Runs locally.",
    intro: [
      "Paste a Base58 string and get the decoded text (as UTF-8). Base58 uses the Bitcoin alphabet: digits and letters without the look-alikes 0, O, I and l, so strings are easy to read and copy by hand. \"Cn8eVZg\" decodes to \"hello\".",
      "Base58 appears in Bitcoin and Solana addresses, IPFS content IDs and many short-ID systems. Decoding happens in your browser.",
    ],
    steps: ["Paste the Base58 text.", "Read the decoded result.", "To encode, use the Base58 Encoder."],
    sections: [
      {
        h: "Good to know",
        body: [
          {
            list: [
              "Many Base58 strings encode binary data (keys, hashes), so decoding shows unreadable characters; that's expected.",
              "Bitcoin addresses use Base58Check, which adds a version byte and checksum inside the data.",
              "Invalid characters (0, O, I, l, +, /) mean the string isn't Base58.",
            ],
          },
          "For other encodings, try the Base64 Decoder or Base32 Decoder.",
        ],
      },
    ],
    faq: [
      { q: "What is Base58?", a: "An encoding using 58 easily distinguished characters, designed to avoid mistakes when people read or type it." },
      { q: "Why does my output look like gibberish?", a: "The data is binary, such as a key or hash, not text." },
      { q: "Can it validate a Bitcoin address?", a: "No, it decodes the characters; address validation also checks the Base58Check checksum." },
      { q: "Which alphabet does it use?", a: "The Bitcoin alphabet: 123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz." },
      { q: "Is my input uploaded?", a: "No." },
    ],
  },

  "tailwind-color-generator": {
    title: "Tailwind Color Scale Generator: 50 to 950",
    description: "Turn one brand colour into an even 11-step shade scale (50–950) built in OKLCH, with CSS variables and a Tailwind config block ready to paste.",
    intro: [
      "Enter your brand colour and a name, and get eleven shades from 50 (lightest) to 950 (darkest), output as CSS custom properties and as a Tailwind config block. The steps sit at fixed OKLCH lightness levels with your hue, and chroma eases off at the extremes so light tints don't look garish and dark shades don't turn muddy.",
      "Because each step is at a fixed lightness, every colour you generate this way has shades that line up with each other, so contrast between steps is predictable across your whole palette.",
    ],
    steps: ["Enter the brand colour and a name (like brand or primary).", "Copy the CSS variables or the Tailwind config.", "Use the shades in your components (bg-brand-500, text-brand-900)."],
    sections: [
      {
        h: "Example: #0b6e4f",
        body: [
          { code: ":root {\n  --brand-50: #e3fff1;\n  --brand-100: #d7f3e5;\n  --brand-200: #b4e4ce;\n  --brand-300: #7ed2ae;\n  --brand-400: #61b592;\n  --brand-500: #449977;\n  --brand-600: #247d5d;\n  --brand-700: #006548;\n  --brand-800: #004c35;\n  --brand-900: #003523;\n  --brand-950: #001f13;\n}" },
          "Your exact input colour may fall between two steps (here between 600 and 700); keep it as a separate brand token if it must be exact.",
        ],
      },
      {
        h: "Using the scale",
        body: [
          {
            table: {
              columns: ["Steps", "Typical use"],
              rows: [["50–100", "Page and card backgrounds"], ["200–300", "Borders, hover backgrounds"], ["400–600", "Buttons, links, icons"], ["700–900", "Text on light backgrounds, dark UI surfaces"], ["950", "Darkest backgrounds"]],
            },
          },
          "Check text/background pairs with the Color Contrast Checker; for harmonious accent colours, the Color Palette Generator; to tweak a single colour, the Color Studio.",
        ],
      },
    ],
    faq: [
      { q: "How do I add custom colours to Tailwind?", a: "Paste the generated colors block into theme.extend.colors in tailwind.config.js (or use the CSS variables with Tailwind v4's @theme)." },
      { q: "Why OKLCH?", a: "It keeps lightness steps perceptually even across hues, so blue-500 and green-500 look equally strong." },
      { q: "Is my exact colour in the scale?", a: "Not necessarily; it's used for hue and chroma, and the steps sit at fixed lightness levels." },
      { q: "Can I generate several colours?", a: "Yes, one at a time with different names." },
      { q: "Is anything uploaded?", a: "No." },
    ],
  },

  "epub-to-text": {
    title: "EPUB to Text: Extract an Ebook as TXT, HTML or MD",
    description: "Extract the full text of an EPUB ebook in reading order as plain text, HTML or Markdown, with the title and author. DRM-free EPUBs only. Runs in your browser.",
    intro: [
      "Drop a DRM-free .epub ebook and get its entire text in reading order (chapters follow the book's spine), with the title and author at the top. Choose plain text, HTML or Markdown output. Images are removed.",
      "Useful for word counts, text-to-speech, translation, quoting, accessibility tools, or reading on devices that don't support EPUB. The book never leaves your device.",
    ],
    steps: ["Drop the .epub file.", "Choose TXT, HTML or Markdown.", "Copy or download the text."],
    sections: [
      {
        h: "Good to know",
        body: [
          {
            list: [
              "DRM-protected books (from Kindle, Apple Books or many store purchases) can't be read; only DRM-free EPUBs work.",
              "An EPUB is a ZIP of HTML chapters; this tool follows the book's reading order rather than file order.",
              "Footnotes and tables come through as text; illustrations don't.",
            ],
          },
          "Count words and reading time with the Word Counter and Reading Time Calculator. For Word documents, use Word to Text.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert EPUB to TXT?", a: "Drop the EPUB here, choose Text and download." },
      { q: "Why won't my ebook open?", a: "It's probably DRM-protected; those can't be converted." },
      { q: "Are images kept?", a: "No, only text." },
      { q: "Can I get Markdown with headings?", a: "Yes, choose Markdown output." },
      { q: "Is my book uploaded?", a: "No." },
    ],
  },

  "csv-to-sql": {
    title: "CSV to SQL: Generate INSERT Statements",
    description: "Turn a CSV into SQL INSERT statements, with an optional CREATE TABLE using detected column types. Quoting for standard SQL or MySQL, batched inserts, NULLs.",
    intro: [
      "Paste or open a CSV, name the table, and get SQL ready to run: an optional CREATE TABLE with column types detected from the data (INTEGER, NUMERIC, BOOLEAN, TEXT) and INSERT statements batched in groups of rows. Empty cells become NULL, numbers stay unquoted, and quotes inside text are escaped ('O''Neil').",
      "Choose identifier quoting for standard SQL (PostgreSQL, SQLite, SQL Server) or MySQL backticks. Nothing is uploaded.",
    ],
    steps: ["Paste the CSV.", "Set the table name, quoting style, CREATE TABLE and rows per INSERT.", "Copy or download the SQL."],
    sections: [
      {
        h: "Example",
        body: [
          { code: "name,email,age\nAna,ana@example.com,31\nO'Neil,,40\n\n→\nCREATE TABLE \"users\" (\n  \"name\" TEXT,\n  \"email\" TEXT,\n  \"age\" INTEGER\n);\n\nINSERT INTO \"users\" (\"name\", \"email\", \"age\") VALUES\n  ('Ana', 'ana@example.com', 31),\n  ('O''Neil', NULL, 40);" },
          "Review detected types before running on a real database, and add keys and constraints as needed. For large imports, native bulk loaders (COPY in PostgreSQL, LOAD DATA in MySQL) are faster. Format the result with the SQL Formatter, or check the CSV first with the CSV Validator.",
        ],
      },
    ],
    faq: [
      { q: "How do I import a CSV into SQL?", a: "Generate INSERT statements here and run them, or use your database's bulk import for very large files." },
      { q: "How are empty cells handled?", a: "As NULL." },
      { q: "Does it escape quotes?", a: "Yes, single quotes are doubled, which is standard SQL." },
      { q: "Which databases does it work with?", a: "Standard quoting suits PostgreSQL, SQLite and SQL Server; choose MySQL for backticks." },
      { q: "Is my data uploaded?", a: "No." },
    ],
  },

  "angle-converter": {
    title: "Angle Converter: Degrees, Radians, Gradians",
    description: "Convert angles between degrees, radians, gradians, turns, arcminutes and arcseconds, and see every unit at once. For maths, CSS, surveying and astronomy.",
    intro: [
      "Enter an angle, pick its unit and the unit you want, and see the result plus every other unit: degrees, radians, gradians (gon), turns, arcminutes and arcseconds. 90° is π/2 = 1.5708 rad, 100 gradians and 0.25 turns.",
    ],
    steps: ["Enter the angle.", "Choose the units to convert from and to.", "Read the result and the full list."],
    sections: [
      {
        h: "Units",
        body: [
          {
            table: {
              columns: ["Unit", "Full circle", "Used in"],
              rows: [
                ["Degree (°)", "360", "Everyday, navigation, CSS"],
                ["Radian", "2π ≈ 6.2832", "Maths, physics, programming"],
                ["Gradian (gon)", "400", "Surveying in some countries"],
                ["Turn", "1", "CSS rotate(0.25turn)"],
                ["Arcminute (′)", "21,600", "Astronomy, GPS, optics"],
                ["Arcsecond (″)", "1,296,000", "Astronomy, precise surveying"],
              ],
            },
          },
          "Quick pages: Degrees to Radians and Radians to Degrees. To measure an angle on screen, the Online Protractor; for triangle angles from sides, the Triangle Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert degrees to radians?", a: "Multiply by π/180." },
      { q: "What is a gradian?", a: "1/400 of a turn, so a right angle is 100 gradians." },
      { q: "How do I convert decimal degrees to minutes and seconds?", a: "The decimal part × 60 gives minutes, and that decimal part × 60 gives seconds: 12.5° = 12° 30′." },
      { q: "What units does CSS accept?", a: "deg, rad, grad and turn." },
      { q: "Is anything uploaded?", a: "No." },
    ],
  },

  "guntha-to-sqft": {
    title: "Guntha to Square Feet Converter",
    description: "Convert guntha to square feet: 1 guntha = 1,089 sq ft (101.17 m²). Land chart for Maharashtra, Gujarat and Karnataka, plus guntha to acres and square metres.",
    intro: [
      "Enter an area in guntha and get square feet. One guntha is 1,089 square feet, or about 101.17 square metres, and 40 guntha make one acre (43,560 sq ft). It's the unit used for agricultural and residential plots in Maharashtra, Gujarat, Karnataka, Telangana and parts of Andhra Pradesh.",
    ],
    steps: ["Enter the area in guntha.", "Read the result in square feet.", "For acres, hectares or m², use the Area Converter."],
    sections: [
      {
        h: "Guntha chart",
        body: [
          {
            table: {
              columns: ["Guntha", "Square feet", "Square metres", "Acres"],
              rows: [
                ["1", "1,089", "101.17", "0.025"],
                ["2", "2,178", "202.34", "0.05"],
                ["5", "5,445", "505.86", "0.125"],
                ["10", "10,890", "1,011.71", "0.25"],
                ["20", "21,780", "2,023.43", "0.5"],
                ["40", "43,560", "4,046.86", "1"],
              ],
            },
          },
          "A guntha is 33 × 33 feet, the area of one square \"chain\" (66 ft) divided by four. Local land records sometimes use slightly different values, so check the 7/12 extract or the registry for legal purposes.",
          "Related: Acres to Square Feet, Acres to Hectares and Square Feet to Square Meters.",
        ],
      },
    ],
    faq: [
      { q: "How many square feet is 1 guntha?", a: "1,089 square feet." },
      { q: "How many guntha make an acre?", a: "40 guntha = 1 acre." },
      { q: "How many square metres is 1 guntha?", a: "About 101.17 m²." },
      { q: "What is 1 guntha in cents?", a: "About 2.5 cents (1 cent = 435.6 sq ft)." },
      { q: "Is guntha the same as bigha?", a: "No. A bigha varies widely by state and is much larger than a guntha." },
    ],
  },
};
