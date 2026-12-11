import type { Guide } from "./types";

/** Batch 56 (SQL and HTML linter examples are real outputs). */
export const TOP_GUIDES_56: Record<string, Guide> = {
  "reverse-lines": {
    title: "Reverse Lines: Flip the Order of Lines",
    description: "Reverse the order of lines in any text so the last line comes first. For logs, lists, rankings and chat exports. Line contents stay unchanged. Instant, private.",
    intro: [
      "Paste text and the order of its lines is flipped: the last line becomes the first and the first becomes the last. Each line's content stays exactly as it was.",
      "Handy for reading logs newest-first, flipping a ranking or countdown, reversing a chat or comment export, or undoing a list that was pasted upside down.",
    ],
    steps: ["Paste the text.", "Copy the reversed lines."],
    sections: [
      {
        h: "Related list tools",
        body: [
          {
            table: {
              columns: ["Need", "Tool"],
              rows: [
                ["Alphabetical order", "Sort Lines Alphabetically"],
                ["Random order", "Shuffle Lines"],
                ["Reverse the characters in each line", "Text Reverser"],
                ["Remove repeated lines", "Remove Duplicate Lines"],
                ["Number each line", "Add Line Numbers"],
              ],
            },
          },
          { code: "Linux: tac file.txt\nmacOS: tail -r file.txt\nPowerShell: $l = Get-Content file.txt; [array]::Reverse($l); $l" },
        ],
      },
    ],
    faq: [
      { q: "How do I reverse the order of lines?", a: "Paste the text here and copy the result." },
      { q: "Does it reverse the text within each line?", a: "No, only the order of lines. Use the Text Reverser to reverse characters." },
      { q: "Are blank lines kept?", a: "Yes, they move with everything else." },
      { q: "How do I reverse rows in Excel?", a: "Add a helper column numbered 1, 2, 3…, then sort it descending." },
      { q: "Is my text uploaded?", a: "No." },
    ],
  },

  "remove-all-spaces": {
    title: "Remove All Spaces From Text Online",
    description: "Delete every space from text, including non-breaking spaces, or also remove tabs and line breaks. For codes, phone numbers, IBANs, keys and URLs. Instant.",
    intro: [
      "Paste text and every space is removed, including non-breaking spaces copied from web pages and documents. Tick the option to also remove tabs and line breaks, joining everything into one continuous string.",
      "Typical uses: card and account numbers (IBAN, sort codes), phone numbers, licence keys and voucher codes, Base64 strings split across lines, and URLs broken by spaces.",
    ],
    steps: ["Paste the text.", "Choose whether to remove tabs and line breaks too.", "Copy the result."],
    sections: [
      {
        h: "Choosing the right tool",
        body: [
          {
            table: {
              columns: ["You want", "Tool"],
              rows: [
                ["No spaces at all", "Remove All Spaces (this tool)"],
                ["Single spaces between words", "Remove Extra Spaces"],
                ["Trim the ends of each line", "Trim Lines"],
                ["Join lines into paragraphs", "Remove Line Breaks"],
                ["Strip hidden characters", "Text Cleaner"],
              ],
            },
          },
          { code: "Excel: =SUBSTITUTE(A1,\" \",\"\")\nPython: s.replace(\" \", \"\")   (all whitespace: \"\".join(s.split()))" },
        ],
      },
    ],
    faq: [
      { q: "How do I remove all spaces from text?", a: "Paste it here and copy the result." },
      { q: "Does it remove non-breaking spaces?", a: "Yes." },
      { q: "Can it remove line breaks too?", a: "Yes, tick Also remove tabs and line breaks." },
      { q: "Why does Excel's TRIM not remove all spaces?", a: "TRIM keeps single spaces between words; use SUBSTITUTE or this tool to remove them all." },
      { q: "Is my text uploaded?", a: "No." },
    ],
  },

  "anagram-checker": {
    title: "Anagram Checker: Are Two Words Anagrams?",
    description: "Check whether two words or phrases are anagrams, ignoring spaces, punctuation, capitals and accents. Listen = Silent, Dormitory = Dirty room. Instant.",
    intro: [
      "Type two words or phrases and find out whether they're anagrams: the same letters in a different order. Spaces, punctuation, capitals and accents are ignored, so \"Dormitory\" and \"Dirty room\" count as anagrams, as do \"listen\" and \"silent\".",
    ],
    steps: ["Type the first word or phrase.", "Type the second.", "Read Yes or No."],
    sections: [
      {
        h: "Famous anagrams",
        body: [
          {
            table: {
              columns: ["First", "Second"],
              rows: [
                ["listen", "silent"],
                ["dormitory", "dirty room"],
                ["the eyes", "they see"],
                ["astronomer", "moon starer"],
                ["conversation", "voices rant on"],
                ["Clint Eastwood", "Old West action"],
              ],
            },
          },
          "How it works: both phrases are reduced to their letters and digits, lowercased and sorted; if the sorted letters match, they're anagrams. For words that read the same backwards, use the Palindrome Checker; to scramble words, the Word Shuffler.",
        ],
      },
    ],
    faq: [
      { q: "What is an anagram?", a: "A word or phrase made by rearranging all the letters of another, like listen → silent." },
      { q: "Are spaces and punctuation counted?", a: "No, only letters and numbers." },
      { q: "Does it ignore accents?", a: "Yes, é counts as e." },
      { q: "Can it find anagrams for a word?", a: "No, it checks two phrases you supply." },
      { q: "Is my text uploaded?", a: "No." },
    ],
  },

  "html-validator": {
    title: "HTML Linter: Find Unclosed Tags and HTML Errors",
    description: "Check HTML for common, high-impact mistakes: unclosed or mismatched tags, duplicate ids, images without alt text and target=_blank links without rel=noopener.",
    intro: [
      "Paste HTML and get a list of problems with their line numbers: tags that are never closed or closed in the wrong order, duplicate id attributes, images missing alt text (an accessibility and SEO issue), and links opening in a new tab without rel=\"noopener\". Void elements (img, br, input…) and tags with optional end tags (li, p, td…) are handled correctly.",
      "It focuses on the mistakes that actually break pages or hurt accessibility rather than every rule in the spec; it isn't the full W3C validator. Nothing is uploaded.",
    ],
    steps: ["Paste the HTML.", "Read the issues by line.", "Fix them and lint again."],
    sections: [
      {
        h: "Example",
        body: [
          { code: "<div id=\"a\"><img src=\"x.png\"><a href=\"https://x.com\" target=\"_blank\">x</a><div id=\"a\"></div>\n<p>unclosed <b>bold</p>" },
          {
            table: {
              columns: ["Line", "Issue"],
              rows: [
                ["1", "<img> has no alt attribute"],
                ["1", "<a target=\"_blank\"> without rel=\"noopener\""],
                ["1", "Duplicate id=\"a\""],
                ["1", "<div> is never closed"],
                ["2", "<b> is never closed"],
              ],
            },
          },
        ],
      },
      {
        h: "Related",
        body: [
          "Check the heading outline with the Heading Structure Checker, tidy the markup with the HTML Formatter, and review titles and meta tags with the On-Page SEO Checker.",
        ],
      },
    ],
    faq: [
      { q: "How do I find unclosed tags in HTML?", a: "Paste the HTML here; unclosed and mismatched tags are listed with their line." },
      { q: "Is this the W3C validator?", a: "No. It checks common high-impact mistakes; use validator.w3.org for full spec conformance." },
      { q: "Why does missing alt text matter?", a: "Screen readers rely on it, and search engines use it to understand images. Use alt=\"\" for decorative images." },
      { q: "Is target=_blank without noopener dangerous?", a: "Older browsers let the opened page control the original tab. Modern browsers imply noopener, but adding it is still good practice." },
      { q: "Is my HTML uploaded?", a: "No." },
    ],
  },

  "sql-minifier": {
    title: "SQL Minifier: Compress SQL to One Line",
    description: "Minify SQL by removing comments, line breaks and extra spaces while leaving quoted strings untouched. For embedding queries in code, configs and logs.",
    intro: [
      "Paste SQL and get it compressed onto one line: -- and /* */ comments are removed, whitespace collapses, and spaces around commas, brackets and operators go. Text inside quotes ('…', \"…\" and `…`) is protected, so string values aren't changed.",
      "SELECT id, name -- user name / FROM users / WHERE status = 'a  b' / ORDER BY name; becomes SELECT id,name FROM users WHERE status='a  b' ORDER BY name;.",
    ],
    steps: ["Paste the SQL.", "Copy the minified query."],
    sections: [
      {
        h: "When to minify SQL",
        body: [
          {
            list: [
              "Embedding a query in application code, a JSON config or an environment variable (escape quotes for JSON with the String Escaper).",
              "Logging queries compactly. To turn a CSV into INSERT statements first, use CSV to SQL.",
              "Pasting a long query into a tool that dislikes line breaks.",
            ],
          },
          "Keep the formatted version for reading and version control; expand minified SQL with the SQL Formatter. Note that removing comments drops optimiser hints written as comments (like /*+ INDEX */) on some databases.",
        ],
      },
    ],
    faq: [
      { q: "Does minifying change what the query does?", a: "No, only comments and whitespace are removed; strings are protected." },
      { q: "Are comments inside strings kept?", a: "Yes, anything inside quotes is left as is." },
      { q: "Does it work for all databases?", a: "Yes for standard SQL syntax; be careful with comment-based optimiser hints." },
      { q: "Can I format it back?", a: "Yes, with the SQL Formatter." },
      { q: "Is my SQL uploaded?", a: "No." },
    ],
  },

  "heading-structure-checker": {
    title: "Heading Structure Checker: H1–H6 Outline",
    description: "See a page's H1–H6 heading outline and catch missing, empty or multiple H1s and skipped levels like H2 → H4. For SEO and accessibility audits.",
    intro: [
      "Paste a page's HTML and see its heading outline indented by level, the way screen-reader users navigate a page. Warnings flag a missing, empty or repeated H1 and skipped levels (such as an H2 followed directly by an H4).",
      "It only analyses what you paste; nothing is fetched or sent.",
    ],
    steps: ["Open the page, view source (Ctrl + U) and copy the HTML.", "Paste it here.", "Review the outline and warnings."],
    sections: [
      {
        h: "Good heading structure",
        body: [
          {
            list: [
              "One H1 that describes the page, usually matching the title.",
              "H2s for main sections, H3s for subsections inside them, and so on, without skipping levels.",
              "Headings that make sense on their own (\"Pricing\", not \"Click here\").",
              "Use headings for structure, not for styling text bigger.",
            ],
          },
          "Search engines use headings to understand topics, and assistive technology uses them for navigation. Check links with the Link Extractor, markup errors with the HTML Linter and the whole page with the On-Page SEO Checker.",
        ],
      },
    ],
    faq: [
      { q: "Can a page have more than one H1?", a: "HTML allows it, but one clear H1 is best practice for accessibility and SEO." },
      { q: "Is skipping heading levels bad?", a: "It confuses screen-reader users and weakens the outline. Go H2 → H3, not H2 → H4." },
      { q: "Does it fetch my page?", a: "No, paste the HTML." },
      { q: "Do headings affect SEO?", a: "They help search engines understand structure and topics; they're one signal among many." },
      { q: "Is my HTML uploaded?", a: "No." },
    ],
  },
};
