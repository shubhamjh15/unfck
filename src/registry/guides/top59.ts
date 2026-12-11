import type { Guide } from "./types";

/** Batch 59 (date, meta and entity examples are real outputs). */
export const TOP_GUIDES_59: Record<string, Guide> = {
  "ulid-generator": {
    title: "ULID Generator: Sortable Unique IDs",
    description: "Generate ULIDs: 26-character, time-sortable, URL-safe unique IDs with a millisecond timestamp and 80 random bits. A compact alternative to UUIDs. Bulk, secure.",
    intro: [
      "Generate one or many ULIDs (Universally Unique Lexicographically Sortable Identifiers). Each is 26 characters of Crockford Base32: the first 10 encode the creation time in milliseconds and the last 16 are 80 bits of secure randomness. Sorting ULIDs as plain text sorts them by creation time.",
      "They're case-insensitive and URL-safe, avoid confusable letters, and are shorter than a 36-character UUID.",
    ],
    steps: ["Set how many.", "Generate.", "Copy the ULIDs."],
    sections: [
      {
        h: "ULID vs UUID",
        body: [
          {
            table: {
              columns: ["", "ULID", "UUID v4", "UUID v7"],
              rows: [
                ["Length", "26", "36", "36"],
                ["Sortable by time", "Yes", "No", "Yes"],
                ["Random bits", "80", "122", "74"],
                ["Native database type", "Usually stored as text or binary", "Widely supported", "Widely supported"],
              ],
            },
          },
          "If your database has a native UUID type, a UUID v7 from the UUID Generator gives the same time-ordering benefits with broad support. For short random IDs without time, the Nano ID Generator.",
        ],
      },
    ],
    faq: [
      { q: "What does a ULID look like?", a: "26 characters like 01JEZ8K3Q6V7X9A2B4C5D6E7F8." },
      { q: "Can ULIDs collide?", a: "Practically no: within the same millisecond there are 2⁸⁰ random possibilities." },
      { q: "Do ULIDs reveal when they were created?", a: "Yes, the first 10 characters are a timestamp. Use random IDs if that's a concern." },
      { q: "Are they case-sensitive?", a: "No, Crockford Base32 is case-insensitive (output is uppercase)." },
      { q: "Are the IDs stored?", a: "No, they're generated in your browser." },
    ],
  },

  "meta-tag-generator": {
    title: "Meta Tag Generator: SEO, Open Graph, Twitter",
    description: "Generate a page's title, meta description, canonical, viewport, Open Graph and X/Twitter card tags in one block, ready to paste into your <head>.",
    intro: [
      "Fill in the page title, description, URL, share image, site name and X/Twitter handle, and get a complete block of head tags: <title>, meta description, canonical link, viewport, Open Graph tags (with 1200 × 630 image size) and a summary_large_image Twitter card.",
    ],
    steps: ["Fill in title, description, URL, image, site name and handle.", "Copy the tags.", "Paste them into your page's <head>."],
    sections: [
      {
        h: "Example output",
        body: [
          { code: "<title>Merge PDF free</title>\n<meta name=\"description\" content=\"Combine PDFs privately.\">\n<link rel=\"canonical\" href=\"https://example.com/merge\">\n<meta property=\"og:title\" content=\"Merge PDF free\">\n<meta property=\"og:image\" content=\"https://example.com/og.png\">\n<meta name=\"twitter:card\" content=\"summary_large_image\">\n…" },
        ],
      },
      {
        h: "Writing good titles and descriptions",
        body: [
          {
            list: [
              "Title: around 50–60 characters, the main topic first, brand last.",
              "Description: 120–158 characters that promise the answer and invite the click.",
              "Canonical: the one preferred URL for the page.",
              "Share image: 1200 × 630 px, with text readable at small sizes; make one with the Open Graph Image Resizer.",
            ],
          },
          "Only the social tags? Use the Open Graph Tag Generator or X / Twitter Card Generator. Add structured data with the Schema Markup Generator (JSON-LD), and check the whole page with the On-Page SEO Checker.",
        ],
      },
    ],
    faq: [
      { q: "Do meta keywords matter?", a: "No, Google ignores the keywords tag, so it isn't generated." },
      { q: "How long should a meta description be?", a: "About 120–158 characters, so it isn't cut off in results." },
      { q: "Why do I need Open Graph tags?", a: "They control the title, description and image when your page is shared on social media and chat apps." },
      { q: "Will Google use my description?", a: "Often, but it may rewrite it to match the search." },
      { q: "Is anything uploaded?", a: "No." },
    ],
  },

  "alternating-case": {
    title: "Alternating Case Generator: aLtErNaTiNg TeXt",
    description: "Turn text into aLtErNaTiNg cAsE (the \"mocking SpongeBob\" style) for memes, chats and posts. Letters alternate lower and upper; spaces and numbers stay.",
    intro: [
      "Type text and get it in alternating case: letters alternate between lowercase and uppercase (\"this is fine\" becomes \"tHiS iS fInE\"). Only letters count toward the alternation, so spaces, punctuation and numbers don't break the pattern.",
      "It's the classic sarcastic \"mocking\" meme style. Copy and paste it anywhere.",
    ],
    steps: ["Type the text.", "Copy the alternating version."],
    sections: [
      {
        h: "Related",
        body: [
          "Make the meme itself with the Meme Generator. For other case styles, the Toggle Case Converter swaps every letter's case, and the Case Converter does upper, lower, title and sentence case.",
        ],
      },
    ],
    faq: [
      { q: "What is alternating case?", a: "Text where letters switch between lower and upper case, like hElLo." },
      { q: "Does it start with lowercase?", a: "Yes, the first letter is lowercase, then it alternates." },
      { q: "Do spaces affect the pattern?", a: "No, only letters alternate." },
      { q: "Does it work with accents and other alphabets?", a: "Yes, for any script with upper and lower case." },
      { q: "Is my text uploaded?", a: "No." },
    ],
  },

  "html-entity-decoder": {
    title: "HTML Entity Decoder: Unescape &amp; &lt; &#39;",
    description: "Decode HTML entities back to characters: &amp; to &, &lt; to <, &eacute; to é, &#39; and &#x1F600; to ' and 😀. Named, decimal and hex entities. Instant.",
    intro: [
      "Paste text full of HTML entities and get readable characters back: named entities (&amp;, &lt;, &eacute;, &nbsp;), decimal (&#39;) and hexadecimal (&#x1F600;) references are all decoded. \"Tom &amp; Jerry &lt;3 caf&eacute; &#39;hi&#39; &#x1F600;\" becomes \"Tom & Jerry <3 café 'hi' 😀\".",
      "Useful for text copied from page sources, RSS feeds, APIs and databases that store escaped HTML.",
    ],
    steps: ["Paste the escaped text.", "Copy the decoded text."],
    sections: [
      {
        h: "Common entities",
        body: [
          {
            table: {
              columns: ["Entity", "Character"],
              rows: [["&amp;", "&"], ["&lt; / &gt;", "< / >"], ["&quot;", "\""], ["&#39; or &apos;", "'"], ["&nbsp;", "non-breaking space"], ["&copy;", "©"], ["&mdash;", "—"], ["&euro;", "€"]],
            },
          },
          "To escape text for safe use in HTML, use the HTML Entity Encoder. To remove tags rather than entities, Strip HTML Tags. For %20-style URL encoding, the URL Decoder.",
        ],
      },
    ],
    faq: [
      { q: "What are HTML entities?", a: "Codes that represent characters which are special in HTML or hard to type, like &amp; for &." },
      { q: "Why does my text show &amp;amp;?", a: "It was escaped twice. Decode it twice." },
      { q: "Does it decode numeric entities?", a: "Yes, both decimal (&#233;) and hex (&#xE9;)." },
      { q: "Is decoding HTML safe?", a: "Decoded text may contain real < and > characters; don't insert it into a web page without escaping again." },
      { q: "Is my text uploaded?", a: "No." },
    ],
  },

  "date-format-converter": {
    title: "Date Format Converter: ISO 8601, RFC 2822, Unix",
    description: "Convert any date or timestamp to ISO 8601, RFC 2822, HTTP date, SQL DATETIME, Unix seconds and ms, Excel serial, Julian day and plain English, in any time zone.",
    intro: [
      "Paste a date in almost any form (2026-12-03T14:30:00Z, Thu, 03 Dec 2026 14:30:00 GMT, 3 Dec 2026 14:30) or a Unix timestamp, and see it in every common format at once: ISO 8601 (UTC and zoned), RFC 2822, HTTP date, SQL DATETIME, Unix seconds and milliseconds, Excel serial number, Julian day, a readable sentence and a relative description. Choose the time zone (IANA names like Europe/London).",
    ],
    steps: ["Paste a date, time or timestamp.", "Set the time zone (UTC by default).", "Copy the format you need."],
    sections: [
      {
        h: "Example: 2026-12-03T14:30:00Z",
        body: [
          {
            table: {
              columns: ["Format", "Value"],
              rows: [
                ["ISO 8601", "2026-12-03T14:30:00.000Z"],
                ["RFC 2822", "Thu, 03 Dec 2026 14:30:00 +0000"],
                ["HTTP date", "Thu, 03 Dec 2026 14:30:00 GMT"],
                ["SQL DATETIME", "2026-12-03 14:30:00"],
                ["Unix seconds", "1796308200"],
                ["Excel serial (UTC)", "46359.604167"],
                ["Julian day", "2461378.104167"],
              ],
            },
          },
          "For timestamps only, the Unix Timestamp Converter; for Excel serial numbers, the Excel Date Converter; to shift between zones, the Time Zone Converter.",
        ],
      },
    ],
    faq: [
      { q: "What is ISO 8601?", a: "The international date format YYYY-MM-DDTHH:MM:SS with a time zone, like 2026-12-03T14:30:00Z. It sorts correctly as text." },
      { q: "Is 03/12/2026 March or December?", a: "Ambiguous: US style reads month first, most other countries day first. Use ISO dates to avoid confusion." },
      { q: "What time zone names can I use?", a: "IANA names such as UTC, America/New_York, Europe/Berlin or Asia/Kolkata." },
      { q: "What is an Excel serial date?", a: "Days since 30 December 1899, with the time as a fraction." },
      { q: "Is anything uploaded?", a: "No." },
    ],
  },

  "file-joiner": {
    title: "File Joiner: Rejoin Split Files (.001, .002)",
    description: "Join split file parts (.001, .002, .003…) back into the original file, byte for byte, restoring its name. For downloads and archives split for email. No upload.",
    intro: [
      "Drop all the parts of a split file (named like movie.mkv.001, movie.mkv.002…) and get the original file back, joined byte for byte in order, with its original name restored. It works with parts made by the File Splitter, 7-Zip's split option, HJSplit and the Unix split command.",
      "The parts are joined in your browser, so nothing is uploaded.",
    ],
    steps: ["Drop every part.", "Check they're listed in the right order.", "Join and download the original file."],
    sections: [
      {
        h: "Tips",
        body: [
          {
            list: [
              "You need every part; a missing or damaged part breaks the file.",
              "Parts must be joined in order (.001, .002, .003…).",
              "Verify the result against a published checksum with the SHA-256 File Checksum, or compare it with the original with Binary File Compare.",
              "Split archives from 7-Zip (.7z.001) or WinRAR (.part1.rar) are better opened directly in those apps.",
            ],
          },
          { code: "Windows: copy /b file.001 + file.002 + file.003 file\nmacOS/Linux: cat file.0* > file" },
        ],
      },
    ],
    faq: [
      { q: "How do I combine .001 and .002 files?", a: "Drop all parts here and download the joined file." },
      { q: "Does it work with HJSplit or 7-Zip parts?", a: "Yes for plain byte splits like .001, .002. Multi-volume RAR archives need WinRAR." },
      { q: "Is there a size limit?", a: "No server limit; very large files depend on your device's memory." },
      { q: "Will the file be identical to the original?", a: "Yes, if all parts are present and in order." },
      { q: "Are my files uploaded?", a: "No." },
    ],
  },
};
