import type { Guide } from "./types";

/** Batch 72 (all examples are real outputs). */
export const TOP_GUIDES_72: Record<string, Guide> = {
  "duplicate-word-remover": {
    title: "Duplicate Word Remover: Fix “the the” Typos",
    description: "Remove repeated words: only back-to-back doubles like “the the”, or every repeat after the first. Case-insensitive by default and works with accents.",
    intro: [
      "Doubled words are among the hardest typos to spot: “the the”, “is is”, “to to”. Our brains skip right over them, which is why they survive proofreading and spellcheckers often miss them. Keyword and tag lists have the opposite problem: the same word repeated many times.",
      "Paste the text and pick a mode. Only back-to-back repeats fixes doubled-word typos and leaves everything else alone; that's the right choice for normal writing. Every repeat after the first keeps only the first occurrence of each word, which is for keyword lists, tags and word banks. Matching ignores capitals unless you tick Case sensitive.",
    ],
    steps: [
      "Paste the text.",
      "Choose Remove: Only back-to-back repeats (for prose) or Every repeat after the first (for lists).",
      "Tick Case sensitive if “The” and “the” should count as different words.",
      "Copy the cleaned text.",
    ],
    sections: [
      {
        h: "The two modes (real output)",
        body: [
          { code: "The the cat sat on the the mat. The cat, the dog and a café café ran ran." },
          {
            table: {
              columns: ["Mode", "Result"],
              rows: [
                ["Back-to-back repeats", "The cat sat on the mat. The cat, the dog and a café ran."],
                ["Every repeat after the first", "The cat sat on mat. , dog and a café ran ."],
              ],
            },
          },
          "Back-to-back mode removed only the doubled words (the the, café café, ran ran) and left the sentence intact. Every-repeat mode removed every later “the” and “cat”, leaving stray punctuation. That's fine for a word list but not for prose. Use it on lists, not paragraphs.",
        ],
      },
      {
        h: "When to use which",
        body: [
          {
            list: [
              "**Proofreading essays, emails and articles:** back-to-back mode catches “the the”-style typos without changing anything else.",
              "**Keyword and tag lists:** “seo tools, seo audit, tools” → every-repeat mode gives each word once.",
              "**Cleaning pasted data** where the same term appears again and again.",
            ],
          },
          "To get a clean list of distinct words, one per line, use the Unique Words Extractor. To see how often each word repeats before removing anything, use the Word Frequency Counter. To remove repeated lines rather than words, use Remove Duplicate Lines.",
        ],
      },
      {
        h: "In Word, Excel and code",
        body: [
          {
            list: [
              "**Microsoft Word** flags repeated words as you type (a red underline with “Delete Repeated Word”). To find them all, use Find and Replace with wildcards: Find (<[A-Za-z]@>) \\1, Replace \\1.",
              "**Excel:** duplicate names in a column are a different job: Data → Remove Duplicates, or =UNIQUE(A:A).",
              "**Regex:** \\b(\\w+)\\s+\\1\\b finds doubled words in most editors. It misses accented words like “café café”, because \\b only understands ASCII. This tool uses Unicode-aware matching to handle them.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "How do I remove duplicate words from text?", a: "Paste it here and choose a mode. Only back-to-back repeats fixes “the the”-style doubles and leaves the rest. Every repeat after the first keeps just the first occurrence of each word, which is best for keyword and tag lists." },
      { q: "How do I find repeated words like “the the”?", a: "Use back-to-back mode here; it removes them automatically. In Word, repeated words get a red underline. In code editors, search with the regex \\b(\\w+)\\s+\\1\\b." },
      { q: "Is it case-sensitive?", a: "Not by default: “The the” counts as a repeat. Tick Case sensitive to treat words with different capitals as different." },
      { q: "Why is there stray punctuation after removing duplicates?", a: "In every-repeat mode, words are removed from wherever they occur, but the commas and full stops around them stay. That mode is meant for lists. For sentences, use back-to-back mode." },
      { q: "How do I remove duplicate names in a list?", a: "If there's one name per line, use Remove Duplicate Lines, which keeps each full line once. This tool works on individual words, so “Ana Silva” and “Ben Silva” would lose the second “Silva”." },
      { q: "Does it work with accented and non-English words?", a: "Yes. Words in any alphabet are matched, so doubles like “café café” or “ñu ñu” are caught." },
    ],
  },

  "repeated-character-remover": {
    title: "Repeated Character Remover: “sooooo” → “so”",
    description: "Collapse runs of repeated characters like “sooooo”, “!!!!” or repeated emoji to a maximum you choose. Clean up chat logs, reviews and social posts.",
    intro: [
      "Social posts, chat exports, reviews and survey answers are full of stretched words and punctuation: “sooooo goooood!!!!”, “nooo”, “😂😂😂”. That's fine for reading, but it breaks search, sentiment analysis, word counts and spell checking.",
      "Paste the text and choose how many repeats of the same character to keep in a row. Every longer run is shortened to that length. Emoji count as single characters, so 😂😂😂 is treated as three repeats of one character.",
    ],
    steps: [
      "Paste the text.",
      "Set Keep at most: 2 is the safe choice for English (see below); 1 removes every double.",
      "Copy the cleaned text.",
    ],
    sections: [
      {
        h: "Max 1 vs max 2 (real output)",
        body: [
          { code: "Sooooo goooood!!!! Book a meeting at 10000 😂😂😂" },
          {
            table: {
              columns: ["Keep at most", "Result"],
              rows: [
                ["1", "So god! Bok a meting at 10 😂"],
                ["2", "Soo good!! Book a meeting at 100 😂😂"],
              ],
            },
          },
          "With a maximum of 1, real double letters are destroyed too: good → god, book → bok, meeting → meting, and the number 10000 → 10. With 2, normal English spelling survives (very few English words have a letter three times in a row), while exaggerations are cut back. Digits are characters too, so check numbers like 10000 either way.",
        ],
      },
      {
        h: "Uses",
        body: [
          {
            list: [
              "**Text analysis and NLP:** normalise “loooove” and “love” towards the same form before counting or classifying. Max 2 gives “loove”. Map that to a dictionary word if you need exact matches.",
              "**Moderation and spam filters:** stretched words like “freeeee” are a common way around keyword filters.",
              "**Tidy punctuation:** turn “what?!?!?!” and “wow!!!!!” into something readable.",
              "**Fixing sticky keys:** text typed on a keyboard with a repeating key.",
            ],
          },
          "For runs of spaces specifically, use Remove Extra Spaces. For a full clean-up of whitespace, quotes and invisible characters, use the Text Cleaner.",
        ],
      },
      {
        h: "In Excel and code",
        body: [
          { code: "# Python: limit any character to 2 in a row\nimport re\nre.sub(r\"(.)\\1{2,}\", r\"\\1\\1\", text)\n\n// JavaScript\ntext.replace(/(.)\\1{2,}/gu, \"$1$1\")\n\n' Excel 365 (REGEXREPLACE)\n=REGEXREPLACE(A1, \"(.)\\1{2,}\", \"$1$1\")" },
          "The regex versions work on code points, so an emoji made of several code points (like 👍🏽 or a family emoji) can be split. This tool works on whole visible characters (graphemes) instead.",
        ],
      },
    ],
    faq: [
      { q: "How do I remove repeated letters like “sooooo”?", a: "Paste the text here and set Keep at most to 2 (or 1). Every run of the same character longer than that is shortened: “sooooo” → “soo” with 2, or “so” with 1." },
      { q: "Why did “good” become “god”?", a: "With a maximum of 1, every doubled character is reduced, including real double letters in words like good, book and coffee. Use a maximum of 2 for English text." },
      { q: "Does it work with emoji?", a: "Yes. Emoji are treated as single characters, even ones built from several code points, such as skin-tone variants, so 😂😂😂 becomes 😂 with a maximum of 1." },
      { q: "Does it affect numbers?", a: "Yes. Digits are characters too, so 10000 becomes 10 with a maximum of 1, or 100 with 2. Check numbers afterwards, or clean only the text parts." },
      { q: "How do I remove repeated characters in Excel?", a: "In Excel 365, use =REGEXREPLACE(A1,\"(.)\\1{2,}\",\"$1$1\") to cap runs at two. In older versions there's no simple formula, so paste the column here and paste the result back." },
      { q: "How is this different from removing duplicate words?", a: "This tool shortens runs of the same character inside text. The Duplicate Word Remover removes repeated whole words, such as “the the”." },
    ],
  },

  "unique-words": {
    title: "Unique Words Extractor: List Distinct Words",
    description: "List every distinct word in a text once, in the order it first appears, ignoring case. Build vocabulary lists, keyword sets and word banks from any text. Live.",
    intro: [
      "Sometimes you need the vocabulary of a text rather than the text itself: the words in a chapter for a language learner, the terms in a set of product titles, the distinct tags across posts, or a word bank for a game.",
      "Paste any text and get every distinct word on its own line, in the order it first appears. Capitals don't create duplicates: “The” and “the” are one word, and the first spelling seen is kept. Punctuation is dropped, while contractions and possessives such as don't and cat's stay whole. Numbers count as words.",
    ],
    steps: [
      "Paste the text.",
      "Read the list: one distinct word per line, in order of first appearance.",
      "Copy it, or sort it alphabetically with Sort Lines Alphabetically.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "The cat and THE dog. Don't stop; the cat's toy, 2026 cats!" },
          "gives:",
          { code: "The\ncat\nand\ndog\nDon't\nstop\ncat's\ntoy\n2026\ncats" },
          "“THE” and “the” were folded into “The”. “cat”, “cat's” and “cats” are listed separately, because the tool compares exact word forms. It doesn't reduce words to a dictionary root.",
        ],
      },
      {
        h: "Ideas",
        body: [
          {
            list: [
              "**Language learning:** extract the vocabulary of a song, article or chapter, then look up the words you don't know.",
              "**SEO and ads:** collect the distinct terms across titles or search queries as a starting point for keyword lists.",
              "**Word games and puzzles:** build a word bank from a themed text.",
              "**Writing analysis:** compare the size of two writers' vocabularies on texts of similar length.",
            ],
          },
          "To see how often each word appears, use the Word Frequency Counter. To remove repeated words but keep the text, use the Duplicate Word Remover. For the count of unique words alongside other statistics, use Text Statistics.",
        ],
      },
      {
        h: "In Excel and code",
        body: [
          { code: "# Python: unique words in order of first appearance, ignoring case\nimport re\nseen, out = set(), []\nfor w in re.findall(r\"[\\w'’]+\", text):\n    if w.lower() not in seen:\n        seen.add(w.lower()); out.append(w)\n\n' Excel 365: words of A1, one per row, unique\n=UNIQUE(TEXTSPLIT(LOWER(A1), , {\" \",\",\",\".\",\";\",\"!\",\"?\"}, TRUE))" },
        ],
      },
    ],
    faq: [
      { q: "How do I get a list of unique words from text?", a: "Paste the text here. Every distinct word is listed once, one per line, in the order it first appears, with case ignored and punctuation removed." },
      { q: "Is it case-sensitive?", a: "No. “The”, “the” and “THE” count as one word, and the first spelling found is the one listed." },
      { q: "Does it merge plurals and word forms?", a: "No. cat, cats and cat's are listed separately because they're different strings. Merging them needs stemming or lemmatisation, for example with spaCy or NLTK in Python." },
      { q: "How do I sort the unique words alphabetically?", a: "Copy the list into Sort Lines Alphabetically. It keeps one word per line and sorts A to Z, or Z to A." },
      { q: "How many unique words does my text have?", a: "Count the lines in the result, or use Text Statistics, which shows total and unique word counts together." },
      { q: "Does it handle other languages?", a: "Yes. Words in any alphabet are extracted, including accented Latin, Cyrillic, Greek and Arabic. Languages written without spaces, such as Chinese and Japanese, aren't split into words." },
    ],
  },

  "diacritics-remover": {
    title: "Diacritics Remover: Strip Accents from Text",
    description: "Remove accents and diacritics: “Crème brûlée” → “Creme brulee”, São → Sao, Łódź → Lodz, ß → ss. For file names, search, slugs and legacy systems.",
    intro: [
      "Accented letters are correct and beautiful, until they hit a system that can't handle them: an old database, a file name on a server, a search that doesn't match “Jose” to “José”, a form that rejects “Zoë”, or an ID that must be plain ASCII.",
      "Paste the text and every accent and diacritic is removed as you type, leaving the base letters: é, è, ê and ë all become e, ñ becomes n, ç becomes c. Letters that aren't “letter plus accent” are spelled out: ß → ss, æ → ae, ø → o, ł → l.",
    ],
    steps: [
      "Paste the text.",
      "Accents disappear as you type.",
      "Copy the plain version.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "Crème brûlée, São Paulo, Łódź, straße, Ærø, Ελληνικά, Привет, Dương\n→ Creme brulee, Sao Paulo, Lodz, strasse, AEro, Ελληνικα, Привет, Duong" },
          {
            list: [
              "French, Portuguese, Polish, German, Danish and Vietnamese letters all lost their marks.",
              "Greek kept its letters but lost the accent: ά → α. Cyrillic was unchanged: it has no diacritic in Привет. Other scripts aren't transliterated into Latin letters.",
              "Capital Æ became “AE” in capitals.",
            ],
          },
        ],
      },
      {
        h: "Where it's useful",
        body: [
          {
            list: [
              "**File names and paths** for servers, scripts and older software.",
              "**Search keys:** store an accent-free copy so “jose” finds “José”.",
              "**Usernames, IDs and email local parts** limited to ASCII.",
              "**Data matching** between systems that spelled names with and without accents.",
              "**Legacy exports** to systems that only accept plain ASCII (some banks and government forms).",
            ],
          },
          "For URLs, the URL Slug Generator removes accents and also lowercases, hyphenates and drops punctuation. To remove punctuation as well, use the Punctuation Remover. Remember that removing accents changes meaning in some languages: Spanish año (year) vs ano (anus), French pêche (peach) vs péché (sin). Keep the original for anything people will read.",
        ],
      },
      {
        h: "Removing accents in Excel, Word, Python and C#",
        body: [
          { code: "# Python\nimport unicodedata\n\"\".join(c for c in unicodedata.normalize(\"NFD\", s) if unicodedata.category(c) != \"Mn\")\n# or: pip install Unidecode → unidecode(\"Łódź\") == \"Lodz\"\n\n// JavaScript\ns.normalize(\"NFD\").replace(/\\p{M}/gu, \"\")\n\n// C#\nstring.Concat(s.Normalize(NormalizationForm.FormD)\n  .Where(c => CharUnicodeInfo.GetUnicodeCategory(c) != UnicodeCategory.NonSpacingMark))\n  .Normalize(NormalizationForm.FormC);" },
          "**Excel** has no built-in function. Use nested SUBSTITUTE calls for a few letters, Power Query, or paste the column here. **Word**: Find and Replace each accented letter, or paste here and back. Arabic diacritics (harakat), the short-vowel marks, are combining marks too, so the same NFD method removes them. For broader Unicode clean-up, see the Unicode Normalizer.",
        ],
      },
    ],
    faq: [
      { q: "How do I remove accents from text?", a: "Paste the text here and copy the result: é → e, ñ → n, ü → u, ç → c, and ß → ss, æ → ae, ø → o, ł → l. Everything else stays the same." },
      { q: "What are diacritics?", a: "Marks added to letters that change their sound or meaning: accents (é, è), the cedilla (ç), the tilde (ñ, ã), the umlaut or diaeresis (ü, ë), the caron (š, č), the ring (å) and others." },
      { q: "How do I remove diacritics in Python?", a: "Normalise to NFD and drop the combining marks: \"\".join(c for c in unicodedata.normalize(\"NFD\", s) if unicodedata.category(c) != \"Mn\"). The Unidecode package also transliterates letters like Ł and ß." },
      { q: "How do I remove accents in Excel?", a: "Excel has no built-in function. Paste the column here and paste the result back, use Power Query, or chain SUBSTITUTE formulas for the specific letters you need." },
      { q: "Does it work for Greek, Cyrillic or Arabic?", a: "It removes combining marks in any script, so Greek tonos accents and Arabic harakat go. It doesn't convert those alphabets to Latin letters; use a transliteration tool for that." },
      { q: "Will removing accents change meaning?", a: "Sometimes. In Spanish, año (year) and ano are different words, and so are French pêche and péché. Use accent-free text for technical purposes like file names and search keys, and keep the original for display." },
    ],
  },

  "mention-extractor": {
    title: "Mention Extractor: List Every @Username",
    description: "Extract every @mention from posts, comments, chat logs or exports, with duplicates removed ignoring case. Email addresses are skipped. Live and private.",
    intro: [
      "Who was tagged in this thread? Which accounts does this caption mention? Pulling @usernames out of comments, tweets, Slack exports or a list of collaborators by hand is slow and error-prone.",
      "Paste any text and get every @mention on its own line, in order of first appearance, with a count. Repeats are removed even when the capitals differ. Email addresses are ignored (the @ in hi@example.com isn't a mention), and a trailing full stop isn't counted as part of a username.",
    ],
    steps: [
      "Paste the post, thread, comments or exported chat.",
      "Read the list: one @username per line, without repeats.",
      "Check the count and copy the list.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "Thanks @Alice_W and @bob.smith! cc @alice_w, email me at hi@example.com, @_x @123 @john. end" },
          "gives @Alice_W, @bob.smith, @_x, @123, @john (5 mentions).",
          {
            list: [
              "@alice_w is a repeat of @Alice_W, ignoring case.",
              "hi@example.com is skipped, because the @ follows a letter.",
              "@john. drops the full stop, while @bob.smith keeps the dot inside the name, as Instagram allows.",
              "@123 is included because it's a valid username pattern. Remove anything that isn't a real handle.",
            ],
          },
        ],
      },
      {
        h: "What counts as a username",
        body: [
          "A mention is @ followed by letters A–Z, digits, underscores and dots, starting after a space or punctuation, and not ending in a dot. That fits the rules of the major platforms:",
          {
            table: {
              columns: ["Platform", "Username rules"],
              rows: [
                ["X (Twitter)", "Letters, digits, underscore; up to 15 characters"],
                ["Instagram", "Letters, digits, underscore, dot; up to 30 characters"],
                ["TikTok", "Letters, digits, underscore, dot; up to 24 characters"],
                ["GitHub", "Letters, digits, single hyphens (hyphens aren't captured here)"],
              ],
            },
          },
          "Handles with non-Latin characters or hyphens are cut short or missed. Check GitHub-style handles in the original text.",
        ],
      },
      {
        h: "Related",
        body: [
          "To pull out #tags, use the Hashtag Extractor. For email addresses, use the Email Extractor. For links, use the URL Extractor. To count how often one account is mentioned, paste the text into Count Occurrences with the @handle.",
        ],
      },
    ],
    faq: [
      { q: "How do I extract @mentions from text?", a: "Paste the text here. Every @username is listed once, in order of first appearance, with a count. Email addresses are ignored and repeats are removed regardless of capitals." },
      { q: "Does it pick up email addresses?", a: "No. An @ directly after a letter or digit, as in name@example.com, isn't treated as a mention. Use the Email Extractor for addresses." },
      { q: "Does it work with Instagram usernames that contain dots?", a: "Yes. Dots inside a username (@bob.smith) are kept, but a dot at the end is treated as punctuation (@john. → @john), matching Instagram's rule that usernames can't end with a dot." },
      { q: "How do I get a list of everyone tagged in comments?", a: "Copy the comments (on the web, select the comment section and copy), paste them here, and you get the unique @usernames with a count." },
      { q: "Are duplicates removed?", a: "Yes. Each username is listed once, and @Alice and @alice count as the same, because most platforms treat usernames as case-insensitive." },
      { q: "Is my text uploaded?", a: "No. Extraction happens in your browser as you type." },
    ],
  },

  "whitespace-normalizer": {
    title: "Whitespace Normalizer: Fix Invisible Spaces",
    description: "Convert tabs, non-breaking spaces and other Unicode spaces to plain spaces, and collapse runs of spaces. Fixes text that looks right but won't match.",
    intro: [
      "Text copied from web pages, PDFs, Word documents and chat apps often contains spaces that aren't ordinary spaces: non-breaking spaces (&nbsp;), em and en spaces, thin spaces, ideographic spaces from Japanese and Chinese input, and Unicode line separators. They look the same, but they break searches, VLOOKUPs, code, CSV imports and string comparisons.",
      "Paste the text and every one of those becomes a plain space (U+0020). Tabs become spaces too, Unicode line and paragraph separators become normal line breaks, and runs of two or more spaces collapse to one.",
    ],
    steps: [
      "Paste the text.",
      "Exotic spaces are replaced and runs of spaces collapsed as you type.",
      "Copy the normalised text.",
    ],
    sections: [
      {
        h: "What gets normalised",
        body: [
          {
            table: {
              columns: ["Character", "Code", "Becomes"],
              rows: [
                ["Tab", "U+0009", "Space"],
                ["No-break space (&nbsp;)", "U+00A0", "Space"],
                ["En, em, thin, hair and figure spaces", "U+2000–U+200A", "Space"],
                ["Narrow no-break space", "U+202F", "Space"],
                ["Medium mathematical space", "U+205F", "Space"],
                ["Ideographic (full-width) space", "U+3000", "Space"],
                ["Ogham space mark", "U+1680", "Space"],
                ["Line / paragraph separator", "U+2028 / U+2029", "Line break"],
                ["Two or more spaces in a row", "", "One space"],
              ],
            },
          },
          "Example (real output): a, tab, b, no-break space, c, em space, d, ideographic space, e, three spaces, f, line separator, g becomes “a b c d e f”, then a new line with “g”.",
          "Zero-width characters (U+200B zero-width space, U+FEFF byte-order mark) aren't spaces you can see, and they're left alone here. Remove those with the Text Cleaner. Leading indentation is collapsed to one space too, so don't run code through this tool; use the Tab to Space Converter for code.",
        ],
      },
      {
        h: "Why invisible spaces cause trouble",
        body: [
          {
            list: [
              "**Excel:** TRIM doesn't remove non-breaking spaces, so VLOOKUP returns #N/A and “1 000” won't convert to a number.",
              "**Code and config:** a no-break space in Python, YAML or JSON keys causes baffling syntax errors or keys that “don't exist”.",
              "**Search and deduplication:** “New York” with a no-break space doesn't match “New York”.",
              "**French typography** puts narrow no-break spaces before ! ? : ; and inside « », so text copied from French sites is full of them.",
            ],
          },
          "To see exactly which space characters a string contains, paste it into the Unicode Inspector. For composed vs decomposed accents and full-width letters, use the Unicode Normalizer.",
        ],
      },
      {
        h: "In code",
        body: [
          { code: "// JavaScript: \\s covers all Unicode spaces\ntext.replace(/[^\\S\\r\\n]+/g, \" \")          // collapse spaces, keep line breaks\n\n# Python\nimport re\nre.sub(r\"[^\\S\\r\\n]+\", \" \", text)          # str patterns are Unicode-aware\n\n' Excel\n=TRIM(SUBSTITUTE(A1, CHAR(160), \" \"))" },
        ],
      },
    ],
    faq: [
      { q: "How do I replace non-breaking spaces with normal spaces?", a: "Paste the text here: every no-break space (U+00A0, &nbsp;) and other Unicode space becomes a regular space. In Excel, =SUBSTITUTE(A1,CHAR(160),\" \") does it for no-break spaces only." },
      { q: "What is the difference between whitespace and a space?", a: "A space is one character (U+0020). Whitespace is the whole family of blank characters: spaces, tabs, line breaks and Unicode spaces such as no-break, em, thin and ideographic spaces. This tool turns the horizontal ones into plain spaces." },
      { q: "Why doesn't TRIM work on my Excel data?", a: "The data probably contains non-breaking spaces (CHAR(160)) from a web page, which TRIM ignores. Normalise the text here, or use =TRIM(SUBSTITUTE(A1,CHAR(160),\" \"))." },
      { q: "Does it remove line breaks?", a: "No. Normal line breaks are kept, and Unicode line and paragraph separators are turned into normal line breaks. Only horizontal whitespace is normalised. To join lines, use Remove Line Breaks." },
      { q: "Does it remove zero-width spaces?", a: "No. Zero-width characters aren't visible spaces, so they're left as they are. The Text Cleaner removes them." },
      { q: "Is it safe for code?", a: "Not for indentation-sensitive code: tabs and leading spaces are collapsed to single spaces. For code, use the Tab to Space Converter, and search for U+00A0 in your editor." },
    ],
  },
};
