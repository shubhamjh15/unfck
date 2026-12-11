import type { Guide } from "./types";

/** Batch 57. */
export const TOP_GUIDES_57: Record<string, Guide> = {
  "csv-merger": {
    title: "CSV Merger: Combine Multiple CSV Files Into One",
    description: "Combine two or more CSV files into one, matching columns by header name even when they're in different orders. Missing columns are left blank. No upload.",
    intro: [
      "Drop two or more CSV files and get one combined CSV. Columns are matched by header name, not position, so files with the same columns in a different order merge correctly, and a column that exists in only some files is kept, with blanks where the others have no value.",
      "Use it for monthly exports, data from several stores or regions, or survey results collected in batches. Files are merged in your browser.",
    ],
    steps: ["Drop the CSV files (two or more).", "Merge.", "Download the combined CSV."],
    sections: [
      {
        h: "How columns are combined",
        body: [
          {
            table: {
              columns: ["File", "Columns"],
              rows: [["jan.csv", "name, email, total"], ["feb.csv", "email, name, total, coupon"], ["Merged", "name, email, total, coupon (blank for January rows)"]],
            },
          },
          "Header names must match exactly (including capitals and spaces); tidy them first with the CSV Formatter if needed. Remove repeated rows afterwards with the CSV Duplicate Row Remover, or split a huge result with the CSV Splitter. For Excel workbooks, the Excel Workbook Merger.",
        ],
      },
    ],
    faq: [
      { q: "How do I merge CSV files?", a: "Drop them here; rows from all files are stacked under one header." },
      { q: "Do the columns need to be in the same order?", a: "No, they're matched by name." },
      { q: "What if a file has extra columns?", a: "They're added; other files' rows get blanks there." },
      { q: "Can I merge semicolon-separated files?", a: "Yes, delimiters are detected." },
      { q: "Are my files uploaded?", a: "No." },
    ],
  },

  "csv-to-markdown-table": {
    title: "CSV to Markdown Table Converter",
    description: "Convert CSV (or a spreadsheet copy) into an aligned Markdown table for GitHub READMEs, docs and notes. Left, centre or right alignment. Runs in your browser.",
    intro: [
      "Paste CSV, or copy cells straight from Excel or Google Sheets, and get a neatly aligned Markdown table with a header row and separator. Choose left, centre or right alignment. Paste it into a GitHub README, issue, pull request, wiki, Notion or Obsidian.",
    ],
    steps: ["Paste CSV or spreadsheet cells.", "Choose the alignment.", "Copy the Markdown table."],
    sections: [
      {
        h: "Example",
        body: [
          { code: "name,role,score\nAda,Admin,98\nLinus,Editor,87\n\n→\n| name  | role   | score |\n| ----- | ------ | ----- |\n| Ada   | Admin  | 98    |\n| Linus | Editor | 87    |" },
          "Pipe characters inside cells are escaped so they don't break the table. Go the other way with Markdown Table to CSV, make an empty table with the Markdown Table Generator, or build an HTML table with CSV to HTML Table.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert Excel to a Markdown table?", a: "Copy the cells and paste them here (tab-separated works), then copy the table." },
      { q: "Does GitHub render it?", a: "Yes, GitHub Flavored Markdown supports pipe tables." },
      { q: "Can I right-align numbers?", a: "The alignment applies to all columns; edit individual separators (---:) afterwards for mixed alignment." },
      { q: "What about commas inside values?", a: "Quoted CSV fields are parsed properly." },
      { q: "Is my data uploaded?", a: "No." },
    ],
  },

  "csv-to-xml": {
    title: "CSV to XML Converter: Rows to Elements",
    description: "Convert CSV to XML: each row becomes an element and each column a child element named after its header. Custom root and row names, characters escaped.",
    intro: [
      "Paste CSV and get XML: each row becomes a <row> element with one child element per column, named after the header. Set your own root and row element names. Header names are made XML-safe (spaces become underscores) and special characters in values are escaped.",
    ],
    steps: ["Paste the CSV.", "Set the root and row element names.", "Copy or download the XML."],
    sections: [
      {
        h: "Example",
        body: [
          { code: "name,email\nAna,ana@example.com\n\n→\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<rows>\n  <row>\n    <name>Ana</name>\n    <email>ana@example.com</email>\n  </row>\n</rows>" },
          "Check the result with the XML Validator, convert onwards with XML to JSON, or go from CSV to JSON directly with CSV to JSON.",
        ],
      },
    ],
    faq: [
      { q: "What happens to headers with spaces?", a: "They're converted to valid element names: first name becomes first_name." },
      { q: "Are &, < and > handled?", a: "Yes, they're escaped as &amp;, &lt; and &gt;." },
      { q: "Can I use attributes instead of elements?", a: "Not here; each column becomes a child element." },
      { q: "Can I name the elements?", a: "Yes, set the root and row names." },
      { q: "Is my data uploaded?", a: "No." },
    ],
  },

  "shuffle-lines": {
    title: "Shuffle Lines: Randomize a List Online",
    description: "Randomly shuffle the lines of a list with a fair Fisher–Yates shuffle and secure randomness. For random order, draws, playlists, quizzes and seating plans.",
    intro: [
      "Paste a list, one item per line, and get it in a random order. The shuffle uses the Fisher–Yates algorithm driven by your browser's cryptographically secure random source, so every possible order is equally likely. Press again for a new order.",
      "Use it for random presentation or speaking order, quiz questions, seating plans, playlists, or randomising test data.",
    ],
    steps: ["Paste the list, one item per line.", "Shuffle.", "Copy the shuffled list, or shuffle again."],
    sections: [
      {
        h: "Related random tools",
        body: [
          {
            table: {
              columns: ["Need", "Tool"],
              rows: [
                ["Pick one or a few winners", "Random Line Picker"],
                ["Split people into teams", "Random Team Generator"],
                ["Shuffle words within lines", "Word Shuffler"],
                ["Sort instead of shuffle", "Sort Lines Alphabetically"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "Is the shuffle truly random?", a: "Yes, a Fisher–Yates shuffle with crypto.getRandomValues, so every order is equally likely." },
      { q: "Are blank lines shuffled too?", a: "Yes, every line is included; remove blanks first with Remove Empty Lines if needed." },
      { q: "How do I shuffle a list in Excel?", a: "Add a column of =RAND(), then sort by it." },
      { q: "Can I shuffle hundreds of lines?", a: "Yes, thousands shuffle instantly." },
      { q: "Is my list uploaded?", a: "No." },
    ],
  },

  "join-lines": {
    title: "Join Lines: Merge Lines With a Separator",
    description: "Join lines into one string with any separator (comma, space, |, new line) and optional quotes: turn a column into a comma-separated list or SQL IN clause.",
    intro: [
      "Paste lines (a column from a spreadsheet, a list of IDs or emails) and join them into a single string with the separator you choose: a comma and space by default, or anything else (\\n for new line, \\t for tab). Wrap each item in quotes if you need to, and empty lines and stray spaces are skipped and trimmed.",
      "A column of 101, 102, 103 joined with \", \" and wrapped in ' becomes '101', '102', '103', ready for an SQL IN (…) clause.",
    ],
    steps: ["Paste the lines.", "Set the separator and optional quote character.", "Copy the joined text."],
    sections: [
      {
        h: "Handy recipes",
        body: [
          {
            table: {
              columns: ["Goal", "Separator", "Wrap in"],
              rows: [
                ["Comma-separated list", ", ", "(nothing)"],
                ["SQL IN clause", ", ", "'"],
                ["JSON array items", ", ", "\""],
                ["Hashtags in one line", " ", "(nothing; add # with prefixes)"],
                ["Regex alternation", "|", "(nothing)"],
              ],
            },
          },
          "To split a joined string back into lines, use the Text Splitter. To add the same prefix or suffix to each line first, Add Prefix and Suffix to Lines. To join hard-wrapped paragraphs, Remove Line Breaks.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert a column into a comma-separated list?", a: "Paste the column and keep the separator as \", \"." },
      { q: "Can I use a new line as separator?", a: "Yes, type \\n." },
      { q: "Are blank lines skipped?", a: "Yes by default." },
      { q: "How do I do this in Excel?", a: "=TEXTJOIN(\", \", TRUE, A1:A100)." },
      { q: "Is my text uploaded?", a: "No." },
    ],
  },

  "palindrome-checker": {
    title: "Palindrome Checker: Does It Read the Same Backwards?",
    description: "Check if a word, number or sentence is a palindrome, ignoring spaces, punctuation, capitals and accents. Racecar, Was it a car or a cat I saw?, 12321.",
    intro: [
      "Type a word, number or sentence and find out whether it reads the same forwards and backwards. Spaces, punctuation, capitals and accents are ignored, and you see the exact letters and digits that were compared. \"A man, a plan, a canal: Panama\" is a palindrome.",
    ],
    steps: ["Type the word or sentence.", "Read Yes or No, and the letters compared."],
    sections: [
      {
        h: "Famous palindromes",
        body: [
          {
            list: [
              "Words: racecar, level, radar, rotator, kayak, civic.",
              "Sentences: Was it a car or a cat I saw? Never odd or even. A Santa at NASA.",
              "Numbers: 12321, and dates like 22/02/2022.",
              "The longest single-word palindrome in the Oxford English Dictionary: tattarrattat (James Joyce).",
            ],
          },
          "Reverse text with the Text Reverser, or check whether two phrases use the same letters with the Anagram Checker.",
        ],
      },
    ],
    faq: [
      { q: "What is a palindrome?", a: "A word, number or phrase that reads the same backwards, like level or 1221." },
      { q: "Are spaces and punctuation ignored?", a: "Yes, only letters and digits are compared." },
      { q: "Does capitalisation matter?", a: "No." },
      { q: "Can I check numbers?", a: "Yes, 12321 is a palindrome." },
      { q: "Is my text uploaded?", a: "No." },
    ],
  },
};
