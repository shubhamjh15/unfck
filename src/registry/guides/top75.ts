import type { Guide } from "./types";

/** Batch 75 (cipher, escape and QP outputs are real). */
export const TOP_GUIDES_75: Record<string, Guide> = {
  rot13: {
    title: "ROT13 Encoder / Decoder (Online, Live)",
    description: "Encode or decode ROT13: every letter shifted 13 places, so the same tool does both. Used for spoilers, puzzle answers and geocaching hints. Live, with examples.",
    intro: [
      "ROT13 (“rotate by 13”) replaces each letter with the one 13 places further along the alphabet: A becomes N, B becomes O, and N wraps back to A. Because the alphabet has 26 letters, doing it twice returns the original. So one operation both encodes and decodes.",
      "It isn't encryption; anyone can reverse it instantly. It's a polite way to hide text at a glance: spoilers, punchlines, puzzle answers, geocaching hints and forum “answers below”. Paste text and the ROT13 version appears as you type. Paste ROT13 to get the original back.",
    ],
    steps: [
      "Paste or type the text, plain or ROT13.",
      "The converted text appears as you type.",
      "Copy it. Running it again restores the original.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "Hello, World! Why did the chicken cross the road? 123 café\n→ Uryyb, Jbeyq! Jul qvq gur puvpxra pebff gur ebnq? 123 pnsé" },
          "Only the letters A–Z and a–z change, keeping their case. Digits, punctuation, spaces and accented letters (é) are left alone. That's standard ROT13. To scramble digits and symbols too, use the ROT47 Encoder / Decoder.",
        ],
      },
      {
        h: "The ROT13 table",
        body: [
          { code: "A B C D E F G H I J K L M\n↕ ↕ ↕ ↕ ↕ ↕ ↕ ↕ ↕ ↕ ↕ ↕ ↕\nN O P Q R S T U V W X Y Z" },
          "Each letter in the top row swaps with the one below it, and vice versa. That symmetry is why encoding and decoding are the same step. ROT13 is a Caesar cipher with a shift of 13. For other shifts, or to brute-force an unknown one, use the Caesar Cipher.",
        ],
      },
      {
        h: "Where you'll see ROT13",
        body: [
          {
            list: [
              "**Geocaching:** hints on geocaching.com are ROT13-encoded so you only read them if you choose to.",
              "**Spoilers and punchlines** on forums and Usenet, where ROT13 was the original spoiler tag.",
              "**Puzzles and CTFs:** a classic first layer in capture-the-flag challenges.",
              "**Easter eggs:** the Windows registry stores some UserAssist entries in ROT13.",
            ],
          },
          "Never use ROT13 to protect passwords or private data. It hides text from a casual glance and nothing more. For real protection, encrypt with a proper tool, and use the Password Generator for strong passwords.",
          { code: "# Python\nimport codecs; codecs.encode(\"Hello\", \"rot13\")        # 'Uryyb'\n\n# Linux / macOS\necho \"Hello\" | tr 'A-Za-z' 'N-ZA-Mn-za-m'\n\n// JavaScript\ns.replace(/[a-z]/gi, c => String.fromCharCode((c <= \"Z\" ? 90 : 122) >= (c = c.charCodeAt(0) + 13) ? c : c - 26))" },
        ],
      },
    ],
    faq: [
      { q: "How do I decode ROT13?", a: "Paste the ROT13 text here. Because ROT13 is its own inverse, the same operation decodes it: “Uryyb” becomes “Hello”." },
      { q: "What is ROT13?", a: "A letter substitution that shifts each letter 13 places in the alphabet (A↔N, B↔O … M↔Z). It's a Caesar cipher with a shift of 13, used to hide spoilers and puzzle answers, not to secure anything." },
      { q: "Is ROT13 encryption?", a: "No. There's no key, and anyone can reverse it in a second. It only stops text being read accidentally. Use real encryption for anything sensitive." },
      { q: "Why does ROT13 work both ways?", a: "The alphabet has 26 letters, and 13 is exactly half. Shifting by 13 twice is a shift of 26, which brings every letter back to where it started." },
      { q: "Does ROT13 change numbers?", a: "No. Only letters A–Z and a–z are rotated. Use ROT47 to scramble digits and punctuation as well." },
      { q: "How do I decode geocaching hints?", a: "Paste the hint here; geocaching hints use ROT13. On geocaching.com, the “Decrypt” link next to the hint does the same." },
    ],
  },

  rot47: {
    title: "ROT47 Encoder / Decoder (Letters, Digits & Symbols)",
    description: "Encode or decode ROT47, which rotates all 94 printable ASCII characters by 47, scrambling digits and symbols too. Running it twice restores the text.",
    intro: [
      "ROT47 is ROT13's bigger sibling. Instead of rotating just the 26 letters, it rotates every printable ASCII character from ! (33) to ~ (126), all 94 of them, by 47 places. Letters, digits and punctuation all become unreadable, so even numbers and email addresses are disguised.",
      "Like ROT13, it reverses itself, because 47 is half of 94. Paste text to encode it, or paste ROT47 to decode it.",
    ],
    steps: [
      "Paste the text, plain or ROT47.",
      "The converted text appears as you type.",
      "Copy it. Converting again gives the original back.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "Hello, World! 123 café\n→ w6==@[ (@C=5P `ab 427é" },
          "Every printable ASCII character changed, including the comma, the exclamation mark and the digits 1 2 3 (→ ` a b). Spaces and non-ASCII characters (é) stay as they are. Run “w6==@[ (@C=5P `ab” through again and you get “Hello, World! 123” back.",
        ],
      },
      {
        h: "ROT47 vs ROT13",
        body: [
          {
            table: {
              columns: ["", "ROT13", "ROT47"],
              rows: [
                ["Characters rotated", "26 letters (case kept)", "94 printable ASCII: letters, digits, symbols"],
                ["Shift", "13", "47"],
                ["Digits and punctuation", "Unchanged", "Scrambled"],
                ["Reads as", "Fake words (Uryyb)", "Line noise (w6==@)"],
                ["Self-inverse", "Yes", "Yes"],
              ],
            },
          },
          "For letters only, use the ROT13 Encoder / Decoder. Both are obfuscation, not encryption. Decoding needs no key, and puzzle solvers recognise ROT47's look at once. For a shift you choose, use the Caesar Cipher. For data that must stay private, use real encryption.",
          { code: "# Python\n\"\".join(chr(33 + (ord(c) + 14) % 94) if 33 <= ord(c) <= 126 else c for c in s)\n\n# Linux / macOS\necho 'Hello' | tr '!-~' 'P-~!-O'" },
        ],
      },
    ],
    faq: [
      { q: "How do I decode ROT47?", a: "Paste the ROT47 text here. ROT47 reverses itself, so the same operation decodes it: “w6==@” becomes “Hello”." },
      { q: "What is ROT47?", a: "A substitution that rotates every printable ASCII character (codes 33–126) by 47 positions. Unlike ROT13, it also scrambles digits and punctuation." },
      { q: "What's the difference between ROT13 and ROT47?", a: "ROT13 only rotates letters, by 13. ROT47 rotates all 94 printable ASCII characters, by 47. So ROT47 hides numbers and symbols too, and its output looks like random symbols rather than words." },
      { q: "Is ROT47 secure?", a: "No. It has no key and is reversed instantly. It only stops casual reading. Use proper encryption for anything sensitive." },
      { q: "Why aren't spaces or accented letters changed?", a: "ROT47 only covers printable ASCII from ! to ~. Spaces (32), line breaks and characters outside ASCII, like é or emoji, are left as they are." },
      { q: "How do I recognise ROT47 in a puzzle?", a: "It looks like line noise with lots of punctuation, but word lengths and spaces are kept. Run it through here: if readable text comes out, it was ROT47." },
    ],
  },

  "string-escaper": {
    title: "String Escaper: JSON, JS, CSV, SQL, Regex, Shell",
    description: "Escape text so it's safe inside a JSON string, JavaScript literal, CSV field, SQL literal, regex, XML or shell argument. Quotes and backslashes handled.",
    intro: [
      "Paste a message into code and the quotes end the string early. Put a Windows path into JSON and the backslashes break it. Drop a user's input into a regex and the dots match everything. Each format has its own escaping rules, and getting them wrong causes bugs or security holes.",
      "Paste the raw text, choose the target (JSON, JavaScript, CSV, SQL, regex, XML or shell), and copy a correctly escaped version, ready to put between the quotes.",
    ],
    steps: [
      "Paste the raw text, exactly as it should end up.",
      "Choose the target format.",
      "Copy the escaped result and paste it inside your string, field or pattern.",
    ],
    sections: [
      {
        h: "What each mode does (real output)",
        body: [
          "Input: He said \"hi\" & it's 50% off, then a newline, a tab, and C:\\temp${x}",
          {
            table: {
              columns: ["Target", "Output", "Rules"],
              rows: [
                ["JSON", "He said \\\"hi\\\" & it's 50% off\\n\\tC:\\\\temp${x}", "Escapes \" \\ and control characters (\\n \\t)"],
                ["JavaScript", "He said \\\"hi\\\" & it\\'s 50% off\\n\\tC:\\\\temp\\${x}", "Also ' ` and ${, so it's safe in any quote style, template literals included"],
                ["CSV", "\"He said \"\"hi\"\" & it's 50% off↵→C:\\temp${x}\"", "Wraps in quotes and doubles inner quotes (only when needed)"],
                ["SQL", "He said \"hi\" & it''s 50% off …", "Doubles single quotes for a '…' literal"],
                ["Regex", "… C:\\\\temp\\$\\{x\\}", "Escapes . * + ? ^ $ { } ( ) | [ ] \\ /"],
                ["XML", "He said &quot;hi&quot; &amp; it&#39;s …", "Entities for & < > \" '"],
                ["Shell", "'He said \"hi\" & it'\\''s 50% off …'", "Single-quotes the whole thing; ' becomes '\\''"],
              ],
            },
          },
        ],
      },
      {
        h: "Important: escaping isn't a security strategy",
        body: [
          {
            list: [
              "**SQL:** doubling quotes is enough to build a literal by hand, but in application code always use parameterised queries (prepared statements). They prevent SQL injection by design, whatever the input.",
              "**HTML and XML:** escape at output time with your template engine. The XML mode here suits hand-written snippets.",
              "**Shell:** single-quoting is the most robust way to pass arbitrary text as one argument in bash and sh. In scripts, prefer passing arguments as arrays to avoid the shell altogether.",
            ],
          },
          "To reverse any of these, use the String Unescaper. For regex only, the Regex Escape tool does the same job. For HTML pages, use the HTML Entity Encoder.",
        ],
      },
      {
        h: "Escaping in code",
        body: [
          { code: "// JavaScript / JSON\nJSON.stringify(text)                    // adds quotes and escapes\ntext.replace(/[.*+?^${}()|[\\]\\\\]/g, \"\\\\$&\")   // regex escape\n\n# Python\njson.dumps(text)        # JSON\nre.escape(text)         # regex\nshlex.quote(text)       # shell\n\n// C#\nJsonSerializer.Serialize(text);  Regex.Escape(text);\n\n// Java\nPattern.quote(text);    // regex literal" },
        ],
      },
    ],
    faq: [
      { q: "How do I escape a string for JSON?", a: "Choose JSON and paste the text: \" becomes \\\", \\ becomes \\\\, and newlines and tabs become \\n and \\t. In code, JSON.stringify(text) or Python's json.dumps(text) does the same and adds the surrounding quotes." },
      { q: "How do I escape quotes in SQL?", a: "Double the single quote: it's → it''s inside '…'. In application code, use parameterised queries instead of building strings, which prevents SQL injection entirely." },
      { q: "How do I escape special characters in a regex?", a: "Choose Regex: . * + ? ^ $ { } ( ) | [ ] \\ and / are prefixed with a backslash, so the text matches literally. Python's re.escape and Java's Pattern.quote do the same." },
      { q: "How do I escape a string for CSV?", a: "If the value contains a comma, quote or line break, wrap it in double quotes and double any quotes inside: He said \"hi\" → \"He said \"\"hi\"\"\". Values without those characters are left as they are." },
      { q: "How do I pass a string safely in bash?", a: "Wrap it in single quotes, and replace each ' inside it with '\\'' (end the quote, add an escaped quote, start a new one). The Shell mode does this. Python's shlex.quote produces the same result." },
      { q: "How do I unescape a string?", a: "Use the String Unescaper with the same format. It turns \\n, \\\", '' and &amp; back into the original characters." },
    ],
  },

  "string-unescaper": {
    title: "String Unescaper: Decode \\n, \\\", '' and &amp;",
    description: "Unescape JSON, JavaScript, CSV, SQL or XML strings: \\n becomes a real line break, \\\" a quote, \\u00e9 é, '' a quote, &amp; &. Read escaped logs and payloads.",
    intro: [
      "Logs, API responses, database dumps and config files often store text in escaped form: \"He said \\\"hi\\\"\\nC:\\\\temp\", 'it''s', &lt;b&gt;. That's correct for machines but hard to read and awkward to copy.",
      "Paste the escaped string, choose the format it came from (JSON, JavaScript, CSV, SQL or XML), and get the original text, with real line breaks, quotes and characters.",
    ],
    steps: [
      "Paste the escaped string, without the outer quotes for JSON and JavaScript.",
      "Choose the format it was escaped for.",
      "Copy the unescaped text.",
    ],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          {
            table: {
              columns: ["Format", "Escaped", "Unescaped"],
              rows: [
                ["JSON", "He said \\\"hi\\\"\\n\\tC:\\\\temp \\u00e9", "He said \"hi\", a new line, a tab, C:\\temp é"],
                ["JavaScript", "it\\'s \\x41\\xe9", "it's Aé"],
                ["CSV", "\"He said \"\"hi\"\"\"", "He said \"hi\""],
                ["SQL", "it''s", "it's"],
                ["XML", "&lt;b&gt; &amp; &quot;", "<b> & \""],
              ],
            },
          },
          "JSON mode follows the JSON spec strictly, so \\x41 or \\' raise an error there. Use JavaScript mode for those, since JavaScript allows them. A lone backslash at the end, or another invalid escape, produces a clear error instead of a wrong result.",
        ],
      },
      {
        h: "Unescaping in code",
        body: [
          { code: "// JavaScript\nJSON.parse('\"' + escaped + '\"')\n\n# Python\njson.loads('\"' + escaped + '\"')               # JSON rules\nescaped.encode().decode(\"unicode_escape\")      # Python rules (ASCII input)\nimport html; html.unescape(\"&lt;b&gt;\")        # HTML/XML entities\n\n// C#\nRegex.Unescape(escaped);                         // \\n, \\t, \\uXXXX\nWebUtility.HtmlDecode(\"&lt;b&gt;\");\n\n// Java (Apache Commons Text)\nStringEscapeUtils.unescapeJava(escaped);" },
          "If you see double-escaped text such as \\\\n, which displays as a literal \\n, the value was escaped twice. Run it through twice. To escape text for any of these formats, use the String Escaper. For \\u escapes inside otherwise normal text, use Unicode Unescape. For full HTML pages, use the HTML Entity Decoder.",
        ],
      },
    ],
    faq: [
      { q: "How do I unescape a JSON string?", a: "Paste the content between the quotes and choose JSON: \\\" becomes \", \\n a line break, \\\\ a backslash, and \\u00e9 é. In code, wrap it in quotes and call JSON.parse (JavaScript) or json.loads (Python)." },
      { q: "How do I unescape a string in Python?", a: "For JSON-style strings: json.loads('\"' + s + '\"'). For Python escapes in ASCII text: s.encode().decode(\"unicode_escape\"). For HTML entities: html.unescape(s)." },
      { q: "How do I unescape a string in JavaScript?", a: "For JSON escapes, use JSON.parse('\"' + s + '\"'). For \\x and \\' escapes, use this tool's JavaScript mode, which handles them. Avoid eval." },
      { q: "Why do I get an invalid escape error?", a: "The text has a backslash that isn't a valid escape in that format, such as a trailing \\, or \\x in JSON mode. Check the end of the text, or switch to JavaScript mode, which accepts \\x, \\' and \\`." },
      { q: "How do I unescape C# or Java strings?", a: "JavaScript mode covers the common escapes (\\n \\t \\\" \\\\ \\uXXXX). In code, C# has Regex.Unescape and Java has Apache Commons Text's StringEscapeUtils.unescapeJava." },
      { q: "What does '' mean in SQL?", a: "Two single quotes inside a SQL string literal stand for one single quote: 'it''s' is the text it's. SQL mode turns them back into one." },
    ],
  },

  "quoted-printable-encoder": {
    title: "Quoted-Printable Encoder (MIME Email)",
    description: "Encode text as MIME quoted-printable for email: =C3=A9 for é, =3D for =, and soft line breaks at 76 characters. UTF-8, with CRLF line breaks.",
    intro: [
      "Email was designed for 7-bit ASCII with short lines. Quoted-printable (QP), defined in RFC 2045, lets mostly-English text with a few accents, symbols or long lines pass through mail servers safely, while staying mostly readable in the raw source.",
      "Paste text and get it QP-encoded as you type. The text is converted to UTF-8 bytes. Printable ASCII stays as it is. Other bytes become =XX. The equals sign becomes =3D. Lines longer than 76 characters get soft line breaks (= at the end of the line), and your own line breaks become CRLF, as email requires.",
    ],
    steps: [
      "Paste the text.",
      "Copy the QP-encoded result.",
      "Use it in a message body with Content-Transfer-Encoding: quoted-printable and charset=utf-8.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "Café au lait — naïve résumé = 100% fine, and this line is long enough to need a soft line break somewhere ok" },
          { code: "Caf=C3=A9 au lait =E2=80=94 na=C3=AFve r=C3=A9sum=C3=A9 =3D 100% fine, and =\nthis line is long enough to need a soft line break somewhere ok" },
          "é became its two UTF-8 bytes (=C3=A9), the em dash its three (=E2=80=94), and = became =3D. Because the line was over 76 characters, it was split with a soft break: the = at the end of the first line, which a decoder removes. A space at the very end of a line is encoded as =20, so mail servers that trim trailing spaces can't lose it.",
        ],
      },
      {
        h: "Using it in an email",
        body: [
          { code: "Content-Type: text/plain; charset=utf-8\nContent-Transfer-Encoding: quoted-printable\n\nCaf=C3=A9 au lait =E2=80=94 na=C3=AFve" },
          {
            list: [
              "**Choose QP** for text that's mostly ASCII, such as English with some accents, or HTML email. It stays readable and compact.",
              "**Choose Base64** for text that's mostly non-ASCII (Chinese, Arabic, Russian) and for attachments. QP would make it three times longer. Use the Base64 Encoder.",
              "**Subject lines and headers** use a variant (RFC 2047 “Q” encoding: =?UTF-8?Q?Caf=C3=A9?=) where spaces become underscores. This tool encodes message bodies.",
            ],
          },
          "To decode QP back into text, use the Quoted-Printable Decoder.",
        ],
      },
      {
        h: "In code",
        body: [
          { code: "# Python\nimport quopri\nquopri.encodestring(\"Café\".encode()).decode()        # 'Caf=C3=A9'\n\n// PHP\nquoted_printable_encode(\"Café\");\n\n// C# (MimeKit)\nvar part = new TextPart(\"plain\") { Text = body, ContentTransferEncoding = ContentEncoding.QuotedPrintable };" },
          "Most mail libraries, such as Nodemailer, Python's email package and MimeKit, choose and apply the transfer encoding automatically. Encoding by hand is mainly for debugging, tests and hand-built MIME messages.",
        ],
      },
    ],
    faq: [
      { q: "How do I encode text as quoted-printable?", a: "Paste it here. Non-ASCII characters become =XX bytes from their UTF-8 encoding, = becomes =3D, long lines get soft breaks with a trailing =, and line breaks become CRLF. Copy the result into your MIME message body." },
      { q: "What is quoted-printable encoding?", a: "A MIME content-transfer encoding (RFC 2045) for email. Printable ASCII stays readable, and other bytes are written as = followed by two hex digits. Lines are kept to 76 characters using soft line breaks." },
      { q: "When should I use quoted-printable instead of Base64?", a: "For text that's mostly ASCII, such as English or HTML with occasional accents, because it stays readable and small. For mostly non-Latin text and binary attachments, Base64 is more compact." },
      { q: "Why is = encoded as =3D?", a: "= is the escape character in quoted-printable, so a literal equals sign must be written as its hex code, 3D." },
      { q: "What is a soft line break?", a: "An = at the end of an encoded line. It splits long lines for transport, and the decoder removes it to rejoin the line. Real line breaks are kept as CRLF without the =." },
      { q: "How do I encode quoted-printable in Python?", a: "Use the quopri module: quopri.encodestring(text.encode(\"utf-8\")). The email package (email.charset or set_content) applies QP automatically when it's the better fit." },
    ],
  },

  "sha512-file-checksum": {
    title: "SHA-512 File Checksum (sha512sum Online)",
    description: "Calculate the SHA-512 checksum of any file in your browser, like sha512sum, without uploading it. Large files are hashed in chunks. Batch several files at once.",
    intro: [
      "Software downloads, Linux ISOs, firmware and backups often publish a SHA-512 checksum next to the file. Hashing your copy and comparing it with the published value proves the file arrived intact and unmodified.",
      "Drop one or more files and get each one's SHA-512 hash: 128 hexadecimal characters, in the same format as sha512sum. Files are read in 4 MB chunks, so large ISOs work without loading the whole file into memory, and nothing is uploaded.",
    ],
    steps: [
      "Drop one or more files.",
      "Wait for the progress bar. Large files take a few seconds per gigabyte.",
      "Compare each 128-character hash with the published value. Tick Uppercase hex if the source uses capitals.",
      "Or let the Checksum Verifier compare them for you.",
    ],
    sections: [
      {
        h: "Reading the output",
        body: [
          "Each line looks like sha512sum's output, hash first, then two spaces and the file name:",
          { code: "a3f1…(128 hex characters)…9c2e  ubuntu-24.04-desktop-amd64.iso" },
          "You can save the lines as a .sha512 file and later check them on Linux with sha512sum -c file.sha512. Any change to the file, even one bit, gives a completely different hash. If yours doesn't match the published one, download the file again. If it still doesn't match, don't use it.",
        ],
      },
      {
        h: "SHA-512 vs SHA-256 vs MD5",
        body: [
          {
            table: {
              columns: ["Algorithm", "Length (hex)", "Status"],
              rows: [
                ["SHA-512", "128", "Secure; often faster than SHA-256 on 64-bit CPUs"],
                ["SHA-256", "64", "Secure; the most widely published checksum"],
                ["SHA-1", "40", "Broken for security (collisions are practical)"],
                ["MD5", "32", "Broken for security; fine only for catching accidental corruption"],
              ],
            },
          },
          "Use whichever algorithm the publisher lists. For SHA-256, use the SHA-256 File Checksum. For several algorithms at once, use the File Hash Generator. To check two files against each other directly, use Binary File Compare.",
        ],
      },
      {
        h: "On the command line",
        body: [
          { code: "# Linux\nsha512sum file.iso\nsha512sum -c SHA512SUMS          # verify a published list\n\n# macOS\nshasum -a 512 file.iso\n\n# Windows (PowerShell)\nGet-FileHash file.iso -Algorithm SHA512\n\n# Windows (cmd)\ncertutil -hashfile file.iso SHA512" },
          "PowerShell and certutil print the hash in uppercase. Hashes are case-insensitive, so ABC… and abc… are the same value.",
        ],
      },
    ],
    faq: [
      { q: "How do I get the SHA-512 checksum of a file?", a: "Drop the file here and copy the 128-character hash. On Linux run sha512sum file, on macOS shasum -a 512 file, and on Windows Get-FileHash file -Algorithm SHA512 in PowerShell." },
      { q: "How do I verify a download with SHA-512?", a: "Hash the downloaded file here and compare the result with the checksum on the publisher's site. They must match exactly. The Checksum Verifier compares them automatically if you paste the expected value." },
      { q: "Is the file uploaded?", a: "No. The file is read in 4 MB chunks and hashed in your browser with a WebAssembly hashing library. Nothing leaves your device, so it's safe for private files." },
      { q: "Can it hash large files like ISOs?", a: "Yes. Files are processed in chunks with a progress bar, so multi-gigabyte ISOs work. Speed depends on your device, often a few seconds per gigabyte on a modern computer." },
      { q: "Is SHA-512 more secure than SHA-256?", a: "Both are secure for verifying files, with no known practical attacks. SHA-512 has a longer output and is often faster on 64-bit computers. Use whichever the publisher provides." },
      { q: "Does uppercase or lowercase matter?", a: "No. Hex hashes are case-insensitive. Tick Uppercase hex to match a source that prints capitals, such as Windows certutil or PowerShell." },
    ],
  },
};
