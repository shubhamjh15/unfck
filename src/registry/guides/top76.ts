import type { Guide } from "./types";

/** Batch 76 (JSON sorter and path outputs are real). */
export const TOP_GUIDES_76: Record<string, Guide> = {
  "file-hash-comparator": {
    title: "File Comparator: Are These Files Identical?",
    description: "Check whether two or more files are byte-for-byte identical by comparing SHA-256, BLAKE3 or MD5 hashes. Works for any file type, any size. Nothing is uploaded.",
    intro: [
      "Is the backup copy really the same as the original? Did the re-export change anything? Are these two “final_v2” files actually different? File names, sizes and dates can all lie, but a cryptographic hash can't: if two files have the same SHA-256 hash, they're identical.",
      "Drop two or more files. Each is hashed in your browser with SHA-256 (or BLAKE3, the fastest, or MD5), and you get a clear verdict, “Yes, all files are byte-for-byte identical” or “No, the files differ”, plus each file's size and hash. It works for any file type, including photos, videos, ZIPs, PDFs and disk images.",
    ],
    steps: [
      "Drop two or more files.",
      "Choose the algorithm: SHA-256 (default), BLAKE3 (fastest for big files) or MD5.",
      "Read the verdict and the table of sizes and hashes.",
    ],
    sections: [
      {
        h: "Which comparison tool to use",
        body: [
          {
            table: {
              columns: ["Question", "Tool"],
              rows: [
                ["Are these 2+ files identical?", "File Comparator (Hash), this tool"],
                ["Where exactly do two files differ?", "Binary File Compare: first differing byte and count"],
                ["Which files in a big batch are duplicates?", "Duplicate File Checker: groups identical files"],
                ["What changed between two texts?", "Text Diff Checker: line by line"],
                ["What changed between two PDFs?", "Compare Two PDFs"],
                ["Do two images look the same?", "Image Compare: visual differences"],
                ["Does my download match the published hash?", "Checksum Verifier"],
              ],
            },
          },
        ],
      },
      {
        h: "What “identical” means here",
        body: [
          "Hashes compare content, not names or dates. Two files with different names and modification times but the same bytes are reported as identical. Two files that look the same but differ by a single byte (a re-saved JPEG, a PDF with a new timestamp inside, a document opened and saved again) are reported as different, even if you can't see a difference. A re-saved image with identical pixels is still a different file; Image Compare checks pixels instead.",
          "SHA-256 and BLAKE3 are collision-resistant: no one has ever found two different files with the same hash. MD5 collisions can be manufactured deliberately, so use MD5 only to catch accidental corruption, not tampering.",
        ],
      },
      {
        h: "On the command line",
        body: [
          { code: "# Compare two files directly\ncmp a.bin b.bin && echo identical        # Linux / macOS\nfc /b a.bin b.bin                         # Windows\n\n# Or compare hashes\nsha256sum a.bin b.bin                     # Linux\nGet-FileHash a.bin, b.bin                 # PowerShell" },
        ],
      },
    ],
    faq: [
      { q: "How do I check if two files are identical?", a: "Drop both files here. If their SHA-256 hashes match, the tool says they're byte-for-byte identical. If even one byte differs, it says they differ, whatever their names or dates." },
      { q: "Can I compare more than two files?", a: "Yes. Drop any number; the verdict says whether all of them are identical. To find which ones are duplicates of each other in a larger set, use the Duplicate File Checker." },
      { q: "Why are two files that look the same reported as different?", a: "They differ somewhere in their bytes, often in metadata: an embedded timestamp, an EXIF field, a document's last-saved date, or a different compression setting. Use Binary File Compare to see where they differ." },
      { q: "Which algorithm should I choose?", a: "SHA-256 is the safe default. BLAKE3 is faster for very large files and equally secure. MD5 is fine for accidental corruption but can be fooled deliberately." },
      { q: "Are my files uploaded?", a: "No. Files are read in chunks and hashed in your browser with WebAssembly. Nothing is sent to a server." },
      { q: "Can it compare folders?", a: "Not directly. Drop all the files from both folders into the Duplicate File Checker to see which match, or zip each folder and compare the files one by one." },
    ],
  },

  "text-hash-comparator": {
    title: "Text Hash Comparator: Are Two Texts Identical?",
    description: "Hash two texts with SHA-256, SHA-512 or MD5 and check whether they're exactly identical, down to spaces, line breaks and invisible characters.",
    intro: [
      "Two blocks of text look the same, but a system says they don't match: an API key, a config value, a license text, a password reset token or a signed payload. The difference is often invisible: a trailing space, a Windows line ending, a no-break space or a different apostrophe.",
      "Paste Text A and Text B. Both are hashed (SHA-256 by default, or SHA-512 or MD5) and compared. You get a clear Yes or No and both hashes, so you can also compare a text against a hash you were given.",
    ],
    steps: [
      "Paste the first text into Text A and the second into Text B.",
      "Choose the algorithm if you need to match a specific hash type.",
      "Read “Identical: Yes/No” and the two hashes.",
    ],
    sections: [
      {
        h: "What counts as a difference",
        body: [
          "The texts are compared exactly, as UTF-8 bytes. All of these make them different:",
          {
            list: [
              "A trailing space or newline at the end.",
              "Windows (CRLF) vs Unix (LF) line endings.",
              "A no-break space instead of a normal space, or a zero-width character.",
              "Curly quotes (’) instead of straight ones (').",
              "Composed é vs e plus a combining accent.",
              "Upper vs lower case.",
            ],
          },
          "If the result is “No” and you can't see why, open both texts in the Unicode Inspector to see every character, or use the Text Diff Checker to see which lines differ. To clean up the usual culprits, use the Whitespace Normalizer, the Line Break Converter or the Straight Quote Converter, then compare again.",
        ],
      },
      {
        h: "Comparing against a known hash",
        body: [
          "To check whether a text matches a published hash, paste the text into A and read Hash A. To compare two hash strings directly (for example, one from a website and one from your terminal), use the Hash Comparator. For files rather than text, use the File Comparator (Hash).",
        ],
      },
    ],
    faq: [
      { q: "How do I check if two texts are exactly the same?", a: "Paste them into Text A and Text B. The tool hashes both and tells you if they're identical, byte for byte, including spaces, line breaks and invisible characters." },
      { q: "Why does it say the texts differ when they look the same?", a: "There's an invisible difference: a trailing space, different line endings, a no-break space, a zero-width character, curly vs straight quotes, or accents encoded differently. The Unicode Inspector shows exactly which characters each text contains." },
      { q: "Why compare hashes instead of the texts themselves?", a: "Hashes give a short fingerprint you can share or compare at a glance, and match against published values. Equal hashes mean equal text. For seeing where texts differ, use a diff tool." },
      { q: "Which hash algorithm should I use?", a: "SHA-256 for general use. Choose MD5 or SHA-512 only to match a hash from another system that uses them." },
      { q: "Is the comparison case-sensitive?", a: "Yes. Hashes compare exact bytes, so “Hello” and “hello” are different. Convert both to the same case first if case shouldn't matter." },
      { q: "Is my text uploaded?", a: "No. Hashing runs in your browser. That matters when comparing secrets such as API keys or tokens." },
    ],
  },

  "bcrypt-verifier": {
    title: "Bcrypt Verifier: Check a Password Against a Hash",
    description: "Check whether a password matches a bcrypt hash ($2a$, $2b$ or $2y$), just like your app's login does. Runs locally in your browser; nothing is sent.",
    intro: [
      "Bcrypt hashes can't be reversed, but they can be checked: given a password and a hash like $2b$10$…, bcrypt re-hashes the password with the same salt and cost, and compares. Developers use this to debug logins, test fixtures, migrate user databases and confirm a seeded admin password.",
      "Paste the password and the bcrypt hash, and you get “Password matches: Yes ✓” or “No ✗”. The hash's format is checked first, so a truncated or mangled hash gives a clear message instead of a silent “No”. Everything runs in your browser.",
    ],
    steps: [
      "Enter the password in the first box.",
      "Paste the full 60-character bcrypt hash, starting with $2a$, $2b$ or $2y$, in the second.",
      "Read the result.",
    ],
    sections: [
      {
        h: "Anatomy of a bcrypt hash",
        body: [
          { code: "$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy\n │   │  └─ 22-char salt ──────┘└─ 31-char hash ────────────────┘\n │   └─ cost: 2^10 = 1,024 rounds\n └─ version: 2a / 2b / 2y" },
          "The salt is stored inside the hash, which is why verifying only needs the password and the hash. $2y$ (PHP) and $2b$ are equivalent for verifying. $2a$ is an older label for the same algorithm.",
        ],
      },
      {
        h: "When the result is “No” but you expected “Yes”",
        body: [
          {
            list: [
              "**Whitespace:** a trailing space or newline in the password field changes the result.",
              "**Truncated hash:** bcrypt hashes are exactly 60 characters. Database columns shorter than 60 (VARCHAR(50)) silently cut them.",
              "**Escaped $ signs:** in .env files and shells, $2b$10$… can lose its $ parts. Check the hash you pasted is complete.",
              "**Pepper or pre-hashing:** some apps add a secret “pepper” or SHA-256 the password before bcrypt. You'd need to apply the same step first.",
              "**72-byte limit:** bcrypt only uses the first 72 bytes of a password. Longer passwords that share the first 72 bytes all match.",
            ],
          },
          "To create a hash for testing, use the Bcrypt Hash Generator. For new systems, Argon2id is the modern recommendation; see the Argon2 Hash Generator.",
        ],
      },
      {
        h: "Verifying in code",
        body: [
          { code: "// Node.js\nconst ok = await bcrypt.compare(password, hash);\n\n# Python\nimport bcrypt; bcrypt.checkpw(password.encode(), hash.encode())\n\n// PHP\npassword_verify($password, $hash);\n\n// Java (Spring Security)\nnew BCryptPasswordEncoder().matches(password, hash);" },
          "Never verify real users' passwords on a third-party website. This tool runs locally and sends nothing, but test with dummy credentials when you can.",
        ],
      },
    ],
    faq: [
      { q: "How do I verify a bcrypt password?", a: "Paste the password and the bcrypt hash here. The tool re-hashes the password with the salt and cost stored in the hash and tells you whether it matches. In code, use bcrypt.compare (Node), checkpw (Python) or password_verify (PHP)." },
      { q: "Can a bcrypt hash be decrypted?", a: "No. Bcrypt is one-way. You can only check whether a given password produces the same hash. Recovering a password means guessing, which bcrypt's cost factor makes deliberately slow." },
      { q: "What's the difference between $2a$, $2b$ and $2y$?", a: "They're labels for versions of the same algorithm. $2b$ fixed a rare bug in some $2a$ implementations, and $2y$ is PHP's label for the corrected version. All three verify the same way here." },
      { q: "What's the maximum password length for bcrypt?", a: "72 bytes. Anything beyond the 72nd byte is ignored, so long passphrases are effectively truncated. Some apps pre-hash the password with SHA-256 to get around this." },
      { q: "Why doesn't my password match its hash?", a: "Check for stray spaces or newlines, a hash cut short by the database column or a .env file, or an app that adds a pepper or pre-hashes the password. The tool rejects malformed hashes with a message." },
      { q: "Is it safe to paste a password here?", a: "Verification runs entirely in your browser with WebAssembly, and nothing is sent or stored. Still, prefer test credentials over real users' passwords." },
    ],
  },

  "argon2-verifier": {
    title: "Argon2 Verifier: Check a Password (argon2id)",
    description: "Check whether a password matches an Argon2 hash ($argon2id$, $argon2i$, $argon2d$) in the standard PHC format. Runs locally in your browser with WebAssembly.",
    intro: [
      "Argon2 won the Password Hashing Competition and Argon2id is now the recommended password hash (OWASP, RFC 9106). Its hashes look like $argon2id$v=19$m=65536,t=3,p=4$salt$hash, with every setting needed to verify the password stored inside.",
      "Paste the password and the Argon2 hash, and you get “Password matches: Yes ✓” or “No ✗”. The memory, iterations and parallelism are read from the hash, so you don't need to know them. Malformed hashes get a clear error. Everything runs in your browser.",
    ],
    steps: [
      "Enter the password.",
      "Paste the full Argon2 hash, starting with $argon2id$, $argon2i$ or $argon2d$.",
      "Read the result.",
    ],
    sections: [
      {
        h: "Reading an Argon2 hash",
        body: [
          { code: "$argon2id$v=19$m=65536,t=3,p=4$c2FsdHNhbHQ$Gt2...\n   │       │     │       │   │     │          └─ hash (Base64)\n   │       │     │       │   │     └─ salt (Base64)\n   │       │     │       │   └─ parallelism (lanes)\n   │       │     │       └─ iterations (time cost)\n   │       │     └─ memory in KiB (65536 = 64 MiB)\n   │       └─ version 19 (0x13)\n   └─ variant" },
          {
            table: {
              columns: ["Variant", "Use"],
              rows: [
                ["argon2id", "The recommended default for passwords: resists both GPU cracking and side-channel attacks"],
                ["argon2i", "Side-channel resistant; older recommendation for passwords"],
                ["argon2d", "GPU-resistant, but not for passwords where side channels matter"],
              ],
            },
          },
        ],
      },
      {
        h: "Troubleshooting a “No”",
        body: [
          {
            list: [
              "**Whitespace** in the password or around the hash.",
              "**A secret key (pepper):** some libraries, such as Rust's argon2 with a secret, mix in a key that isn't stored in the hash. Without it, verification fails.",
              "**A raw hash instead of the encoded string:** some APIs return only the hash bytes in hex. This tool needs the full $argon2…$ PHC string.",
              "**Large memory settings** (several hundred MiB) can be slow or fail on phones. Try a desktop browser.",
            ],
          },
          "To create a hash for testing, use the Argon2 Hash Generator. For bcrypt hashes ($2b$…), use the Bcrypt Verifier.",
          { code: "# Python (argon2-cffi)\nfrom argon2 import PasswordHasher\nPasswordHasher().verify(hash, password)     # raises if it doesn't match\n\n// Node (argon2)\nawait argon2.verify(hash, password);\n\n// PHP 7.2+\npassword_verify($password, $hash);" },
        ],
      },
    ],
    faq: [
      { q: "How do I verify an Argon2 hash?", a: "Paste the password and the full $argon2id$… hash here. The parameters and salt are read from the hash, the password is hashed the same way, and the results are compared." },
      { q: "Can Argon2 hashes be decrypted?", a: "No. Argon2 is a one-way password hash, so you can only check guesses. Its memory cost makes each guess deliberately expensive." },
      { q: "What do m, t and p mean in an Argon2 hash?", a: "m is the memory used in KiB (65536 = 64 MiB), t the number of iterations (time cost), and p the parallelism, or number of lanes. All are stored in the hash, so verifiers don't need to be told them." },
      { q: "Is Argon2id better than bcrypt?", a: "For new systems, Argon2id is the recommended choice (OWASP, RFC 9106): it's memory-hard, which makes GPU cracking much more expensive, and it has no 72-byte password limit. Bcrypt is still acceptable for existing systems." },
      { q: "Why does verification fail for a correct password?", a: "Usually extra whitespace, an app that uses a secret key (pepper) not stored in the hash, or a hash that's only the raw bytes rather than the full $argon2…$ string." },
      { q: "Is it safe to paste a password here?", a: "Verification runs entirely in your browser via WebAssembly, and nothing is sent or stored. Use test credentials when you can." },
    ],
  },

  "json-array-sorter": {
    title: "JSON Array Sorter: Sort Objects by Field",
    description: "Sort a JSON array of objects by any field, including nested dot paths like user.age, or sort plain arrays by value. Natural ordering, nulls last.",
    intro: [
      "API responses, exports and config files often hold arrays of objects in no useful order. Sorting them by a field such as price, date, name or a nested user.age makes the data readable, makes diffs meaningful, and gives fixtures a predictable order.",
      "Paste a JSON array, type the field to sort by (dot paths reach nested fields: addr.city), and choose ascending or descending. Numbers sort numerically, text sorts naturally (item2 before item10, case-insensitive), and items missing the field always go last. Leave the field blank to sort an array of plain values.",
    ],
    steps: [
      "Paste a JSON array, such as [ {…}, {…} ].",
      "Type the field to sort by, such as price or user.age, or leave it blank for plain values.",
      "Choose Ascending or Descending.",
      "Copy the sorted JSON.",
    ],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          { code: "[{\"name\":\"Ben\",\"age\":30},{\"name\":\"ana\",\"age\":9},{\"name\":\"Cara\",\"age\":100},\n {\"name\":\"item10\",\"age\":25},{\"name\":\"item2\",\"age\":null}]" },
          {
            table: {
              columns: ["Sort by", "Resulting order of names"],
              rows: [
                ["age, ascending", "ana (9), item10 (25), Ben (30), Cara (100), item2 (null)"],
                ["age, descending", "Cara, Ben, item10, ana, item2 (null still last)"],
                ["name", "ana, Ben, Cara, item2, item10 (case-insensitive, natural numbers)"],
              ],
            },
          },
          "A plain array with the field left blank: [10, 9, \"b\", \"A\", 2.5] becomes [2.5, 9, 10, \"A\", \"b\"].",
        ],
      },
      {
        h: "Sorting rules",
        body: [
          {
            list: [
              "**Numbers** compare numerically, so 9 comes before 100.",
              "**Text** compares naturally: “item2” before “item10”, and case doesn't matter (“ana” sits with “Ana”).",
              "**Dates** in ISO format (2026-01-15) sort correctly as text. Other formats, such as 15/01/2026, don't.",
              "**Missing or null values** always go last, in both directions.",
              "**Nested fields:** use dots, as in address.city or stats.views. Array indexes work too: tags.0.",
              "**Ties** keep their original order (the sort is stable).",
            ],
          },
          "To sort the keys inside each object rather than the array, use the JSON Key Sorter. To find the right dot path for a field, use the JSON Path Lister.",
        ],
      },
      {
        h: "In code",
        body: [
          { code: "// JavaScript\narr.sort((a, b) => a.user.age - b.user.age);                  // numbers\narr.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));\n\n# Python\nsorted(arr, key=lambda x: x[\"user\"][\"age\"], reverse=True)\n\n# jq\njq 'sort_by(.user.age)' data.json\njq 'sort_by(.name) | reverse' data.json" },
        ],
      },
    ],
    faq: [
      { q: "How do I sort a JSON array of objects by a field?", a: "Paste the array, type the field name (such as price, or user.age for a nested field), choose the order, and copy the result. In JavaScript, use arr.sort((a, b) => a.price - b.price); in jq, sort_by(.price)." },
      { q: "Can I sort by a nested field?", a: "Yes. Use a dot path such as address.city or stats.views. Items that don't have the field are placed last." },
      { q: "How are numbers and text compared?", a: "Numbers compare numerically. Text compares naturally and case-insensitively, so “item2” comes before “item10” and “ana” sorts next to “Ana”." },
      { q: "Where do null or missing values go?", a: "Always at the end, whether you sort ascending or descending, so the meaningful values stay together at the top." },
      { q: "Can I sort a simple array like [3, 1, 2]?", a: "Yes. Leave the field empty, and the values themselves are sorted: numbers first in numeric order, then text." },
      { q: "Does it sort by multiple fields?", a: "One field per run. To sort by two, sort by the secondary field first, then by the primary one. Ties keep their previous order." },
    ],
  },

  "json-key-extractor": {
    title: "JSON Path Lister: Every Key, Path and Value",
    description: "List every path in a JSON document ($.user.name, $.items[0].id) with its type and value. Map an unfamiliar API response, find the right path, extract all keys.",
    intro: [
      "Faced with a big, deeply nested API response, the first question is “where's the field I need, and what's its path?” Scrolling through braces is slow and error-prone.",
      "Paste JSON and get a table of every leaf value: its full JSONPath (like $.user.tags[0]), its type (string, number, boolean or null) and its value. Keys with spaces or special characters use bracket notation ($.user[\"first name\"]). The plain list of paths can be copied too, ready for documentation, mapping sheets or code.",
    ],
    steps: [
      "Paste the JSON.",
      "Scan the table of paths, types and values. Long values are shortened to 120 characters.",
      "Copy a path into your code, a JSONPath query or a mapping document.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "{\"user\":{\"name\":\"Ana\",\"tags\":[\"a\",\"b\"],\"first name\":\"x\"},\"items\":[{\"id\":1}],\"ok\":true,\"n\":null}" },
          {
            table: {
              columns: ["Path", "Type", "Value"],
              rows: [
                ["$.user.name", "string", "\"Ana\""],
                ["$.user.tags[0]", "string", "\"a\""],
                ["$.user.tags[1]", "string", "\"b\""],
                ["$.user[\"first name\"]", "string", "\"x\""],
                ["$.items[0].id", "number", "1"],
                ["$.ok", "boolean", "true"],
                ["$.n", "null", "null"],
              ],
            },
          },
          "Only leaf values are listed: objects and arrays appear through their contents. The table shows up to 5,000 paths.",
        ],
      },
      {
        h: "Using the paths",
        body: [
          {
            table: {
              columns: ["Where", "Path $.items[0].id becomes"],
              rows: [
                ["JavaScript", "data.items[0].id"],
                ["Python", "data[\"items\"][0][\"id\"]"],
                ["jq", ".items[0].id"],
                ["JSONPath (many tools)", "$.items[0].id, or $.items[*].id for all items"],
                ["PostgreSQL jsonb", "data #> '{items,0,id}'"],
              ],
            },
          },
          "To test a JSONPath query with wildcards and filters, use the JSONPath Tester. To find which paths hold a particular value, use the JSON Value Searcher. To turn the paths into flat keys (user.address.city), use the JSON Flattener.",
        ],
      },
    ],
    faq: [
      { q: "How do I list all keys in a JSON object?", a: "Paste the JSON here. Every leaf value is listed with its full path ($.a.b[0].c), type and value, including keys nested deep inside objects and arrays." },
      { q: "How do I find the path to a field in JSON?", a: "Paste the JSON and look for the field in the Path column, or search the page for its name. For larger documents, the JSON Value Searcher finds paths by value." },
      { q: "What does $ mean in a JSON path?", a: "$ is the root of the document in JSONPath notation. $.user.name means the name field inside the top-level user object, and [0] means the first item of an array." },
      { q: "Why are some keys shown in brackets?", a: "Keys containing spaces, dots, dashes or other special characters can't use dot notation, so they're written as $.user[\"first name\"]." },
      { q: "How do I extract all keys in Python or JavaScript?", a: "Walk the object recursively, collecting the path as you go. For one level only, use Object.keys(obj) in JavaScript or obj.keys() in Python. jq's paths(scalars) lists every leaf path." },
      { q: "Is my JSON uploaded?", a: "No. It's parsed in your browser, which matters for API responses that contain tokens or personal data." },
    ],
  },
};
