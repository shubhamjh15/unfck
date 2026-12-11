import type { Guide } from "./types";

/** Batch 63 (Base58, UTF-8, TOML and XML examples are real outputs). */
export const TOP_GUIDES_63: Record<string, Guide> = {
  "base58-encoder": {
    title: "Base58 Encoder Online (Bitcoin Alphabet)",
    description: "Encode text to Base58 with the Bitcoin alphabet: no 0, O, I or l, so it's easy to read and copy. Live, with real examples and the rules explained.",
    intro: [
      "Base58 turns bytes into a short string of letters and digits that people can read aloud, type and copy without mistakes. Bitcoin introduced it for addresses, and it's now used for Solana and Tron addresses, IPFS content IDs, Monero, Flickr short links and many API keys.",
      "Type or paste text and the Base58 version appears as you type. The text is encoded as UTF-8 bytes, which are converted to Base58 using the standard Bitcoin alphabet. To reverse it, use the Base58 Decoder.",
    ],
    steps: [
      "Type or paste the text to encode.",
      "Copy the Base58 output. It updates as you type.",
      "To check the result, paste it into the Base58 Decoder and you should get your text back.",
    ],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          {
            table: {
              columns: ["Input", "Base58"],
              rows: [
                ["Hello World", "JxF12TrwUP45BMd"],
                ["hello", "Cn8eVZg"],
                ["a", "2g"],
                ["bytes 00 00 01", "112"],
              ],
            },
          },
          "Each leading zero byte becomes a leading “1”, which is why bytes 00 00 01 encode as 112. Bitcoin addresses start with 1 for the same reason: the version byte in front of the address is zero.",
        ],
      },
      {
        h: "The alphabet, and why it leaves characters out",
        body: [
          { code: "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz" },
          "That's the 62 letters and digits minus four that are easy to confuse: 0 (zero), O (capital o), I (capital i) and l (lowercase L). There are also no + or / characters, unlike Base64, so a Base58 string is selected whole by a double-click, fits in a URL without escaping, and is hard to misread when typed from paper.",
          {
            table: {
              columns: ["", "Base58", "Base64", "Hex"],
              rows: [
                ["Characters", "58", "64 (+ / =)", "16"],
                ["Size vs. raw bytes", "~137%", "~133%", "200%"],
                ["Double-click selects it all", "Yes", "Not if it has + or /", "Yes"],
                ["URL-safe without escaping", "Yes", "No (unless the URL-safe variant)", "Yes"],
                ["Streams well (large data)", "No: big-number maths", "Yes", "Yes"],
              ],
            },
          },
          "The trade-off is speed. Base58 treats the whole input as one big number, so encoding gets slow for large data. It's meant for short values like keys, hashes and addresses. For files and long text, use the Base64 Encoder.",
        ],
      },
      {
        h: "Base58 vs Base58Check",
        body: [
          "A Bitcoin address isn't plain Base58 of a public key. It's Base58Check: a version byte, then the payload, then a 4-byte checksum taken from a double SHA-256 hash, all Base58-encoded together. The checksum lets wallets reject a mistyped address. This tool does plain Base58 on your text, with no version byte or checksum, so it won't produce a valid crypto address. That's on purpose. Generate addresses with a proper wallet.",
          "Other alphabets exist, such as Ripple's and Flickr's, which order the same characters differently. This tool uses the Bitcoin alphabet, which is also what IPFS, Solana and most libraries use.",
        ],
      },
    ],
    faq: [
      { q: "What is Base58 encoding?", a: "A way to write binary data with 58 characters: digits and letters, minus 0, O, I and l, which look alike. It was created for Bitcoin addresses to make them easy to read, type and copy, and is also used by IPFS, Solana and many short-ID systems." },
      { q: "How do I encode text to Base58?", a: "Paste the text into this tool. It converts the text to UTF-8 bytes and encodes them with the Bitcoin Base58 alphabet as you type. “Hello World” becomes JxF12TrwUP45BMd." },
      { q: "Why does Base58 not use 0, O, I and l?", a: "Because they're easily confused in many fonts: 0 with O, and I with l. Leaving them out avoids mistakes when people read or retype a string, which mattered for Bitcoin addresses written on paper or read over the phone." },
      { q: "What is the difference between Base58 and Base64?", a: "Base64 uses 64 characters, including + and /, and pads with =. It's fast and works on any size of data. Base58 drops the confusing characters and the symbols, so it's friendlier for people and URLs, but it's slower and only practical for short values." },
      { q: "Why do Base58 strings start with 1?", a: "Each zero byte at the start of the input becomes a 1, because 1 is the first character in the alphabet and stands for zero. Bitcoin's original addresses start with a zero version byte, so they start with 1." },
      { q: "Can I make a Bitcoin address with this?", a: "No. Addresses use Base58Check: a version byte and a checksum around a hashed public key. This tool encodes plain text without them. Use a trusted wallet to create addresses." },
    ],
  },

  "utf8-encoder": {
    title: "UTF-8 Encoder: Text to UTF-8 Bytes (Hex)",
    description: "See the exact UTF-8 bytes of any text in hex, with a byte count: é is C3 A9, € is E2 82 AC. Plus how UTF-8 works and how to fix encoding bugs.",
    intro: [
      "UTF-8 is the encoding behind almost every web page, JSON file and modern database: it decides which bytes stand for each character. When you see “Ã©” where “é” should be, or a database rejects an emoji, or a length limit counts bytes rather than characters, you need to see the bytes.",
      "Type or paste text and see its UTF-8 bytes in hexadecimal, as you type, with the total byte count. ASCII letters take one byte each, accented letters two, most other scripts and symbols three, and emoji four.",
    ],
    steps: [
      "Type or paste any text, in any language, including emoji.",
      "Read the bytes as space-separated hex pairs, such as 48 69 for “Hi”.",
      "Check the Bytes count, the size the text takes when stored or sent as UTF-8.",
    ],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          {
            table: {
              columns: ["Text", "UTF-8 bytes (hex)", "Bytes"],
              rows: [
                ["A", "41", "1"],
                ["é", "C3 A9", "2"],
                ["€", "E2 82 AC", "3"],
                ["😀", "F0 9F 98 80", "4"],
                ["Hi €5", "48 69 20 E2 82 AC 35", "7"],
              ],
            },
          },
          "“Hi €5” is 5 characters but 7 bytes. That gap is why “max 255 bytes” and “max 255 characters” aren't the same limit.",
        ],
      },
      {
        h: "How UTF-8 encodes a character",
        body: [
          {
            table: {
              columns: ["Code points", "Bytes", "Bit pattern", "Covers"],
              rows: [
                ["U+0000 – U+007F", "1", "0xxxxxxx", "ASCII: English letters, digits, basic punctuation"],
                ["U+0080 – U+07FF", "2", "110xxxxx 10xxxxxx", "Accented Latin, Greek, Cyrillic, Hebrew, Arabic"],
                ["U+0800 – U+FFFF", "3", "1110xxxx 10xxxxxx 10xxxxxx", "Most other scripts (Chinese, Japanese, Hindi), €, most symbols"],
                ["U+10000 – U+10FFFF", "4", "11110xxx 10xxxxxx ×3", "Emoji, rare CJK characters, historic scripts"],
              ],
            },
          },
          "The first byte says how many bytes follow, and every continuation byte starts with the bits 10. So a program can always find where a character begins, and plain ASCII text is already valid UTF-8, unchanged. That backward compatibility is a big part of why UTF-8 won.",
        ],
      },
      {
        h: "Fixing common encoding bugs",
        body: [
          {
            list: [
              "**“Ã©” instead of “é” (mojibake):** UTF-8 bytes C3 A9 were read as Latin-1 or Windows-1252, where C3 is Ã and A9 is ©. Declare UTF-8 where the text is read: <meta charset=\"utf-8\">, a Content-Type: text/html; charset=utf-8 header, or the encoding argument when opening the file.",
              "**MySQL rejects or garbles emoji:** MySQL's old “utf8” type stores at most 3 bytes per character. Use utf8mb4 for the column, the table and the connection.",
              "**CSV opens wrong in Excel:** save the CSV as “UTF-8 with BOM” (Excel's “CSV UTF-8” option), or import it with Data → From Text/CSV and choose 65001: Unicode (UTF-8).",
              "**“�” replacement characters:** the bytes weren't valid UTF-8, often because a multi-byte character was cut in half when text was truncated by byte count.",
            ],
          },
        ],
      },
      {
        h: "UTF-8 in code",
        body: [
          { code: "// JavaScript\nnew TextEncoder().encode(\"é\");          // Uint8Array [195, 169]\n\n# Python\n\"é\".encode(\"utf-8\")                      # b'\\xc3\\xa9'\n\n// PHP\nbin2hex(\"é\");                            // \"c3a9\" (when the file is UTF-8)" },
          "To turn hex bytes back into text, use the UTF-8 Decoder. For a plain hex dump without spaces, use Text to Hex. To see each character's code point, name and byte length one by one, use the Unicode Inspector. For %C3%A9-style web encoding, use the URL Encoder.",
        ],
      },
    ],
    faq: [
      { q: "How do I encode text to UTF-8?", a: "Paste the text into this tool to see its UTF-8 bytes in hex, with the total byte count. In code, use new TextEncoder().encode(text) in JavaScript or text.encode(\"utf-8\") in Python." },
      { q: "How many bytes is a character in UTF-8?", a: "1 to 4. ASCII characters take 1 byte; accented Latin, Greek, Cyrillic, Arabic and Hebrew take 2; most other scripts, including Chinese, Japanese and Hindi, and symbols like € take 3; emoji take 4." },
      { q: "What is the UTF-8 code for é?", a: "C3 A9 (two bytes: 195 169 in decimal). Its Unicode code point is U+00E9. In a URL it's written %C3%A9, and in HTML &eacute; or &#233;." },
      { q: "Why does my text show Ã© instead of é?", a: "The text is UTF-8, but something read it as Latin-1 or Windows-1252, so each of é's two bytes shows as its own character. Make sure the page, file or database connection declares UTF-8, such as <meta charset=\"utf-8\"> or utf8mb4 in MySQL." },
      { q: "How do I check if a file is UTF-8?", a: "Open it in an editor that shows the encoding: VS Code and Notepad++ both show it in the status bar. If accented letters show up as Ã or �, the text was read with the wrong encoding, or isn't valid UTF-8. To check a short piece of text, paste it here and compare the bytes with the table above." },
      { q: "What is the difference between UTF-8 and Unicode?", a: "Unicode is the list of characters, each with a number (code point), such as U+00E9 for é. UTF-8 is one way of storing those numbers as bytes. UTF-16 and UTF-32 are others. UTF-8 is by far the most common on the web." },
    ],
  },

  "json-to-toml": {
    title: "JSON to TOML Converter Online",
    description: "Convert JSON to TOML: objects become [tables], arrays of objects become [[array tables]], and types are kept. With null handling and MCP config tips.",
    intro: [
      "TOML is the config format of Rust (Cargo.toml), Python packaging (pyproject.toml), Hugo, Netlify, Codex and many developer tools. It's easier to read and edit by hand than JSON, and it allows comments. When you have settings as JSON and need them as TOML, converting by hand means getting tables, nesting and quoting exactly right.",
      "Paste a JSON object and get valid TOML as you type. Simple values go at the top, nested objects become [section] tables, and arrays of objects become [[array]] tables. Strings, numbers, booleans and arrays keep their types.",
    ],
    steps: [
      "Paste JSON. The top level must be an object { … }, because a TOML document is always a table.",
      "The TOML appears as you type.",
      "Copy it or download it as a .toml file, then add comments with # wherever they help.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          "JSON:",
          { code: "{\n  \"title\": \"My app\", \"version\": 2, \"debug\": false, \"tags\": [\"web\", \"api\"],\n  \"server\": { \"host\": \"localhost\", \"port\": 8080 },\n  \"database\": { \"users\": [ { \"name\": \"ana\", \"admin\": true }, { \"name\": \"ben\", \"admin\": false } ] }\n}" },
          "TOML:",
          { code: "title = \"My app\"\nversion = 2\ndebug = false\ntags = [ \"web\", \"api\" ]\n\n[server]\nhost = \"localhost\"\nport = 8080\n\n[[database.users]]\nname = \"ana\"\nadmin = true\n\n[[database.users]]\nname = \"ben\"\nadmin = false" },
          "The server object became a [server] table. The users array of objects became two [[database.users]] blocks, one per item; the dotted name records that users sits inside database.",
        ],
      },
      {
        h: "Things that don't map one-to-one",
        body: [
          {
            table: {
              columns: ["JSON", "In TOML", "What to do"],
              rows: [
                ["null", "TOML has no null, so the key is left out", "Remove the key, or use \"\" or false if your app needs a value"],
                ["Top-level array [ … ]", "Not allowed, since a TOML file is a table", "Wrap it: { \"items\": [ … ] }"],
                ["\"2026-01-01\" (a string)", "Stays a quoted string", "TOML has real dates. Remove the quotes by hand (d = 2026-01-01) if your app expects a date type"],
                ["Huge integers (over 2⁵³)", "May lose precision and come out as a float", "Store them as strings in the JSON"],
                ["Mixed arrays [1, \"x\"]", "Allowed (TOML 1.0)", "Nothing; older parsers may reject them"],
              ],
            },
          },
          "Losing nulls silently is the one to watch. Check the output for any key you expected to see.",
        ],
      },
      {
        h: "MCP and AI tool configs",
        body: [
          "Many AI coding tools describe MCP servers in JSON (an mcpServers object), while some, such as OpenAI's Codex CLI, read TOML from ~/.codex/config.toml. Paste the JSON block and you get the equivalent [mcp_servers.name] tables, after renaming the top-level key to what the tool expects. Check the tool's docs for the exact key names, since they differ between apps.",
        ],
      },
      {
        h: "Command line and code",
        body: [
          { code: "# Python 3.11+ reads TOML built in; writing needs a package\npip install tomli-w\npython -c \"import json,sys,tomli_w; print(tomli_w.dumps(json.load(sys.stdin)))\" < config.json\n\n// Node\nimport { stringify } from \"smol-toml\";\nstringify(JSON.parse(text));" },
          "This page uses smol-toml, a TOML 1.0 library, in your browser. To go back, use TOML to JSON; to tidy an existing file, use the TOML Formatter. For YAML instead, use JSON to YAML.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert JSON to TOML?", a: "Paste the JSON object into this tool. Top-level values become key = value lines, nested objects become [table] sections, and arrays of objects become [[array]] tables. Copy the result or download it as .toml." },
      { q: "Why do I get “TOML needs an object at the top level”?", a: "A TOML document is always a set of keys, so the JSON must start with {. If yours is an array, wrap it in an object, such as { \"items\": [ … ] }, and convert again." },
      { q: "What happens to null values?", a: "They are dropped, because TOML has no null type. A key whose value is null won't appear in the output. If your app needs the key to exist, give it a real value, such as an empty string or false, before converting." },
      { q: "How do I convert JSON to TOML in Python?", a: "Load the JSON with json.load and write TOML with a library such as tomli-w: tomli_w.dumps(data). Python 3.11+ includes tomllib for reading TOML, but not for writing it." },
      { q: "Is TOML better than JSON for config files?", a: "For files people edit by hand, usually yes: TOML allows comments, has less punctuation, and has real date types. JSON is better for data exchanged between programs. That's why Cargo, pyproject and Hugo use TOML while APIs use JSON." },
      { q: "Is TOML the same as YAML?", a: "No. Both are readable config formats, but TOML uses explicit [sections] and key = value lines, while YAML relies on indentation. TOML is stricter and has fewer surprises, such as YAML reading “no” as false. Use JSON to YAML if you need YAML instead." },
    ],
  },

  "xml-minifier": {
    title: "XML Minifier: Compress XML Online",
    description: "Minify XML by removing comments and whitespace between tags, after checking it is well-formed. Text inside elements is kept exactly. Private.",
    intro: [
      "XML that people edit is indented for readability. XML that machines send, such as API payloads, sitemaps, SVG, feeds and config bundled into an app, doesn't need that whitespace. Minifying removes it, making files smaller and requests a little faster.",
      "Paste XML and get a one-line minified version as you type. The tool first checks that the XML is well-formed, so it never minifies broken markup. Then it removes comments and the whitespace between tags, leaving everything inside your elements, text and attributes alike, exactly as it was.",
    ],
    steps: [
      "Paste the XML.",
      "If it isn't well-formed, you get the parser's error instead, so fix that first.",
      "Copy the minified XML or download it as .xml.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "<?xml version=\"1.0\"?>\n<!-- config -->\n<config>\n  <server host=\"localhost\">\n    <port>8080</port>\n  </server>\n  <name> My  App </name>\n</config>" },
          "becomes:",
          { code: "<?xml version=\"1.0\"?><config><server host=\"localhost\"><port>8080</port></server><name> My  App </name></config>" },
          "The comment and the line breaks and indentation between tags are gone. The spaces inside <name> are kept, “ My  App ” with its double space, because they are part of the element's value. A minifier that touched them would change your data.",
        ],
      },
      {
        h: "What is removed and what isn't",
        body: [
          {
            table: {
              columns: ["Content", "Result"],
              rows: [
                ["<!-- comments -->", "Removed"],
                ["Whitespace between > and <", "Removed"],
                ["Text inside elements", "Kept exactly"],
                ["Attributes and their values", "Kept exactly"],
                ["XML declaration <?xml …?>", "Kept"],
                ["CDATA sections", "Kept"],
              ],
            },
          },
          "One case to watch is mixed content, where text and tags sit side by side, as in XHTML or DocBook: <p>Hello <b>big</b> <i>world</i></p>. The space between </b> and <i> is “whitespace between tags”, so it's removed, and the text becomes “bigworld”. For documents like that, minify by hand or leave them formatted. For data XML, such as configs, feeds, sitemaps and SOAP, it's never an issue.",
        ],
      },
      {
        h: "How much does it save?",
        body: [
          "For indented data XML, typically 10–30%, depending on how deep the nesting goes and how much commenting there is. If the file is served over HTTP with gzip or Brotli, most of that whitespace already compresses away, so the gain on the wire is smaller. Minifying still helps where files are stored or parsed uncompressed, for example inside apps, in databases, or in a size-limited field.",
        ],
      },
      {
        h: "Minify XML in Notepad++ or code",
        body: [
          "In Notepad++, install the XML Tools plugin and use Plugins → XML Tools → Linarize XML. VS Code has no built-in command, but extensions add one. In code:",
          { code: "# Python (lxml)\nfrom lxml import etree\nparser = etree.XMLParser(remove_blank_text=True, remove_comments=True)\nprint(etree.tostring(etree.fromstring(data, parser)).decode())\n\n# xmllint\nxmllint --noblanks file.xml" },
          "To make minified XML readable again, use the XML Formatter. To check it against the rules first, use the XML Validator. To convert it to JSON, use XML to JSON.",
        ],
      },
    ],
    faq: [
      { q: "How do I minify XML?", a: "Paste it into this tool. It checks that the XML is well-formed, then removes comments and the whitespace between tags, giving a single line. Text and attributes inside elements are kept exactly as they were." },
      { q: "Does minifying XML change the data?", a: "Not for data XML: only formatting whitespace between tags and comments are removed, and element text is kept exactly. The exception is mixed content (text and inline tags, like XHTML), where a space between two tags can be meaningful." },
      { q: "Why do I get an error instead of minified XML?", a: "The XML isn't well-formed: an unclosed tag, mismatched names, an unescaped & or < in text, or two root elements. The tool refuses to minify broken markup. Fix the line in the error message, or run the XML through the XML Validator." },
      { q: "How do I minify XML in Notepad++?", a: "Install the XML Tools plugin (Plugins → Plugins Admin), then use Plugins → XML Tools → Linarize XML. To reverse it, use Pretty Print. Or paste the XML here, which needs no plugin." },
      { q: "Can I minify SVG with this?", a: "Yes, SVG is XML, so comments and whitespace between tags are removed. Dedicated SVG optimisers go further, rounding coordinates and removing editor metadata, but this is a safe first step that never changes how the drawing looks." },
      { q: "How do I un-minify (beautify) XML?", a: "Use the XML Formatter. It parses the XML and re-indents it with one element per line." },
    ],
  },

  "remove-exif-metadata": {
    title: "Remove EXIF Data from Photos (GPS & Camera)",
    description: "Strip EXIF metadata (GPS location, camera, date, serial numbers) from photos before sharing. JPEG and PNG are cleaned without re-encoding. No upload.",
    intro: [
      "Every phone photo carries hidden data: often the exact GPS coordinates where it was taken, the date and time, the phone model and settings, and sometimes the camera's serial number or the owner's name. Post that photo on a forum, a marketplace listing or a dating profile, or send it as a file, and anyone can read your home address out of it.",
      "Drop in your photos and get clean copies with that metadata removed. JPEG and PNG files are cleaned losslessly: the metadata blocks are cut out byte for byte, and the image data isn't touched, so quality is identical. Everything runs in your browser. Uploading private photos to a website to remove private data would defeat the point.",
    ],
    steps: [
      "Drop one or more photos: JPG, PNG, HEIC, WebP, AVIF, TIFF, GIF or BMP.",
      "Each one is cleaned straight away.",
      "Download the copies, named like IMG_0412-clean.jpg. Your originals are not changed.",
      "Optionally, open a cleaned copy in the EXIF Metadata Viewer to confirm the GPS and camera fields are gone.",
    ],
    sections: [
      {
        h: "What gets removed",
        body: [
          {
            table: {
              columns: ["Data", "Removed?"],
              rows: [
                ["GPS latitude, longitude and altitude", "Yes"],
                ["Date and time taken", "Yes"],
                ["Camera or phone make, model and lens", "Yes"],
                ["Camera serial number, owner name, copyright", "Yes"],
                ["Settings (ISO, shutter, aperture)", "Yes"],
                ["XMP and Photoshop/IPTC data (captions, keywords, editing history)", "Yes"],
                ["Embedded thumbnail (which can show the photo before cropping)", "Yes"],
                ["JPEG comments; PNG text chunks and timestamps", "Yes"],
                ["ICC colour profile", "Kept, so colours don't shift"],
              ],
            },
          },
        ],
      },
      {
        h: "Lossless for JPEG and PNG",
        body: [
          "For JPEG, the tool walks through the file's segments and drops the metadata segments (APP1 to APP15 and comments), keeping only the colour profile and the compressed image data, unchanged. For PNG, it drops the text, EXIF and time chunks. The pixels are never decoded and re-saved, so there's no quality loss, and the file usually gets a little smaller.",
          "HEIC, WebP, AVIF, TIFF and other formats are redrawn and saved again at high quality (95%). Re-encoding drops all metadata. Since browsers can't save HEIC, iPhone HEIC photos come out as PNG.",
          "**Rotation:** the EXIF orientation tag goes too. If a phone stored a photo sideways and relied on that tag to show it upright, the clean copy may appear rotated. Fix it with Rotate Image, which saves the rotation into the pixels.",
        ],
      },
      {
        h: "Removing location on iPhone and Android",
        body: [
          {
            list: [
              "**iPhone, per photo:** in the Share sheet, tap Options at the top and turn off Location before sharing. In Photos, swipe up on a photo → Adjust → No Location.",
              "**iPhone, for all future photos:** Settings → Privacy & Security → Location Services → Camera → Never.",
              "**Android (Google Photos):** open the photo → ⋮ → Edit location (or Info) → Remove location. In the Camera app's settings, turn off “Location tags” or “Save location”.",
              "**Windows:** right-click the file → Properties → Details → “Remove Properties and Personal Information”.",
              "**Mac:** in Preview, Tools → Show Inspector → GPS tab → Remove Location Info.",
            ],
          },
          "These options are handy, but they often remove only the location. Camera serial numbers, dates and owner fields stay. This tool strips all of it in one pass.",
        ],
      },
      {
        h: "Do social networks strip EXIF?",
        body: [
          "Facebook, Instagram, X and WhatsApp (sent as a photo, not as a document) remove most metadata from the public copy. But the platform itself still receives the original data when you upload. Email attachments, cloud-drive links, Discord files, forums, marketplaces and “send as file” in messaging apps usually keep everything. When in doubt, clean the photo first.",
          "For PDFs, use Edit PDF Metadata to clear the author and title fields, and the PDF Metadata Viewer to check them. This tool doesn't handle videos, which store metadata differently.",
        ],
      },
    ],
    faq: [
      { q: "How do I remove EXIF data from a photo?", a: "Drop the photo into this tool and download the cleaned copy. GPS location, date, camera details and other metadata are removed. JPEG and PNG are cleaned without re-encoding, so quality is unchanged. Nothing is uploaded." },
      { q: "Does removing EXIF data reduce quality?", a: "Not for JPEG and PNG. Only the metadata blocks are removed; the compressed image data is copied byte for byte. Other formats, such as HEIC and WebP, are re-saved at high quality, which is visually the same but not bit-identical." },
      { q: "How do I remove location from photos on iPhone?", a: "Before sharing, tap Options at the top of the Share sheet and turn Location off. To stop saving location entirely, go to Settings → Privacy & Security → Location Services → Camera → Never. To remove all metadata, not just the location, clean the photo here." },
      { q: "Can someone find my location from a photo?", a: "Yes, if the photo still has GPS data. Any EXIF viewer shows the coordinates, often accurate to a few metres. Many sites strip this, but files sent by email, cloud links, forums and “send as document” usually keep it." },
      { q: "Does WhatsApp remove EXIF data?", a: "When you send a picture as a normal photo, WhatsApp compresses it and removes most metadata. When you send it as a document, the original file and all its metadata go through. Clean it first if you need to send the full-quality file." },
      { q: "Why is my photo sideways after removing metadata?", a: "The phone saved the image sideways and used the EXIF orientation tag to display it upright. That tag is removed along with everything else. Rotate the clean copy with Rotate Image to fix it permanently." },
      { q: "Can it remove metadata from many photos at once?", a: "Yes. Drop in as many photos as you like. Each is cleaned separately and you can download them all. Processing happens on your device, so it's fast and private." },
    ],
  },

  "social-media-image-resizer": {
    title: "Social Media Image Resizer (2026 Sizes)",
    description: "Resize images to exact social media sizes: Instagram 1080×1350, Stories 1080×1920, YouTube 1280×720, LinkedIn, X, Facebook, Pinterest. No upload.",
    intro: [
      "Every platform wants its own size. A photo that looks great in an Instagram post gets awkwardly cropped as a YouTube thumbnail, squashed into a LinkedIn banner, or letterboxed in a Story. Getting the pixels right is the difference between a post that looks deliberate and one that looks like an afterthought.",
      "Pick a preset, drop in your images, and choose to fill the frame, cropping the edges, or fit the whole image inside with a background colour. You get images at exactly the recommended size, in JPG, PNG or WebP. Batch processing is supported, and nothing is uploaded.",
    ],
    steps: [
      "Choose a size, such as “Instagram portrait · 1080×1350” or “YouTube thumbnail · 1280×720”.",
      "Choose Fit. Fill (crop edges) covers the whole frame and trims what doesn't fit, centred. Fit inside (add background) shows the whole image and fills the gaps with a colour.",
      "For Fit inside, pick the background colour (black by default).",
      "Choose JPG, PNG or WebP and download. Files are named with the preset and size, such as photo-youtube-thumbnail-1280x720.jpg.",
    ],
    sections: [
      {
        h: "Every preset size",
        body: [
          {
            table: {
              columns: ["Preset", "Size (px)", "Ratio"],
              rows: [
                ["Instagram post (square)", "1080 × 1080", "1:1"],
                ["Instagram portrait", "1080 × 1350", "4:5"],
                ["Instagram story / Reel", "1080 × 1920", "9:16"],
                ["Facebook post", "1200 × 630", "1.91:1"],
                ["Facebook cover", "1640 × 624", "~2.6:1"],
                ["X / Twitter post", "1600 × 900", "16:9"],
                ["X / Twitter header", "1500 × 500", "3:1"],
                ["LinkedIn post", "1200 × 627", "1.91:1"],
                ["LinkedIn banner", "1584 × 396", "4:1"],
                ["YouTube thumbnail", "1280 × 720", "16:9"],
                ["YouTube banner", "2560 × 1440", "16:9"],
                ["Pinterest pin", "1000 × 1500", "2:3"],
                ["TikTok video cover", "1080 × 1920", "9:16"],
                ["WhatsApp DP", "500 × 500", "1:1"],
              ],
              caption: "These are the presets built into the tool.",
            },
          },
        ],
      },
      {
        h: "Fill or fit: which to choose",
        body: [
          {
            list: [
              "**Fill (crop edges)** scales the image until it covers the whole frame, then trims the overflow evenly from both sides. Best for photos where the subject is in the middle. A landscape photo resized for a 9:16 Story loses its left and right edges.",
              "**Fit inside (add background)** scales the image so all of it fits, then fills the empty bands with your background colour. Best for screenshots, quotes, logos and anything that must not be cut off. Pick a colour from the image, or white or black.",
            ],
          },
          "If the subject isn't centred, crop it first with the Image Cropper, then resize here. To pad to a shape without changing the size, use Change Aspect Ratio (Pad).",
        ],
      },
      {
        h: "Safe zones and tips by platform",
        body: [
          {
            list: [
              "**Instagram:** 4:5 portrait takes up the most space in the feed. The profile grid shows posts cropped to 3:4, so keep the subject in the middle.",
              "**Stories, Reels and TikTok:** keep text and faces out of the top and bottom ~250 px, where the app's buttons and captions sit.",
              "**YouTube thumbnails:** 1280×720 and under 2 MB. The timestamp covers the bottom-right corner, so keep text away from it.",
              "**YouTube banner:** only the central 1546 × 423 area is shown on every device. Keep the logo and text inside it.",
              "**LinkedIn and X banners:** your profile photo covers part of the bottom-left on desktop, and the banner crops differently on mobile.",
              "**Facebook cover:** shown at roughly 820–850 px wide on desktop and cropped more tightly on mobile. The 1640 × 624 preset is about double the desktop size, so it stays sharp on high-resolution screens.",
            ],
          },
        ],
      },
      {
        h: "Format and quality",
        body: [
          "JPG is the default and what platforms expect for photos. Use PNG for graphics with text or flat colours, where JPG compression would blur edges. Use WebP for smaller files on your own site. Platforms re-compress everything you upload, so starting at exactly their size avoids a second, lower-quality resize on their side. For link-preview images (og:image) at 1200 × 630, use the Open Graph Image Resizer. For any custom size, use the Image Resizer.",
        ],
      },
    ],
    faq: [
      { q: "What size should Instagram posts be?", a: "1080 × 1350 px (4:5) for portrait posts, which take up the most space in the feed, or 1080 × 1080 (1:1) for squares. Stories and Reels are 1080 × 1920 (9:16). All three are presets here." },
      { q: "What is the best YouTube thumbnail size?", a: "1280 × 720 px (16:9), under 2 MB, as JPG or PNG. Choose the YouTube thumbnail preset and the image is resized and cropped to exactly that size." },
      { q: "How do I resize an image for social media without cropping?", a: "Choose Fit inside (add background). The whole image is scaled to fit the target size, and the leftover space is filled with a colour you pick. Nothing is cut off." },
      { q: "What size is a LinkedIn banner?", a: "1584 × 396 px (4:1). On desktop your profile photo covers part of the bottom-left, and mobile crops the sides, so keep important content in the centre-right." },
      { q: "What are the ideal image sizes for social media?", a: "The common ones are: Instagram 1080×1350 or 1080×1080, Stories, Reels and TikTok 1080×1920, Facebook and LinkedIn link posts about 1200×630, X posts 1600×900, YouTube thumbnails 1280×720, and Pinterest pins 1000×1500. The full preset table is above." },
      { q: "Can I resize many images at once?", a: "Yes. Drop several images and they are all resized to the chosen preset with the same fit and format. Everything is processed in your browser, so nothing is uploaded." },
    ],
  },
};
