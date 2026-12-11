import type { Guide } from "./types";

/** Batch 23. */
export const TOP_GUIDES_23: Record<string, Guide> = {
  "passphrase-generator": {
    title: "Passphrase Generator: Strong, Memorable Passwords",
    description: "Generate random passphrases like orbit-cactus-violin-harbor: 3 to 12 words, any separator, capitals and a number, with secure randomness. Entropy explained.",
    intro: [
      "Choose how many words, the separator, and whether to capitalise and add a number, and get memorable passphrases like orbit-cactus-violin-harbor-quilt-ember. Each word is picked at random from a list of 1,651 common, easy-to-type words using your browser's cryptographically secure random generator.",
      "A passphrase is long rather than complicated, which makes it both stronger and easier to remember and type than a short jumble like Tr0ub4dor&3. Nothing is sent or stored.",
    ],
    steps: ["Set the number of words (6 is a strong default).", "Pick a separator and whether to add capitals or a number.", "Generate and copy one of the passphrases."],
    sections: [
      {
        h: "How strong is it?",
        body: [
          "Each word adds about 10.7 bits of entropy (log₂ 1,651). Strength depends only on the number of words chosen at random, not on how clever it looks:",
          {
            table: {
              columns: ["Words", "Entropy", "Good for"],
              rows: [
                ["4", "about 43 bits", "Low-value accounts with rate-limited logins"],
                ["5", "about 53 bits", "Most online accounts"],
                ["6", "about 64 bits", "Email, banking, a password manager's master password"],
                ["7", "about 75 bits", "Disk encryption, high-value secrets"],
                ["8", "about 86 bits", "Long-term keys"],
              ],
            },
          },
          "Adding capitals or a number adds a few bits and satisfies sites with complexity rules. Check any password's strength with the Password Strength Checker.",
        ],
      },
      {
        h: "Passphrase or random password?",
        body: [
          "Use passphrases for things you type by hand: a password manager's master password, your computer login, Wi-Fi. For everything stored in a password manager, a long random password from the Password Generator is just as easy and slightly denser. Never reuse a passphrase across sites.",
        ],
      },
    ],
    faq: [
      { q: "Is a passphrase more secure than a password?", a: "A random 6-word passphrase (about 64 bits) is stronger than a typical 8-character complex password (about 52 bits) and much easier to remember." },
      { q: "Is this like Diceware or the XKCD method?", a: "Yes, it's the same idea: random words from a list, with a secure random generator instead of dice." },
      { q: "Are the passphrases stored?", a: "No. They're generated in your browser and never sent anywhere." },
      { q: "Can I use spaces as separators?", a: "Yes, type a space in the separator box. Some sites don't allow spaces, so a hyphen is the safest choice." },
      { q: "Should I change words to make it my own?", a: "No. Hand-picked changes are predictable and usually weaker than the random choice." },
    ],
  },

  "text-reverser": {
    title: "Reverse Text Generator: Backwards Text, Words",
    description: "Reverse text instantly: characters (backwards text), word order, or each word in place. Emoji and accents stay intact. Copy and paste anywhere.",
    intro: [
      "Paste text and reverse it three ways: every character (\"hello world\" → \"dlrow olleh\"), the order of words (\"world hello\"), or each word in place (\"olleh dlrow\"). Emoji, flags and accented letters are reversed as whole characters, so they don't break into broken symbols the way a naive reverse does.",
      "Use it for puzzles, mirror-writing games, checking palindromes, string exercises and social posts.",
    ],
    steps: ["Paste or type your text.", "Choose characters, word order or each word.", "Copy the result."],
    sections: [
      {
        h: "The three modes",
        body: [
          {
            table: {
              columns: ["Mode", "\"The quick fox\" becomes"],
              rows: [
                ["Characters", "xof kciuq ehT"],
                ["Word order", "fox quick The"],
                ["Each word", "ehT kciuq xof"],
              ],
            },
          },
        ],
      },
      {
        h: "Related tools",
        body: [
          "To reverse the order of lines in a list, use Reverse Lines. For text that's flipped upside down, Upside Down Text. To check whether a word or sentence reads the same both ways, the Palindrome Checker.",
          {
            table: {
              columns: ["Where", "Reverse a string"],
              rows: [
                ["Python", "s[::-1]"],
                ["JavaScript", "[...s].reverse().join('')  (Intl.Segmenter for full emoji safety)"],
                ["Excel 365", "=TEXTJOIN(\"\",,MID(A1,SEQUENCE(LEN(A1),,LEN(A1),-1),1))"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "How do I write text backwards?", a: "Paste it here with Characters selected and copy the result." },
      { q: "Is backwards text the same as mirror text?", a: "Not quite: reversing changes the order of letters, but the letters themselves aren't mirrored. For a true mirror image, flip a picture of the text horizontally." },
      { q: "Why do emoji break in other reversers?", a: "Many emoji are made of several code points. This tool reverses whole visible characters (grapheme clusters) to keep them intact." },
      { q: "Can I reverse many lines at once?", a: "Yes; each mode works across the whole text. To flip the order of the lines themselves, use Reverse Lines." },
      { q: "Is my text uploaded?", a: "No." },
    ],
  },

  "atbash-cipher": {
    title: "Atbash Cipher: Encode and Decode A↔Z",
    description: "Encode or decode the Atbash cipher, which mirrors the alphabet (A↔Z, B↔Y). The same step encrypts and decrypts. With the full key, history and examples.",
    intro: [
      "Type text and every letter is swapped with its mirror in the alphabet: A becomes Z, B becomes Y, C becomes X, and so on. Upper and lower case are kept and anything that isn't a letter passes through unchanged. HELLO becomes SVOOL.",
      "Atbash is its own inverse: running the result through again gives back the original, so there's nothing to choose between encoding and decoding.",
    ],
    steps: ["Type or paste text.", "Copy the result.", "To decode, paste the cipher text in the same way."],
    sections: [
      {
        h: "Atbash key",
        body: [
          {
            table: {
              columns: ["Plain", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M"],
              rows: [
                ["Cipher", "Z", "Y", "X", "W", "V", "U", "T", "S", "R", "Q", "P", "O", "N"],
              ],
            },
          },
          "And the second half the other way: N↔M, O↔L … Z↔A.",
        ],
      },
      {
        h: "History and use",
        body: [
          "Atbash comes from the Hebrew alphabet: its name joins the first, last, second and second-to-last letters (aleph–tav–bet–shin), and it appears in the Book of Jeremiah. Today it's a staple of puzzles, geocaching and escape rooms. It offers no security: there's no key, so anyone who recognises it can read the message.",
          "For a shift cipher, try the Caesar Cipher; for one with a keyword, the Vigenère Cipher.",
        ],
      },
    ],
    faq: [
      { q: "How do I decode Atbash?", a: "The same way you encode it: paste the cipher text and the original appears." },
      { q: "What is HELLO in Atbash?", a: "SVOOL." },
      { q: "Is Atbash a Caesar cipher?", a: "No. Caesar shifts letters along the alphabet; Atbash reverses the alphabet." },
      { q: "Does it work with numbers?", a: "Numbers and punctuation are left unchanged." },
      { q: "Is Atbash secure?", a: "No, it has no key and is trivial to reverse." },
    ],
  },

  "http-status-codes": {
    title: "HTTP Status Codes: 404, 500, 301 Explained",
    description: "Look up any HTTP status code: what 200, 301, 302, 403, 404, 429, 500, 502 and 503 mean, why they happen, and what they do for SEO. Search by code or name.",
    intro: [
      "Type a code like 404, or a word like \"redirect\" or \"timeout\", and see matching HTTP status codes with their name and meaning. Leave it empty to browse the full list.",
      "Status codes are the three-digit answers a web server sends with every response. The first digit tells you the class: success, redirect, a problem with the request, or a problem on the server.",
    ],
    steps: ["Type a code or keyword.", "Read the matching codes and meanings.", "Clear the box to see them all."],
    sections: [
      {
        h: "The five classes",
        body: [
          {
            table: {
              columns: ["Range", "Class", "Examples"],
              rows: [
                ["1xx", "Informational", "100 Continue, 101 Switching Protocols"],
                ["2xx", "Success", "200 OK, 201 Created, 204 No Content"],
                ["3xx", "Redirection", "301 Moved Permanently, 302 Found, 304 Not Modified, 308 Permanent Redirect"],
                ["4xx", "Client error", "400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 429 Too Many Requests"],
                ["5xx", "Server error", "500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable, 504 Gateway Timeout"],
              ],
            },
          },
        ],
      },
      {
        h: "Status codes and SEO",
        body: [
          {
            list: [
              "301 / 308: permanent move; search engines transfer the old URL's signals to the new one. Use for changed URLs.",
              "302 / 307: temporary; the original URL stays indexed.",
              "404 / 410: the page is gone; it drops out of the index over time. 410 says it's gone on purpose.",
              "Soft 404: a missing page that returns 200 \"OK\" confuses search engines. Return a real 404.",
              "5xx and 429: repeated errors make search engines crawl less; fix them quickly.",
            ],
          },
          "To build redirect rules for your server, use the Redirect Rules Generator. To check your robots.txt, the robots.txt Tester; to see a URL broken into parts, the URL Parser.",
        ],
      },
    ],
    faq: [
      { q: "What does 404 mean?", a: "Not Found: the server is reachable but there's nothing at that address. Check the link for typos, or the page was moved or deleted." },
      { q: "What's the difference between 401 and 403?", a: "401 means you're not authenticated (log in); 403 means you're authenticated or identified but not allowed." },
      { q: "What causes a 500 error?", a: "An unexpected error in the server's code or configuration. The server's logs say what failed." },
      { q: "What is a 503 error?", a: "Service Unavailable: the server is overloaded or down for maintenance, usually temporarily." },
      { q: "301 or 302 for SEO?", a: "301 (or 308) for permanent moves, so ranking signals pass to the new URL; 302 only for genuinely temporary changes." },
    ],
  },

  "speaker-test": {
    title: "Speaker Test: Left Right, Bass, Headphones",
    description: "Test speakers and headphones online: left and right channels, a bass test from 30 to 120 Hz, a 20 Hz–20 kHz sweep and a phase check for reversed wiring.",
    intro: [
      "Play chimes from the left only, the right only or both channels to catch swapped or dead channels. Then run the stepped bass test from 30 to 120 Hz, a 15-second sweep across the audible range to find rattles and buzzes, and an in-phase versus out-of-phase noise pair to spot a speaker wired with reversed polarity.",
      "Everything is generated live in your browser. Start at a comfortable volume.",
    ],
    steps: ["Set a comfortable volume.", "Play Left and Right and check they come from the correct side.", "Try the bass test, the sweep and the phase pair."],
    sections: [
      {
        h: "What each test tells you",
        body: [
          {
            table: {
              columns: ["Test", "Listen for", "If it's wrong"],
              rows: [
                ["Left / Right", "Sound from the correct side only", "Swap cables or headphone sides; check balance settings"],
                ["Bass 30–120 Hz", "Where the bass fades out", "Small speakers stop around 60–80 Hz; add a subwoofer or check its crossover"],
                ["Sweep", "Rattles, buzzes, dropouts", "Loose panels or a damaged cone at that frequency"],
                ["Phase", "In-phase sounds centred and full; out-of-phase sounds vague and thin", "If it's the other way round, one speaker's + and − wires are swapped"],
              ],
            },
          },
        ],
      },
      {
        h: "No sound at all?",
        body: [
          {
            list: [
              "Check the tab isn't muted and the system output device is right (Windows: Settings → System → Sound; Mac: System Settings → Sound → Output).",
              "Bluetooth: reconnect, and check the headset isn't in call mode.",
              "On iPhone, turn off silent mode: it mutes browser audio.",
            ],
          },
          "For a specific frequency or a hearing-range sweep, use the Tone Generator; to check your microphone, the Microphone Test.",
        ],
      },
    ],
    faq: [
      { q: "How do I test left and right speakers?", a: "Press Left, then Right. The sound should come only from that side." },
      { q: "How do I check if my headphones are on the right way?", a: "Play Left: it should come from the earcup marked L." },
      { q: "How do I test a subwoofer?", a: "Run the bass test from 30 to 120 Hz and listen for where it fades; a working sub should play the low steps clearly." },
      { q: "What does out of phase mean?", a: "One speaker moves in while the other moves out, cancelling bass and blurring the stereo image. It's usually a swapped wire." },
      { q: "Can loud tests damage speakers?", a: "Very loud low bass and sweeps can. Keep the volume moderate." },
    ],
  },

  "flatten-pdf-form": {
    title: "Flatten PDF Form: Lock Filled Fields Online",
    description: "Flatten a filled PDF form so the answers become part of the page and can't be changed. Free, in your browser, with no upload. Why and when to flatten.",
    intro: [
      "Drop a filled-in PDF form and flatten it: every form field (text boxes, checkboxes, dropdowns, radio buttons) is merged into the page, so the answers look exactly the same but can no longer be edited. The tool tells you how many fields were flattened.",
      "Flattening is useful before you email a signed application, submit a tax form, archive a contract or print, because some viewers and printers don't show form field contents reliably. Your PDF never leaves your browser.",
    ],
    steps: ["Fill in the form first (in the PDF Editor or any PDF viewer) and save it.", "Drop the filled PDF here.", "Download the flattened copy."],
    sections: [
      {
        h: "When to flatten",
        body: [
          {
            list: [
              "Before sending a completed form, so the recipient can't alter your answers by accident.",
              "When fields don't show up when printed or previewed on some phones.",
              "Before merging forms with other PDFs, so the fields don't clash.",
              "Not when the recipient needs to keep filling it in: flattening can't be undone, so keep your original.",
            ],
          },
        ],
      },
      {
        h: "Related PDF tools",
        body: [
          "See what fields a form has, and their values, with the PDF Form Field Viewer. Fill forms and sign in the PDF Editor, which can flatten when saving. Add a password with Password Protect PDF before sending sensitive forms.",
        ],
      },
    ],
    faq: [
      { q: "What does flattening a PDF do?", a: "It turns interactive form fields into ordinary page content, so the filled answers can't be edited any more." },
      { q: "Can I undo flattening?", a: "No. Keep a copy of the unflattened form if you may need to change it." },
      { q: "Why does it say there are no form fields?", a: "The PDF has no interactive fields: it may be a scanned or already flattened form. It's already as flat as it gets." },
      { q: "Does flattening remove my signature?", a: "No. Signatures drawn or placed as images stay. Cryptographic digital signatures are invalidated by any change, so flatten before signing digitally." },
      { q: "Is my form uploaded?", a: "No. The PDF is processed in your browser." },
    ],
  },
};
