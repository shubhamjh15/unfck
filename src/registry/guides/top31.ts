import type { Guide } from "./types";

/** Batch 31. */
export const TOP_GUIDES_31: Record<string, Guide> = {
  "mbps-to-mbs": {
    title: "Megabits to Megabytes: Mbps to MB/s Converter",
    description: "Convert megabits to megabytes (and Mbps to MB/s) by dividing by 8. See what your internet plan's speed means in real download speed, with a quick chart.",
    intro: [
      "Enter megabits and get megabytes: divide by 8, because a byte is 8 bits. A 100 Mbps internet plan downloads at most 12.5 MB per second; a 1 Gbps plan, 125 MB/s.",
      "Internet providers advertise speed in megabits per second (Mbps, lowercase b), while browsers, Steam and download managers show megabytes per second (MB/s, uppercase B). That's why downloads look \"8 times slower\" than the plan.",
    ],
    steps: ["Enter the value in megabits (or Mbps).", "Read megabytes (or MB/s).", "For time estimates, use the Download Time Calculator."],
    sections: [
      {
        h: "Mbps to MB/s chart",
        body: [
          {
            table: {
              columns: ["Plan speed", "Max download speed", "1 GB takes about"],
              rows: [
                ["10 Mbps", "1.25 MB/s", "13 min 20 s"],
                ["50 Mbps", "6.25 MB/s", "2 min 40 s"],
                ["100 Mbps", "12.5 MB/s", "1 min 20 s"],
                ["300 Mbps", "37.5 MB/s", "27 s"],
                ["500 Mbps", "62.5 MB/s", "16 s"],
                ["1 Gbps", "125 MB/s", "8 s"],
              ],
            },
          },
          "Real speeds are usually 10–20% lower because of protocol overhead and Wi-Fi.",
        ],
      },
      {
        h: "Decimal and binary units",
        body: [
          "This converter uses decimal units (1 megabit = 1,000,000 bits, 1 megabyte = 1,000,000 bytes). Some apps show mebibytes (MiB, 1,048,576 bytes), which makes the same speed look about 5% lower. Convert between all of them with the Data Storage Converter, or MB to GB for file sizes.",
        ],
      },
    ],
    faq: [
      { q: "How many megabytes is 1 megabit?", a: "0.125 MB, one eighth." },
      { q: "Is 100 Mbps fast?", a: "It downloads up to 12.5 MB/s: enough for several 4K streams and big game downloads in reasonable time." },
      { q: "What's the difference between Mb and MB?", a: "Mb is megabits, MB is megabytes. 1 MB = 8 Mb." },
      { q: "Why is my download speed lower than my plan?", a: "Divide the plan by 8 to compare like with like, then allow for Wi-Fi, server limits and overhead." },
      { q: "How do I convert MB/s to Mbps?", a: "Multiply by 8: 25 MB/s = 200 Mbps." },
    ],
  },

  "quartile-calculator": {
    title: "Quartile Calculator: Q1, Q3, IQR and Outliers",
    description: "Find Q1, the median, Q3 and the interquartile range of a data set, and flag outliers with the 1.5 × IQR rule. Same method as Excel QUARTILE.INC. Box-plot ready.",
    intro: [
      "Paste numbers and get the first quartile (Q1), the median (Q2), the third quartile (Q3), the interquartile range (IQR) and any outliers by the 1.5 × IQR rule. For 4, 8, 15, 16, 23, 42: Q1 = 9.75, median = 15.5, Q3 = 21.25, IQR = 11.5, and 42 is an outlier.",
      "Quartiles use linear interpolation, the same method as Excel's QUARTILE.INC, so results match your spreadsheet.",
    ],
    steps: ["Paste the numbers.", "Read Q1, median, Q3 and the IQR.", "Check the outliers line."],
    sections: [
      {
        h: "The outlier rule",
        body: [
          { code: "IQR = Q3 − Q1 = 21.25 − 9.75 = 11.5\nLower fence = Q1 − 1.5 × IQR = −7.5\nUpper fence = Q3 + 1.5 × IQR = 38.5\n42 > 38.5  →  outlier" },
          "These are exactly the numbers a box plot uses: the box runs from Q1 to Q3 with a line at the median, whiskers reach the furthest points inside the fences, and outliers are drawn as dots.",
        ],
      },
      {
        h: "Why textbooks disagree",
        body: [
          "There are several quartile methods. Interpolation (used here, Excel QUARTILE.INC, NumPy's default) and the \"median of halves\" method common in school textbooks can give slightly different Q1 and Q3 on small data sets. For other percentiles use the Percentile Calculator; for the full summary, the Statistics Calculator.",
        ],
      },
    ],
    faq: [
      { q: "What is the interquartile range?", a: "Q3 minus Q1: the spread of the middle half of the data. It isn't affected by extreme values." },
      { q: "How do I find Q1 and Q3?", a: "Sort the data; Q1 is the 25th percentile and Q3 the 75th. Paste the numbers here for exact values." },
      { q: "What counts as an outlier?", a: "A value below Q1 − 1.5 × IQR or above Q3 + 1.5 × IQR, Tukey's standard rule." },
      { q: "How do I calculate quartiles in Excel?", a: "=QUARTILE.INC(A1:A100, 1) for Q1 and 3 for Q3. QUARTILE.EXC uses a different method." },
      { q: "Is Q2 the median?", a: "Yes, the second quartile is the median." },
    ],
  },

  "sitemap-xml-generator": {
    title: "Sitemap XML Generator: URLs to sitemap.xml",
    description: "Turn a list of URLs into a valid sitemap.xml for Google and Bing, with optional lastmod and changefreq. Correctly escaped, ready to upload. Free, no crawler.",
    intro: [
      "Paste your page URLs, one per line, and get a valid sitemap.xml following the sitemaps.org protocol, with special characters escaped correctly. Optionally add today's date as lastmod for every URL and a change frequency.",
      "It doesn't crawl your site: you control exactly which URLs go in, which suits small sites, landing pages, static sites and fixing a broken sitemap by hand. Nothing is uploaded.",
    ],
    steps: ["Paste your URLs, one per line (full URLs starting with https://).", "Choose whether to add lastmod and a change frequency.", "Download sitemap.xml, upload it to your site's root and submit it in Search Console."],
    sections: [
      {
        h: "Submitting your sitemap",
        body: [
          {
            list: [
              "Upload sitemap.xml to your domain's root: https://example.com/sitemap.xml.",
              "Add a line to robots.txt: Sitemap: https://example.com/sitemap.xml (the Robots.txt Generator includes it).",
              "Submit it in Google Search Console (Sitemaps) and Bing Webmaster Tools.",
              "Check it with the Sitemap Validator before submitting.",
            ],
            ordered: true,
          },
        ],
      },
      {
        h: "What to include",
        body: [
          {
            table: {
              columns: ["Include", "Leave out"],
              rows: [
                ["Canonical URLs you want indexed", "Redirects, 404s, noindex pages"],
                ["One consistent version (https, with or without www)", "Duplicate parameter or tracking URLs"],
                ["Up to 50,000 URLs per file", "URLs blocked by robots.txt"],
              ],
            },
          },
          "Google ignores changefreq and priority, but uses an accurate lastmod. Only add lastmod if it reflects when the content really changed.",
        ],
      },
    ],
    faq: [
      { q: "Do I need a sitemap?", a: "Small, well-linked sites can be found without one, but a sitemap speeds up discovery, especially for new sites and pages with few links." },
      { q: "How many URLs can a sitemap have?", a: "Up to 50,000 URLs and 50 MB uncompressed per file. Larger sites use a sitemap index." },
      { q: "Does it crawl my website?", a: "No. You paste the URLs, so you decide what's included." },
      { q: "Where do I put sitemap.xml?", a: "In your site's root folder, then reference it in robots.txt and submit it in Search Console." },
      { q: "Should I set priority?", a: "Google ignores priority and changefreq, so they're optional." },
    ],
  },

  "speaking-time-calculator": {
    title: "Speaking Time Calculator: How Long Is My Speech?",
    description: "Paste a speech or script to see how long it takes to say out loud, at your own pace (140 words per minute by default). Words-to-minutes chart included.",
    intro: [
      "Paste your speech, presentation notes, video script or wedding toast and see how long it takes to deliver, along with the word count. The default pace is 140 words per minute, a comfortable presentation speed; change it to match how fast you speak.",
      "A 5-minute speech is about 700 words at 140 wpm; a 2-minute video script about 280.",
    ],
    steps: ["Paste the script.", "Adjust the speaking pace if needed.", "Read the speaking time and word count."],
    sections: [
      {
        h: "Words to minutes",
        body: [
          {
            table: {
              columns: ["Length", "Slow (120 wpm)", "Average (140 wpm)", "Fast (160 wpm)"],
              rows: [
                ["1 minute", "120 words", "140 words", "160 words"],
                ["2 minutes", "240", "280", "320"],
                ["3 minutes", "360", "420", "480"],
                ["5 minutes", "600", "700", "800"],
                ["10 minutes", "1,200", "1,400", "1,600"],
                ["20 minutes", "2,400", "2,800", "3,200"],
              ],
            },
          },
        ],
      },
      {
        h: "Finding your own pace",
        body: [
          {
            list: [
              "Record yourself reading a 280-word passage with the Voice Recorder and time it: 2 minutes means 140 wpm.",
              "Speeches with pauses for laughter or slides run slower: allow 10–20% extra.",
              "Audiobooks and podcasts are often 150–160 wpm; TED talks average around 160.",
              "Rehearse with the Stopwatch, lapping each section.",
            ],
          },
          "For silent reading time, use the Reading Time Calculator; for word and character counts, the Word Counter.",
        ],
      },
    ],
    faq: [
      { q: "How many words is a 5-minute speech?", a: "About 650–750 words at a typical pace." },
      { q: "How long does it take to say 1,000 words?", a: "About 7 minutes at 140 words per minute." },
      { q: "What is a good speaking pace?", a: "130–160 words per minute is clear and natural for most presentations." },
      { q: "Does it count numbers and abbreviations?", a: "They count as words as written; \"2026\" takes longer to say than one word, so leave a little margin." },
      { q: "Is my script saved?", a: "No, it's counted in your browser." },
    ],
  },

  "text-to-hex": {
    title: "Text to Hex Converter: String to Hexadecimal",
    description: "Convert text to hexadecimal UTF-8 bytes, with no separator, spaces or colons, in lower or uppercase. Emoji and accents handled. With a character chart.",
    intro: [
      "Type or paste text and get its bytes as hexadecimal: \"Hi\" becomes 4869. Text is encoded as UTF-8, so accented letters become two bytes (é = c3a9), most other scripts three, and emoji four. Separate bytes with spaces or colons if you like, and switch to uppercase.",
      "It's useful for debugging encodings, building byte strings for code, protocols and hardware, and CTF puzzles. To go back, use Hex to Text.",
    ],
    steps: ["Type or paste text.", "Choose a separator (none, space or colon) and case.", "Copy the hex."],
    sections: [
      {
        h: "Characters in hex",
        body: [
          {
            table: {
              columns: ["Char", "Hex", "Char", "Hex"],
              rows: [
                ["A", "41", "a", "61"],
                ["Z", "5a", "z", "7a"],
                ["0", "30", "9", "39"],
                ["space", "20", "newline", "0a"],
                ["é", "c3 a9", "€", "e2 82 ac"],
                ["😀", "f0 9f 98 80", "!", "21"],
              ],
            },
          },
        ],
      },
      {
        h: "Related",
        body: [
          "For binary instead of hex, use Text to Binary; for Base64, the Base64 Encoder; for a full hex dump of a file, the Hex Viewer. Converting numbers (255 → ff) rather than text? Decimal to Hex.",
          { code: "Python: 'Hi'.encode().hex()  → '4869'\nJavaScript: [...new TextEncoder().encode('Hi')].map(b => b.toString(16).padStart(2,'0')).join('')" },
        ],
      },
    ],
    faq: [
      { q: "How do I convert text to hex?", a: "Each character is encoded as UTF-8 bytes and each byte written as two hex digits. Paste the text here to do it instantly." },
      { q: "Is this ASCII or UTF-8?", a: "UTF-8. For plain English characters, it's identical to ASCII." },
      { q: "Why does é produce two bytes?", a: "UTF-8 uses one byte for ASCII and two to four for everything else." },
      { q: "Can I add 0x before each byte?", a: "Choose the space separator, then use find and replace to add 0x, or the Find and Replace tool." },
      { q: "Is my text uploaded?", a: "No." },
    ],
  },

  "yaml-validator": {
    title: "YAML Validator: Check YAML Syntax Online",
    description: "Validate YAML syntax and see the error with its line and column. Counts multiple documents (---). For Kubernetes, Docker Compose, GitHub Actions and configs.",
    intro: [
      "Paste YAML and find out whether it parses. If it does, you see how many documents it contains (separated by ---); if not, you get the parser's error message with the line and column of the problem. It's built for config files: Kubernetes manifests, Docker Compose, GitHub Actions, Ansible playbooks and app configs.",
      "Parsing happens in your browser with js-yaml, so configs containing secrets never leave your machine.",
    ],
    steps: ["Paste the YAML.", "Read Valid ✓ and the document count, or the error with its position.", "Fix it, then tidy it with the YAML Formatter."],
    sections: [
      {
        h: "Common YAML mistakes",
        body: [
          {
            table: {
              columns: ["Mistake", "Example", "Fix"],
              rows: [
                ["Tabs for indentation", "→key: value", "Use spaces only"],
                ["Inconsistent indentation", "Items at 2 and 3 spaces", "Keep each level aligned"],
                ["Missing space after colon", "key:value", "key: value"],
                ["Unquoted special characters", "title: Yes: maybe", "title: \"Yes: maybe\""],
                ["Duplicate keys", "port twice in one map", "Keep one"],
                ["List and map mixed", "- item under a key with value", "Choose one structure"],
              ],
            },
          },
        ],
      },
      {
        h: "Syntax vs schema",
        body: [
          "Valid YAML isn't the same as a valid Kubernetes or GitHub Actions file: this checks syntax, not which keys a tool expects. Use the tool's own validator (kubectl --dry-run, actionlint) for schema checks. Convert to JSON with YAML to JSON to inspect the structure, or back with JSON to YAML.",
        ],
      },
    ],
    faq: [
      { q: "How do I validate YAML?", a: "Paste it here. Errors show with the line and column; valid YAML shows the number of documents." },
      { q: "Can YAML use tabs?", a: "No. Indentation must be spaces." },
      { q: "What does --- mean?", a: "It starts a new document, so one file can hold several (common in Kubernetes)." },
      { q: "Is it like yamllint?", a: "It checks that YAML parses. yamllint also enforces style rules like line length." },
      { q: "Is my config uploaded?", a: "No, it's parsed in your browser." },
    ],
  },
};
