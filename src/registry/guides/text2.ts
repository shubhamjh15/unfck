import type { Guide } from "./types";

const LOCAL = "Your text is processed in this tab and never sent anywhere, so it's safe for drafts, contracts and code.";

export const TEXT_GUIDES_2: Record<string, Guide> = {
  "uppercase-converter": {
    title: "Uppercase Converter: Convert Text to ALL CAPS",
    description: "Convert any text to UPPERCASE instantly, including accented letters and non-English scripts. When caps help, when they hurt, and the German ß quirk.",
    intro: [
      "Paste text to turn every letter into a capital. Numbers, punctuation and emoji stay as they are. Accented letters convert properly (é becomes É), and so do Greek, Cyrillic and other scripts with capitals.",
      LOCAL,
    ],
    steps: ["Paste or type your text.", "Copy the uppercase result."],
    sections: [
      {
        h: "Good and bad uses of all caps",
        body: [
          {
            table: {
              columns: ["Works well", "Avoid"],
              rows: [
                ["Short labels and buttons: SAVE, NEW", "Whole paragraphs: slower to read, feels like shouting"],
                ["Acronyms and codes: PAN, IFSC, SKU", "Email subject lines (spam filters notice)"],
                ["Form fields that require capitals", "Passwords (case matters there)"],
                ["Headings in a design system", "Names you'll need in normal case later"],
              ],
            },
          },
          "Many government and bank forms in India ask for names in block letters. Paste your name here, then copy it into the form to avoid typos.",
        ],
      },
      {
        h: "Language quirks",
        body: [
          {
            list: [
              "German ß has no traditional capital, so it becomes SS: \"Straße\" turns into \"STRASSE\". Converting back to lowercase gives \"strasse\".",
              "Turkish dotted and dotless i (i/İ, ı/I) follow your browser's language settings, which may not match Turkish rules.",
              "Scripts without case, like Hindi, Chinese or Arabic, are left unchanged.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "How do I convert to lowercase instead?", a: "Use the Lowercase Converter, or the Case Converter for every style in one place." },
      { q: "Will numbers or symbols change?", a: "No. Only letters that have an uppercase form change." },
      { q: "Is there a keyboard shortcut?", a: "In Microsoft Word, Shift+F3 cycles case. Google Docs has Format, Text, Capitalisation. This page works anywhere, including phones." },
    ],
  },

  "lowercase-converter": {
    title: "Lowercase Converter: Convert Text to lowercase",
    description: "Turn any text into lowercase in one paste: fix accidental caps lock, normalise emails and tags, prepare data. Handles accents and non-English scripts.",
    intro: [
      "Paste text to make every letter lowercase. It's the fastest fix for a paragraph typed with caps lock on, and a handy first step when you need consistent data like email lists, tags or usernames.",
      LOCAL,
    ],
    steps: ["Paste your text.", "Copy the lowercase result."],
    sections: [
      {
        h: "Practical uses",
        body: [
          {
            list: [
              "Email lists: Ravi@Gmail.com and ravi@gmail.com are the same address; lowercasing helps you spot duplicates. Then run Remove Duplicate Lines.",
              "Hashtags, slugs and file names, where consistent case avoids broken links on case-sensitive servers.",
              "Comparing two lists in a Text Diff Checker, without case differences showing up as changes.",
            ],
          },
          "Don't lowercase passwords, API keys, file paths on Linux or base64 strings. Case carries meaning there.",
        ],
      },
      {
        h: "Fixing caps-lock text properly",
        body: [
          "Lowercase alone leaves you with no capitals at all. For prose, the Sentence Case Converter is usually better: it lowercases everything, then capitalises the first letter of each sentence and the word \"I\".",
        ],
      },
    ],
    faq: [
      { q: "Does it handle accented letters?", a: "Yes, É becomes é and Ü becomes ü. Case rules follow your browser's language settings." },
      { q: "How do I get uppercase?", a: "Use the Uppercase Converter." },
      { q: "Can I convert many lines at once?", a: "Yes, paste as much as you like; line breaks are kept." },
    ],
  },

  "title-case-converter": {
    title: "Title Case Converter: Capitalize Headlines Correctly",
    description: "Capitalize titles and headlines the headline-style way: small words like of, the and in stay lowercase. Rules, examples, and how AP, Chicago and APA differ.",
    intro: [
      "Paste a heading and every major word gets a capital, while short articles, conjunctions and prepositions stay lowercase. The first word is always capitalised, and so is any word after a colon, a full stop, a dash or a hyphen.",
      LOCAL,
    ],
    steps: ["Paste the title (one or many lines).", "Copy the result.", "Check proper nouns and brand names, which may need special casing."],
    sections: [
      {
        h: "Which words stay lowercase",
        body: [
          "These stay lowercase unless they open the title or follow a colon or dash:",
          { code: "a  an  and  as  at  but  by  en  for  if  in  nor  of  on  or  per  the  to  v  vs  via  with" },
          {
            table: {
              columns: ["Input", "Output"],
              rows: [
                ["the lord of the rings", "The Lord of the Rings"],
                ["how to start a business in india", "How to Start a Business in India"],
                ["design systems: a guide for teams", "Design Systems: A Guide for Teams"],
                ["what is GST and how does it work", "What Is Gst and How Does It Work"],
              ],
            },
          },
          "The last row shows the catch: acronyms get normalised to \"Gst\". Fix acronyms and brand names like iPhone or eBay by hand after converting.",
        ],
      },
      {
        h: "Style guides don't fully agree",
        body: [
          {
            table: {
              columns: ["Word", "This tool", "AP style", "Chicago", "APA"],
              rows: [
                ["with, from, into", "with: lower; from, into: Capital", "Capital (4+ letters)", "lower (all prepositions)", "Capital (4+ letters)"],
                ["is, are, be", "Capital", "Capital", "Capital", "Capital"],
                ["Second part of a hyphenated word", "Capital", "Capital", "Usually capital", "Capital"],
              ],
            },
          },
          "If a publication specifies a style, check a few words against it. For most blogs, YouTube titles and slides, this tool's choices read naturally.",
        ],
      },
    ],
    faq: [
      { q: "What is title case?", a: "A capitalisation style for headings where major words are capitalised and minor words stay lowercase." },
      { q: "Title case or sentence case for headings?", a: "Both are fine; be consistent. Many modern products (Google, Apple, GOV.UK) use sentence case. Try the Sentence Case Converter." },
      { q: "How do I capitalise every single word?", a: "Use the Capitalization Fixer, which capitalises all words including \"of\" and \"the\"." },
      { q: "Can it convert many titles at once?", a: "Yes, one title per line." },
    ],
  },

  "sentence-case-converter": {
    title: "Sentence Case Converter: Fix Caps Lock Text",
    description: "Convert text to sentence case: lowercase everything, then capitalize the first letter of each sentence and the word I. Perfect for caps-lock accidents.",
    intro: [
      "Paste text to rebuild normal sentence capitalisation. Everything is lowercased, then the first letter after the start, a full stop, question mark, exclamation mark or ellipsis is capitalised. The pronoun \"i\" on its own becomes \"I\".",
      LOCAL,
    ],
    steps: ["Paste the text.", "Copy the result.", "Re-capitalise names and acronyms."],
    sections: [
      {
        h: "Before and after",
        body: [
          {
            table: {
              columns: ["Input", "Output"],
              rows: [
                ["I TYPED THIS WITH CAPS LOCK ON. SORRY!", "I typed this with caps lock on. Sorry!"],
                ["hello. how are you? i am fine", "Hello. How are you? I am fine"],
                ["MEETING WITH RAHUL FROM INFOSYS", "Meeting with rahul from infosys"],
              ],
            },
          },
          "The last row shows the limit: the tool can't know which words are names. Fix proper nouns (Rahul, Infosys) and acronyms afterwards; they're usually few.",
        ],
      },
      {
        h: "When to use sentence case",
        body: [
          "Sentence case is the default for UI text in many style guides, including Google's Material Design and GOV.UK, because it's easier to read than title case. Use it for buttons, menu items, notifications and most headings. For formal titles, the Title Case Converter fits better.",
        ],
      },
    ],
    faq: [
      { q: "Why did a word after \"Dr.\" get a capital?", a: "Abbreviations end with a full stop, which looks like a sentence end. Lowercase those few words by hand." },
      { q: "Can I just lowercase everything?", a: "Yes, use the Lowercase Converter." },
      { q: "Is there one tool with all case styles?", a: "The Case Converter switches between all of them." },
    ],
  },

  "camel-case-converter": {
    title: "camelCase Converter: Phrases to camelCase",
    description: "Convert phrases, snake_case, kebab-case or PascalCase identifiers to camelCase, line by line. How acronyms and numbers are split, with examples.",
    intro: [
      "Paste phrases or existing identifiers, one per line, to get camelCase: the first word lowercase, each following word capitalised, no separators. It's the convention for JavaScript and Java variables, JSON keys in many APIs and most function names.",
      "The input can be any style: spaces, underscores, hyphens, dots or existing camel or Pascal case. Words are detected first, then rejoined. " + LOCAL,
    ],
    steps: ["Paste one name or phrase per line.", "Copy the camelCase lines."],
    sections: [
      {
        h: "How words are detected",
        body: [
          {
            table: {
              columns: ["Input", "camelCase"],
              rows: [
                ["user first name", "userFirstName"],
                ["user_first_name", "userFirstName"],
                ["user-first-name", "userFirstName"],
                ["UserFirstName", "userFirstName"],
                ["HTMLParser", "htmlParser"],
                ["getHTTPResponse", "getHttpResponse"],
                ["order id 2", "orderId2"],
              ],
            },
          },
          "Runs of capitals are treated as one acronym, so HTMLParser splits into html + parser. Google's Java style guide recommends this form (getHttpResponse rather than getHTTPResponse) because it stays readable.",
        ],
      },
      {
        h: "Naming conventions by language",
        body: [
          {
            table: {
              columns: ["Convention", "Typical use", "Tool"],
              rows: [
                ["camelCase", "JS/Java variables and functions", "This one"],
                ["PascalCase", "Classes, React components, C# methods", "PascalCase Converter"],
                ["snake_case", "Python, Ruby, SQL columns", "snake_case Converter"],
                ["kebab-case", "URLs, CSS classes, file names", "kebab-case Converter"],
                ["CONSTANT_CASE", "Constants, environment variables", "CONSTANT_CASE Converter"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "What's the difference between camelCase and PascalCase?", a: "camelCase starts lowercase (userName); PascalCase capitalises the first word too (UserName)." },
      { q: "Are accents removed?", a: "No, letters are kept as they are. For URL-safe names, use the URL Slug Generator." },
      { q: "Can I convert many names at once?", a: "Yes, each line is converted separately." },
    ],
  },

  "snake-case-converter": {
    title: "snake_case Converter: Phrases to snake_case",
    description: "Convert phrases, camelCase, PascalCase or kebab-case to snake_case, line by line. Python and SQL naming tips, acronym handling and examples.",
    intro: [
      "Paste names or phrases, one per line, to get snake_case: all lowercase words joined by underscores. It's the standard for Python variables and functions (PEP 8), Ruby, and most database column names.",
      "Existing camelCase, PascalCase, kebab-case and spaced phrases are all detected and split into words first. " + LOCAL,
    ],
    steps: ["Paste one identifier or phrase per line.", "Copy the snake_case result."],
    sections: [
      {
        h: "Examples",
        body: [
          {
            table: {
              columns: ["Input", "snake_case"],
              rows: [
                ["firstName", "first_name"],
                ["HTTPStatusCode", "http_status_code"],
                ["Order Total (INR)", "order_total_inr"],
                ["user-id", "user_id"],
                ["createdAt2024", "created_at2024"],
              ],
            },
          },
          "Punctuation like brackets is dropped, which makes it handy for turning spreadsheet headers into database column names.",
        ],
      },
      {
        h: "Converting a whole CSV header",
        body: [
          "Copy the header row, split it into one name per line with the Text Splitter (split on a comma), convert here, then join the lines back with commas using the Text Merger (Join Lines).",
        ],
      },
    ],
    faq: [
      { q: "What's SCREAMING_SNAKE_CASE?", a: "Uppercase snake case, used for constants. Use the CONSTANT_CASE Converter." },
      { q: "How do I go back to camelCase?", a: "Paste the snake_case names into the camelCase Converter." },
      { q: "Does it keep numbers?", a: "Yes, numbers stay attached to the word before them." },
    ],
  },

  "remove-duplicate-lines": {
    title: "Remove Duplicate Lines: Dedupe Any List Online",
    description: "Delete repeated lines from a list and keep the first occurrence in its original order. Case and whitespace options, with tips for emails, keywords and CSVs.",
    intro: [
      "Paste a list and every repeated line is removed, keeping the first time each one appears and the original order. A counter shows how many lines went. Use it for email lists, keyword lists, URLs, log lines or names.",
      "By default, matching ignores case and leading or trailing spaces, so \"Apple\", \"apple \" and \" APPLE\" count as one. Untick the options when exact matching matters. " + LOCAL,
    ],
    steps: ["Paste the list, one item per line.", "Choose case sensitivity and space handling.", "Copy the cleaned list."],
    sections: [
      {
        h: "Which option to pick",
        body: [
          {
            table: {
              columns: ["Data", "Case sensitive", "Ignore spaces"],
              rows: [
                ["Email addresses", "Off (emails aren't case-sensitive in practice)", "On"],
                ["Keywords, tags", "Off", "On"],
                ["URLs with paths", "On (paths can be case-sensitive)", "On"],
                ["Code, passwords, IDs", "On", "Off"],
              ],
            },
          },
        ],
      },
      {
        h: "Related cleanup",
        body: [
          {
            list: [
              "Blank lines count as lines, so one empty line is kept. Run Remove Empty Lines first to clear them all.",
              "To also sort the list, run Sort Lines Alphabetically afterwards; sorting first would lose the original order.",
              "For repeated words inside text rather than whole lines, use the Duplicate Word Remover.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Which copy is kept?", a: "The first occurrence; later repeats are removed." },
      { q: "Does it change the order?", a: "No, remaining lines stay in their original order." },
      { q: "Can it handle large lists?", a: "Yes, tens of thousands of lines are fine, since everything runs locally." },
      { q: "How do I find which lines were duplicates?", a: "Paste the original and the cleaned list into the Text Diff Checker." },
    ],
  },

  "sort-lines": {
    title: "Sort Lines Alphabetically: A–Z, Z–A, Length",
    description: "Alphabetize any list online: A–Z, Z–A, by length or numerically. Natural sorting puts file2 before file10, and accents and case are handled sensibly.",
    intro: [
      "Paste a list to sort it A to Z, Z to A, shortest or longest first, or by number. Sorting is natural, so \"file2\" comes before \"file10\", and it ignores accents and case unless you tick \"Case sensitive\".",
      LOCAL,
    ],
    steps: ["Paste the list, one item per line.", "Choose the order.", "Optional: drop empty lines or make it case sensitive.", "Copy the sorted list."],
    sections: [
      {
        h: "Natural vs plain sorting",
        body: [
          {
            table: {
              columns: ["Plain computer sort", "Natural sort (this tool)"],
              rows: [
                ["file1, file10, file2", "file1, file2, file10"],
                ["Zebra, apple, Éclair", "apple, Éclair, Zebra"],
              ],
            },
          },
          "With \"Case sensitive\" ticked, the tool switches to a strict character-code sort, which puts all capitals before lowercase letters. Use that only when you need computer-exact ordering.",
        ],
      },
      {
        h: "The numeric option",
        body: [
          "Numeric mode reads the number at the start of each line, so \"9 apples\" sorts before \"10 apples\". Lines that don't start with a number are treated as 0 and float to the top. To sort numbers buried mid-line, use a spreadsheet.",
        ],
      },
    ],
    faq: [
      { q: "How do I remove duplicates too?", a: "Run Remove Duplicate Lines before or after sorting." },
      { q: "How do I randomise a list instead?", a: "Use Shuffle Lines, which uses a fair, cryptographically random shuffle." },
      { q: "How do I reverse the current order without sorting?", a: "Use Reverse Lines." },
    ],
  },

  "remove-line-breaks": {
    title: "Remove Line Breaks: Fix Text Copied From PDFs",
    description: "Join broken lines into clean paragraphs, perfect for text copied from PDFs and emails. Keep paragraph breaks or flatten everything, with any joiner.",
    intro: [
      "Paste text with unwanted line breaks and get it back as flowing paragraphs. This is the classic fix for text copied out of a PDF, where every visual line ends in a hard break and the paste looks chopped up.",
      "Tick \"Keep paragraph breaks\" to join lines inside each paragraph but keep the blank line between paragraphs. Leave it off to merge everything into one block, joined with a space or a joiner you choose. " + LOCAL,
    ],
    steps: ["Paste the text.", "Choose whether to keep paragraph breaks.", "Optional: set what to join lines with (a space by default).", "Copy the result."],
    sections: [
      {
        h: "Which mode to use",
        body: [
          {
            table: {
              columns: ["Your text", "Setting"],
              rows: [
                ["Copied from a PDF, several paragraphs", "Keep paragraph breaks: on"],
                ["A list you want on one line, comma-separated", "Off, join with \", \""],
                ["Lines that should become one sentence", "Off, join with a space"],
              ],
            },
          },
          "Hyphenated line ends from PDFs (\"docu-\" / \"ment\") stay as \"docu- ment\". Fix them with Find and Replace using the regex `-\\s` replaced by nothing, but check it doesn't touch real hyphens.",
        ],
      },
    ],
    faq: [
      { q: "Why does PDF text have line breaks everywhere?", a: "PDFs store text as positioned lines, not paragraphs, so copying keeps every visual line break." },
      { q: "How do I remove only blank lines?", a: "Use Remove Empty Lines." },
      { q: "How do I join lines with a custom separator?", a: "Set \"Join with\", or use the Text Merger (Join Lines) for more options." },
    ],
  },

  "remove-extra-spaces": {
    title: "Remove Extra Spaces: Fix Double Spaces in Text",
    description: "Collapse double and multiple spaces into one and trim every line, tabs and non-breaking spaces included. Clean text from Word, PDFs and websites.",
    intro: [
      "Paste text to collapse every run of two or more spaces into a single space and trim spaces at the start and end of each line. Tabs and non-breaking spaces, the invisible ones that come from web pages and Word, are collapsed too. Line breaks are kept.",
      LOCAL,
    ],
    steps: ["Paste the text.", "Copy the cleaned version."],
    sections: [
      {
        h: "Where extra spaces come from",
        body: [
          {
            list: [
              "Two spaces after a full stop, the old typewriter habit.",
              "Copying from PDFs and web pages, which bring non-breaking spaces (U+00A0) that look normal but break searches and formulas.",
              "Justified text and tables pasted as plain text.",
              "Spreadsheet cells with trailing spaces that stop VLOOKUP from matching.",
            ],
          },
        ],
      },
      {
        h: "Related tools",
        body: [
          {
            table: {
              columns: ["You want to remove", "Use"],
              rows: [
                ["Only spaces at line ends", "Trim Lines"],
                ["Blank lines", "Remove Empty Lines"],
                ["Line breaks", "Remove Line Breaks"],
                ["Every kind of odd whitespace", "Whitespace Normalizer"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "Does it remove line breaks?", a: "No, lines are kept. Use Remove Line Breaks for that." },
      { q: "Does it remove all spaces?", a: "No, single spaces between words stay. To delete every space, use Remove All Spaces." },
      { q: "Will indentation in code be lost?", a: "Yes, leading spaces are trimmed. Don't use it on code where indentation matters." },
    ],
  },

  "find-and-replace": {
    title: "Find and Replace Text Online, With Regex",
    description: "Replace words or patterns across any text, with match case, whole-word matching and regular expressions with $1 groups. Examples for common cleanups.",
    intro: [
      "Paste text, type what to find and what to replace it with, and every match is replaced. A counter shows how many changes were made. Options cover case-sensitive matching, whole words only (so \"cat\" doesn't hit \"category\"), and regular expressions for patterns.",
      LOCAL,
    ],
    steps: ["Paste the text.", "Type the text to find and its replacement.", "Tick Match case, Whole words or Regular expression as needed.", "Check the replacement count, then copy."],
    sections: [
      {
        h: "Handy regex recipes",
        body: [
          "Tick \"Regular expression\" for these. In the replacement, `$1`, `$2` insert captured groups and `$&` inserts the whole match.",
          {
            table: {
              columns: ["Goal", "Find", "Replace"],
              rows: [
                ["Swap \"Last, First\" to \"First Last\"", "`(\\w+), (\\w+)`", "`$2 $1`"],
                ["Remove trailing spaces", "`[ \\t]+$`", "(empty)"],
                ["Collapse multiple spaces", "` {2,}`", "` `"],
                ["Wrap each line in quotes", "`^(.*)$`", "`\"$1\"`"],
                ["Mask all but last 4 digits", "`\\d(?=\\d{4})`", "`*`"],
              ],
            },
          },
          "Regex mode treats `^` and `$` as the start and end of each line, so line-by-line edits work as expected. Test tricky patterns first in the Regex Tester.",
        ],
      },
      {
        h: "Safety tips",
        body: [
          {
            list: [
              "Use Whole words when replacing short words: replacing \"an\" without it also changes \"plan\" and \"ant\".",
              "Check the count. If you expected 3 changes and got 300, undo and refine.",
              "In normal mode, `$` in the replacement is literal, so prices like $10 stay safe.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Can I replace something with a new line?", a: "Not by typing in the box. Replace it with a unique marker like `|||`, then use the Text Splitter with `|||` as the delimiter to put each piece on its own line." },
      { q: "How do I just count matches?", a: "Use Count Occurrences." },
      { q: "Is it case-sensitive by default?", a: "No, tick Match case to make it so." },
    ],
  },

  "word-frequency-counter": {
    title: "Word Frequency Counter: Most Used Words",
    description: "Rank the most frequent words in any text with counts and percentages, optionally skipping common words. For SEO, writing, research and transcripts.",
    intro: [
      "Paste text to get a ranked table of the words you use most, with counts and each word's share. By default, very common words like \"the\", \"and\" and \"is\" are skipped so the interesting words rise to the top; untick that to count everything.",
      LOCAL,
    ],
    steps: ["Paste the text.", "Choose whether to skip common words and match case.", "Set how many top words to show.", "Copy the table or the tab-separated list."],
    sections: [
      {
        h: "What people use it for",
        body: [
          {
            list: [
              "Writers: spot crutch words you overuse (\"just\", \"really\", \"actually\").",
              "SEO: see which terms a page actually emphasises. For keyword percentages against total words, the Keyword Density Checker is built for that.",
              "Research and surveys: find the themes in open-ended answers or interview transcripts.",
              "Language learners: build vocabulary lists from a text you're reading.",
            ],
          },
        ],
      },
      {
        h: "How counting works",
        body: [
          "Words are found with the browser's Unicode word segmenter, so contractions and non-English scripts are counted as a reader would. The share column is a percentage of the counted words, so when common words are skipped, percentages are of the remaining words. Plurals and verb forms (run, runs, running) count as separate words.",
          "The skipped common words are: the, a, an, and, or, but, of, to, in, on, at, for, with, is, are, was, were, be, been, it, its, this, that, as, by, from, i, you, he, she, we, they, not.",
        ],
      },
    ],
    faq: [
      { q: "Can I paste the result into Excel?", a: "Yes, copy the text output; it's word and count separated by tabs, which pastes into columns." },
      { q: "How do I count one specific word?", a: "Use Count Occurrences." },
      { q: "How do I get every unique word?", a: "Use the Unique Words Extractor." },
    ],
  },

  "character-counter-no-spaces": {
    title: "Character Counter Without Spaces: Count Letters",
    description: "Count characters excluding spaces, tabs and line breaks, alongside the count with spaces. Emoji count as one. For translation quotes, forms and assignments.",
    intro: [
      "Paste text to see how many characters it has without any whitespace, plus the total with spaces and the number of whitespace characters. Emoji and accented letters count as one character each, the way you see them.",
      LOCAL,
    ],
    steps: ["Paste your text.", "Read the count without spaces.", "Compare with the with-spaces total if your limit uses that."],
    sections: [
      {
        h: "Who counts without spaces",
        body: [
          {
            list: [
              "Translators and agencies that price per character, often excluding spaces.",
              "Some university assignments and competition entries with character limits \"excluding spaces\".",
              "Certain government and exam forms in several countries.",
            ],
          },
          "Most social platforms count spaces. X/Twitter, SMS and meta descriptions all include them, so check which rule applies before trimming text.",
        ],
      },
      {
        h: "Why counts differ between tools",
        body: [
          "A family emoji 👨‍👩‍👧 looks like one character but is 5 code points and 8 UTF-16 units. This tool counts what you see. If you need code points, byte counts or the length a form validator uses, the Character Counter shows all of those side by side.",
        ],
      },
    ],
    faq: [
      { q: "Does it count punctuation?", a: "Yes, punctuation and digits count; only spaces, tabs and line breaks are excluded." },
      { q: "Does Word count the same way?", a: "Word's \"Characters (no spaces)\" is usually identical for plain text; emoji can differ." },
      { q: "How many words is that?", a: "Use the Word Counter for words, sentences and reading time." },
    ],
  },

  "line-counter": {
    title: "Line Counter: Count Lines, Empty Lines, Longest",
    description: "Count total lines, non-empty lines and empty lines in any text, plus the length of the longest line. For lists, code, logs, CSV rows and poems.",
    intro: [
      "Paste text to count its lines: total, non-empty and empty, plus the character length of the longest line. It's a quick check for how many rows a list or CSV has, how long a log is, or whether a poem or lyric matches a line limit.",
      LOCAL,
    ],
    steps: ["Paste the text.", "Read the four counts."],
    sections: [
      {
        h: "Reading the numbers",
        body: [
          {
            table: {
              columns: ["Count", "Useful for"],
              rows: [
                ["Lines", "Rows in a pasted list or CSV (subtract 1 for a header)"],
                ["Non-empty lines", "Real items, ignoring blank spacer lines"],
                ["Empty lines", "Spotting gaps before importing data"],
                ["Longest line", "Code style limits (80 or 120 characters), SMS and subtitle limits"],
              ],
            },
          },
          "A trailing line break at the very end of a file counts as an extra empty line, which is why editors sometimes show one more line than you expect.",
        ],
      },
    ],
    faq: [
      { q: "How do I remove the empty lines?", a: "Use Remove Empty Lines." },
      { q: "Can I number the lines?", a: "Use Add Line Numbers." },
      { q: "How do I count words instead?", a: "Use the Word Counter." },
    ],
  },

  "reading-time-calculator": {
    title: "Reading Time Calculator: Minutes to Read",
    description: "Estimate how long any text takes to read at 238 words per minute (the measured adult average) or your own speed. For blogs, newsletters and scripts.",
    intro: [
      "Paste an article, email or chapter to see roughly how long it takes to read. The default speed is 238 words per minute, the average silent reading speed for adult English readers found in a large 2019 review of reading-rate studies. Change it to match your audience.",
      LOCAL,
    ],
    steps: ["Paste the text.", "Optional: change the reading speed.", "Use the time in your \"X min read\" label."],
    sections: [
      {
        h: "Choosing a reading speed",
        body: [
          {
            table: {
              columns: ["Content", "Words per minute"],
              rows: [
                ["Casual blog or news", "238 to 260"],
                ["Technical docs, code-heavy posts", "150 to 200"],
                ["Readers in a second language", "150 to 200"],
                ["Skimming", "400+"],
              ],
            },
          },
          "Medium-style \"X min read\" labels also add time for images. If your post has many images or code blocks, round up.",
        ],
      },
      {
        h: "Reading vs speaking",
        body: [
          "Reading aloud is much slower, about 130 to 150 words per minute. For a talk, video script or podcast, use the Speaking Time Calculator instead.",
        ],
      },
    ],
    faq: [
      { q: "How many words is a 5-minute read?", a: "About 1,200 words at 238 words per minute." },
      { q: "Does it count words the same as Word?", a: "Very close. It uses the browser's word segmenter; see the Word Counter for full stats." },
      { q: "Should I show reading time on my blog?", a: "Many publishers do because it sets expectations; it's most useful on longer posts." },
    ],
  },

  "text-repeater": {
    title: "Text Repeater: Repeat Text Any Number of Times",
    description: "Repeat a word, line or block of text up to 10,000 times with a separator of your choice: new lines, spaces, commas or anything. For testing and fun.",
    intro: [
      "Type text, choose how many times to repeat it and what goes between copies. The default separator is a new line; use `\\n` for a line break, `\\t` for a tab, or type anything else (a space, a comma, \" | \").",
      LOCAL,
    ],
    steps: ["Type the text to repeat.", "Set the number of times (up to 10,000).", "Set the separator.", "Copy the result."],
    sections: [
      {
        h: "Practical uses",
        body: [
          {
            list: [
              "Testing: fill a form field or text box to check length limits and layout overflow.",
              "Placeholder data: repeat a row template, then adjust it with the Text Template Replacer.",
              "Load testing a parser with large input.",
              "Messages and memes (\"I'm sorry\" × 100), in moderation; some apps flag repeated text as spam.",
            ],
          },
        ],
      },
      {
        h: "Limits",
        body: [
          "The output is capped at 20 million characters so the page stays responsive. Pasting very large results into some apps can freeze them; check the size with the Character Counter first.",
        ],
      },
    ],
    faq: [
      { q: "How do I put each copy on a new line?", a: "Use `\\n` as the separator (the default)." },
      { q: "Can I number the copies?", a: "Repeat with new lines, then run Add Line Numbers." },
      { q: "Is there a limit?", a: "10,000 repeats and 20 million characters in total." },
    ],
  },
};
