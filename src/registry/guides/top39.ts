import type { Guide } from "./types";

/** Batch 39 (boilerplate and determinant examples are real outputs). */
export const TOP_GUIDES_39: Record<string, Guide> = {
  "range-calculator": {
    title: "Range Calculator: Max Minus Min of a Data Set",
    description: "Find the range of a list of numbers (largest minus smallest), with the minimum and maximum. Paste data in any format. Examples and when range misleads.",
    intro: [
      "Paste numbers in any order, separated by commas, spaces or new lines, and get the range (the largest value minus the smallest), along with the minimum and maximum. For 4, 8, 15, 16, 23, 42 the range is 42 − 4 = 38.",
    ],
    steps: ["Paste the numbers.", "Read the range, minimum and maximum."],
    sections: [
      {
        h: "Range in context",
        body: [
          "The range is the simplest measure of spread, but it depends only on the two most extreme values, so one outlier can make it huge. Test scores of 60, 62, 65, 66 and 99 have a range of 39, though four of the five are within 6 points.",
          "For spread that ignores outliers, use the interquartile range from the Quartile Calculator. For a typical distance from the average, the Standard Deviation Calculator. Everything at once: the Statistics Calculator.",
          { code: "Excel: =MAX(A1:A20)-MIN(A1:A20)" },
        ],
      },
    ],
    faq: [
      { q: "How do you find the range?", a: "Subtract the smallest value from the largest." },
      { q: "Can the range be negative?", a: "No, it's zero when all values are equal and positive otherwise." },
      { q: "What is the range of a single number?", a: "Zero." },
      { q: "Does it work with decimals and negatives?", a: "Yes. The range of −5, 2 and 10 is 15." },
      { q: "What's the difference between range and IQR?", a: "Range uses the extremes; the interquartile range uses the middle 50% of the data, so it resists outliers." },
    ],
  },

  "matrix-determinant": {
    title: "Matrix Determinant Calculator: 2×2, 3×3, n×n",
    description: "Calculate the determinant of any square matrix: 2×2, 3×3, 4×4 or larger. Formulas, a worked 3×3 example, and what the determinant tells you.",
    intro: [
      "Type a square matrix, one row per line, and get its determinant. For the 3×3 matrix [2 −3 1; 2 0 −1; 1 4 5] the determinant is 49. Any size works, and decimals and negatives are fine.",
      "A determinant of 0 means the matrix is singular: it has no inverse and its rows are linearly dependent.",
    ],
    steps: ["Enter a square matrix, one row per line.", "Read the determinant."],
    sections: [
      {
        h: "Formulas",
        body: [
          { code: "2×2: det |a b; c d| = ad − bc\n\n3×3 (expand along the first row):\n| 2 −3  1 |\n| 2  0 −1 |  = 2(0·5 − (−1)·4) − (−3)(2·5 − (−1)·1) + 1(2·4 − 0·1)\n| 1  4  5 |  = 2(4) + 3(11) + 8 = 49" },
          "Larger matrices are reduced to triangular form by row operations; the determinant is then the product of the diagonal.",
        ],
      },
      {
        h: "What it tells you",
        body: [
          {
            list: [
              "det = 0: no inverse; the system of equations has no unique solution.",
              "|det| is the factor by which the matrix scales area (2×2) or volume (3×3).",
              "A negative determinant flips orientation.",
              "det(AB) = det(A) × det(B), and det(Aᵀ) = det(A).",
            ],
          },
          "Find the inverse with the Matrix Inverse Calculator, multiply with the Matrix Calculator, or solve two equations directly with the System of Equations Solver.",
          { code: "Excel: =MDETERM(A1:C3)\nNumPy: np.linalg.det(A)" },
        ],
      },
    ],
    faq: [
      { q: "How do I find the determinant of a 2×2 matrix?", a: "ad − bc. For [3 8; 4 6]: 18 − 32 = −14." },
      { q: "Can non-square matrices have a determinant?", a: "No, only square matrices." },
      { q: "What does a zero determinant mean?", a: "The matrix is singular: it can't be inverted." },
      { q: "Why is my result like 1e-15 instead of 0?", a: "Floating-point rounding; treat tiny values as 0." },
      { q: "Can I use fractions?", a: "Enter decimals (0.5 for 1/2)." },
    ],
  },

  "code-128-barcode-generator": {
    title: "Code 128 Barcode Generator: Text and Numbers",
    description: "Create Code 128 barcodes for any letters, numbers and symbols, for shipping labels, inventory and asset tags. Download PNG or SVG, free, no watermark.",
    intro: [
      "Type any text, such as SHIP-000123, a SKU or a serial number, and download a Code 128 barcode as PNG or vector SVG. Code 128 encodes all 128 ASCII characters (letters, digits and symbols) and is very compact for long numbers, which is why it's the standard on shipping labels, warehouse locations and asset tags.",
      "Adjust the bar height and width, colour, and whether the text shows underneath.",
    ],
    steps: ["Type the value.", "Adjust height, bar width and colour.", "Download PNG or SVG and print."],
    sections: [
      {
        h: "Why Code 128",
        body: [
          {
            table: {
              columns: ["Need", "Best barcode"],
              rows: [
                ["Internal labels with letters and numbers", "Code 128"],
                ["Retail products sold in shops", "EAN-13 / UPC-A (registered GS1 numbers)"],
                ["Shipping cartons", "ITF-14 or GS1-128"],
                ["Older systems that need it", "Code 39"],
                ["Links or lots of data", "QR code"],
              ],
            },
          },
          "Code 128 includes a check character automatically, so scanners catch misreads. For other formats use the Barcode Generator, Code 39 Barcode Generator or QR Code Generator.",
        ],
      },
      {
        h: "Printing tips",
        body: [
          {
            list: [
              "Use SVG for labels so bars stay sharp at any size.",
              "Keep a clear margin either side and dark bars on a light background.",
              "Very long values make wide barcodes; keep codes short or reduce bar width.",
              "Test with a scanner or phone app before printing a batch.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "What can a Code 128 barcode contain?", a: "Any of the 128 ASCII characters: upper and lower case letters, digits, punctuation and control characters." },
      { q: "Is Code 128 the same as GS1-128?", a: "GS1-128 is Code 128 used with GS1 data rules (application identifiers) on shipping labels." },
      { q: "Can I use it for retail products?", a: "Shops scan EAN-13 or UPC-A on products. Use Code 128 for internal and logistics labels." },
      { q: "Is it free for commercial use?", a: "Yes, no watermark or limits." },
      { q: "Can I make many barcodes at once?", a: "Generate them one at a time and download each; for big batches, label software that reads a spreadsheet is faster." },
    ],
  },

  "html-boilerplate-generator": {
    title: "HTML Boilerplate Generator: HTML5 Starter Page",
    description: "Generate a modern, valid HTML5 starter page: doctype, charset, viewport, title, description, favicon, optional stylesheet, script and Open Graph tags.",
    intro: [
      "Set the page title, description and language, choose whether to link a stylesheet, a script and Open Graph tags, and get a clean, valid HTML5 starter page to build on. It has the essentials every page needs and nothing it doesn't.",
    ],
    steps: ["Enter the title, description and language code.", "Choose stylesheet, script and Open Graph options.", "Copy or download index.html."],
    sections: [
      {
        h: "What you get",
        body: [
          { code: "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>My page</title>\n  <meta name=\"description\" content=\"A short summary\">\n  <link rel=\"icon\" href=\"/favicon.ico\">\n  <link rel=\"stylesheet\" href=\"/styles.css\">\n</head>\n<body>\n  <main>\n    <h1>My page</h1>\n  </main>\n  <script src=\"/main.js\" defer></script>\n</body>\n</html>" },
        ],
      },
      {
        h: "Why each line matters",
        body: [
          {
            table: {
              columns: ["Line", "Purpose"],
              rows: [
                ["<!doctype html>", "Standards mode rendering"],
                ["lang", "Screen readers, translation and search engines"],
                ["charset utf-8", "Correct accents, symbols and emoji"],
                ["viewport", "Proper scaling on phones"],
                ["title / description", "Browser tab and search results"],
                ["script defer", "Loads without blocking the page"],
              ],
            },
          },
          "Add the rest of your social tags with the Meta Tag Generator and Open Graph Tag Generator, normalise browser styles with the CSS Reset Generator, and make icons with the Favicon Generator.",
        ],
      },
    ],
    faq: [
      { q: "What is HTML boilerplate?", a: "The minimal standard structure every HTML page starts with: doctype, html, head with metadata, and body." },
      { q: "Do I still need the X-UA-Compatible meta tag?", a: "No, it was only for old Internet Explorer." },
      { q: "Where should scripts go?", a: "In the head with defer (or at the end of body). defer keeps the page rendering fast." },
      { q: "What does the lang attribute do?", a: "Tells browsers, screen readers and search engines the page's language, like en or fr." },
      { q: "How do I get this in VS Code?", a: "Type ! and press Tab (Emmet) for a basic version." },
    ],
  },

  "paragraph-counter": {
    updated: "2026-12-29",
    title: "Paragraph Counter with Word and Sentence Counts",
    description: "Count paragraphs, compare their lengths and check the words and sentences in each one. Split pasted text at blank lines or every line break.",
    intro: [
      "A paragraph break can disappear when you copy text between apps. This counter shows the start of each block so you can check whether anything got joined or split.",
      "By default, a single return keeps an address or a wrapped sentence together. Switch to Every line break when each line in the original is a separate entry.",
    ],
    steps: [
      "Paste the draft without any headings you want to exclude.",
      "Choose whether a new paragraph starts at a blank line or every line break.",
      "Check the rows, then read the length of the paragraph you want to edit.",
    ],
    sections: [
      {
        h: "Why the same text can give two counts",
        body: [
          {
            list: [
              "A shipping address with a name, street and town on separate lines gives one block in the default mode and three in Every line break.",
              "A pasted essay with one hard return after each paragraph needs Every line break. If the count is still too high, check for a return at the end of every printed line.",
              "Neither mode adds empty paragraphs for repeated returns. A heading counts if it occupies its own block.",
            ],
          },
          "For example, try Wrapped lines and Hard returns above. Both use the same six words. Only the boundary setting changes. Line Counter shows two non-empty lines in both cases.",
        ],
      },
      {
        h: "How long is this paragraph?",
        body: [
          "Read the Words and Sentences columns on its row. To check a length limit, compare that number with the limit in your brief. To revise the paragraph, look for the first sentence that switches to a new claim or a new example. That is a useful place to try a break.",
        ],
      },
    ],
    faq: [
      { q: "Do headings and lists count as paragraphs?", a: "A heading separated by blank lines gets its own row. A three-item list without blank lines has one row by default or three in Every line break mode." },
      { q: "Does a single line break start a new paragraph?", a: "Only in Every line break mode. Changing the width of the text box never adds a return to the text." },
      { q: "How many words are in one paragraph?", a: "Paste just that paragraph and read Words, or locate the paragraph in the preview table. A hyphenated expression such as well-known counts as one word. Open Sentence Counter to see which sentence accounts for most of the paragraph." },
      { q: "Why might Microsoft Word give a different count?", a: "Word can use the paragraph marks stored in a document. Pasting as plain text can turn those marks and manual line breaks into identical returns. Check the Word Count dialog against both settings here." },
      { q: "Does a shortened preview leave words out of the total?", a: "No. The counter uses the full input. A preview can end with an ellipsis after 140 characters, and the table displays up to 1,000 paragraphs." },
    ],
  },

  "word-shuffler": {
    title: "Word Shuffler: Randomize Words in Text",
    description: "Randomly reorder the words on each line of text with a fair shuffle. For word scrambles, language exercises, sentence-building games and test data.",
    intro: [
      "Paste text and the words on each line are shuffled into a random order: \"the quick brown fox\" might become \"fox brown the quick\". Each line is shuffled separately, so a list of sentences stays a list of scrambled sentences. Shuffling uses a fair algorithm with your browser's secure random source.",
      "Press again for a new order every time.",
    ],
    steps: ["Paste the text, one sentence or phrase per line.", "Shuffle.", "Copy the result, or shuffle again."],
    sections: [
      {
        h: "Uses",
        body: [
          {
            list: [
              "Language lessons: scrambled sentences for students to put back in order.",
              "Word games and quizzes.",
              "Brainstorming: shuffle a list of words for new combinations.",
              "Test data for search or sorting features.",
            ],
          },
          "To shuffle whole lines instead of words, use Shuffle Lines. To reverse rather than randomise, the Text Reverser. To sort words alphabetically, Sort Words.",
        ],
      },
    ],
    faq: [
      { q: "Are punctuation marks moved too?", a: "Punctuation stays attached to its word, so \"fox.\" moves as one unit." },
      { q: "Does it shuffle across lines?", a: "No, each line is shuffled on its own." },
      { q: "Is the shuffle random?", a: "Yes, it uses a fair shuffle with the browser's cryptographic random source." },
      { q: "Can I shuffle letters within words?", a: "Not here. This reorders whole words." },
      { q: "Is my text uploaded?", a: "No." },
    ],
  },
};
