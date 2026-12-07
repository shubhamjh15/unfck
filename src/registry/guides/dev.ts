import type { Guide } from "./types";

export const DEV_GUIDES: Record<string, Guide> = {
  "qr-code-generator": {
    title: "QR Code Generator: Free, No Expiry, No Sign-Up",
    description: "Make a QR code for any link or text and download it as PNG or SVG. Static codes that never expire, with no tracking and no watermark.",
    intro: [
      "Type a link or any text and download a QR code as a high-resolution PNG or a vector SVG for print. Choose the colours, the error correction level and the quiet zone around the code.",
      "These are static QR codes: your content is stored inside the pattern itself. That's the important difference from many “free” generators, which make dynamic codes that point to their own redirect server, then stop working when a trial ends or a subscription lapses. A code made here keeps working as long as the link it contains does, and no one tracks who scans it.",
    ],
    steps: [
      "Type or paste the link or text the code should contain.",
      "Optionally change the colours. Keep a dark code on a light background; inverted codes don't scan on some phones.",
      "Pick an error correction level: Medium for screens and clean prints, High for codes on packaging, outdoors, or with a logo on top.",
      "Download PNG for screens and documents, or SVG for print at any size.",
    ],
    sections: [
      {
        h: "Static vs dynamic QR codes",
        body: [
          {
            table: {
              columns: ["", "Static (this page)", "Dynamic (subscription services)"],
              rows: [
                ["Where the content lives", "Inside the code", "On the provider's server"],
                ["Expires", "Never", "When the plan or trial ends"],
                ["Edit the link later", "No, make a new code", "Yes"],
                ["Scan tracking", "None", "Yes, every scan is logged"],
                ["Cost", "Free", "Usually a monthly fee"],
              ],
            },
          },
          "If you need to change the destination after printing, point the code at a page you control, such as your own website, and change that page instead.",
        ],
      },
      {
        h: "Getting a code that scans every time",
        body: [
          {
            list: [
              "Size: print at least 2 × 2 cm (about 0.8 in). For scanning from a distance, make the code at least a tenth of the scanning distance: 30 cm wide to scan from 3 m.",
              "Contrast: dark on light, with a strong difference. Pastel-on-white and red-on-black often fail.",
              "Quiet zone: keep the empty margin around the code. Cropping it off is the most common reason printed codes fail.",
              "Short content: shorter links make a less dense code that scans faster and from further away.",
              "Test it with two different phones before printing a batch.",
            ],
          },
        ],
      },
      {
        h: "QR codes for specific jobs",
        body: [
          {
            list: [
              "Wi-Fi: use the Wi-Fi QR Code Generator; guests join without typing the password.",
              "A PDF, Google Form or photo: a QR code can't contain a file. Upload the file somewhere public (Google Drive with link sharing, your website) and make a code for its link.",
              "A location: use a Google Maps or Apple Maps share link as the content.",
              "Contact details: the vCard QR Code Generator adds you to the scanner's contacts.",
              "Email, phone and SMS: there are dedicated generators that open a pre-filled message or dial a number.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Do these QR codes expire?", a: "No. The content is encoded in the image, so the code works forever. Only the destination can go away, for example if a website is taken down." },
      { q: "Can I add a logo to the middle?", a: "Not in this tool yet. You can add one in any image editor: generate the code with High error correction, then place a logo covering no more than about 20% of the centre. Test the result with a few phones." },
      { q: "PNG or SVG?", a: "SVG for print: it's vector, so it stays sharp at any size and printers love it. PNG for screens, documents and slides; the default 1024 px is plenty for most uses." },
      { q: "Is it really free for commercial use?", a: "Yes. There's no watermark, no sign-up and no limit, and the codes are yours to use anywhere." },
      { q: "How do I scan a QR code from a photo or screenshot?", a: "Use the QR Code Reader: drop the image and it decodes the code on your device." },
    ],
  },

  "json-formatter": {
    title: "JSON Formatter & Validator: Beautify Online",
    description: "Pretty-print and validate JSON with the exact line and column of any error. Sort keys, choose 2 or 4 spaces or tabs. Free, private, runs locally.",
    intro: [
      "Paste minified or messy JSON to pretty-print it with 2 spaces, 4 spaces or tabs, and optionally sort every key alphabetically. If the JSON is invalid, you get the exact line and column of the problem, so you can find the missing comma or stray quote instead of reading the whole file.",
      "Parsing uses your browser's native JSON parser, the same one JavaScript apps use, so if it's valid here it's valid for your API. Nothing you paste is sent anywhere, which matters when the payload contains tokens, customer data or internal configuration.",
    ],
    steps: [
      "Paste your JSON, or open a .json file.",
      "Choose the indentation, and tick Sort keys A–Z if you want a stable order.",
      "Copy the formatted output or download it as a .json file. If there's an error, follow the line and column shown.",
    ],
    sections: [
      {
        h: "The most common JSON errors",
        body: [
          {
            table: {
              columns: ["Error", "Example", "Fix"],
              rows: [
                ["Trailing comma", "`{\"a\": 1,}`", "Remove the comma after the last item"],
                ["Single quotes", "`{'a': 1}`", "Use double quotes for keys and strings"],
                ["Unquoted key", "`{a: 1}`", "Quote every key: `{\"a\": 1}`"],
                ["Comments", "`// note`", "JSON has no comments; remove them"],
                ["Missing comma", "`{\"a\": 1 \"b\": 2}`", "Add a comma between items"],
                ["Escaped JSON inside a string", "`\"{\\\"a\\\": 1}\"`", "Unescape it first with the String Unescaper"],
              ],
            },
          },
          "This formatter deliberately doesn't accept comments or trailing commas. Accepting them would hide the exact bugs your API or config loader will reject.",
        ],
      },
      {
        h: "Formatting JSON in your editor or terminal",
        body: [
          {
            table: {
              columns: ["Where", "How"],
              rows: [
                ["VS Code", "Format Document: Shift + Alt + F (Windows), Shift + Option + F (Mac), Ctrl + Shift + I (Linux)"],
                ["IntelliJ / WebStorm", "Reformat Code: Ctrl + Alt + L (Windows/Linux), Cmd + Option + L (Mac)"],
                ["Notepad++", "Install the JSON Viewer plugin, then Plugins → JSON Viewer → Format JSON"],
                ["Terminal (Python)", "`python -m json.tool data.json`"],
                ["Terminal (jq)", "`jq . data.json`"],
                ["JavaScript", "`JSON.stringify(JSON.parse(text), null, 2)`"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "Is it safe to paste API responses or tokens here?", a: "Yes. The JSON is parsed in your browser and never sent to a server, unlike many online formatters that process it on their backend." },
      { q: "How do I minify JSON instead?", a: "Use the JSON Minifier, which strips all whitespace to make the smallest valid JSON." },
      { q: "How large a JSON file can it handle?", a: "Files of several megabytes format instantly. Very large files (hundreds of MB) depend on your device's memory." },
      { q: "Why are my numbers changed?", a: "JSON numbers are read as JavaScript numbers, which are exact only up to 9,007,199,254,740,991. Bigger integers, like some database IDs, are silently rounded by JSON.parse in browsers and Node.js; send them as strings in your API." },
      { q: "Can I convert JSON to CSV or YAML?", a: "Yes: JSON to CSV turns an array of objects into a spreadsheet, and JSON to YAML converts the whole document." },
    ],
  },

  "password-generator": {
    title: "Password Generator: Strong, Random & Private",
    description: "Generate strong random passwords from 6 to 64 characters with the character types you choose. Made with your browser's secure random source, never sent.",
    intro: [
      "Choose a length and character types and get strong random passwords, five at a time or up to 500 at once. Every password is guaranteed to include at least one character from each type you tick, which satisfies sites with “must contain a number and a symbol” rules.",
      "Randomness comes from crypto.getRandomValues, the browser's cryptographically secure generator, the same source password managers use. Rejection sampling keeps every character exactly equally likely. The passwords are created on your device and never sent or stored anywhere.",
    ],
    steps: [
      "Set the length. 16 or more is strong for any account.",
      "Tick the character types to include. Turn off symbols only if a site rejects them.",
      "Tick Avoid look-alikes if you'll read the password aloud or type it from paper (it drops I, l, 1, O, 0 and o).",
      "Copy a password straight into your password manager.",
    ],
    sections: [
      {
        h: "How long should a password be?",
        body: [
          {
            table: {
              columns: ["Length", "Character types", "Strength", "Offline cracking time*"],
              rows: [
                ["8", "All four (88 characters)", "51.7 bits", "About 5 hours"],
                ["12", "Letters and digits (62)", "71.5 bits", "About 500 years"],
                ["12", "All four (88)", "77.5 bits", "About 34,000 years"],
                ["16", "All four (88)", "103.4 bits", "Trillions of years"],
                ["20 (default)", "All four (88)", "129.2 bits", "Far beyond any computer"],
              ],
              caption: "*Average time at 100 billion guesses per second, a fast offline attack on a leaked database of weakly hashed passwords. Online login forms are far slower to attack.",
            },
          },
          "The symbol set used here is 26 characters: ! @ # $ % ^ & * ( ) - _ = + [ ] { } ; : , . < > ? /. Length matters more than complexity: each extra character multiplies the work by 88, while switching a 12-character password from letters and digits to all four types only multiplies it by about 65 in total. Two extra characters do more than that.",
        ],
      },
      {
        h: "Using generated passwords well",
        body: [
          {
            list: [
              "Use a different password for every account. Reuse is how one leaked site leads to your email being taken over.",
              "Store them in a password manager (Bitwarden, 1Password, the one built into your browser or phone) rather than a note or spreadsheet.",
              "Turn on two-factor authentication for email, banking and social accounts. A strong password plus 2FA stops almost all account takeovers.",
              "For a password you must remember, such as your password manager's master password, use a passphrase of 7 or 8 random words. It's long, but far easier to type and remember than random characters.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Is it safe to generate passwords on a website?", a: "Here, yes: passwords are created by your browser's secure random generator, on your device, and never sent anywhere. You can disconnect from the internet after the page loads and it still works." },
      { q: "What's a good 12-, 14- or 16-character password?", a: "Any password from this generator at that length with all four character types ticked. 12 characters is the minimum for important accounts; 16 is comfortably strong." },
      { q: "Can I make an easy-to-remember password?", a: "Use the Passphrase Generator: random words joined together, like orbit-cactus-violin-harbor-quilt-ember. Its list has 1,651 words, so each word adds about 10.7 bits: 6 words is about 64 bits (as strong as a random 11-character password of letters and digits) and 8 words is about 86 bits. Use 7 or more for anything important." },
      { q: "How do I check how strong my existing password is?", a: "Use the Password Strength Checker. It analyses the password in your browser and estimates how long it would take to crack." },
      { q: "How do I password protect a PDF?", a: "Use Password Protect PDF: it encrypts the file in your browser with the password you choose." },
    ],
  },

  "base64-encoder": {
    title: "Base64 Encode Online: Text to Base64 (UTF-8)",
    description: "Encode text to Base64 with correct UTF-8 handling, URL-safe mode and MIME line wrapping. Plus how to do it in Python, PowerShell and Linux.",
    intro: [
      "Paste text to encode it as Base64. Text is converted to UTF-8 first, so accented letters, non-Latin scripts and emoji round-trip correctly. That's where plain btoa() in JavaScript throws an error. Turn on URL-safe mode for tokens and URLs, or wrap lines at 76 characters for email (MIME).",
      "Base64 is an encoding, not encryption: anyone can decode it in a second. It exists to move binary or special-character data through systems that only accept plain text, like JSON, HTTP headers, data URLs and environment variables. Encoding happens in your browser, so secrets you encode aren't sent anywhere.",
    ],
    steps: [
      "Paste the text to encode.",
      "Tick URL-safe if the result goes into a URL, a filename or a JWT. It uses - and _ instead of + and /, and drops the = padding.",
      "Copy the Base64 output.",
    ],
    sections: [
      {
        h: "Base64 in code and on the command line",
        body: [
          {
            table: {
              columns: ["Where", "Encode"],
              rows: [
                ["Linux / macOS terminal", "`printf '%s' 'hello' | base64`"],
                ["Encode a file (Linux)", "`base64 -w 0 file.png`"],
                ["PowerShell", "`[Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes('hello'))`"],
                ["Python", "`base64.b64encode('hello'.encode()).decode()`"],
                ["JavaScript (UTF-8 safe)", "`btoa(String.fromCharCode(...new TextEncoder().encode(s)))`"],
                ["HTTP Basic auth header", "`Authorization: Basic` followed by the Base64 of `user:password`"],
              ],
            },
          },
          "Use `printf` rather than `echo` in the terminal: `echo` adds a newline, which changes the output (`aGVsbG8K` instead of `aGVsbG8=`).",
        ],
      },
      {
        h: "Why Base64 output is longer",
        body: [
          "Base64 turns every 3 bytes into 4 characters, so encoded data is about 33% bigger than the original, plus up to two = signs of padding. A 30 KB image becomes about 40 KB as a data URL. That's why inlining images in CSS or HTML only makes sense for very small ones.",
        ],
      },
    ],
    faq: [
      { q: "Is Base64 encryption?", a: "No. It's a reversible encoding with no key. Never use it to hide passwords or secrets; anyone can decode it with the Base64 Decoder." },
      { q: "How do I encode an image or a file to Base64?", a: "For images, use Image to Base64: it gives raw Base64, a ready-made data URL, a CSS background or an <img> tag. For other files such as a PDF, use the terminal commands above (`base64 -w 0 file.pdf` on Linux), and Base64 to Image turns encoded images back into files." },
      { q: "What's the difference between standard and URL-safe Base64?", a: "URL-safe Base64 replaces + with - and / with _, and usually omits the = padding, so the result can sit in a URL or filename without escaping. JWTs use URL-safe Base64." },
      { q: "Why does btoa() fail on my text?", a: "`btoa` only accepts characters in the Latin-1 range. Text with emoji or non-Latin letters must be encoded as UTF-8 bytes first (for example with `TextEncoder`), which this tool does automatically." },
      { q: "How do I decode Base64?", a: "Paste it into the Base64 Decoder. It handles both standard and URL-safe input." },
    ],
  },

  "jwt-decoder": {
    title: "JWT Decoder: Read Token Header, Claims & Expiry",
    description: "Decode a JSON Web Token's header and payload, with exp, iat and nbf as readable dates and time left. The token never leaves your browser.",
    intro: [
      "Paste a JWT to see its header and payload as formatted JSON, with the expiry (exp), issued-at (iat) and not-before (nbf) timestamps converted to readable dates and the time left until it expires.",
      "JWTs are often live credentials: anyone holding an access token can use it until it expires. Pasting one into a website that sends it to a server is a real risk. This decoder splits and decodes the token entirely in your browser, so it never leaves the page.",
    ],
    steps: [
      "Paste the token, with or without the “Bearer ” prefix.",
      "Read the header (algorithm and key ID), the payload claims, and the expiry status.",
      "Remember: decoding doesn't prove the token is genuine. Verify the signature on your server.",
    ],
    sections: [
      {
        h: "Reading a JWT",
        body: [
          "A JWT has three parts separated by dots: header.payload.signature. The first two are Base64URL-encoded JSON that anyone can read; the third is a signature that only the holder of the key can produce.",
          {
            table: {
              columns: ["Claim", "Meaning"],
              rows: [
                ["iss", "Issuer: who created the token, such as your auth server's URL"],
                ["sub", "Subject: usually the user ID"],
                ["aud", "Audience: which API the token is meant for"],
                ["exp", "Expiry time, in seconds since 1 January 1970 (UTC)"],
                ["iat", "When the token was issued"],
                ["nbf", "Not before: the token isn't valid until this time"],
                ["scope / scp / roles", "What the token allows (provider-specific)"],
              ],
            },
          },
        ],
      },
      {
        h: "Decoding a JWT in code",
        body: [
          {
            table: {
              columns: ["Language", "Decode the payload (no verification)"],
              rows: [
                ["JavaScript", "`JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')))`"],
                ["Python (PyJWT)", "`jwt.decode(token, options={'verify_signature': False})`"],
                ["Node (jsonwebtoken)", "`jwt.decode(token)`"],
                ["C# (.NET)", "`new JwtSecurityTokenHandler().ReadJwtToken(token).Claims`"],
                ["Java (Auth0 java-jwt)", "`JWT.decode(token).getClaims()`"],
              ],
            },
          },
          "In production, always use the verifying function (`jwt.verify`, or `jwt.decode` with a key) and check `exp`, `aud` and `iss`. A decoded payload proves nothing until the signature is verified.",
        ],
      },
    ],
    faq: [
      { q: "Does this verify the signature?", a: "No. Verifying needs the secret or public key, and the result only means something on your server. This tool is for reading what a token claims while debugging." },
      { q: "Is it safe to paste a production token here?", a: "Nothing is sent anywhere, so the token isn't exposed by this page. Still, treat live tokens like passwords: don't paste them into chats, tickets or other websites." },
      { q: "Why is my token “expired” when the app still works?", a: "The app probably refreshes it silently with a refresh token, or the server allows clock skew. Also check your computer's clock: expiry is compared with your local time." },
      { q: "Can I create a test JWT?", a: "Yes. The JWT Generator signs a JSON payload with an HMAC secret (HS256, HS384 or HS512) for testing." },
      { q: "What does “alg: none” mean?", a: "The token is unsigned. Servers must reject such tokens; accepting them is a well-known security hole." },
      { q: "How do I check the timestamps or signature by hand?", a: "Paste an exp or iat value into the Unix Timestamp Converter to see it as a date in any time zone. To reproduce an HS256 signature for debugging, the HMAC Generator computes HMAC-SHA256 with a secret, and the Base64 Decoder reads any single part of the token." },
    ],
  },

  "case-converter": {
    title: "Case Converter: Upper, Lower, Title & Sentence",
    description: "Change text to UPPERCASE, lowercase, Title Case, Sentence case or tOGGLE cASE instantly. Unicode-aware, free, and your text stays on your device.",
    intro: [
      "Paste text and switch it to UPPERCASE, lowercase, Title Case, Sentence case, Capitalize Each Word or tOGGLE cASE in one click. It's the quickest fix for text typed with Caps Lock on, headlines that need a house style, or names pasted from a spreadsheet in the wrong case.",
      "Conversion uses full Unicode rules, so accented letters (é → É), Greek, Cyrillic and special cases like the German ß (→ SS in uppercase) are handled correctly. Text is converted in your browser and never uploaded.",
    ],
    steps: [
      "Paste or type your text.",
      "Choose the case you want.",
      "Copy the result.",
    ],
    sections: [
      {
        h: "Which case to use",
        body: [
          {
            table: {
              columns: ["Case", "Example", "Used for"],
              rows: [
                ["Sentence case", "The quick brown fox jumps", "Body text, most UI labels, Google's and Apple's style for headings"],
                ["Title Case", "The Quick Brown Fox Jumps", "Book and article titles in AP and Chicago style"],
                ["Capitalize Each Word", "The Quick Brown Fox Jumps Over The Dog", "Names and labels where every word is capitalised"],
                ["UPPERCASE", "THE QUICK BROWN FOX", "Short labels, acronyms, warnings"],
                ["lowercase", "the quick brown fox", "Tags, URLs, usernames"],
              ],
            },
          },
          "Title Case keeps short words like a, an, the, of and in lowercase unless they start the title; Capitalize Each Word doesn't. For programming styles like camelCase, snake_case and kebab-case, use the dedicated converters.",
        ],
      },
      {
        h: "Changing case in Word, Google Docs and Excel",
        body: [
          {
            table: {
              columns: ["Where", "How"],
              rows: [
                ["Microsoft Word", "Select text and press Shift + F3 to cycle lowercase → UPPERCASE → Capitalize Each Word"],
                ["Google Docs", "Format → Text → Capitalization"],
                ["Excel / Google Sheets", "`=UPPER(A1)`, `=LOWER(A1)` or `=PROPER(A1)` in a new column"],
                ["Mac (any app)", "Right-click selected text → Transformations (in apps that support it)"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "How do I fix text I typed with Caps Lock on?", a: "Choose tOGGLE cASE to flip every letter, or Sentence case to rebuild normal capitalisation from scratch." },
      { q: "What's the difference between Title Case and Capitalize Each Word?", a: "Title Case follows headline rules and keeps minor words (a, the, of, in, and) lowercase. Capitalize Each Word capitalises every word without exception." },
      { q: "Does Sentence case keep proper nouns capitalised?", a: "No tool can know every name. Sentence case capitalises the first letter of each sentence and lowercases the rest, so re-capitalise names like London or iPhone afterwards." },
      { q: "Does it work with other languages?", a: "Yes, for any script with upper and lower case. Turkish dotted and dotless i follow your browser's language settings, so results can differ slightly from Turkish rules." },
      { q: "How do I convert to camelCase or snake_case?", a: "Use the camelCase Converter or snake_case Converter, which also split words correctly from any starting style." },
    ],
  },
};
