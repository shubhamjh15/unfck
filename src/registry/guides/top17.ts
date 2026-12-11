import type { Guide } from "./types";

/** High-demand tools, batch 17. */
export const TOP_GUIDES_17: Record<string, Guide> = {
  "logarithm-calculator": {
    title: "Logarithm Calculator: log, ln, log2, Any Base",
    description: "Calculate logarithms to any base, plus the natural log (ln) and log base 2, at once. Rules of logs, change of base, worked examples and Excel formulas.",
    intro: [
      "Enter a number and a base and get its logarithm, along with the natural log (ln, base e) and log base 2. log₁₀(1000) = 3, because 10³ = 1000; ln(1000) = 6.9078 and log₂(1000) = 9.9658.",
      "Logarithms are only defined for positive numbers, and the base must be positive and not 1; the calculator explains if an input is out of range.",
    ],
    steps: ["Enter the number.", "Enter the base (10 by default; 2 for bits; 2.71828 for e).", "Read the log, ln and log₂."],
    sections: [
      {
        h: "What a logarithm is",
        body: [
          "A logarithm answers \"what power do I raise the base to, to get this number?\" log_b(x) = y means b^y = x. So log₂(8) = 3 because 2³ = 8, and log₁₀(0.01) = −2 because 10⁻² = 0.01.",
          { code: "Change of base:  log_b(x) = ln(x) ÷ ln(b)\nProduct:         log(xy) = log(x) + log(y)\nQuotient:        log(x/y) = log(x) − log(y)\nPower:           log(x^n) = n × log(x)" },
        ],
      },
      {
        h: "Where logs show up",
        body: [
          {
            table: {
              columns: ["Use", "Log"],
              rows: [
                ["Decibels (sound)", "dB = 10 × log₁₀(P₁/P₂)"],
                ["pH (acidity)", "pH = −log₁₀[H⁺]"],
                ["Earthquake magnitude", "Each +1 is about 32× more energy"],
                ["Bits needed for N values", "log₂(N), rounded up"],
                ["Doubling time", "years = ln(2) ÷ ln(1 + rate)"],
                ["Algorithm complexity", "Binary search is O(log n)"],
              ],
            },
          },
          "For powers (the inverse of logs), use the Exponent Calculator; for long expressions mixing logs with other functions, the Scientific Calculator.",
        ],
      },
    ],
    faq: [
      { q: "What is the difference between log and ln?", a: "log usually means base 10 (in maths and on calculators) and ln means base e ≈ 2.71828. In many programming languages, log() is the natural log." },
      { q: "What is log of 0?", a: "Undefined: no power of a positive base gives 0. As x approaches 0, log(x) heads to minus infinity." },
      { q: "Can logs be negative?", a: "Yes, for numbers between 0 and 1: log₁₀(0.1) = −1." },
      { q: "How do I calculate log base 2?", a: "Set the base to 2, or read the log₂ line. In Excel, =LOG(x, 2)." },
      { q: "How do logs work in Excel?", a: "=LOG10(x), =LN(x), and =LOG(x, base) for any base." },
    ],
  },

  "uuid-generator": {
    title: "UUID Generator: v4 and v7 UUIDs/GUIDs in Bulk",
    description: "Generate random v4 or time-ordered v7 UUIDs (GUIDs) in bulk, up to 10,000 at once. Uppercase, no dashes or braces options. Cryptographically secure.",
    intro: [
      "Choose version 4 (random) or version 7 (time-ordered), how many you need, and copy them, one per line. Options give uppercase, no dashes, or {braces} for the Microsoft GUID style.",
      "Version 4 UUIDs carry 122 bits of cryptographic randomness from your browser's secure random generator. Version 7 UUIDs start with a millisecond timestamp, so they sort by creation time, which makes them better primary keys in databases.",
    ],
    steps: ["Pick version 4 or 7.", "Set how many (up to 10,000) and the format options.", "Copy the list."],
    sections: [
      {
        h: "v4 or v7?",
        body: [
          {
            table: {
              columns: ["", "UUID v4", "UUID v7"],
              rows: [
                ["Made from", "122 random bits", "48-bit Unix ms timestamp + random bits"],
                ["Sorts by time", "No", "Yes"],
                ["Database index performance", "Random inserts fragment B-tree indexes", "Inserts are sequential, much friendlier"],
                ["Reveals creation time", "No", "Yes, to the millisecond"],
                ["Best for", "Tokens, public IDs, anything that shouldn't leak timing", "Primary keys, event IDs, logs"],
              ],
            },
          },
          "Example v4: 3f2b8c1e-9a4d-4e7b-8c2f-1d6a5e9b0c47. The 13th character is always the version (4 or 7).",
        ],
      },
      {
        h: "Will two UUIDs ever collide?",
        body: [
          "For v4, you'd need to generate about 2.7 quintillion UUIDs to have a 50% chance of a single duplicate. In practice, collisions only happen with broken random generators, which is why this tool uses crypto.getRandomValues, not Math.random.",
          "Need shorter IDs? The Nano ID Generator makes compact URL-safe IDs, and the ULID Generator makes 26-character time-sortable IDs. Check that a string is a valid UUID with the UUID Validator.",
        ],
      },
      {
        h: "Generating UUIDs in code",
        body: [
          {
            table: {
              columns: ["Where", "v4"],
              rows: [
                ["JavaScript (browser / Node)", "crypto.randomUUID()"],
                ["Python", "uuid.uuid4()"],
                ["PostgreSQL", "gen_random_uuid()"],
                ["Windows PowerShell", "[guid]::NewGuid()"],
                ["macOS / Linux", "uuidgen"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "Is a GUID the same as a UUID?", a: "Yes. GUID is Microsoft's name for the same 128-bit identifier format. Tick Uppercase and Wrap in { } for the classic Windows style." },
      { q: "Are these UUIDs truly unique?", a: "Practically, yes. They're random enough that duplicates are vanishingly unlikely." },
      { q: "Can I generate UUIDs in bulk?", a: "Yes, up to 10,000 at once, one per line." },
      { q: "Are the UUIDs stored or logged?", a: "No. They're generated in your browser and never sent anywhere." },
      { q: "Should I use UUID v7 for my database?", a: "Usually yes for new tables: v7 keys insert in order, which keeps indexes compact and fast. Use v4 when you don't want IDs to reveal when they were created." },
    ],
  },

  "random-line-picker": {
    title: "Random Picker: Pick a Random Name From a List",
    description: "Paste a list and pick one or more random lines: names, giveaway entries, choices or tasks. Fair, secure randomness, no repeats. Free, nothing saved.",
    intro: [
      "Paste a list, one item per line, choose how many to pick, and press the button. You get random lines with no repeats, drawn with your device's cryptographic random source, so every entry has an equal chance.",
      "Use it to pick a giveaway winner, choose who goes first, decide where to eat, assign a chore or pull a random question. Empty lines are ignored.",
    ],
    steps: ["Paste your list, one entry per line.", "Set how many to pick.", "Press Pick, and pick again for a fresh draw."],
    sections: [
      {
        h: "Running a fair giveaway",
        body: [
          {
            list: [
              "Export or copy the entries (comments, emails, ticket numbers) into one list, one per line.",
              "Remove duplicates first if each person should have one chance: use Remove Duplicate Lines.",
              "Pick the number of winners you need; they're drawn without repeats.",
              "Screen-record the draw with the Screen Recorder if you want to show it was fair.",
            ],
            ordered: true,
          },
        ],
      },
      {
        h: "Related random tools",
        body: [
          "To randomise the order of a whole list, use Shuffle Lines. To split people into groups, the Random Team Generator. For numbers, the Random Number Generator; for a yes/no decision, the Coin Flip.",
        ],
      },
    ],
    faq: [
      { q: "How do I pick a random name from a list?", a: "Paste the names one per line and press Pick. Each name has an equal chance." },
      { q: "Can it pick more than one winner?", a: "Yes, set How many. The same line is never picked twice in one draw." },
      { q: "Is it really random?", a: "Yes. It shuffles with crypto.getRandomValues, the browser's secure random source, rather than Math.random." },
      { q: "Is this like a wheel spinner?", a: "It gives the same fair result without the animation. Paste your options and pick." },
      { q: "Is my list saved?", a: "No. Everything happens in your browser." },
    ],
  },

  "url-decoder": {
    title: "URL Decoder: Decode %20 and Percent Encoding",
    description: "Decode percent-encoded URLs and query strings back to readable text: %20 to space, %2F to /, + to space, and UTF-8 characters. Free and private.",
    intro: [
      "Paste an encoded URL or query string and see it decoded: %20 becomes a space, %2F a slash, %3D an equals sign, and multi-byte sequences like %C3%A9 become é. By default + is treated as a space, as in HTML form data; untick the option to keep plus signs.",
      "If the input has a broken escape, such as a sequence cut off when copying, the decoder tells you instead of returning garbled text.",
    ],
    steps: ["Paste the encoded URL or text.", "Leave \"Treat + as space\" on for query strings, off for paths.", "Copy the decoded result."],
    sections: [
      {
        h: "Common encoded characters",
        body: [
          {
            table: {
              columns: ["Encoded", "Character", "Encoded", "Character"],
              rows: [
                ["%20 or +", "space", "%3F", "?"],
                ["%21", "!", "%40", "@"],
                ["%23", "#", "%26", "&"],
                ["%25", "%", "%3D", "="],
                ["%2B", "+", "%2C", ","],
                ["%2F", "/", "%3A", ":"],
              ],
            },
          },
        ],
      },
      {
        h: "Examples",
        body: [
          {
            table: {
              columns: ["Encoded", "Decoded"],
              rows: [
                ["hello%20world", "hello world"],
                ["q=caf%C3%A9+au+lait", "q=café au lait"],
                ["https%3A%2F%2Funfck.site%2Ftools", "https://unfck.site/tools"],
                ["%E2%9C%93", "✓"],
              ],
            },
          },
          "To split a URL into protocol, host, path and each query parameter, use the URL Parser. To encode text for a URL, the URL Encoder. Tracking junk like utm_ and fbclid? The Tracking Parameter Remover strips it.",
        ],
      },
    ],
    faq: [
      { q: "What does %20 mean in a URL?", a: "A space. URLs can't contain spaces, so they're written as %20 (or + in query strings)." },
      { q: "Why is my text decoded twice?", a: "If %25 appears, the text was encoded twice (%2520 → %20 → space). Decode again to get the original." },
      { q: "Should + become a space?", a: "In query strings from forms, yes. In paths and most other parts of a URL, + is a literal plus; untick the option." },
      { q: "How do I decode a URL in JavaScript or Python?", a: "JavaScript: decodeURIComponent(s). Python: urllib.parse.unquote_plus(s) (or unquote to keep +)." },
      { q: "Is my URL sent anywhere?", a: "No. Decoding happens in your browser." },
    ],
  },

  "regex-tester": {
    title: "Regex Tester: Test JavaScript Regular Expressions",
    description: "Test a regular expression against your text and see every match, position and capture group, using the JavaScript regex engine. With a cheat sheet.",
    intro: [
      "Type a pattern and flags, paste test text, and see every match with its position and the contents of each capture group, including named groups. It uses your browser's own JavaScript regex engine, so results are exactly what your JS or TypeScript code will do, including lookbehind and the u and v flags.",
      "Invalid patterns are reported with the engine's error message. The g flag is always applied so you see all matches. Your text stays in the browser.",
    ],
    steps: ["Type the pattern (without slashes) and flags, such as gi.", "Paste the test text.", "Read the matches and groups."],
    sections: [
      {
        h: "Regex cheat sheet",
        body: [
          {
            table: {
              columns: ["Pattern", "Matches"],
              rows: [
                ["\\d  \\w  \\s", "A digit, a word character, whitespace"],
                [".", "Any character except a newline (all with the s flag)"],
                ["[abc]  [^abc]  [a-z]", "One of, none of, a range"],
                ["*  +  ?", "0 or more, 1 or more, 0 or 1"],
                ["{3}  {2,5}", "Exactly 3, between 2 and 5"],
                ["^  $", "Start and end (of each line with the m flag)"],
                ["\\b", "A word boundary"],
                ["(…)  (?:…)  (?<name>…)", "Capture group, non-capturing, named group"],
                ["(?=…)  (?!…)  (?<=…)  (?<!…)", "Lookahead, negative lookahead, lookbehind, negative lookbehind"],
                ["a|b", "a or b"],
              ],
            },
          },
          { code: "Flags: g global · i ignore case · m multiline · s dot matches newline · u Unicode · v Unicode sets · y sticky · d match indices" },
        ],
      },
      {
        h: "Useful patterns",
        body: [
          {
            table: {
              columns: ["Find", "Pattern"],
              rows: [
                ["Email (simple)", "[\\w.+-]+@[\\w-]+\\.[\\w.]+"],
                ["US phone", "\\(?\\d{3}\\)?[ .-]?\\d{3}[ .-]?\\d{4}"],
                ["Date YYYY-MM-DD", "\\d{4}-\\d{2}-\\d{2}"],
                ["Hex colour", "#(?:[0-9a-fA-F]{3}){1,2}\\b"],
                ["URL", "https?://[^\\s]+"],
                ["Repeated word", "\\b(\\w+)\\s+\\1\\b"],
              ],
            },
          },
          "To use literal text inside a pattern, escape it with Regex Escape. To replace matches in a document, use Find and Replace. Just need emails or links out of text? The Email Extractor and URL Extractor do it without writing a pattern.",
        ],
      },
    ],
    faq: [
      { q: "Is this the same as regex101?", a: "It covers testing matches and groups with the JavaScript flavour. regex101 also explains patterns and supports PCRE, Python and other flavours." },
      { q: "Why does my regex work in Python but not here?", a: "Flavours differ: Python's (?P<name>…) is (?<name>…) in JavaScript, and possessive quantifiers and some inline flags aren't supported in JS." },
      { q: "How do I match across lines?", a: "Use the s flag so . matches newlines, and m so ^ and $ match at each line." },
      { q: "Why are there no matches?", a: "Common causes: unescaped special characters (. ? + ( ) [ ]), case sensitivity (add i), or anchors ^ $ without the m flag." },
      { q: "Is my test text uploaded?", a: "No. The regex runs in your browser." },
    ],
  },

  "signature-maker": {
    title: "Signature Maker: Draw or Type a Signature PNG",
    description: "Create your signature online: draw it, type it in a signature style, or upload a photo and remove the paper. Download a transparent PNG for Word, Docs and PDFs.",
    intro: [
      "Sign with a mouse, pen or finger on a smooth drawing pad, type your name in one of four signature styles, or upload a photo of your signature on paper and let the tool remove the paper background. The result is trimmed to the ink and saved as a transparent PNG, or on white, at the size you choose.",
      "Drop it into Word, Google Docs, an email footer or a PDF. Your signature is created in your browser and never uploaded or stored.",
    ],
    steps: ["Draw, type or upload your signature.", "Choose a transparent or white background and the size.", "Download the PNG."],
    sections: [
      {
        h: "Using your signature",
        body: [
          {
            table: {
              columns: ["Where", "How"],
              rows: [
                ["A PDF", "Open it in the PDF Editor and use the Signature tool, or place this PNG as an image"],
                ["Word", "Insert → Pictures → choose the PNG; set Wrap Text to In Front of Text to position it"],
                ["Google Docs", "Insert → Image → Upload from computer"],
                ["Email signature", "Add the PNG as an image in your mail app's signature settings"],
                ["Mac Preview", "Markup → Sign → create from trackpad or camera"],
              ],
            },
          },
        ],
      },
      {
        h: "Tips for a clean signature",
        body: [
          {
            list: [
              "Drawing: sign slowly and larger than normal; the smoothing pad evens out shaky lines.",
              "Photo upload: sign with a black pen on plain white paper, in even light, without shadows.",
              "Transparent PNG sits cleanly on any document colour; use white for fax-style or printed forms.",
              "Keep the file private: anyone with the image can paste it onto a document.",
              "Need it smaller for an email footer? Scale it with the Image Resizer; to type a name or date beside it on a PDF, Add Text to PDF.",
            ],
          },
        ],
      },
      {
        h: "Is an image signature legally valid?",
        body: [
          "In the US (ESIGN Act) and EU (eIDAS), simple electronic signatures, including an image of your signature, are generally valid for most contracts when both parties agree to sign electronically. Some documents, such as wills, deeds and certain government forms, need a wet ink, witnessed or qualified digital signature. Check what your document requires.",
        ],
      },
    ],
    faq: [
      { q: "How do I create a transparent signature?", a: "Draw, type or upload it here and choose a transparent background. Uploaded photos have the paper removed automatically." },
      { q: "How do I sign a PDF with it?", a: "Use the PDF Editor's Signature tool, which can use a drawn, typed or uploaded signature, or place the PNG as an image." },
      { q: "Is my signature stored?", a: "No. It's created in your browser and only saved when you download it." },
      { q: "Can I make a signature on my phone?", a: "Yes. Draw with your finger on the pad." },
      { q: "Is this the same as a digital certificate signature?", a: "No. A digital (cryptographic) signature uses a certificate to prove identity and detect tampering. This makes a picture of your handwritten signature." },
    ],
  },
};
