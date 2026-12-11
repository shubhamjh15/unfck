import type { Guide } from "./types";

/** Batch 74 (all examples are real outputs). */
export const TOP_GUIDES_74: Record<string, Guide> = {
  "column-extractor": {
    title: "Column Extractor: Pull One Column from Text",
    description: "Take one column from delimited lines: comma, tab, pipe, semicolon or any separator. Pull emails from logs, IDs from exports, names from lists.",
    intro: [
      "You have lines of delimited text (log entries, a pasted table, an export, “name|email|role” lists) and you only need one field from each line. Opening a spreadsheet just for that is overkill.",
      "Paste the lines, set the delimiter (comma by default; type \\t for tab, or any character or string, such as | or ;), choose the column number, and get that column, one value per line, trimmed. Lines that don't have that column give an empty line, so the output stays aligned with the input.",
    ],
    steps: [
      "Paste the delimited lines.",
      "Set the Delimiter: , or \\t (tab) or | or ; or any text.",
      "Set the Column number (1 = first).",
      "Copy the extracted column.",
    ],
    sections: [
      {
        h: "Example, and its one limitation (real output)",
        body: [
          { code: "id,name,email\n1,Ana,ana@x.com\n2,\"Silva, Ben\",ben@x.com\n3,Cara" },
          "Column 2 with delimiter , gives:",
          { code: "name\nAna\n\"Silva\nCara" },
          "The split is a plain one: every delimiter counts, even inside quotes, so \"Silva, Ben\" was cut in half. For real CSV files with quoted fields, use the CSV Column Extractor, which parses quotes properly. This tool is for logs, pipe- or tab-separated lists, and other simple delimited text.",
        ],
      },
      {
        h: "Handy uses",
        body: [
          {
            list: [
              "**Tab-separated data copied from Excel or Sheets:** delimiter \\t.",
              "**Logs:** “2026-01-01 | ERROR | disk full”, with delimiter | and column 2, gives the levels.",
              "**Paths:** delimiter / pulls out one folder level.",
              "**Key=value lines:** delimiter = and column 2 gives the values.",
              "**Space-separated output from commands:** use a single space as the delimiter, but runs of spaces create empty columns. Clean them first with Remove Extra Spaces.",
            ],
          },
          "To split text into separate pieces rather than take one column, use the Text Splitter. To filter the lines first, use Filter Lines.",
        ],
      },
      {
        h: "Same thing with cut, awk, Excel and Python",
        body: [
          { code: "cut -d',' -f2 file.txt          # column 2, comma-delimited\ncut -f3 file.tsv                 # tab is cut's default\nawk -F'|' '{print $2}' file.txt  # pipe-delimited\n\n' Excel 365\n=TEXTSPLIT(A1, \",\")             ' then INDEX(..., 2)\n=CHOOSECOLS(TEXTSPLIT(A1, \",\"), 2)\n\n# Python\n[line.split(\",\")[1].strip() for line in text.splitlines()]" },
          "In Excel, Data → Text to Columns splits a whole column at once. cut and split() share this tool's limitation: they don't understand quoted CSV fields.",
        ],
      },
    ],
    faq: [
      { q: "How do I extract one column from text?", a: "Paste the lines, enter the delimiter (\\t for tab) and the column number, and copy the result. Each line contributes one value, trimmed of spaces, in the original order." },
      { q: "How do I extract a column from a CSV file?", a: "For simple CSV without quoted commas, this tool works with delimiter ,. For real CSV, where fields like \"Silva, Ben\" contain commas inside quotes, use the CSV Column Extractor, which parses quotes properly." },
      { q: "How do I use a tab as the delimiter?", a: "Type \\t in the Delimiter box. That's the format of data copied from Excel or Google Sheets." },
      { q: "What happens if a line has fewer columns?", a: "That line gives an empty result line, so the output keeps one line per input line and stays aligned with it." },
      { q: "Can the delimiter be more than one character?", a: "Yes. Any text works, such as \" | \", \"::\" or \" - \". Lines are split exactly on that string." },
      { q: "What's the command-line equivalent?", a: "cut -d',' -f2 file.txt, or awk -F',' '{print $2}' file.txt. Both split on every delimiter, like this tool." },
    ],
  },

  "binary-to-text": {
    title: "Binary to Text Converter (UTF-8 Decoder)",
    description: "Decode binary like 01001000 01101001 into text. Groups of 8 bits are read as UTF-8 bytes, so accents and emoji work, with clear errors for bad input.",
    intro: [
      "Binary messages turn up in puzzles, CTF challenges, computer science homework, escape rooms and memes: 01001000 01101001 00100001. Each group of eight 0s and 1s is one byte, and bytes make up characters.",
      "Paste the binary, with or without spaces, and get the text. The bytes are decoded as UTF-8, the encoding the modern web uses, so plain English, accented letters and emoji all come out right. If the input isn't a whole number of bytes, you're told how many bits you have.",
    ],
    steps: [
      "Paste the binary: groups of 8 bits, separated by spaces or not.",
      "Read the decoded text.",
      "If you get an error, check for a missing or extra bit (see below).",
    ],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          {
            table: {
              columns: ["Binary", "Text"],
              rows: [
                ["01001000 01101001 00100001", "Hi!"],
                ["11000011 10101001", "é (2 bytes in UTF-8)"],
                ["11110000 10011111 10011000 10000000", "😀 (4 bytes)"],
                ["0100100 01101001", "Error: 15 bits isn't a multiple of 8"],
              ],
            },
          },
        ],
      },
      {
        h: "How to read binary by hand",
        body: [
          "Each bit is worth a power of two, from 128 on the left down to 1 on the right. Add up the positions holding a 1, then look the number up in the ASCII table:",
          { code: "0 1 0 0 1 0 0 0\n  64      8        = 72 → \"H\"\n\n0 1 1 0 1 0 0 1\n  64 32  8     1   = 105 → \"i\"" },
          {
            table: {
              columns: ["Range", "Pattern", "Meaning"],
              rows: [
                ["Capital letters A–Z", "010xxxxx", "65–90"],
                ["Lowercase a–z", "011xxxxx", "97–122"],
                ["Digits 0–9", "0011xxxx", "48–57"],
                ["Space", "00100000", "32"],
                ["Bytes starting 110, 1110, 11110", "Multi-byte UTF-8", "Accents, other scripts, emoji"],
              ],
            },
          },
          "To encode text into binary, use Text to Binary. For the decimal codes, use ASCII Codes to Text. For hexadecimal, use Hex to Text.",
        ],
      },
      {
        h: "Troubleshooting",
        body: [
          {
            list: [
              "**“Not a multiple of 8”:** a digit is missing or extra somewhere. Check each group has exactly 8 digits. Some puzzles use 7-bit groups; add a leading 0 to each.",
              "**“Not valid UTF-8”:** the bytes aren't text in UTF-8. They may be another encoding, or not text at all (an image, a number).",
              "**Other characters:** only 0, 1 and spaces are accepted. Remove commas and other separators.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "How do I convert binary to text?", a: "Paste the binary here. Each group of 8 bits is read as one byte, and the bytes are decoded as UTF-8 text. 01001000 01101001 gives “Hi”." },
      { q: "What does 01001000 01101001 mean?", a: "“Hi”. 01001000 is 72 (the letter H) and 01101001 is 105 (the letter i) in ASCII and UTF-8." },
      { q: "How do you translate binary to letters by hand?", a: "Split it into groups of 8. In each group, add the place values of the 1s (128, 64, 32, 16, 8, 4, 2, 1). Then look up the number in an ASCII table: 65 is A, 97 is a, 32 is a space." },
      { q: "Why do I get an error about multiples of 8?", a: "Text is stored in whole bytes of 8 bits, so the total number of bits must divide by 8. A missing or extra digit somewhere breaks that. The error tells you how many bits there are, so you can find the faulty group." },
      { q: "Does it support emoji and accented letters?", a: "Yes. The bytes are decoded as UTF-8, so multi-byte characters such as é (2 bytes) and 😀 (4 bytes) decode correctly." },
      { q: "Is binary the same as ASCII?", a: "No. Binary is how numbers are written with 0s and 1s. ASCII (and UTF-8) is the code that maps those numbers to characters. Binary text is ASCII or UTF-8 codes written in binary." },
    ],
  },

  "hex-to-text": {
    title: "Hex to Text Converter (Hex String to UTF-8)",
    description: "Decode hexadecimal bytes like 48 65 6C 6C 6F into text. Spaces, colons, dashes and 0x prefixes are accepted; bytes are read as UTF-8.",
    intro: [
      "Hex dumps, packet captures, debugger output, database blobs, CTF puzzles and smart-card logs all show data as hexadecimal bytes: 48 65 6C 6C 6F. When that data is text, you want to read it.",
      "Paste the hex in whatever form you have: spaced (48 65 6C), packed (48656c6c6f), with a 0x prefix, or separated by colons or dashes. It's decoded as UTF-8 text. Non-ASCII characters such as é (C3 A9) and emoji come out correctly.",
    ],
    steps: [
      "Paste the hex string.",
      "Read the decoded text.",
      "If it says the bytes aren't valid UTF-8, the data isn't UTF-8 text (see below).",
    ],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          {
            table: {
              columns: ["Hex", "Text"],
              rows: [
                ["48 65 6C 6C 6F 2C 20 C3 A9", "Hello, é"],
                ["0x48656c6c6f", "Hello"],
                ["48:65:6c", "Hel"],
                ["E9", "Error: not valid UTF-8 (in Latin-1, E9 is é)"],
              ],
            },
          },
          "Upper and lower case hex are both fine, and so are separators: spaces, colons, commas and dashes are ignored, and 0x is stripped.",
        ],
      },
      {
        h: "When the result isn't text",
        body: [
          {
            list: [
              "**Latin-1 or Windows-1252 bytes:** a lone E9 is é in those older encodings, but not valid UTF-8. Interpret such bytes as code points with ASCII Codes to Text in hexadecimal mode instead.",
              "**Binary data:** images, compressed data and encrypted values aren't text. Recognise common files by their first bytes: 89 50 4E 47 is PNG, 25 50 44 46 is PDF (“%PDF”), 50 4B 03 04 is ZIP. Use the File Type Identifier on the actual file.",
              "**Hex-encoded numbers or hashes,** such as a SHA-256 hash, are meant to stay hex. They don't decode to readable text.",
            ],
          },
          "To go the other way, use Text to Hex. For a byte-by-byte view of a whole file, use the Hex Viewer. For \\u escapes rather than raw bytes, use Unicode Unescape.",
        ],
      },
      {
        h: "Hex to text in code",
        body: [
          { code: "# Python\nbytes.fromhex(\"48656c6c6f\").decode(\"utf-8\")       # 'Hello'\n\n// JavaScript (Node)\nBuffer.from(\"48656c6c6f\", \"hex\").toString(\"utf8\")\n\n// Browser\nnew TextDecoder().decode(new Uint8Array(\"48656c6c6f\".match(/../g).map(h => parseInt(h, 16))))\n\n# Command line\necho 48656c6c6f | xxd -r -p" },
        ],
      },
    ],
    faq: [
      { q: "How do I convert hex to text?", a: "Paste the hex here. Pairs of hex digits are read as bytes and decoded as UTF-8: 48 65 6C 6C 6F → “Hello”. Spaces, colons, dashes and 0x prefixes are ignored." },
      { q: "What is 48 65 6C 6C 6F in text?", a: "“Hello”. 48 = H, 65 = e, 6C = l, 6F = o in ASCII and UTF-8." },
      { q: "How do I convert hex to text in Python?", a: "bytes.fromhex(\"48656c6c6f\").decode(\"utf-8\"). bytes.fromhex ignores spaces between pairs; remove other separators and 0x first." },
      { q: "Why does it say the bytes aren't valid UTF-8?", a: "The hex isn't UTF-8 text. It may be an older single-byte encoding like Latin-1, where E9 is é, or binary data such as an image, compressed bytes or a hash, which isn't text at all." },
      { q: "Is hex to ASCII the same as hex to text?", a: "For bytes 00–7F, yes: ASCII is a subset of UTF-8. Bytes above 7F only mean something as part of a longer encoding, and this tool decodes them as UTF-8." },
      { q: "Can I paste a whole hex dump?", a: "Only the hex bytes. Remove the offset column (00000010:) and the ASCII column at the right, which xxd and hexdump add. Then paste just the hex pairs." },
    ],
  },

  "ascii-to-text": {
    title: "ASCII Codes to Text (Decimal, Hex, Octal)",
    description: "Turn character codes like 72 101 108 108 111 into text, in decimal, hex or octal, separated by spaces or commas. Codes above 127 work as Unicode.",
    intro: [
      "Character codes are how computers number letters: 72 is H, 105 is i, 33 is !. You meet them in programming exercises (chr(72)), CTF puzzles, Excel's CHAR function, keyboard Alt codes, and data dumps that list codes instead of characters.",
      "Paste the codes and pick the base (decimal, hexadecimal or octal). Separate them with spaces, commas or semicolons. Each code becomes its character. Codes above 127 are treated as Unicode code points, so 233 gives é and 128512 gives 😀.",
    ],
    steps: [
      "Paste the codes, such as 72 101 108 108 111.",
      "Choose Base: Decimal (default), Hexadecimal or Octal.",
      "Read and copy the text.",
    ],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          {
            table: {
              columns: ["Input", "Base", "Text"],
              rows: [
                ["72 101 108 108 111", "Decimal", "Hello"],
                ["48 65 6C", "Hexadecimal", "Hel"],
                ["72,105,33,128512", "Decimal", "Hi!😀"],
              ],
            },
          },
        ],
      },
      {
        h: "ASCII quick reference",
        body: [
          {
            table: {
              columns: ["Codes (decimal)", "Characters"],
              rows: [
                ["32", "Space"],
                ["33–47", "! \" # $ % & ' ( ) * + , - . /"],
                ["48–57", "Digits 0–9"],
                ["65–90", "Capital letters A–Z"],
                ["97–122", "Lowercase a–z (capital + 32)"],
                ["10 / 13", "Line feed / carriage return"],
                ["0–31, 127", "Control characters (not printable)"],
              ],
            },
          },
          "Strictly, ASCII stops at 127. Codes from 128 up are Unicode code points here: 233 is é and 8364 is €. That's not the same as the old Windows-1252 table, where 128 is €. If your codes come from Windows Alt codes (Alt+0128), the results above 127 may differ.",
        ],
      },
      {
        h: "Codes to characters in Excel and code",
        body: [
          { code: "' Excel\n=CHAR(72)          ' H (codes 1–255, Windows code page)\n=UNICHAR(128512)   ' 😀 (any Unicode code point)\n\n# Python\n\"\".join(chr(c) for c in [72, 101, 108, 108, 111])   # 'Hello'\n\n// JavaScript\nString.fromCodePoint(72, 101, 108, 108, 111)        // \"Hello\"\n\n// Java\nnew String(new int[]{72, 105}, 0, 2)" },
          "To list the codes of a text, the reverse, use Text to ASCII Codes. For 0/1 binary, use Binary to Text. To see every detail of each character, use the Unicode Inspector.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert ASCII codes to text?", a: "Paste the codes here, separated by spaces or commas, and choose the base. Each code becomes its character: 72 101 108 108 111 → “Hello”." },
      { q: "What is ASCII code 65?", a: "Capital A. 66 is B and 90 is Z. Lowercase a is 97, exactly 32 more than A, and the same holds for every letter." },
      { q: "How do I convert ASCII codes to text in Python?", a: "Use chr() for each code: \"\".join(chr(c) for c in codes). chr accepts any Unicode code point, not just ASCII." },
      { q: "How do I convert a code to a character in Excel?", a: "=CHAR(code) for codes 1–255 in Windows' code page, or =UNICHAR(code) for any Unicode code point, including emoji." },
      { q: "Can I use hex codes?", a: "Yes. Set Base to Hexadecimal and paste codes like 48 65 6C. Octal is supported too. For raw hex bytes that might be multi-byte UTF-8, use Hex to Text instead." },
      { q: "What happens with codes above 127?", a: "They're treated as Unicode code points: 233 → é, 8364 → €, 128512 → 😀. Codes up to 1,114,111 (U+10FFFF) are valid." },
    ],
  },

  "unicode-escape": {
    title: "Unicode Escape Converter: Text → \\uXXXX",
    description: "Turn characters into Unicode escapes: \\uXXXX (JS, JSON, Java), \\u{X} (ES6), U+XXXX, CSS \\XXXX or HTML &#xXXXX;. ASCII is kept unless you choose to escape it.",
    intro: [
      "Sometimes text has to travel as plain ASCII: a Java or C# string in a file with an unknown encoding, a JSON payload for a strict system, a CSS content: property with an icon character, a properties file, or documentation that needs to name exact code points.",
      "Paste text and choose a format. Every non-ASCII character (accents, symbols, emoji) is turned into an escape in that format, and plain ASCII is left readable. Tick “Escape ASCII too” to escape every character.",
    ],
    steps: [
      "Paste the text.",
      "Choose the format: \\uXXXX (JS/JSON/Java), \\u{X} (ES6), U+XXXX, CSS \\XXXX or HTML &#xXXXX;.",
      "Tick “Escape ASCII too” if every character must be escaped.",
      "Copy the result.",
    ],
    sections: [
      {
        h: "The formats (real output for “Café 😀!”)",
        body: [
          {
            table: {
              columns: ["Format", "Output", "Use in"],
              rows: [
                ["\\uXXXX", "Caf\\u00e9 \\ud83d\\ude00!", "JavaScript, JSON, Java, C#, Kotlin. Emoji become a surrogate pair"],
                ["\\u{X}", "Caf\\u00e9 \\u{1f600}!", "Modern JavaScript, Rust, Swift (\\u{…})"],
                ["U+XXXX", "CafU+00E9  U+1F600 !", "Documentation and specs"],
                ["CSS", "Caf\\E9  \\1F600 !", "CSS content: \"\\1F600\" and selectors"],
                ["HTML", "Caf&#xE9; &#x1F600;!", "HTML and XML text"],
              ],
            },
          },
          "With “Escape ASCII too”, “Hi” becomes \\u0048\\u0069. In the CSS and U+ formats, each escape is followed by a space: CSS needs it to end the escape. If the character after an escape is a space, CSS needs two.",
          "In ES6 mode, characters up to U+FFFF are still written as \\u00e9; only characters beyond that use the braces.",
        ],
      },
      {
        h: "Why emoji become two escapes",
        body: [
          "JavaScript, JSON and Java strings are UTF-16, so characters above U+FFFF, including emoji and rare CJK characters, are stored as two 16-bit “surrogates”: 😀 (U+1F600) is \\ud83d\\ude00. That's the correct escape for those languages. ES6's \\u{1f600} writes the code point directly, but it isn't valid in JSON or Java.",
          "To decode escapes back into characters, use Unicode Unescape. To see every character's code point, UTF-8 bytes and category, use the Unicode Inspector. For HTML-special characters such as < and &, use the HTML Entity Encoder.",
        ],
      },
      {
        h: "Escaping in code",
        body: [
          { code: "# Python\n\"Café 😀\".encode(\"ascii\", \"backslashreplace\").decode()   # 'Caf\\\\xe9 \\\\U0001f600'\njson.dumps(\"Café 😀\")                                      # '\"Caf\\\\u00e9 \\\\ud83d\\\\ude00\"'\n\n// JavaScript\n[...\"Café\"].map(c => c.charCodeAt(0) > 127 ? \"\\\\u\" + c.charCodeAt(0).toString(16).padStart(4, \"0\") : c).join(\"\")\n\n// Java: native2ascii was removed in JDK 9, so use a loop or Apache Commons Text\nStringEscapeUtils.escapeJava(\"Café\");" },
        ],
      },
    ],
    faq: [
      { q: "How do I convert text to Unicode escapes?", a: "Paste the text, choose the format (\\uXXXX for JavaScript, JSON or Java), and copy the result. Non-ASCII characters become escapes: é → \\u00e9, 😀 → \\ud83d\\ude00." },
      { q: "What is a Unicode escape sequence?", a: "A way to write a character using only ASCII, by its code point: \\u00e9 in JavaScript and Java, U+00E9 in documentation, \\E9 in CSS, &#xE9; in HTML. The program turns it back into the real character." },
      { q: "How do I escape Unicode characters in Python?", a: "json.dumps(s) gives \\u escapes (with ensure_ascii=True, the default). s.encode(\"unicode_escape\") gives Python-style \\x and \\U escapes." },
      { q: "Why is an emoji two \\u escapes?", a: "Formats based on UTF-16, like JavaScript, JSON and Java, store characters above U+FFFF as surrogate pairs, so 😀 becomes \\ud83d\\ude00. Use the \\u{…} format for modern JavaScript, where 😀 is \\u{1f600}." },
      { q: "How do I use a Unicode character in CSS?", a: "Use the CSS format: content: \"\\1F600\"; or \"\\E9 \". Add a space after the escape if the next character could be read as part of the hex number." },
      { q: "Are ASCII letters escaped?", a: "Not by default: plain letters, digits and punctuation stay readable. Tick “Escape ASCII too” to escape every character." },
    ],
  },

  "unicode-inspector": {
    title: "Unicode Inspector: Code Points & Hidden Characters",
    description: "See every character's code point, decimal value, UTF-8 bytes, UTF-16 length and type. Reveals invisible characters, look-alikes and odd spaces.",
    intro: [
      "Two strings look identical but don't match. A password with a hidden character. A file name that won't open. A “space” that breaks a formula. Text often contains characters you can't see: zero-width spaces, non-breaking spaces, combining accents, right-to-left marks, or Cyrillic letters that look Latin.",
      "Paste text and get a table with one row per character: the character itself (spaces shown as ␠, line breaks as ↵), its code point (U+…), its decimal value, its UTF-8 bytes, how many UTF-16 units it uses, and its type (letter, number, punctuation, space, mark, symbol or control/format). The first 2,000 characters are shown.",
    ],
    steps: [
      "Paste the text, or just the suspicious part.",
      "Scan the table for unexpected rows: Control/format, Mark, unusual Space code points, or letters with surprising code points.",
      "Clean what you find with the Text Cleaner or the Whitespace Normalizer.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          "The input “é e◌́😀”, followed by a no-break space and a zero-width space, looks like “é é😀 ” on screen:",
          {
            table: {
              columns: ["Char", "Code point", "Decimal", "UTF-8 bytes", "UTF-16", "Type"],
              rows: [
                ["é", "U+00E9", "233", "C3 A9", "1", "Letter"],
                ["␠", "U+0020", "32", "20", "1", "Space"],
                ["e", "U+0065", "101", "65", "1", "Letter"],
                ["◌́", "U+0301", "769", "CC 81", "1", "Mark"],
                ["😀", "U+1F600", "128512", "F0 9F 98 80", "2", "Symbol"],
                ["(no-break space)", "U+00A0", "160", "C2 A0", "1", "Space"],
                ["(zero-width space)", "U+200B", "8203", "E2 80 8B", "1", "Control/format"],
              ],
            },
          },
          "Both é's look the same, but the second is e plus a combining accent (two code points). The last two rows are invisible on screen, and they're the usual culprits when strings “don't match”.",
        ],
      },
      {
        h: "Characters worth watching for",
        body: [
          {
            table: {
              columns: ["Code point", "Name", "Typical problem"],
              rows: [
                ["U+00A0", "No-break space", "Excel TRIM and lookups fail"],
                ["U+200B", "Zero-width space", "Invisible; breaks matching, URLs and passwords"],
                ["U+FEFF", "Byte-order mark", "Appears at the start of files, breaks CSV headers and JSON"],
                ["U+200E / U+200F", "Left-to-right / right-to-left mark", "Invisible direction controls copied from mixed-language text"],
                ["U+0301 etc.", "Combining marks", "é written as two code points; fix with NFC"],
                ["U+0430", "Cyrillic а", "Looks exactly like Latin a: used in phishing domains"],
                ["U+2019", "Right single quote", "A curly apostrophe breaks code and searches for '"],
              ],
            },
          },
          "For composed vs decomposed accents, use the Unicode Normalizer. To produce escapes for the characters you found, use the Unicode Escape Converter. To see the raw bytes of a whole file, use the Hex Viewer.",
        ],
      },
      {
        h: "UTF-8 bytes vs UTF-16 units",
        body: [
          "UTF-8 bytes are what a character takes on disk and on the web: 1 byte for ASCII, 2–3 for most scripts, 4 for emoji. UTF-16 units are what JavaScript's .length, Java's length() and C# count. Emoji and other characters above U+FFFF count as 2, which is why \"😀\".length is 2 in JavaScript. One visible character can also be several code points: 👍🏽 is two (thumb plus skin tone), and family emoji can be seven or more, joined by zero-width joiners (U+200D).",
        ],
      },
    ],
    faq: [
      { q: "How do I find hidden characters in text?", a: "Paste the text here and look for rows of type Control/format (such as U+200B zero-width space or U+FEFF byte-order mark) or unusual spaces (U+00A0). Each character gets its own row, so invisible ones show up clearly." },
      { q: "What is a Unicode code point?", a: "The number Unicode assigns to a character, written U+ followed by hex: U+0041 is A, U+00E9 is é, U+1F600 is 😀. There are over 1.1 million possible code points." },
      { q: "Why do two identical-looking strings not match?", a: "They contain different code points: a precomposed é vs e plus an accent, a no-break space vs a normal space, a Cyrillic letter vs a Latin one, or a hidden zero-width character. Inspect both here to find the difference." },
      { q: "Why is the length of an emoji 2 in JavaScript?", a: "JavaScript counts UTF-16 units, and characters above U+FFFF use two (a surrogate pair). The UTF-16 column here shows this. Use [...str].length to count code points instead." },
      { q: "How do I remove invisible characters?", a: "The Text Cleaner removes zero-width characters, byte-order marks and similar. The Whitespace Normalizer turns no-break and other special spaces into normal spaces." },
      { q: "How many characters does it show?", a: "The first 2,000. Paste the specific part you're investigating if your text is longer." },
    ],
  },
};
