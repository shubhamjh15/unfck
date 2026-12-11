import type { Guide } from "./types";

/** High-demand tools, batch 15. */
export const TOP_GUIDES_15: Record<string, Guide> = {
  "matrix-calculator": {
    title: "Matrix Calculator: Multiply, Add, Subtract",
    description: "Multiply, add or subtract two matrices of any compatible size. Type one row per line. With the rules for matrix multiplication and a worked 2×2 example.",
    intro: [
      "Type matrix A and matrix B, one row per line with numbers separated by spaces or commas, choose multiply, add or subtract, and get the result instantly. Any size works as long as the dimensions are compatible, and the calculator tells you exactly why when they aren't.",
      "It handles decimals and negative numbers, and the result is laid out row by row, ready to copy.",
    ],
    steps: ["Enter matrix A, one row per line (e.g. 1 2 on the first line, 3 4 on the second).", "Enter matrix B the same way.", "Choose the operation and read the result."],
    sections: [
      {
        h: "How matrix multiplication works",
        body: [
          "Each entry of A × B is a row of A times a column of B: multiply matching numbers and add them up.",
          { code: "| 1 2 |   | 5 6 |   | 1×5+2×7  1×6+2×8 |   | 19 22 |\n| 3 4 | × | 7 8 | = | 3×5+4×7  3×6+4×8 | = | 43 50 |" },
          {
            list: [
              "A's number of columns must equal B's number of rows. A 2×3 times a 3×4 gives a 2×4.",
              "Order matters: A × B usually isn't B × A.",
              "Adding and subtracting work entry by entry and need matrices of exactly the same size.",
            ],
          },
        ],
      },
      {
        h: "Other matrix operations",
        body: [
          "For a square matrix's determinant use the Matrix Determinant Calculator; to invert one (and solve systems of equations), the Matrix Inverse Calculator; to swap rows and columns, the Matrix Transpose tool. For linear equations directly, the System of Equations Solver.",
        ],
      },
      {
        h: "In Excel and code",
        body: [
          {
            table: {
              columns: ["Where", "Multiply"],
              rows: [
                ["Excel / Sheets", "=MMULT(A1:B2, D1:E2)"],
                ["Python (NumPy)", "A @ B"],
                ["MATLAB / Octave", "A * B  (element-wise: A .* B)"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "Can I multiply a 2×3 by a 3×2 matrix?", a: "Yes, the result is 2×2. A's columns (3) match B's rows (3)." },
      { q: "Why can't I multiply my matrices?", a: "A's number of columns doesn't equal B's number of rows. Check the sizes in the error message, or swap the order." },
      { q: "Is A × B the same as B × A?", a: "Usually not. Matrix multiplication isn't commutative, and B × A may not even be defined." },
      { q: "How do I enter a matrix?", a: "One row per line, numbers separated by spaces or commas. Every row needs the same number of entries." },
      { q: "Can I multiply a matrix by a number?", a: "Not directly, but multiplying by a diagonal matrix with that number on the diagonal does the same thing: for a 2×2 matrix and the number 3, use B = 3 0 / 0 3." },
    ],
  },

  "root-calculator": {
    title: "Square Root Calculator: √, Cube and nth Roots",
    description: "Calculate square roots, cube roots and any nth root, and see if a number is a perfect power. Odd roots of negatives work. With a perfect squares chart.",
    intro: [
      "Enter a number and the root degree (2 for a square root, 3 for a cube root, or any other n) and get the root, plus whether the number is a perfect power. √144 = 12, ∛27 = 3, and the 4th root of 81 is 3.",
      "Odd roots of negative numbers work (∛−8 = −2). Even roots of negative numbers have no real answer, and the calculator says so instead of returning NaN.",
    ],
    steps: ["Enter the number.", "Enter the root degree: 2 for square, 3 for cube.", "Read the root and whether it's a perfect power."],
    sections: [
      {
        h: "Perfect squares and cubes",
        body: [
          {
            table: {
              columns: ["n", "n²", "n³", "n", "n²", "n³"],
              rows: [
                [1, 1, 1, 9, 81, 729],
                [2, 4, 8, 10, 100, 1000],
                [3, 9, 27, 11, 121, 1331],
                [4, 16, 64, 12, 144, 1728],
                [5, 25, 125, 13, 169, 2197],
                [6, 36, 216, 15, 225, 3375],
                [7, 49, 343, 20, 400, 8000],
                [8, 64, 512, 25, 625, 15625],
              ],
            },
          },
        ],
      },
      {
        h: "Estimating and simplifying roots",
        body: [
          "To estimate √50, find the perfect squares either side: 49 and 64, so √50 is a little over 7 (7.071). To simplify a root, pull out square factors: √50 = √(25 × 2) = 5√2. √2 ≈ 1.41421 and √3 ≈ 1.73205 are worth remembering.",
          "A root is the same as a fractional power: ⁿ√x = x^(1/n). The Exponent Calculator handles powers, and the Scientific Calculator mixes roots into longer expressions.",
        ],
      },
      {
        h: "Roots in Excel and code",
        body: [
          {
            table: {
              columns: ["Where", "Square root", "nth root"],
              rows: [
                ["Excel / Sheets", "=SQRT(144)", "=144^(1/3)"],
                ["Python", "math.sqrt(144)", "144 ** (1/3)  (use math.cbrt in 3.11+)"],
                ["JavaScript", "Math.sqrt(144)", "Math.cbrt(27) or x ** (1/n)"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "What is the square root of 2?", a: "About 1.41421356. It's irrational: the decimals never end or repeat." },
      { q: "Can you take the square root of a negative number?", a: "Not as a real number. In complex numbers, √−1 = i, but this calculator works with real numbers only." },
      { q: "How do I find a cube root?", a: "Set the root degree to 3. ∛64 = 4." },
      { q: "Does every number have two square roots?", a: "Yes, a positive and a negative one (12 and −12 for 144). The calculator gives the principal (positive) root." },
      { q: "What does perfect power mean?", a: "The root is a whole number: 144 is a perfect square, 27 a perfect cube." },
    ],
  },

  "random-team-generator": {
    title: "Random Team Generator: Split Names Into Teams",
    description: "Paste a list of names and split them into random, balanced teams or groups. Fair shuffling, even team sizes, copy as text or a table. Free, no sign-up.",
    intro: [
      "Paste names one per line (or separated by commas), choose how many teams, and get random groups instantly. Names are shuffled with a fair, cryptographically secure shuffle and dealt out in turn, so team sizes never differ by more than one.",
      "Use it for classrooms, sports, quizzes, hackathons, office icebreakers and breakout rooms. Press again for a completely new draw.",
    ],
    steps: ["Paste the names, one per line or comma-separated.", "Set the number of teams.", "Generate, then copy the teams as text or a table."],
    sections: [
      {
        h: "How fair is it?",
        body: [
          "The list is shuffled with the Fisher–Yates algorithm using your device's secure random generator, so every arrangement is equally likely. Then names are dealt to teams one at a time, like cards. With 10 people in 3 teams you get teams of 4, 3 and 3.",
        ],
      },
      {
        h: "Tips",
        body: [
          {
            list: [
              "Want teams of a fixed size? Divide: 24 people in teams of 4 means 6 teams.",
              "Need skill balance? Run it, then swap a pair by hand; random draws don't know who's good at what.",
              "To pick one winner or volunteer, use the Random Line Picker; to number entries for a raffle, the Random Number Generator.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "How do I split a class into random groups?", a: "Paste the class list, set the number of groups and generate. Team sizes differ by at most one." },
      { q: "Can I set the team size instead of the number of teams?", a: "Not directly; divide the number of people by the team size you want and enter that as the number of teams." },
      { q: "Are the names saved anywhere?", a: "No. The shuffle happens in your browser." },
      { q: "Can I generate again if I don't like it?", a: "Yes, every press makes a new independent shuffle." },
      { q: "What's the maximum number of names?", a: "There's no practical limit; hundreds of names shuffle instantly." },
    ],
  },

  "cursive-text-generator": {
    title: "Cursive Text Generator: Copy and Paste Fonts",
    description: "Turn text into 𝓬𝓾𝓻𝓼𝓲𝓿𝓮 script letters you can copy and paste into Instagram, TikTok, Discord and bios. Works anywhere text works, no font needed.",
    intro: [
      "Type your text and get a flowing 𝓼𝓬𝓻𝓲𝓹𝓽 version to copy and paste into bios, captions, usernames and posts on Instagram, TikTok, X, Discord and more. Letters A–Z and a–z are converted; numbers, spaces and punctuation stay as they are.",
      "It isn't a font: each letter is swapped for the matching character in Unicode's Mathematical Bold Script block, so it shows up as cursive wherever you paste it, on almost any phone or computer.",
    ],
    steps: ["Type or paste your text.", "Copy the cursive result.", "Paste it where you want it to appear."],
    sections: [
      {
        h: "Use it well",
        body: [
          {
            list: [
              "Keep it short: a name, a heading or a few words. Long cursive passages are hard to read.",
              "Screen readers may read the letters as \"mathematical bold script small c\" or skip them, so keep key information in normal text.",
              "Searches and hashtags won't match cursive letters, so keep usernames people need to find, and hashtags, in normal text.",
              "Some older devices show boxes instead of the letters.",
            ],
          },
          "For other styles, try the Bold Text Generator or Italic Text Generator.",
        ],
      },
      {
        h: "Cursive for handwriting or documents",
        body: [
          "For a real cursive font in a document, choose one in Word or Google Docs (such as Dancing Script or Brush Script) instead of Unicode letters, so text stays searchable and printable. For a handwritten-style signature on a PDF, the Signature Maker creates one you can place on documents.",
        ],
      },
    ],
    faq: [
      { q: "How do I get cursive text on Instagram?", a: "Generate it here, copy it and paste it into your bio, name or caption. Instagram has no built-in fonts for bios." },
      { q: "Does cursive text work in Discord and TikTok?", a: "Yes, it's ordinary Unicode text, so it pastes into messages, nicknames and bios." },
      { q: "Why do some letters look different from others?", a: "The Unicode script set was designed for mathematics, so a few letters have their own distinct shapes." },
      { q: "Can I convert numbers to cursive?", a: "No. Unicode has no script digits, so numbers stay as they are." },
      { q: "Is this a font I can download?", a: "No, it's text made of special characters. Copy and paste is all you need." },
    ],
  },

  "json-validator": {
    title: "JSON Validator: Check JSON and Find Errors",
    description: "Validate JSON instantly and see exactly where it breaks: the error with its line and column. Shows the top-level type and value count. Runs locally.",
    intro: [
      "Paste JSON and find out immediately whether it's valid. If it isn't, you get the parser's error with the line and column where it fails, so you can jump straight to the missing comma or stray quote. If it is, you see the top-level type (object with N keys, or array of N items) and how many values it contains.",
      "Validation uses your browser's strict JSON parser, the same rules APIs and config loaders use, and nothing leaves your machine, which matters for API responses and configs with secrets in them.",
    ],
    steps: ["Paste JSON or open a .json file.", "Read Valid ✓ or the error with its line and column.", "Fix the error and check again, or tidy it in the JSON Formatter."],
    sections: [
      {
        h: "The most common JSON errors",
        body: [
          {
            table: {
              columns: ["Mistake", "Invalid", "Valid"],
              rows: [
                ["Trailing comma", "{\"a\": 1,}", "{\"a\": 1}"],
                ["Single quotes", "{'a': 1}", "{\"a\": 1}"],
                ["Unquoted key", "{a: 1}", "{\"a\": 1}"],
                ["Comments", "{\"a\": 1 // note}", "Remove comments (JSON has none)"],
                ["Missing comma", "{\"a\": 1 \"b\": 2}", "{\"a\": 1, \"b\": 2}"],
                ["NaN, undefined, Infinity", "{\"a\": NaN}", "{\"a\": null}"],
                ["Unescaped newline or quote in a string", "\"line 1\n line 2\"", "\"line 1\\nline 2\""],
              ],
            },
          },
          "JSON5 and JSONC (used in some config files such as VS Code settings) allow comments and trailing commas, but strict JSON doesn't.",
        ],
      },
      {
        h: "Valid isn't the same as correct",
        body: [
          "Valid JSON only means the syntax is right. To check that it has the right fields and types (a required id, a number not a string), use the JSON Schema Validator. To compare two versions, the JSON Diff tool shows what changed.",
        ],
      },
    ],
    faq: [
      { q: "How do I check if JSON is valid?", a: "Paste it here. It's parsed with strict JSON rules and either confirmed valid or shown with the exact error location." },
      { q: "Why is my JSON invalid?", a: "Most often a trailing comma, single quotes, an unquoted key or a comment. The table above shows each fix." },
      { q: "Does it fix JSON automatically?", a: "No. It points to the error so you fix it knowingly; automatic fixes can silently change data." },
      { q: "Is my JSON uploaded?", a: "No. It's parsed in your browser." },
      { q: "Is this like JSONLint?", a: "Yes, it does the same job, privately in your browser." },
    ],
  },

  "xml-formatter": {
    title: "XML Formatter: Pretty Print and Validate XML",
    description: "Format and beautify XML with 2 spaces, 4 spaces or tabs, validating it first. Works with SVG, RSS, sitemaps and config files. Runs in your browser.",
    intro: [
      "Paste XML, or open an .xml, .svg or .rss file, and get it neatly indented with one element per line: 2 spaces, 4 spaces or tabs. The XML is checked first, so if a tag isn't closed or an attribute is malformed you get an error instead of a misleading result.",
      "It's the quick way to read a minified API response, a sitemap, an RSS feed, an SVG or a config file. Nothing is uploaded.",
    ],
    steps: ["Paste XML or open a file.", "Choose the indent: 2 spaces, 4 spaces or tabs.", "Copy or download the formatted XML."],
    sections: [
      {
        h: "Common XML errors",
        body: [
          {
            table: {
              columns: ["Error", "Example", "Fix"],
              rows: [
                ["Unclosed tag", "<item><name>A</item>", "Close inner tags first: </name></item>"],
                ["Unescaped &", "<t>Tom & Jerry</t>", "Use &amp;"],
                ["Unescaped <", "<t>a < b</t>", "Use &lt; or a CDATA section"],
                ["Unquoted attribute", "<a href=x>", "<a href=\"x\">"],
                ["More than one root", "<a/><b/>", "Wrap them in one root element"],
                ["Case mismatch", "<Item></item>", "Tags are case-sensitive"],
              ],
            },
          },
        ],
      },
      {
        h: "Related XML tools",
        body: [
          "Check XML without reformatting it in the XML Validator. Shrink it for production with the XML Minifier. Convert it for JavaScript with XML to JSON. For HTML, use the HTML Formatter, since HTML allows things XML doesn't (like unclosed <br>).",
        ],
      },
    ],
    faq: [
      { q: "How do I format XML?", a: "Paste it here and choose an indent. Each element goes on its own line, nested by level." },
      { q: "Can I format an SVG or sitemap?", a: "Yes. Both are XML; open the .svg or sitemap.xml file directly." },
      { q: "Does formatting change my data?", a: "It only changes whitespace between elements. Avoid formatting documents where whitespace inside mixed content is meaningful." },
      { q: "How do I format XML in VS Code or Notepad++?", a: "VS Code: install an XML extension and press Shift + Alt + F. Notepad++: Plugins → XML Tools → Pretty print." },
      { q: "Is my XML uploaded?", a: "No. It's parsed and formatted in your browser." },
    ],
  },
};
