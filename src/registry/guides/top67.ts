import type { Guide } from "./types";

/** Batch 67 (line-number, entity, SCSS and leap outputs are real). */
export const TOP_GUIDES_67: Record<string, Guide> = {
  "nanoid-generator": {
    title: "Nano ID Generator: Short URL-Safe IDs",
    description: "Generate Nano IDs: short, URL-safe, cryptographically random IDs. Set the length (21 by default) and your own alphabet, and see the entropy in bits.",
    intro: [
      "Nano ID is a popular format for unique IDs: shorter than a UUID (21 characters instead of 36), safe to put in URLs without escaping, and generated from a cryptographically secure random source. Developers use it for database keys, short links, file names, session and invite tokens, and React keys.",
      "Choose a length and how many IDs you want, and optionally your own alphabet. Each ID is built from the browser's crypto random generator. The entropy readout tells you how hard the IDs are to guess or collide.",
    ],
    steps: [
      "Set Length. 21 is the Nano ID standard, giving about 126 bits of randomness.",
      "Leave Alphabet blank for the standard URL-safe set (A–Z, a–z, 0–9, _ and -), or type your own.",
      "Set How many, then generate.",
      "Copy the IDs, one per line. The stats show the entropy in bits.",
    ],
    sections: [
      {
        h: "Nano ID vs UUID",
        body: [
          {
            table: {
              columns: ["", "Nano ID (default)", "UUID v4"],
              rows: [
                ["Example", "V1StGXR8_Z5jdHi6B-myT", "550e8400-e29b-41d4-a716-446655440000"],
                ["Length", "21 characters", "36 characters"],
                ["Alphabet", "64 URL-safe characters", "Hex digits plus dashes"],
                ["Random bits", "~126", "122"],
                ["URL-safe", "Yes", "Yes"],
                ["Sortable by time", "No", "No (v7 is)"],
                ["Native database type", "No, store as text", "Yes in PostgreSQL and others"],
              ],
            },
          },
          "Collision resistance is about the same as UUID v4, in two-thirds of the characters. Use a UUID when a database or API expects that format, or when you want time-ordered IDs (UUID v7). Use Nano ID when you want short IDs in URLs and file names. Make UUIDs with the UUID Generator.",
        ],
      },
      {
        h: "Custom alphabet and length: how safe is it?",
        body: [
          "Entropy = length × log₂(alphabet size). More bits means more IDs before a collision becomes likely. With b bits there's roughly a 1% chance of at least one collision after about 2^(b/2) × 0.14 IDs.",
          {
            table: {
              columns: ["Setup", "Entropy", "Rough safe volume"],
              rows: [
                ["Default: 21 chars, 64-char alphabet", "126 bits", "Effectively unlimited, like UUID"],
                ["12 chars, default alphabet", "72 bits", "Billions of IDs"],
                ["8 chars, default alphabet", "48 bits", "~2 million IDs before a ~1% collision chance"],
                ["10 digits only (0–9)", "33 bits", "~10,000 IDs before a ~1% chance. Too short for keys"],
                ["8 chars, 32 unambiguous letters and digits", "40 bits", "~150,000 IDs. Fine for human-typed codes, with a uniqueness check"],
              ],
            },
          },
          "For codes people type, such as invites or vouchers, a custom alphabet without look-alikes helps: leave out 0/O, 1/l/I. For example: 23456789ABCDEFGHJKLMNPQRSTUVWXYZ. Make them longer to make up for the smaller alphabet, and check against existing codes before you issue them.",
        ],
      },
      {
        h: "Using Nano ID in code",
        body: [
          { code: "// npm install nanoid\nimport { nanoid, customAlphabet } from \"nanoid\";\nnanoid();                      // \"V1StGXR8_Z5jdHi6B-myT\"\nnanoid(10);                    // shorter\nconst code = customAlphabet(\"23456789ABCDEFGHJKLMNPQRSTUVWXYZ\", 8);\ncode();                        // \"7K3QW9ZP\"\n\n# Python: pip install nanoid\nfrom nanoid import generate\ngenerate()                     # 21 chars\ngenerate(\"0123456789abcdef\", 12)" },
          "The default alphabet here is the same one the nanoid library uses, so IDs made here look like the ones your code makes. For random strings with other character sets, such as hex or Base64URL, use the Random String Generator. For passwords, use the Password Generator.",
        ],
      },
    ],
    faq: [
      { q: "What is a Nano ID?", a: "A short, random, URL-safe unique ID, 21 characters by default, made from A–Z, a–z, 0–9, _ and -. It's generated with a cryptographically secure random source and is about as collision-resistant as a UUID v4, while being 15 characters shorter." },
      { q: "Is Nano ID better than UUID?", a: "It's shorter and URL-friendly, with about the same uniqueness. UUIDs win when a database has a native UUID type, when a system expects the UUID format, or when you need time-ordered IDs (v7). Choose based on where the ID will be used." },
      { q: "How long should a Nano ID be?", a: "21 characters (about 126 bits) is safe for any scale. Shorter IDs are fine for smaller volumes: 12 characters still gives 72 bits, enough for billions of IDs. Very short IDs need a uniqueness check when you create them." },
      { q: "Can I use my own alphabet?", a: "Yes. Type the characters in the Alphabet box: digits only, lowercase only, or an alphabet without look-alike characters for codes people type. The entropy shown updates, so you can choose a length that keeps collisions unlikely." },
      { q: "Are the IDs truly random?", a: "They come from the browser's crypto.getRandomValues, a cryptographically secure generator, not Math.random. Nothing is sent to a server and nothing is stored, so the IDs exist only on your screen until you copy them." },
      { q: "Is Nano ID safe to use in URLs?", a: "Yes. The default alphabet uses only characters that need no escaping in URLs or file names: letters, digits, underscore and hyphen. If you set a custom alphabet, keep to those characters to stay URL-safe." },
    ],
  },

  "twitter-card-generator": {
    title: "X / Twitter Card Generator (Meta Tags)",
    description: "Generate twitter:card meta tags so your links show a large image preview on X (Twitter): title, description, image and @handle, escaped and ready to paste.",
    intro: [
      "When a link is posted on X (formerly Twitter), X reads twitter: meta tags in the page's <head> to build the card. With the right tags you get a large, clickable image with your title. Without them, X falls back to your Open Graph tags, or shows a plain link.",
      "Enter the title, description, image URL and your @handle, and copy the tags. If you provide an image you get the summary_large_image card, the big-picture layout. Without one you get the compact summary card. Quotes and ampersands are escaped, and you'll be warned if the title or description is too long or too short.",
    ],
    steps: [
      "Enter the title, ideally under about 70 characters.",
      "Write a description of 1–2 sentences.",
      "Paste an absolute image URL (https://…), ideally 1200 × 628 px or a 2:1 image.",
      "Add your @handle (the @ is optional), then copy the tags into the page's <head>.",
    ],
    sections: [
      {
        h: "What you get",
        body: [
          { code: "<meta name=\"twitter:card\" content=\"summary_large_image\">\n<meta name=\"twitter:title\" content=\"My page\">\n<meta name=\"twitter:description\" content=\"…\">\n<meta name=\"twitter:image\" content=\"https://example.com/card.jpg\">\n<meta name=\"twitter:site\" content=\"@yourhandle\">" },
          {
            table: {
              columns: ["Tag", "Purpose"],
              rows: [
                ["twitter:card", "The layout: summary_large_image (big image) or summary (small square thumbnail)"],
                ["twitter:title", "The headline on the card"],
                ["twitter:description", "Supporting text. X currently shows little or none of it on many layouts, but other apps that read these tags do"],
                ["twitter:image", "The preview image, as an absolute URL"],
                ["twitter:site", "The @account the content belongs to"],
              ],
            },
          },
        ],
      },
      {
        h: "Image guidelines",
        body: [
          {
            list: [
              "**Large card:** a 2:1 ratio. 1200 × 628 or 1200 × 600 px works well, and the usual Open Graph 1200 × 630 is close enough. The minimum is 300 × 157.",
              "**Summary card:** square, at least 144 × 144.",
              "**Format and size:** JPG, PNG, WebP or GIF (first frame only), under 5 MB.",
              "**Publicly reachable:** no login, and not blocked for X's crawler in robots.txt.",
              "**Keep text central:** X may crop the edges in some views.",
            ],
          },
          "To make an image at exactly these sizes, use the Open Graph Image Resizer, which has an “X large card (2:1)” preset.",
        ],
      },
      {
        h: "Do I need twitter: tags if I have Open Graph?",
        body: [
          "Not strictly. X falls back to og:title, og:description and og:image when twitter: tags are missing. The one tag worth adding anyway is twitter:card = summary_large_image. Without it, X may show the smaller summary layout even when an og:image exists. A common minimal setup is your full Open Graph tags plus twitter:card, plus twitter:site if you want the handle attached.",
          "Make the Open Graph set with the Open Graph Tag Generator, or generate title, description, canonical, OG and X tags in one go with the Meta Tag Generator.",
        ],
      },
      {
        h: "Testing your card",
        body: [
          "X retired its standalone Card Validator preview. The simplest test now is to paste the URL into the post composer: the card preview appears before you post. X caches cards for a while, so after you change tags, add a harmless query string (?v=2) to see the new version. Also view your page source (Ctrl+U) and confirm the tags are in the HTML the server sends, not added later by JavaScript.",
        ],
      },
    ],
    faq: [
      { q: "How do I get a Twitter (X) card for my website?", a: "Add twitter:card, twitter:title, twitter:description and twitter:image meta tags to the page's <head>. This generator writes them for you. Use summary_large_image for the big image layout, and make sure the image URL is absolute and public." },
      { q: "What size should a Twitter card image be?", a: "For summary_large_image, use a 2:1 image such as 1200 × 628 or 1200 × 600 px, under 5 MB. For the summary card, use a square image of at least 144 × 144 px." },
      { q: "Why is my X card not showing an image?", a: "Common causes: the image URL is relative or http, the image is blocked by robots.txt or needs a login, it's too big or the wrong ratio, the tags are added by JavaScript, or X has cached an old version. Fix the tags, then test with a fresh query string such as ?v=2." },
      { q: "What is the difference between summary and summary_large_image?", a: "summary shows a small square thumbnail next to the title. summary_large_image shows a big, full-width image above the title. The large card gets far more attention in the feed, so use it whenever you have a good image." },
      { q: "Does X use Open Graph tags?", a: "Yes, as a fallback. If twitter:title, description or image are missing, X uses og:title, og:description and og:image. Adding twitter:card is still recommended to choose the layout." },
      { q: "Where do I put the twitter meta tags?", a: "Inside the <head> of each page, with values specific to that page. On WordPress, SEO plugins like Yoast add them automatically. In Next.js, use the metadata API's twitter field. On site builders, use the page's social sharing settings." },
    ],
  },

  "remove-line-numbers": {
    title: "Remove Line Numbers from Text or Code",
    description: "Strip leading line numbers like “1.”, “2)” or “03:” from every line of copied code, transcripts or lists. Live and private, with Word and Notepad++ tips.",
    intro: [
      "Copy code from a PDF, an online tutorial, a book or a forum post, and the line numbers often come with it: “1. import os”, “2. def main():”. The same happens with numbered transcripts, legal drafts and lists. Deleting them line by line is tedious.",
      "Paste the text and the leading number is stripped from every line as you type, along with the punctuation after it (. ) : ] - or –) and one following space or tab. Indentation after that is kept, so pasted code keeps its shape.",
    ],
    steps: [
      "Paste the numbered text.",
      "The numbers disappear from the start of each line.",
      "Copy the clean text. Lines that don't start with a number are left as they are.",
    ],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          {
            table: {
              columns: ["Input line", "Output"],
              rows: [
                ["1. First", "First"],
                ["2) Second", "Second"],
                ["  03: Third", "Third"],
                ["1⇥Tabbed (a tab after the number)", "Tabbed"],
                ["10 - Tenth", "- Tenth"],
                ["[4] Fourth", "[4] Fourth (unchanged)"],
                ["2026 was a good year", "was a good year ⚠"],
              ],
            },
          },
          "Two things to watch. First, a number followed by a space and then a separator, like “10 - Tenth”, loses only the number; the dash stays. Second, a line that genuinely starts with a number, like a year, a quantity or a price, loses it too. If your text mixes numbered lines with lines that naturally start with digits, check the result, or remove numbers only from the lines that need it.",
        ],
      },
      {
        h: "Removing line numbers in Word, Google Docs and PDFs",
        body: [
          {
            table: {
              columns: ["Where", "How"],
              rows: [
                ["Word: line numbering (Layout feature)", "Layout → Line Numbers → None. To remove it from one part only, select it and choose “Suppress for Current Paragraph”, or use section breaks"],
                ["Word: numbered list", "Select the list → Home → Numbering button to turn it off"],
                ["Word on a Mac", "Layout → Line Numbers → None, or Format → Document → Layout → Line Numbers"],
                ["Google Docs", "Tools → Line numbers → untick “Show line numbers”"],
                ["Text copied from a PDF", "The numbers are part of the text: paste it here to strip them"],
                ["Excel", "Hide the row headers with View → untick Headings. Numbers inside cells: =REGEXREPLACE(A1,\"^\\d+[.):]?\\s?\",\"\") in Excel 365, or use this tool"],
              ],
            },
          },
          "Word's and Google Docs' line numbers are display features: they never appear in copied text. Numbers you can select and copy are real text, and this tool removes them.",
        ],
      },
      {
        h: "In Notepad++, VS Code and the command line",
        body: [
          "In Notepad++ or VS Code, open Find & Replace, turn on regular expressions, and replace this pattern with nothing:",
          { code: "^\\s*\\d+[.):\\]\\-–]?\\s?" },
          "That's the same pattern this tool uses. On the command line, sed does the same job:",
          { code: "sed -E 's/^[[:space:]]*[0-9]+[.):]?[[:space:]]?//' file.txt" },
          "To add numbers instead, with your own start and separator, use Add Line Numbers. To strip only leftover indentation afterwards, use Remove Leading Spaces.",
        ],
      },
    ],
    faq: [
      { q: "How do I remove line numbers from text?", a: "Paste the text into this tool. It removes the number at the start of each line, with the punctuation after it, such as 1. or 2) or 03:, and one space or tab. Indentation after the number is kept." },
      { q: "How do I remove line numbers in Word?", a: "If Word added them with its line-numbering feature, go to Layout → Line Numbers → None. If they're a numbered list, select the list and click the Numbering button to turn it off. If they're typed text, paste the text here to strip them." },
      { q: "How do I remove line numbers when copying code?", a: "Paste the copied code here. Numbers like “12.” or “12 ” at the start of each line are removed, and the code's own indentation is kept. Many code sites also have a “copy” button that leaves the numbers out." },
      { q: "How do I remove line numbers in Notepad++?", a: "Press Ctrl+H, choose Search Mode: Regular expression, enter ^\\s*\\d+[.):]?\\s? in Find what, leave Replace with empty, and click Replace All." },
      { q: "How do I remove line numbers in Google Docs?", a: "Go to Tools → Line numbers and untick “Show line numbers”. You can also suppress them for selected paragraphs in the same panel." },
      { q: "Will it remove numbers that are part of my text?", a: "If a line starts with a number, yes, for example “2026 was…” or “3 apples”. The tool can't tell a line number from a number that belongs to the text. Check lines like these after removing numbers." },
    ],
  },

  "html-entity-encoder": {
    title: "HTML Entity Encoder: Escape HTML Online",
    description: "Escape <, >, &, \" and ' as HTML entities, and optionally every non-ASCII character as named, decimal or hex entities. Safe text for HTML, XML and attributes.",
    intro: [
      "To show text like <div> or “5 > 3 & 2 < 4” on a web page, the special characters have to be escaped, or the browser treats them as markup. The same applies to putting user input into HTML (the key defence against XSS), writing code samples in a blog, or embedding text in XML and attributes.",
      "Paste text and get it escaped as you type. The basic mode escapes the five HTML-special characters. The other modes also turn every non-ASCII character (accents, curly quotes, dashes, emoji) into entities: named ones like &eacute; where they exist, or numeric &#233; or hex &#xE9; codes.",
    ],
    steps: [
      "Paste the text or code to escape.",
      "Choose Escape: Only HTML-special characters (the usual choice), or Also non-ASCII as named, decimal or hex entities.",
      "Copy the result into your HTML, XML or template.",
    ],
    sections: [
      {
        h: "The four modes (real output)",
        body: [
          "Input: <a href=\"x\">Café & “quotes” — 5 > 3 😀</a>",
          {
            table: {
              columns: ["Mode", "Output"],
              rows: [
                ["Basic", "&lt;a href=&quot;x&quot;&gt;Café &amp; “quotes” — 5 &gt; 3 😀&lt;/a&gt;"],
                ["Named", "&lt;a href=&quot;x&quot;&gt;Caf&eacute; &amp; &ldquo;quotes&rdquo; &mdash; 5 &gt; 3 &#128512;&lt;/a&gt;"],
                ["Decimal", "… Caf&#233; &amp; &#8220;quotes&#8221; &#8212; 5 &gt; 3 &#128512; …"],
                ["Hex", "… Caf&#xE9; &amp; &#x201C;quotes&#x201D; &#x2014; 5 &gt; 3 &#x1F600; …"],
              ],
            },
          },
          "Named mode uses a named entity where HTML has one (&eacute;, &ldquo;, &mdash;) and falls back to a decimal code for characters without one, such as the emoji.",
        ],
      },
      {
        h: "Which characters must be escaped",
        body: [
          {
            table: {
              columns: ["Character", "Entity", "Why"],
              rows: [
                ["&", "&amp;", "Starts every entity, so a bare & can be misread"],
                ["<", "&lt;", "Starts a tag"],
                [">", "&gt;", "Ends a tag; escaped for symmetry and safety"],
                ["\"", "&quot;", "Ends a double-quoted attribute value"],
                ["'", "&#39;", "Ends a single-quoted attribute value"],
              ],
            },
          },
          "Escaping these five is enough for text and quoted attributes in any UTF-8 page, so basic mode is the right choice almost all the time. Encode non-ASCII characters only when the destination can't handle UTF-8: old email systems, some legacy CMS fields, or files with an unknown encoding.",
        ],
      },
      {
        h: "HTML escaping and XSS",
        body: [
          "If a site inserts user input into a page without escaping it, an attacker can inject <script> tags. That's cross-site scripting (XSS). Escaping the five characters before inserting text into HTML neutralises it. A few rules:",
          {
            list: [
              "**Escape at output time,** in the template, not when storing data.",
              "**Use your framework's escaping:** React, Vue, Angular, Django, Jinja and Rails templates escape by default. Don't bypass it with dangerouslySetInnerHTML, v-html or |safe on untrusted data.",
              "**HTML escaping isn't enough everywhere.** Inside <script> blocks, in URLs (href=\"javascript:…\") and in CSS, use context-specific encoding: JSON for scripts, URL encoding with a scheme whitelist for links.",
            ],
          },
          { code: "// JavaScript\nconst esc = s => s.replace(/&/g, \"&amp;\").replace(/</g, \"&lt;\").replace(/>/g, \"&gt;\")\n                  .replace(/\"/g, \"&quot;\").replace(/'/g, \"&#39;\");\n\n// PHP\nhtmlspecialchars($s, ENT_QUOTES, 'UTF-8');\n\n# Python\nimport html; html.escape(s)          # quote=True by default" },
          "To reverse it, use the HTML Entity Decoder. To remove tags rather than escape them, use Strip HTML Tags. For %20-style escaping in URLs, use the URL Encoder.",
        ],
      },
    ],
    faq: [
      { q: "How do I encode HTML entities?", a: "Paste the text into this tool. In basic mode, & becomes &amp;, < becomes &lt;, > becomes &gt;, \" becomes &quot; and ' becomes &#39;. Other modes also convert accents, symbols and emoji to named or numeric entities." },
      { q: "Which characters need to be escaped in HTML?", a: "Five: & < > \" and '. In text content, & and < are the essential ones. Inside attribute values, also escape the quote character that wraps the value. Everything else can be written directly in a UTF-8 page." },
      { q: "What's the difference between &#233; and &eacute;?", a: "Nothing in the result: both display é. &eacute; is a named entity that's easier to read, &#233; is the decimal code point, and &#xE9; is the hex code point. Numeric forms work for every Unicode character; named entities exist only for some." },
      { q: "How do I HTML-encode in JavaScript?", a: "There's no built-in function. Chain replaces for & < > \" ' (in that order, & first), or set element.textContent = text and let the browser escape it. Avoid innerHTML with untrusted text." },
      { q: "How do I encode HTML entities in PHP?", a: "Use htmlspecialchars($s, ENT_QUOTES, 'UTF-8') for the five special characters. htmlentities() also converts every character that has a named entity. To reverse them, use html_entity_decode() or htmlspecialchars_decode()." },
      { q: "Does HTML escaping prevent XSS?", a: "It prevents XSS when you're inserting text into HTML content or quoted attributes. Inside scripts, URLs or CSS you need encoding for that context, and modern template engines that escape by default are the safest approach." },
    ],
  },

  "scss-formatter": {
    title: "SCSS Formatter & Beautifier (Prettier)",
    description: "Beautify SCSS with Prettier: consistent indentation, one declaration per line, tidy nested blocks. Variables, mixins and nesting are kept. In-browser.",
    intro: [
      "SCSS gets messy fast: minified snippets, inconsistent indentation, rules crammed onto one line, and nesting that's hard to follow. Clean formatting makes the structure visible: which selectors nest inside which, where mixins apply, and what each variable is.",
      "Paste SCSS and format it with Prettier, the formatter most front-end teams use. Choose 2 spaces, 4 spaces or tabs. Nesting, the & parent selector, variables, mixins, @include, @use and functions are all understood and kept as they are. Only the layout changes.",
    ],
    steps: [
      "Paste SCSS, or open a .scss file.",
      "Choose the indent: 2 spaces, 4 spaces or tabs.",
      "Format.",
      "Copy the result or download it as .scss.",
    ],
    sections: [
      {
        h: "Example (real Prettier output)",
        body: [
          "Input, all on one line:",
          { code: "$primary:#333;.nav{ul{margin:0;padding:0;li{display:inline-block;&:hover{color:darken($primary,10%)}}}@include respond(md){display:none}}" },
          "Output:",
          { code: "$primary: #333;\n.nav {\n  ul {\n    margin: 0;\n    padding: 0;\n    li {\n      display: inline-block;\n      &:hover {\n        color: darken($primary, 10%);\n      }\n    }\n  }\n  @include respond(md) {\n    display: none;\n  }\n}" },
          "Each nesting level is indented, every declaration has its own line with a space after the colon, missing semicolons are added, and function arguments are spaced.",
        ],
      },
      {
        h: "What Prettier changes and keeps",
        body: [
          {
            table: {
              columns: ["Changes", "Keeps"],
              rows: [
                ["Indentation and line breaks", "Your selectors, properties and values"],
                ["Spacing around : , { and operators", "Nesting structure and & references"],
                ["Missing final semicolons added", "Variables, maps, mixins and functions"],
                ["Quotes made consistent (double)", "Comments, both // and /* */"],
                ["Lowercase hex colours", "Rule order (it never re-sorts declarations)"],
              ],
            },
          },
          "Formatting never changes how the compiled CSS behaves. If the SCSS has a syntax error, such as an unclosed brace, you get an error with the line number instead of output.",
        ],
      },
      {
        h: "SCSS vs Sass vs CSS",
        body: [
          {
            list: [
              "**SCSS** (.scss): CSS syntax with braces and semicolons, plus variables, nesting, mixins and functions. Any valid CSS is valid SCSS. This tool formats SCSS.",
              "**Sass, indented syntax** (.sass): no braces or semicolons; indentation defines nesting. Prettier doesn't format .sass files.",
              "**CSS:** for plain stylesheets use the CSS Formatter, and for LESS the LESS Formatter.",
            ],
          },
          "To turn CSS into SCSS, rename the file: every CSS file is already valid SCSS. Then refactor by hand, nesting related selectors and pulling repeated colours into $variables. No automatic converter does that well.",
        ],
      },
      {
        h: "Formatting SCSS in your editor",
        body: [
          "In VS Code, install the Prettier extension, set it as the default formatter, and turn on “Format on Save”. Add a .prettierrc to the project so everyone formats the same way. Biome (a faster alternative to Prettier) formats CSS but doesn't yet fully support SCSS. Stylelint with stylelint-config-standard-scss handles linting: catching mistakes and enforcing conventions. Once the stylesheet is compiled to CSS, shrink it for production with the CSS Minifier.",
        ],
      },
    ],
    faq: [
      { q: "How do I format SCSS online?", a: "Paste the SCSS into this tool, choose the indentation and format. It runs Prettier's SCSS parser in your browser and returns cleanly indented code with one declaration per line." },
      { q: "Does it support nesting, mixins and variables?", a: "Yes. Nesting, the & parent selector, $variables, maps, @mixin, @include, @use, @forward, @extend and functions are all understood and kept exactly. Only whitespace and punctuation layout change." },
      { q: "Can it format .sass (indented syntax) files?", a: "No. Prettier supports SCSS but not the older indented Sass syntax. Convert .sass to .scss with the sass-convert tool or by hand first, or use an editor extension made for indented Sass." },
      { q: "How do I format SCSS in VS Code?", a: "Install the Prettier extension, set it as the default formatter for SCSS, and turn on Format on Save. Prettier then formats .scss files the same way this tool does." },
      { q: "How do I convert CSS to SCSS?", a: "Rename .css to .scss: all CSS is valid SCSS, so it works straight away. Improve it afterwards by nesting selectors, extracting repeated values into $variables and creating mixins for repeated groups of declarations." },
      { q: "Is my code uploaded?", a: "No. Prettier runs locally in your browser, so private stylesheets never leave your machine." },
    ],
  },

  "leap-year-checker": {
    title: "Leap Year Checker: Is It a Leap Year?",
    description: "Check if any year is a leap year, with the rule that decides it (divisible by 4, except centuries not divisible by 400) and the previous and next leap years.",
    intro: [
      "A leap year has 366 days, with 29 February as the extra day, to keep the calendar in step with the Earth's orbit, which takes about 365.2422 days. The rule is simple, except for century years, which catch people out: 2000 was a leap year, but 1900 wasn't and 2100 won't be.",
      "Enter a year and see straight away whether it's a leap year, which part of the rule applies, the previous leap year and the next five.",
    ],
    steps: [
      "Enter a year, such as 2028.",
      "Read the answer: leap year (366 days) or not (365 days).",
      "See why (which part of the rule applies), the previous leap year, and the next five.",
    ],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          {
            table: {
              columns: ["Year", "Leap year?", "Why", "Previous", "Next"],
              rows: [
                ["2024", "Yes", "Divisible by 4, not by 100", "2020", "2028, 2032, 2036 …"],
                ["2026", "No", "Not divisible by 4", "2024", "2028, 2032, 2036 …"],
                ["2000", "Yes", "Divisible by 400", "1996", "2004, 2008, 2012 …"],
                ["1900", "No", "Divisible by 100 but not 400", "1896", "1904, 1908, 1912 …"],
                ["2100", "No", "Divisible by 100 but not 400", "2096", "2104, 2108, 2112 …"],
              ],
            },
          },
          "Note that 2100 isn't a leap year, so the gap from 2096 to 2104 is eight years.",
        ],
      },
      {
        h: "The leap year rule",
        body: [
          { code: "A year is a leap year if:\n  it is divisible by 4,\n  EXCEPT if it is divisible by 100,\n  UNLESS it is also divisible by 400." },
          {
            list: [
              "**Why every 4 years?** A year is about 365.25 days, so adding a day every 4 years makes up the quarter day.",
              "**Why skip centuries?** The real year is 365.2422 days, slightly less than 365.25. Skipping 3 leap days every 400 years (1700, 1800, 1900, but not 2000) makes up that difference.",
              "**The result:** the Gregorian calendar averages 365.2425 days a year. That drifts by only about one day every 3,000+ years.",
            ],
          },
          "The rule is the Gregorian one, introduced in 1582 and adopted by Britain and its colonies in 1752. Earlier dates in the Julian calendar used the simple every-4-years rule, so 1500 was a leap year there.",
        ],
      },
      {
        h: "Leap year code (Python, C, Java, JavaScript)",
        body: [
          { code: "# Python\ndef is_leap(y): return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)\n# or simply: import calendar; calendar.isleap(2024)\n\n/* C / Java / JavaScript */\nbool isLeap(int y) { return (y % 4 == 0 && y % 100 != 0) || y % 400 == 0; }" },
          "The classic beginner bug is checking only y % 4 == 0, which wrongly makes 1900 and 2100 leap years. The order of checks doesn't matter as long as all three conditions are there. A flowchart version: divisible by 4? No → not leap. Yes → divisible by 100? No → leap. Yes → divisible by 400? Yes → leap, No → not leap.",
        ],
      },
      {
        h: "Leap day facts",
        body: [
          {
            list: [
              "**Leap day birthdays:** people born on 29 February (“leaplings”) usually celebrate on 28 February or 1 March in other years. Legal rules vary by country: some treat 1 March as the birthday in non-leap years, others 28 February.",
              "**Odds:** about 1 in 1,461 people is born on a leap day.",
              "**Leap seconds** are a separate thing: occasional extra seconds that kept clocks in line with the Earth's slightly irregular rotation. They're due to be phased out by 2035.",
            ],
          },
          "To find which weekday a date falls on, use the Day of the Week Calculator. To work out exact ages across leap years, use the Age Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How do you know if a year is a leap year?", a: "It's a leap year if it's divisible by 4, except century years (divisible by 100), which are leap years only if they're also divisible by 400. So 2024 and 2000 are leap years, while 2026, 1900 and 2100 are not." },
      { q: "Is 2026 a leap year?", a: "No. 2026 isn't divisible by 4, so it has 365 days. The previous leap year was 2024 and the next is 2028." },
      { q: "Why was 2000 a leap year but 1900 wasn't?", a: "Both are century years. Century years are leap years only if divisible by 400: 2000 ÷ 400 = 5 exactly, so it was a leap year. 1900 ÷ 400 = 4.75, so it wasn't." },
      { q: "How do I check for a leap year in Python?", a: "Use calendar.isleap(year), or write it out: year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)." },
      { q: "Why do we have leap years?", a: "The Earth takes about 365.2422 days to orbit the Sun. Without leap days the calendar would drift by about a day every four years, and over centuries the seasons would shift against the months. Leap years correct that drift." },
      { q: "When is the next leap year?", a: "After 2024, the next leap years are 2028, 2032, 2036, 2040 and 2044. Enter any year here to see the five that follow it." },
    ],
  },
};
