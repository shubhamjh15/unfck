import type { Guide } from "./types";

/** Batch 45 (examples are real outputs). */
export const TOP_GUIDES_45: Record<string, Guide> = {
  "css-reset-generator": {
    title: "CSS Reset Generator: Modern or Minimal Reset",
    description: "Get a modern CSS reset (full or minimal): border-box sizing, zero margins, responsive media, inherited form fonts and safe text wrapping. Ready to paste.",
    intro: [
      "Choose a modern full reset or a minimal one and copy it to the top of your stylesheet. It removes browser default quirks without wiping out useful styles: border-box sizing everywhere, no default margins, readable line height, images and videos that don't overflow their containers, form controls that inherit your font, and long words that wrap instead of breaking layouts.",
    ],
    steps: ["Choose Modern (full) or Minimal.", "Copy the CSS.", "Paste it at the very top of your main stylesheet."],
    sections: [
      {
        h: "The minimal reset",
        body: [
          { code: "*, *::before, *::after { box-sizing: border-box; }\n* { margin: 0; }\nbody { line-height: 1.5; -webkit-font-smoothing: antialiased; }\nimg, picture, video, canvas, svg { display: block; max-width: 100%; }\ninput, button, textarea, select { font: inherit; }\np, h1, h2, h3, h4, h5, h6 { overflow-wrap: break-word; }" },
          {
            table: {
              columns: ["Rule", "Why"],
              rows: [
                ["box-sizing: border-box", "Width includes padding and border, so layouts add up"],
                ["margin: 0", "Removes uneven default spacing; you add your own"],
                ["img … max-width: 100%", "Images never overflow on phones"],
                ["font: inherit", "Inputs and buttons use your site's font"],
                ["overflow-wrap: break-word", "Long URLs don't break the layout"],
              ],
            },
          },
        ],
      },
      {
        h: "Reset vs normalize",
        body: [
          "A classic reset removes all default styling; normalize.css keeps useful defaults and fixes inconsistencies. Modern resets like these sit in between: they fix the annoyances and leave headings, lists and buttons usable. Start a page with the HTML Boilerplate Generator; then beautify or minify your CSS with the CSS Formatter and CSS Minifier.",
        ],
      },
    ],
    faq: [
      { q: "Do I still need a CSS reset?", a: "Browsers are far more consistent now, but a small reset still saves time and avoids surprises like box-sizing and image overflow." },
      { q: "Where do I put it?", a: "At the very top of your main stylesheet, before your own rules." },
      { q: "Does it work with Tailwind?", a: "Tailwind includes its own reset (Preflight), so you don't need another." },
      { q: "Will it remove list bullets?", a: "Not this reset; bullets and heading sizes keep browser defaults so content still looks right." },
      { q: "Can I edit it?", a: "Yes, it's plain CSS; remove any rule you don't want." },
    ],
  },

  "xor-cipher": {
    title: "XOR Cipher Tool: Encrypt and Decrypt (Demo)",
    description: "XOR text with a repeating key and see the result as hex, then decode it back. A teaching demo of how XOR encryption works, and why it's easy to break.",
    intro: [
      "Type text and a key, and each byte of the text is XORed with the matching byte of the key (repeated as needed); the result is shown as hex. Switch to Decode, paste the hex and use the same key to get the text back. \"hello\" with the key \"key\" becomes 030015070a.",
      "XOR is the building block of real ciphers like stream ciphers and the one-time pad, which is why it's taught. On its own with a short repeating key, it's easy to break, so this is for learning and puzzles, not secrets.",
    ],
    steps: ["Enter the text and a key.", "Encode to get hex.", "To decode, paste the hex, enter the same key and choose Decode."],
    sections: [
      {
        h: "How XOR works",
        body: [
          { code: "h = 0x68 = 01101000\nk = 0x6b = 01101011\nXOR      = 00000011 = 0x03\n\nXOR again with the same key byte and you get h back:\n0x03 XOR 0x6b = 0x68" },
          "XOR outputs 1 where the bits differ. Because (A XOR K) XOR K = A, the same operation encrypts and decrypts.",
        ],
      },
      {
        h: "Why repeating-key XOR is weak",
        body: [
          {
            list: [
              "If an attacker knows or guesses any part of the plaintext, XORing it with the ciphertext reveals the key.",
              "Patterns repeat every key-length bytes, which frequency analysis exploits.",
              "Only a truly random key as long as the message, used once (a one-time pad), is unbreakable.",
            ],
          },
          "For other classic ciphers see the Caesar Cipher and Vigenère Cipher. To view the bytes of any text, Text to Hex.",
        ],
      },
    ],
    faq: [
      { q: "Is XOR encryption secure?", a: "Not with a short repeating key. It's a teaching tool here." },
      { q: "Why is the output in hex?", a: "XORed bytes are often unprintable characters, so hex shows them reliably." },
      { q: "How do I decrypt XOR?", a: "XOR the ciphertext with the same key: choose Decode, paste the hex and enter the key." },
      { q: "What is XOR used for in real cryptography?", a: "Combining a keystream with data in stream ciphers (like ChaCha20) and in block cipher modes." },
      { q: "Is my text uploaded?", a: "No." },
    ],
  },

  "nato-phonetic-alphabet": {
    title: "NATO Phonetic Alphabet Converter: Alfa Bravo",
    description: "Spell any text in the NATO phonetic alphabet (Alfa, Bravo, Charlie…) for phone calls, radio and support tickets. Letters and digits, with the full chart.",
    intro: [
      "Type a name, code, email address or postcode and get it spelled out in the NATO phonetic alphabet, so it can be read aloud clearly over the phone or radio. \"Hi 42\" becomes Hotel India (space) Four Two.",
      "It's the alphabet used by pilots, police, the military and customer support worldwide, designed so each word is easy to tell apart even on a bad line.",
    ],
    steps: ["Type or paste the text.", "Read out the words."],
    sections: [
      {
        h: "NATO phonetic alphabet chart",
        body: [
          {
            table: {
              columns: ["Letter", "Word", "Letter", "Word", "Letter", "Word"],
              rows: [
                ["A", "Alfa", "J", "Juliett", "S", "Sierra"],
                ["B", "Bravo", "K", "Kilo", "T", "Tango"],
                ["C", "Charlie", "L", "Lima", "U", "Uniform"],
                ["D", "Delta", "M", "Mike", "V", "Victor"],
                ["E", "Echo", "N", "November", "W", "Whiskey"],
                ["F", "Foxtrot", "O", "Oscar", "X", "X-ray"],
                ["G", "Golf", "P", "Papa", "Y", "Yankee"],
                ["H", "Hotel", "Q", "Quebec", "Z", "Zulu"],
                ["I", "India", "R", "Romeo", "", ""],
              ],
            },
          },
          "Alfa and Juliett are spelled that way on purpose, so speakers of other languages pronounce them correctly. Digits are said as words (Zero, One, Two…), with 9 often said as \"Niner\" on radio.",
        ],
      },
      {
        h: "Related",
        body: [
          "For dots and dashes instead of words, use the Morse Code Translator. To read out a long code, split it into groups first with the Text Splitter.",
        ],
      },
    ],
    faq: [
      { q: "What is the NATO phonetic alphabet?", a: "The international radiotelephony spelling alphabet (Alfa, Bravo, Charlie…), standardised in the 1950s." },
      { q: "How do I spell my name phonetically?", a: "Type it here; for Sam you'd read Sierra Alfa Mike." },
      { q: "Why Alfa and not Alpha?", a: "Alfa and Juliett avoid mispronunciation by non-English speakers (\"ph\" and a single \"t\" can be misread)." },
      { q: "Does it work for numbers?", a: "Yes, digits are spelled as words." },
      { q: "Is this the same as the police alphabet?", a: "Most police forces use NATO today; some US agencies still use older APCO words like Adam, Boy." },
    ],
  },

  "utf8-decoder": {
    title: "UTF-8 Decoder: Hex Bytes to Text",
    description: "Decode UTF-8 bytes written in hex back to text, rejecting invalid sequences instead of guessing. 48 c3 a9 becomes Hé. For debugging encodings and mojibake.",
    intro: [
      "Paste UTF-8 bytes as hex (with or without spaces, like 48 c3 a9 f0 9f 98 80) and get the text they encode: Hé😀. Invalid byte sequences are rejected with an error rather than silently replaced, so you know when the bytes are broken or aren't UTF-8 at all.",
      "Useful when debugging encoding problems, reading hex dumps, network captures and database blobs.",
    ],
    steps: ["Paste the hex bytes.", "Read the decoded text, or the error if the bytes aren't valid UTF-8.", "To go the other way, use the UTF-8 Encoder."],
    sections: [
      {
        h: "How UTF-8 bytes look",
        body: [
          {
            table: {
              columns: ["Character", "Bytes", "Pattern"],
              rows: [
                ["H (ASCII)", "48", "1 byte: 0xxxxxxx"],
                ["é", "c3 a9", "2 bytes: 110xxxxx 10xxxxxx"],
                ["€", "e2 82 ac", "3 bytes"],
                ["😀", "f0 9f 98 80", "4 bytes"],
              ],
            },
          },
          "If text shows as Ã© instead of é (mojibake), UTF-8 bytes were read as Latin-1. Decoding the original bytes here shows the intended text.",
        ],
      },
      {
        h: "Related",
        body: [
          "Turn text into hex bytes with Text to Hex, inspect each character's code point with the Unicode Inspector, or view a whole file's bytes with the Hex Viewer.",
        ],
      },
    ],
    faq: [
      { q: "How do I decode UTF-8 hex?", a: "Paste the bytes; separators like spaces are fine." },
      { q: "Why do I get an error?", a: "The bytes aren't valid UTF-8: a sequence is cut off, or the data uses another encoding like Latin-1 or UTF-16." },
      { q: "What is mojibake?", a: "Garbled text from decoding bytes with the wrong encoding, such as Ã© for é." },
      { q: "Can it decode percent-encoded URLs?", a: "Use the URL Decoder for %C3%A9-style text." },
      { q: "Is my data uploaded?", a: "No." },
    ],
  },

  "css-formatter": {
    title: "CSS Formatter: Beautify CSS Online",
    description: "Beautify minified or messy CSS with Prettier: one declaration per line, consistent indentation, comments kept. Paste or open a .css file. Runs locally.",
    intro: [
      "Paste CSS (minified, from DevTools, or just messy) and get it formatted by Prettier: one rule and one declaration per line, consistent 2 or 4-space indentation and tidy spacing. Comments are kept, and the CSS is parsed, never run.",
    ],
    steps: ["Paste CSS or open a .css file.", "Choose 2 or 4 spaces.", "Format, then copy or download."],
    sections: [
      {
        h: "Before and after",
        body: [
          { code: ".btn{color:#fff;background:#0b6e4f;padding:8px 16px}.btn:hover{background:#095c42}\n\n→\n.btn {\n  color: #fff;\n  background: #0b6e4f;\n  padding: 8px 16px;\n}\n.btn:hover {\n  background: #095c42;\n}" },
        ],
      },
      {
        h: "Related",
        body: [
          "Shrink it again for production with the CSS Minifier, catch errors with the CSS Syntax Checker, or format SCSS with the SCSS Formatter.",
        ],
      },
    ],
    faq: [
      { q: "Does formatting change how my CSS works?", a: "No, only whitespace and layout change." },
      { q: "Can it format SCSS or Less?", a: "Use the SCSS Formatter or LESS Formatter for those." },
      { q: "Are comments kept?", a: "Yes." },
      { q: "Why did formatting fail?", a: "The CSS has a syntax error, such as a missing brace. The CSS Syntax Checker points to it." },
      { q: "Is my CSS uploaded?", a: "No." },
    ],
  },

  "regex-escape": {
    title: "Regex Escape: Escape Special Characters",
    description: "Escape regex special characters so text matches literally: . * + ? ^ $ { } ( ) | [ ] \\ / -. For JavaScript, Python and other regex flavours. Instant.",
    intro: [
      "Paste text (a file name, a URL, a price or any string) and get it with every regular-expression special character escaped by a backslash, so it matches literally inside a pattern. \"price: $9.99 (USD)\" becomes price: \\$9\\.99 \\(USD\\).",
      "Escaped characters: . * + ? ^ $ { } ( ) | [ ] \\ / and -.",
    ],
    steps: ["Paste the text.", "Copy the escaped version.", "Use it inside your pattern."],
    sections: [
      {
        h: "Why escape?",
        body: [
          "In a regex, . means any character, + means one or more, and parentheses make groups. Searching for \"file.txt\" unescaped would also match \"fileatxt\". Escaped, file\\.txt matches only the real name.",
          { code: "JavaScript (modern): RegExp.escape(str)\nPython: re.escape(str)\nPHP: preg_quote($str, '/')" },
          "Test the result with the Regex Tester. To escape text for JSON or JavaScript strings instead, use the String Escaper.",
        ],
      },
    ],
    faq: [
      { q: "Which characters need escaping in regex?", a: ". * + ? ^ $ { } ( ) | [ ] \\ and, in some contexts, / and -." },
      { q: "Do I need to escape inside a character class?", a: "Fewer characters are special there (] \\ ^ -), but escaping extra ones is harmless." },
      { q: "Is the output safe in any regex flavour?", a: "Backslash escaping works in JavaScript, Python, Java, PCRE and .NET for these characters." },
      { q: "Does it escape spaces?", a: "No, spaces are literal in regex unless you use the x (extended) flag." },
      { q: "Is my text uploaded?", a: "No." },
    ],
  },
};
