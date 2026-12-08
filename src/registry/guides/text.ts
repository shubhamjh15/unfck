import type { Guide } from "./types";

export const TEXT_GUIDES: Record<string, Guide> = {
  "word-counter": {
    title: "Word Counter: Words, Characters & Reading Time",
    description: "Paste an essay or article and see words, characters (with and without spaces), sentences, paragraphs and reading time instantly. Counts like Word and Docs.",
    intro: [
      "Paste or type your text and six counts update as you type: words, characters, characters without spaces, sentences, paragraphs and estimated reading time. There's no button to press and no limit on length.",
      "Words are counted the way Microsoft Word and Google Docs count them. “Well-known”, “e-mail” and “twenty-one” are one word each, “don't” is one word, and numbers like 3.14 or 1,000 count as one. So the number you see here matches the one your teacher or editor sees.",
    ],
    steps: [
      "Paste your text into the box (Ctrl + V), type directly, or open a .txt file from your device.",
      "Read the counts above the text; they update on every keystroke.",
      "Edit until you're within your limit. The counts follow every change, so you can trim a paragraph and see the new total straight away.",
    ],
    sections: [
      {
        h: "What counts as a word",
        body: [
          "The counter uses Unicode word segmentation, the same rules browsers use to select a word when you double-click. On top of that, hyphenated compounds are joined so the totals match word processors.",
          {
            table: {
              columns: ["Text", "Counted as", "Why"],
              rows: [
                ["well-known", "1 word", "Hyphenated compound, as in Word and Docs"],
                ["don't, it's", "1 word each", "Contractions stay whole"],
                ["3.14, 1,000", "1 word each", "Numbers with separators stay whole"],
                ["U.S.A.", "1 word", "Abbreviation with full stops"],
                ["a - b", "2 words", "A spaced dash separates words"],
                ["👋 🎉", "0 words", "Emoji aren't words (they still count as characters)"],
                ["日本語のテキスト", "3 words", "Chinese and Japanese are split by dictionary, not spaces"],
              ],
            },
          },
        ],
      },
      {
        h: "How reading time is estimated",
        body: [
          "Reading time uses 238 words per minute, the average silent reading speed for non-fiction found in a 2019 meta-analysis of 190 studies (Brysbaert). A 1,000-word article therefore shows about 4 minutes 12 seconds.",
          "Real speed varies with the reader and the material: dense technical text is slower, light fiction faster. For a talk or video script, use the Speaking Time Calculator, which assumes about 140 words per minute.",
        ],
      },
      {
        h: "Common word limits",
        body: [
          {
            table: {
              columns: ["Writing", "Typical length"],
              rows: [
                ["Common App personal essay", "Up to 650 words"],
                ["UCAS personal statement", "4,000 characters (use the character count)"],
                ["Abstract (most journals)", "150–300 words"],
                ["Blog post", "800–2,000 words"],
                ["One page, single-spaced, 12 pt", "About 500 words"],
                ["One page, double-spaced, 12 pt", "About 250 words"],
              ],
              caption: "Check your own brief: limits change between institutions and years.",
            },
          },
          "Many universities allow 10% above or below an essay limit, but some treat the limit as hard. Whether references, footnotes and headings count also varies, so check the assignment rules before trimming.",
        ],
      },
    ],
    faq: [
      { q: "Does this word counter match Microsoft Word and Google Docs?", a: "For ordinary prose, yes: hyphenated words, contractions and numbers are counted as one word each, as in Word and Docs. Small differences can appear with unusual symbols, such as text joined by slashes (“and/or”), which some editors count as one word and others as two." },
      { q: "Are spaces counted as characters?", a: "The “Characters” figure includes spaces and line breaks. “Characters (no spaces)” excludes every kind of whitespace: spaces, tabs and line breaks." },
      { q: "How many words is a 5-minute speech?", a: "About 650 to 750 words at a typical speaking pace of 130 to 150 words per minute. Paste your script here for the exact count." },
      { q: "How many pages is 1,000 words?", a: "About 2 pages single-spaced or 4 pages double-spaced, in a 12 pt font with normal margins. Font, spacing and headings change this." },
      { q: "Can I count words in a PDF or Word document?", a: "Copy the text out of the document and paste it here. For a .docx file, Word to Text extracts the text first, and PDF to Text does the same for PDFs, without uploading either." },
      { q: "Can I count characters, sentences or the most-used words instead?", a: "Yes. The Character Counter counts characters with and without spaces, the Sentence Counter counts sentences, and the Word Frequency Counter ranks your most-used words, which is handy for spotting repetition before you submit." },
    ],
  },

  "character-counter": {
    title: "Character Counter: With and Without Spaces",
    description: "Count characters with and without spaces, plus letters, digits, emoji-safe length and UTF-8 bytes. See instantly if your post fits X, Instagram or an SMS.",
    intro: [
      "Paste your text to see its length counted several ways: characters with spaces, characters without spaces, letters, digits, Unicode code points, UTF-16 units (what JavaScript's .length reports) and UTF-8 bytes.",
      "Characters are counted as you see them on screen. A flag 🇯🇵, an accented letter typed as two code points, or a family emoji 👨‍👩‍👧 each count as one character, which is how a person counts. The other rows show the technical lengths that databases and programming languages use.",
    ],
    steps: [
      "Paste or type your text.",
      "Read “Characters” for the length with spaces, or “Characters (no spaces)” for the length without spaces, tabs and line breaks.",
      "Compare it with the limit you're writing for (see the table below) and edit until it fits.",
    ],
    sections: [
      {
        h: "Character limits on popular platforms",
        body: [
          {
            table: {
              columns: ["Where", "Limit"],
              rows: [
                ["X (Twitter) post, standard account", "280"],
                ["X profile bio", "160"],
                ["Instagram caption", "2,200"],
                ["Instagram bio", "150"],
                ["LinkedIn post", "3,000"],
                ["YouTube title", "100"],
                ["YouTube description", "5,000"],
                ["SMS, plain Latin text", "160 per message"],
                ["SMS with emoji or non-Latin script", "70 per message"],
                ["Google search title (shown before cut-off)", "About 60"],
                ["Meta description (shown before cut-off)", "About 155–160"],
              ],
              caption: "Platform limits change from time to time; check the platform if you're right at the edge.",
            },
          },
          "X weights some characters: most emoji and Chinese, Japanese and Korean characters count as two towards the 280 limit. Leave room when your post uses them.",
        ],
      },
      {
        h: "Characters, code points and bytes",
        body: [
          "Text that looks like one character can be several units underneath. That's why the counter shows more than one length.",
          {
            table: {
              columns: ["Text", "Characters", "Code points", "UTF-16 units", "UTF-8 bytes"],
              rows: [
                ["A", 1, 1, 1, 1],
                ["é", 1, 1, 1, 2],
                ["€", 1, 1, 1, 3],
                ["😀", 1, 1, 2, 4],
                ["👨‍👩‍👧", 1, 5, 8, 18],
              ],
            },
          },
          "Use “UTF-8 bytes” for database columns and API limits defined in bytes, and “UTF-16 units” when matching JavaScript's string length or a Java/C# field limit.",
        ],
      },
    ],
    faq: [
      { q: "Do spaces count as characters?", a: "Usually, yes. Most limits (X, Instagram, SMS, form fields) count spaces. That's the main “Characters” number. Use “Characters (no spaces)” when a brief explicitly excludes them." },
      { q: "How do I count characters without spaces?", a: "Paste the text and read the “Characters (no spaces)” row. It removes spaces, tabs and line breaks before counting." },
      { q: "Why does my emoji count as 2 somewhere else?", a: "Many systems count UTF-16 units, and most emoji take two of them. X also counts emoji as two on purpose. This counter shows both the visible count and the UTF-16 count so you can match either." },
      { q: "How many characters is 100 words?", a: "In English, roughly 500 to 600 characters including spaces, since the average word is about 4.7 letters plus a space. Paste your text for the exact figure." },
      { q: "How do I count characters in Word or Google Docs?", a: "In Word: Review → Word Count. In Google Docs: Tools → Word count (Ctrl + Shift + C). Both show characters with and without spaces. This page gives the same numbers plus bytes and code points." },
      { q: "How do I count characters without spaces, or count words?", a: "Use the Character Counter Without Spaces when a form or brief excludes spaces, tabs and line breaks, and the Word Counter when the limit is in words rather than characters." },
    ],
  },

  "sentence-counter": {
    title: "Sentence Counter: Count Sentences & Average Length",
    description: "Paste text to count sentences and see the average words per sentence. Handles Dr., e.g., p.m. and initials correctly. Free, instant, nothing uploaded.",
    intro: [
      "Paste your text to get the number of sentences and the average number of words per sentence. Both update as you type.",
      "A sentence ends at a full stop, question mark, exclamation mark or ellipsis followed by a space. Common abbreviations (Dr., Mr., Mrs., e.g., i.e., p.m.), initials such as “J. K. Rowling”, and a full stop followed by a lowercase word don't end a sentence. So “Dr. Smith arrived at 3 p.m. today.” counts as one sentence, not three.",
    ],
    steps: [
      "Paste or type your text.",
      "Read the sentence count and the average words per sentence.",
      "If the average is high, look for long sentences to split. Then paste the revised text to compare.",
    ],
    sections: [
      {
        h: "What's a good average sentence length?",
        body: [
          "For general readers, plain-English guides such as the Plain English Campaign recommend an average of 15 to 20 words per sentence. Variety matters too: a mix of short and longer sentences reads better than uniform ones.",
          {
            table: {
              columns: ["Average words per sentence", "How it usually reads"],
              rows: [
                ["Under 10", "Punchy; can feel choppy over a long text"],
                ["15–20", "Clear for most audiences"],
                ["20–25", "Fine for expert readers; heavy for the general public"],
                ["Over 25", "Hard going; split the longest sentences"],
              ],
            },
          },
        ],
      },
      {
        h: "How sentences are counted",
        body: [
          {
            table: {
              columns: ["Text", "Sentences"],
              rows: [
                ["Hi. How are you? Fine!", 3],
                ["Dr. Smith arrived at 3 p.m. today.", 1],
                ["J. K. Rowling wrote it. It sold well.", 2],
                ["Wait... what?! Really.", 2],
                ["The value is 3.5 here. Next.", 2],
              ],
            },
          },
          "Decimal numbers never split a sentence, because a sentence break needs a space after the punctuation.",
        ],
      },
    ],
    faq: [
      { q: "How do I count sentences in Google Docs or Word?", a: "Google Docs doesn't show a sentence count. Word can, in its readability statistics: turn on File → Options → Proofing → “Show readability statistics”, then run a spelling and grammar check. Pasting the text here is quicker." },
      { q: "Does a line break end a sentence?", a: "No. Only sentence-ending punctuation followed by a space does. A heading or list item without a full stop is joined to the sentence after it, and the last piece of text counts as a sentence even without closing punctuation." },
      { q: "How many sentences are in a paragraph?", a: "Typically 3 to 5 in essays and articles, and often 1 to 3 on the web, where short paragraphs are easier to scan. There's no fixed rule." },
      { q: "How long should a sentence be?", a: "Aim for an average of 15 to 20 words and keep most sentences under 25. If a sentence needs a second reading, split it." },
      { q: "Can I count words and paragraphs or estimate reading time too?", a: "Yes. The Word Counter gives the word count, the Paragraph Counter counts paragraphs separated by blank lines, and the Reading Time Calculator estimates how long the text takes to read." },
    ],
  },
};
