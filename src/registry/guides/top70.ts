import type { Guide } from "./types";

/** Batch 70 (normalisation, escapes, JSON, LESS, MIME and redirect outputs are real). */
export const TOP_GUIDES_70: Record<string, Guide> = {
  "unicode-normalizer": {
    title: "Unicode Normalizer: NFC, NFD, NFKC, NFKD",
    description: "Normalise text to NFC, NFD, NFKC or NFKD so identical-looking strings really match. Fix composed vs decomposed accents, ligatures and full-width characters.",
    intro: [
      "Two strings can look identical and still not match. “café” can be stored as 4 code points (é as one character) or 5 (e plus a combining accent). Text from a Mac file name, a PDF or a Japanese keyboard can contain ligatures like ﬁ, circled digits ①, or full-width letters like Ｆｕｌｌ. Searches miss, deduplication fails, and database lookups break.",
      "Unicode normalisation converts text to one standard form so equivalent text becomes byte-identical. Paste text, pick the form, and copy the normalised result. It uses the browser's built-in String.normalize, the same algorithm databases and programming languages use.",
    ],
    steps: [
      "Paste the text.",
      "Choose the form: NFC (the usual choice), NFD, NFKC or NFKD.",
      "Copy the result. Use the Unicode Inspector to see the code points before and after.",
    ],
    sections: [
      {
        h: "The four forms (real output)",
        body: [
          "Input: “Cafe + combining acute, ﬁle ①② Ｆｕｌｌ x²”",
          {
            table: {
              columns: ["Form", "Result", "Code points", "What it does"],
              rows: [
                ["NFC", "Café ﬁle ①② Ｆｕｌｌ x²", "20", "Composes: e + ◌́ → é. Keeps ﬁ, ①, Ｆ and ² as they are"],
                ["NFD", "Café ﬁle ①② Ｆｕｌｌ x²", "21", "Decomposes: é → e + ◌́"],
                ["NFKC", "Café file 12 Full x2", "21", "Composes, and replaces compatibility characters: ﬁ → fi, ① → 1, Ｆ → F, ² → 2"],
                ["NFKD", "Café file 12 Full x2", "22", "Decomposes, and replaces compatibility characters"],
              ],
            },
          },
          "NFC and NFD look the same on screen; only the underlying code points differ. NFKC and NFKD visibly change the text, and they lose information: x² becomes x2.",
        ],
      },
      {
        h: "Which form to use",
        body: [
          {
            list: [
              "**NFC: store and exchange text.** It's the W3C's recommended form for the web, what most keyboards produce, and the most compact. If in doubt, use NFC.",
              "**NFD: process accents.** It separates base letters from accents, so you can strip accents by removing combining marks (U+0300–U+036F). macOS has historically stored file names in a form close to NFD, which is why Mac file names sometimes fail to match on other systems.",
              "**NFKC: compare, search and build identifiers.** It folds look-alike “compatibility” characters into plain ones (ﬁ → fi, full-width → normal, ① → 1). Use it for usernames, search keys and deduplication, not for storing documents where formatting like superscripts matters.",
              "**NFKD:** the decomposed version of NFKC, useful before stripping accents for search keys or slugs.",
            ],
          },
          "Normalisation doesn't change case, remove invisible characters, or turn look-alikes from different scripts into one another: Cyrillic “а” stays different from Latin “a”. For general clean-up, use the Text Cleaner. To see exactly which code points a string contains, use the Unicode Inspector.",
        ],
      },
      {
        h: "In code",
        body: [
          { code: "// JavaScript\n\"Cafe\\u0301\".normalize(\"NFC\") === \"Café\"      // true\n\n# Python\nimport unicodedata\nunicodedata.normalize(\"NFKC\", \"ﬁle\")           # 'file'\n\n-- PostgreSQL 13+\nSELECT normalize('Café', NFC);\n\n// Java\njava.text.Normalizer.normalize(s, Normalizer.Form.NFC);" },
          "A common pattern is to normalise to NFC when text enters your system, at input or import, so everything stored is consistent.",
        ],
      },
    ],
    faq: [
      { q: "What is Unicode normalisation?", a: "Converting text to a standard form so that strings which mean the same thing are stored with the same code points. For example, é can be one character (U+00E9) or e plus a combining accent (U+0065 U+0301). Normalisation makes them identical." },
      { q: "What's the difference between NFC and NFD?", a: "NFC composes characters (e + accent → é) and NFD decomposes them (é → e + accent). They look the same on screen. NFC is the standard for storing and sending text; NFD is handy for processing accents." },
      { q: "What does NFKC do?", a: "It composes like NFC and also replaces “compatibility” characters with their plain equivalents: ligatures (ﬁ → fi), full-width letters (Ｆ → F), circled and superscript digits (①, ² → 1, 2). It's ideal for search and identifiers, but it loses formatting." },
      { q: "Why don't two identical-looking strings match?", a: "One may use precomposed characters and the other combining marks, or one may contain full-width letters, ligatures or invisible characters. Normalise both to NFC (or NFKC for loose matching) before comparing." },
      { q: "Does normalisation remove accents?", a: "No. To remove accents, normalise to NFD, then delete the combining marks (U+0300–U+036F). In JavaScript: s.normalize(\"NFD\").replace(/[\\u0300-\\u036f]/g, \"\")." },
      { q: "Which normalisation form should I use?", a: "NFC for storing and exchanging text; it's the web standard. NFKC for comparing, searching, usernames and deduplication. NFD and NFKD mainly as a step before stripping accents." },
    ],
  },

  "unicode-unescape": {
    title: "Unicode Unescape: \\u00e9 to é (Decode Online)",
    description: "Turn \\uXXXX, \\u{1F600}, surrogate pairs, U+XXXX and \\xXX escapes back into readable characters. Fixes escaped JSON, logs and source code. Live, in your browser.",
    intro: [
      "Logs, JSON responses, source code and database dumps often show text as escapes: Caf\\u00e9, \\ud83d\\ude00, U+2764. That's correct for machines and useless for reading.",
      "Paste the escaped text and every escape is turned back into its character as you type. Four common styles are handled: JavaScript, JSON and Java \\uXXXX (including surrogate pairs for emoji), ES6 \\u{…} with any number of digits, the U+XXXX notation used in documentation, and \\xXX byte escapes. Everything else is left untouched.",
    ],
    steps: [
      "Paste the text containing escapes.",
      "The unescaped text appears as you type.",
      "Copy it. For the reverse, use the Unicode Escape Converter.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "Caf\\u00e9 \\u{1F600} \\ud83d\\ude00 U+2764 \\x41\\xe9 \\xc3\\xa9" },
          "becomes:",
          { code: "Café 😀 😀 ❤Aé Ã©" },
          {
            table: {
              columns: ["Escape", "Style", "Result"],
              rows: [
                ["\\u00e9", "JavaScript, JSON, Java, C#", "é"],
                ["\\u{1F600}", "ES6 JavaScript, Rust, Swift (\\u{…})", "😀"],
                ["\\ud83d\\ude00", "Surrogate pair (how JSON writes emoji)", "😀"],
                ["U+2764", "Documentation and Unicode charts", "❤ (a single space after it is absorbed)"],
                ["\\x41 \\xe9", "Single byte, read as Latin-1", "A é"],
                ["\\xc3\\xa9", "UTF-8 bytes, as Python prints them", "Ã© (see below)"],
              ],
            },
          },
        ],
      },
      {
        h: "The \\x trap: bytes vs characters",
        body: [
          "Each \\xXX is decoded as one character with that code (Latin-1). That's right for \\xe9 = é. But Python's bytes output, such as b'caf\\xc3\\xa9', shows UTF-8 bytes, where é is the two bytes C3 A9. Decoded one byte at a time, they give “Ã©”. For UTF-8 byte escapes, decode the bytes as UTF-8 instead: in Python, b'caf\\xc3\\xa9'.decode('utf-8'). Or paste the hex (C3 A9) into the UTF-8 Decoder.",
          "Not handled here: Python's 8-digit \\U0001F600 style (use \\u{1F600}), HTML entities like &#233; (use the HTML Entity Decoder), %C3%A9 URL encoding (use the URL Decoder), and other backslash escapes such as \\n and \\t (use the String Unescaper).",
        ],
      },
      {
        h: "Unescaping in code",
        body: [
          { code: "// JavaScript: JSON-style escapes\nJSON.parse('\"Caf\\\\u00e9\"')                        // \"Café\"\n\n# Python\n\"Caf\\\\u00e9\".encode().decode(\"unicode_escape\")     # 'Café' (ASCII input only)\nimport json; json.loads('\"Caf\\\\u00e9\"')            # safer for JSON strings\n\n// Java (Apache Commons Text)\nStringEscapeUtils.unescapeJava(\"Caf\\\\u00e9\");\n\n// C#\nSystem.Text.RegularExpressions.Regex.Unescape(\"Caf\\\\u00e9\");\n\n// PHP: keep JSON output readable to begin with\njson_encode($data, JSON_UNESCAPED_UNICODE);" },
          "If your JSON is full of \\u escapes because the encoder escaped everything (PHP's json_encode without JSON_UNESCAPED_UNICODE, or Python's json.dumps with ensure_ascii=True by default), fix it at the source. Pass the flag, or ensure_ascii=False, and the output is readable UTF-8.",
        ],
      },
    ],
    faq: [
      { q: "How do I decode \\u escapes to text?", a: "Paste the text into this tool. Every \\uXXXX, \\u{…}, U+XXXX and \\xXX escape is replaced by its character, including emoji written as surrogate pairs. In JavaScript, JSON.parse on a quoted string does the same for \\u escapes." },
      { q: "What does \\u00e9 mean?", a: "It's the Unicode escape for code point U+00E9, the letter é. \\u is followed by four hexadecimal digits. Characters outside the first 65,536, such as emoji, are written as two escapes (a surrogate pair) or as \\u{1F600} in ES6." },
      { q: "How do I unescape Unicode in Python?", a: "For JSON strings, use json.loads. For a plain string with \\u escapes, s.encode().decode(\"unicode_escape\") works on ASCII input. For bytes like b'\\xc3\\xa9', use .decode(\"utf-8\")." },
      { q: "Why do emoji appear as \\ud83d\\ude00?", a: "JSON and JavaScript escapes use UTF-16, so characters above U+FFFF, including emoji, are written as two \\u escapes called a surrogate pair. This tool combines the pair back into one emoji." },
      { q: "Why do I get Ã© instead of é?", a: "The escapes were UTF-8 bytes (\\xc3\\xa9), but each \\x is decoded as a separate character. Decode those bytes as UTF-8 instead, for example with the UTF-8 Decoder, or with bytes.decode(\"utf-8\") in Python." },
      { q: "How do I stop PHP json_encode from escaping Unicode?", a: "Pass the JSON_UNESCAPED_UNICODE flag: json_encode($data, JSON_UNESCAPED_UNICODE). In Python, use json.dumps(data, ensure_ascii=False)." },
    ],
  },

  "json-sorter": {
    title: "JSON Key Sorter: Sort Keys Alphabetically",
    description: "Sort every key in a JSON document alphabetically, recursively through nested objects and arrays, and re-indent it. Ideal for clean diffs. Private.",
    intro: [
      "Two JSON files can hold the same data with keys in a different order, and a diff shows them as completely different. Config files grow keys in random order. API responses come back in whatever order the server built them. Sorting the keys makes JSON predictable: easy to scan, easy to diff, easy to review.",
      "Paste JSON and every object's keys are sorted alphabetically, recursively, including objects nested inside arrays. Array order is never changed, since it's part of the data. The result is re-indented with 2 spaces, 4 spaces or tabs.",
    ],
    steps: [
      "Paste the JSON.",
      "Choose the indentation.",
      "Copy the sorted JSON or download it.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "{\"zeta\":1,\"Alpha\":2,\"beta\":{\"d\":4,\"c\":[{\"y\":1,\"x\":2}]},\"10\":\"n\",\"2\":\"m\"}" },
          { code: "{\n  \"2\": \"m\",\n  \"10\": \"n\",\n  \"Alpha\": 2,\n  \"beta\": {\n    \"c\": [\n      {\n        \"x\": 2,\n        \"y\": 1\n      }\n    ],\n    \"d\": 4\n  },\n  \"zeta\": 1\n}" },
          "Keys are sorted at every level, including x and y inside the array. The array itself keeps its order.",
        ],
      },
      {
        h: "How the order is decided",
        body: [
          {
            list: [
              "**Sorting is by character code,** so capital letters come before lowercase: “Zeta” sorts before “alpha”. Here “Alpha” comes before “beta” only because A comes before b anyway.",
              "**Number-like keys come first, in numeric order:** “2” before “10”. JavaScript always lists integer keys first and in numeric order, so every JSON tool built on JavaScript behaves this way.",
              "**Arrays are not reordered.** [3, 1, 2] stays [3, 1, 2]. To sort arrays of objects by a field, use the JSON Array Sorter.",
              "**Duplicate keys** can't survive parsing: the last one wins. Find them first with the JSON Duplicate Key Detector.",
            ],
          },
        ],
      },
      {
        h: "Sorting keys in code",
        body: [
          { code: "# Python\njson.dumps(data, sort_keys=True, indent=2)\n\n# jq (command line)\njq -S . file.json\n\n// JavaScript (recursive)\nconst sortKeys = v => Array.isArray(v) ? v.map(sortKeys)\n  : v && typeof v === \"object\"\n    ? Object.fromEntries(Object.keys(v).sort().map(k => [k, sortKeys(v[k])]))\n    : v;\n\n// Java (Jackson)\nmapper.configure(SerializationFeature.ORDER_MAP_ENTRIES_BY_KEYS, true);" },
          "To compare two JSON documents after sorting, use JSON Diff. To format without sorting, use the JSON Formatter. To shrink JSON for transport, use the JSON Minifier.",
        ],
      },
    ],
    faq: [
      { q: "How do I sort JSON keys alphabetically?", a: "Paste the JSON here. Every object's keys are sorted alphabetically, at every level of nesting, and the result is pretty-printed. In Python, use json.dumps(data, sort_keys=True); on the command line, use jq -S ." },
      { q: "Does it sort nested objects?", a: "Yes. Sorting is recursive: objects inside objects, and objects inside arrays, all get sorted keys." },
      { q: "Does it change the order of arrays?", a: "No. Array order is meaningful data, so it's kept. Only object keys are sorted. To sort array items by a field, use the JSON Array Sorter." },
      { q: "Why do numeric keys come first?", a: "JavaScript objects always order integer-like keys (\"2\", \"10\") first and numerically, before other keys. Any JavaScript-based tool produces this order, and it doesn't affect what the JSON means." },
      { q: "Is sorting case-sensitive?", a: "Yes. Keys are compared by character code, so uppercase letters sort before lowercase: \"Zeta\" comes before \"alpha\"." },
      { q: "Does key order matter in JSON?", a: "Not to the meaning: the JSON specification treats objects as unordered. It matters for people reading the file and for diffs, which is why sorting helps with version-controlled configs and comparing API responses." },
    ],
  },

  "less-formatter": {
    title: "LESS Formatter & Beautifier (Prettier)",
    description: "Beautify LESS stylesheets with Prettier: consistent indentation, one declaration per line, readable nesting, mixins and variables. Private.",
    intro: [
      "LESS powers many older Bootstrap themes, Ant Design customisations and long-lived codebases. Files that have been edited for years end up with mixed indentation, rules crammed onto single lines, and minified snippets pasted in.",
      "Paste LESS and format it with Prettier, which understands LESS syntax: @variables, mixins with parameters, nesting, the & parent selector, guards, operations and functions such as darken(). Choose 2 spaces, 4 spaces or tabs. Only layout changes; the compiled CSS stays the same.",
    ],
    steps: [
      "Paste LESS, or open a .less file.",
      "Choose the indentation.",
      "Format, then copy the result or download it as .less.",
    ],
    sections: [
      {
        h: "Example (real Prettier output)",
        body: [
          { code: "@primary:#333;.mixin(@a:10px){padding:@a}.nav{.mixin(5px);a{color:darken(@primary,10%);&:hover{color:@primary}}}" },
          "becomes:",
          { code: "@primary: #333;\n.mixin(@a:10px) {\n  padding: @a;\n}\n.nav {\n  .mixin(5px);\n  a {\n    color: darken(@primary, 10%);\n    &:hover {\n      color: @primary;\n    }\n  }\n}" },
          "Variable declarations get a space after the colon, each block opens on its own line, mixin calls stay intact, and the missing semicolons are added.",
        ],
      },
      {
        h: "LESS vs SCSS",
        body: [
          {
            table: {
              columns: ["", "LESS", "SCSS"],
              rows: [
                ["Variables", "@primary", "$primary"],
                ["Mixins", ".mixin(); (any class can be a mixin)", "@mixin / @include"],
                ["Conditionals", "Guards: when (@mode = dark)", "@if / @else"],
                ["Compiles with", "lessc (JavaScript)", "Dart Sass"],
                ["Used by", "Bootstrap 3, Ant Design 4, legacy themes", "Bootstrap 4+, most new projects"],
              ],
            },
          },
          "For SCSS files use the SCSS Formatter, and for plain CSS the CSS Formatter. Once compiled, shrink the CSS with the CSS Minifier.",
        ],
      },
      {
        h: "Formatting LESS in your editor",
        body: [
          "VS Code's Prettier extension formats .less files on save, with the same output as this tool when the options match. Add a .prettierrc to the project to keep the whole team consistent. If a file fails to format, look for syntax Prettier can't parse, such as JavaScript evaluation in backticks (`…`), which is deprecated in LESS, or an unclosed brace. The error message gives the line.",
        ],
      },
    ],
    faq: [
      { q: "How do I format LESS code online?", a: "Paste it into this tool, choose the indentation and format. Prettier's LESS parser runs in your browser and returns cleanly indented code with one declaration per line." },
      { q: "Does it support LESS mixins and variables?", a: "Yes. @variables, parametric mixins, mixin calls, guards, the & selector, operations and built-in functions are understood and kept. Only whitespace and layout change." },
      { q: "Will formatting change my compiled CSS?", a: "No. Prettier only changes indentation, line breaks and spacing (and adds missing final semicolons), so the CSS lessc produces is the same." },
      { q: "What is the difference between LESS and SCSS?", a: "Both add variables, nesting and mixins to CSS. LESS uses @ for variables and any class as a mixin. SCSS uses $ variables and explicit @mixin and @include, and has fuller control flow. Most new projects use SCSS." },
      { q: "How do I format LESS in VS Code?", a: "Install the Prettier extension, set it as the default formatter for LESS, and turn on Format on Save." },
      { q: "Is my code uploaded?", a: "No. Prettier runs locally in your browser, so nothing is sent to a server." },
    ],
  },

  "mime-type-lookup": {
    title: "MIME Type Lookup: Extension ↔ Content-Type",
    description: "Look up the MIME type (Content-Type) for a file extension, or the extension for a MIME type: pdf → application/pdf, webp → image/webp. Searches 85 common types.",
    intro: [
      "A MIME type, or media type, tells browsers, servers and APIs what kind of data a file contains: application/pdf, image/webp, text/csv. You need the right one when setting a Content-Type header, configuring a web server, writing an upload filter, setting an <input accept> attribute, or debugging a download that opens as gibberish.",
      "Type an extension (pdf), a MIME type (application/json), or a word (font, video). The table shows matching rows with the extension, MIME type and a description. It covers 85 common types: documents, images, audio, video, fonts, archives, code and data formats.",
    ],
    steps: [
      "Type an extension (with or without the dot), a MIME type, or a keyword such as video.",
      "Read the matching rows: extension, MIME type, description.",
      "Leave the box empty to browse the whole list.",
    ],
    sections: [
      {
        h: "The most-used MIME types",
        body: [
          {
            table: {
              columns: ["Extension", "MIME type"],
              rows: [
                [".html", "text/html"],
                [".css", "text/css"],
                [".js / .mjs", "text/javascript"],
                [".json", "application/json"],
                [".pdf", "application/pdf"],
                [".csv", "text/csv"],
                [".jpg / .jpeg", "image/jpeg"],
                [".png", "image/png"],
                [".webp", "image/webp"],
                [".avif", "image/avif"],
                [".svg", "image/svg+xml"],
                [".mp4", "video/mp4"],
                [".mp3", "audio/mpeg"],
                [".woff2", "font/woff2"],
                [".zip", "application/zip"],
                [".docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
                [".xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],
                ["(unknown binary)", "application/octet-stream"],
              ],
            },
          },
        ],
      },
      {
        h: "How a MIME type is built",
        body: [
          {
            list: [
              "**type/subtype:** the type is a broad category (text, image, audio, video, font, application), and the subtype names the format.",
              "**vnd.** marks vendor-specific formats, such as Microsoft Office's long names. **x-** marks old unofficial types; many have since gained registered names.",
              "**+suffix** tells you the underlying syntax: image/svg+xml is XML, application/ld+json is JSON.",
              "**Parameters** follow a semicolon: text/html; charset=utf-8. Always send a charset with text types.",
            ],
          },
          "JavaScript's official type is now text/javascript (RFC 9239). Older configs that use application/javascript still work.",
        ],
      },
      {
        h: "Where you set MIME types",
        body: [
          { code: "# nginx (mime.types or a types block)\ntypes { image/avif avif; }\n\n# Apache .htaccess\nAddType image/avif .avif\n\n# HTTP header\nContent-Type: application/json; charset=utf-8\n\n<!-- HTML file input: accept by MIME type or extension -->\n<input type=\"file\" accept=\"image/*,application/pdf\">" },
          "Browsers don't trust MIME types blindly: with X-Content-Type-Options: nosniff they refuse scripts and styles served with the wrong type. A file's extension and its MIME type can both be wrong. To find out what a file really is from its contents, use the File Type Identifier, or look at its first bytes in the Hex Viewer.",
        ],
      },
      {
        h: "MIME types in code",
        body: [
          { code: "# Python\nimport mimetypes; mimetypes.guess_type(\"report.pdf\")   # ('application/pdf', None)\n\n// Node\nimport mime from \"mime\"; mime.getType(\"photo.webp\");    // 'image/webp'\n\n// Dart / Flutter (package:mime)\nlookupMimeType(\"photo.png\");                            // 'image/png'\n\n// Browser: a File already has a guessed type\nfileInput.files[0].type                                 // from the extension" },
        ],
      },
    ],
    faq: [
      { q: "What is a MIME type?", a: "A label that tells software what kind of data a file or response contains, written as type/subtype, such as image/png or application/json. Servers send it in the Content-Type header, and browsers use it to decide how to handle the data." },
      { q: "What is the MIME type for PDF?", a: "application/pdf. For JSON it's application/json, for CSV text/csv, for WebP images image/webp, and for MP4 video video/mp4. Type any extension here to look it up." },
      { q: "What MIME type should I use for unknown files?", a: "application/octet-stream, which means “arbitrary binary data”. Browsers usually offer to download such files rather than display them." },
      { q: "What is the MIME type for .docx and .xlsx?", a: "Word .docx is application/vnd.openxmlformats-officedocument.wordprocessingml.document, and Excel .xlsx is application/vnd.openxmlformats-officedocument.spreadsheetml.sheet. Older .doc and .xls are application/msword and application/vnd.ms-excel." },
      { q: "How do I check a file's real MIME type?", a: "The extension only suggests a type. To check the actual contents, use the File Type Identifier, which reads the file's signature bytes. On Linux and macOS, file --mime-type name does the same." },
      { q: "How do I look up a MIME type in Flutter or Dart?", a: "Add the mime package and call lookupMimeType(\"file.png\"), which returns 'image/png'. It can also sniff the header bytes if you pass them." },
    ],
  },

  "redirect-generator": {
    title: "301 Redirect Generator: htaccess, Nginx & More",
    description: "Turn a list of old → new URLs into 301 or 302 redirect rules for Apache .htaccess, Nginx, Netlify, Cloudflare Pages or Vercel, ready to paste.",
    intro: [
      "Moving a site, renaming pages or cleaning up URLs means redirects: every old address has to send visitors and search engines to its new home with a 301, or you lose traffic and rankings. Writing dozens of rules by hand, in the exact syntax your server wants, is slow and easy to get wrong.",
      "Paste your redirect map, one old and new pair per line, choose your platform and status code, and copy ready-to-use rules. Accepted separators are spaces, commas, -> or =>, and old URLs can be paths or full URLs. Exact-match rules are written for Apache, Nginx, Netlify, Cloudflare Pages or Vercel, with regex special characters escaped where needed.",
    ],
    steps: [
      "Paste one redirect per line: /old-page /new-page, or https://example.com/old.html -> /new.",
      "Choose the format: Apache .htaccess, Nginx, Netlify _redirects, Cloudflare Pages _redirects or Vercel vercel.json.",
      "Choose the status: 301 permanent (usual), 302 temporary, 308 or 307.",
      "Copy the rules into the right file, then test a few old URLs.",
    ],
    sections: [
      {
        h: "Example output (real)",
        body: [
          "Input:",
          { code: "/old-page /new-page\nhttps://example.com/blog/2019/post.html -> /blog/post" },
          {
            table: {
              columns: ["Platform", "Rule"],
              rows: [
                ["Apache .htaccess", "RewriteEngine On\nRewriteRule ^old-page$ /new-page [R=301,L]\nRewriteRule ^blog/2019/post\\.html$ /blog/post [R=301,L]"],
                ["Nginx", "location = /old-page { return 301 /new-page; }\nlocation = /blog/2019/post.html { return 301 /blog/post; }"],
                ["Netlify / Cloudflare Pages", "/old-page  /new-page  301"],
                ["Vercel", "{ \"redirects\": [ { \"source\": \"/old-page\", \"destination\": \"/new-page\", \"permanent\": true } … ] }"],
              ],
            },
          },
          "A full old URL is reduced to its path, since the rule lives on that domain. The dot in post.html is escaped for Apache, because in a regex an unescaped . matches any character.",
        ],
      },
      {
        h: "Which status code?",
        body: [
          {
            table: {
              columns: ["Code", "Meaning", "Use for"],
              rows: [
                ["301", "Moved permanently", "Site moves, renamed pages, merged content. Passes ranking signals to the new URL"],
                ["302", "Found (temporary)", "Short-term moves, A/B tests, seasonal pages"],
                ["308", "Permanent, keeps the method", "APIs and forms where a POST must stay a POST"],
                ["307", "Temporary, keeps the method", "Temporary API moves"],
              ],
            },
          },
          "For SEO, use 301 (or 308) for anything permanent. Browsers cache 301s hard, so test with a 302 if you're unsure, then switch.",
        ],
      },
      {
        h: "Redirect best practices",
        body: [
          {
            list: [
              "**Redirect to the most relevant page,** not everything to the home page. Google treats mass home-page redirects as soft 404s.",
              "**Avoid chains:** A → B → C wastes crawl budget and slows users down. Point A straight at C.",
              "**Keep redirects in place for at least a year,** ideally for good.",
              "**Update internal links and the sitemap** to the new URLs. Redirects are a safety net, not the main path.",
              "**Query strings:** these rules match the path. Apache's RewriteRule never sees ?query, and Nginx's location = /path ignores the query, so /page?id=5 also follows /page's rule.",
              "**Test:** curl -I https://example.com/old-page should show the 301 and a Location header pointing at the new URL.",
            ],
          },
          "To clean tracking junk from URLs before you build the map, use the Tracking Parameter Remover. After a migration, regenerate your robots.txt with the Robots.txt Generator and resubmit your sitemap.",
        ],
      },
      {
        h: "Where each file goes",
        body: [
          {
            list: [
              "**Apache:** .htaccess in the site's root folder, with mod_rewrite enabled (it usually is on shared hosting). Put the rules above WordPress's own block.",
              "**Nginx:** inside the server { } block, then run nginx -t and reload.",
              "**Netlify:** a file named _redirects in the publish directory, such as dist or public.",
              "**Cloudflare Pages:** _redirects in the build output folder (the limit is 2,000 static rules). For other Cloudflare sites, use Bulk Redirects in the dashboard.",
              "**Vercel:** merge the redirects array into vercel.json at the project root. In Next.js, the same objects can go in next.config.js under redirects().",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "How do I create a 301 redirect in .htaccess?", a: "Add RewriteEngine On, then one line per redirect: RewriteRule ^old-page$ /new-page [R=301,L]. This tool writes these lines from your list of old and new URLs, escaping special characters. Save the file as .htaccess in your site root." },
      { q: "How do I redirect a URL in Nginx?", a: "Inside the server block, add location = /old-page { return 301 /new-page; } for each URL, then test with nginx -t and reload. The generator creates these exact-match rules in bulk." },
      { q: "What is the difference between 301 and 302 redirects?", a: "301 means the page has moved permanently: search engines transfer rankings to the new URL and browsers cache the redirect. 302 means temporary: the original URL keeps its place in search. Use 301 for permanent changes." },
      { q: "How do I set up redirects on Netlify or Cloudflare Pages?", a: "Create a file named _redirects in your publish folder, with one rule per line: /old-path /new-path 301. Choose the Netlify or Cloudflare format here and copy the result into that file." },
      { q: "Do redirects hurt SEO?", a: "A single 301 passes ranking signals to the new URL, so a well-planned migration keeps most of its traffic. Problems come from redirect chains, redirecting everything to the home page, or removing redirects too soon." },
      { q: "How many redirects can I add at once?", a: "Paste as many lines as you need; each becomes one rule. For very large maps, thousands of URLs, use server-side maps (Nginx map, Apache RewriteMap) or your platform's bulk redirect feature for better performance." },
    ],
  },
};
