import type { Guide } from "./types";

const EXACT = "Your text is hashed exactly as typed, encoded as UTF-8: spaces, capital letters and a trailing line break all change the result. Hashing happens in your browser, so the text is never sent anywhere.";

export const HASH_GUIDES: Record<string, Guide> = {
  "sha256-hash-generator": {
    title: "SHA-256 Hash Generator: Text to SHA-256 Online",
    description: "Generate the SHA-256 hash of any text instantly, in lowercase or uppercase hex. Includes test vectors and sha256sum, PowerShell and Python equivalents.",
    intro: [
      "Type or paste text to get its SHA-256 hash: a 64-character hexadecimal fingerprint that's practically unique to that exact input. SHA-256 is the workhorse of modern security. It's used in TLS certificates, software download checksums, Git's newer object format, Bitcoin, JWT signatures (HS256 and RS256) and countless APIs.",
      EXACT,
    ],
    steps: ["Type or paste the text.", "Choose lowercase or uppercase output.", "Copy the 64-character hash."],
    sections: [
      {
        h: "Check your result against known values",
        body: [
          {
            table: {
              columns: ["Input", "SHA-256"],
              rows: [
                ["(empty string)", "`e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`"],
                ["hello", "`2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824`"],
                ["hello + line break", "`5891b5b522d5df086d0ff0b110fbd9d21bb4fc7163af34d08286a2e846f6be03`"],
              ],
            },
          },
          "If your code gives a different hash for the same text, a hidden character is almost always the reason: a trailing newline from `echo`, Windows line endings (CRLF), a byte-order mark, or the text being encoded as UTF-16 instead of UTF-8.",
        ],
      },
      {
        h: "SHA-256 in code and on the command line",
        body: [
          {
            table: {
              columns: ["Where", "Text", "File"],
              rows: [
                ["Linux", "`printf '%s' 'hello' | sha256sum`", "`sha256sum file.iso`"],
                ["macOS", "`printf '%s' 'hello' | shasum -a 256`", "`shasum -a 256 file.iso`"],
                ["Windows PowerShell", "", "`Get-FileHash file.iso` (SHA-256 is the default)"],
                ["Windows cmd", "", "`certutil -hashfile file.iso SHA256`"],
                ["Python", "`hashlib.sha256(b'hello').hexdigest()`", "`hashlib.file_digest(f, 'sha256')` (3.11+)"],
                ["JavaScript", "`crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))`", ""],
              ],
            },
          },
          "For files, use the File Hash Generator or SHA-256 File Checksum, which hash the file's bytes on your device, even for multi-gigabyte downloads.",
        ],
      },
    ],
    faq: [
      { q: "Can a SHA-256 hash be reversed or decrypted?", a: "No. Hashing is one-way. “Decrypt” sites only look your hash up in tables of hashes of common words and passwords, which is exactly why short or common inputs aren't safe to hash on their own." },
      { q: "Should I store passwords as SHA-256?", a: "No. SHA-256 is fast by design, so attackers can try billions of guesses per second. Use a slow password hash such as Argon2 or bcrypt; try the Argon2 Hash Generator or the Bcrypt Hash Generator." },
      { q: "How do I verify a download's SHA-256 checksum?", a: "Drop the file into the Checksum Verifier and paste the published checksum. It confirms whether they match." },
      { q: "What's the difference between SHA-256 and HMAC-SHA256?", a: "HMAC mixes a secret key into the hash, so only someone with the key can produce or check it. Use the HMAC Generator for API signatures and webhooks." },
      { q: "Is SHA-256 still secure?", a: "Yes. No practical collision or preimage attack is known, and it's approved for security use by NIST and used throughout modern cryptography." },
    ],
  },

  "md5-hash-generator": {
    title: "MD5 Hash Generator: Text to MD5 (and When Not To)",
    description: "Generate the MD5 hash of any text, with test vectors and command-line equivalents. Plus what MD5 is still fine for, and why it's unsafe for security.",
    intro: [
      "Paste text to get its MD5 hash, a 32-character hex value. MD5 is still everywhere for non-security jobs: checksums on older download pages, cache keys, ETags, deduplicating files, Gravatar-style lookups and legacy databases.",
      "It's broken for security, though. Researchers have produced MD5 collisions (two different inputs with the same hash) since 2004, and today it takes seconds on a laptop. Use it to detect accidental changes, never to protect against deliberate ones. " + EXACT,
    ],
    steps: ["Type or paste the text.", "Choose lowercase or uppercase.", "Copy the 32-character hash."],
    sections: [
      {
        h: "Known MD5 values",
        body: [
          {
            table: {
              columns: ["Input", "MD5"],
              rows: [
                ["(empty string)", "`d41d8cd98f00b204e9800998ecf8427e`"],
                ["hello", "`5d41402abc4b2a76b9719d911017c592`"],
              ],
            },
          },
          "Seeing `d41d8cd98f00b204e9800998ecf8427e` in a log or database means something hashed an empty value, a common bug.",
        ],
      },
      {
        h: "Fine uses vs dangerous uses",
        body: [
          {
            table: {
              columns: ["OK to use MD5", "Never use MD5"],
              rows: [
                ["Spotting accidental file corruption", "Storing passwords"],
                ["Cache keys and deduplication", "Digital signatures and certificates"],
                ["Matching a legacy system that requires it", "Verifying downloads against tampering"],
                ["Non-security checksums in your own pipeline", "Anything an attacker could benefit from forging"],
              ],
            },
          },
          "For new work, use SHA-256: it's just as easy to compute, and every language and OS supports it.",
        ],
      },
      {
        h: "MD5 on the command line",
        body: [
          {
            list: [
              "Linux: `printf '%s' 'hello' | md5sum`, or `md5sum file` for a file.",
              "macOS: `md5 -s 'hello'`, or `md5 file`.",
              "Windows: `certutil -hashfile file MD5`, or `Get-FileHash file -Algorithm MD5` in PowerShell.",
              "Python: `hashlib.md5(b'hello').hexdigest()`.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Can you decrypt an MD5 hash?", a: "Not mathematically, but MD5 is so fast and so widely used that huge lookup tables exist. Common words and passwords can be “reversed” instantly by lookup, which is why it must never be used for passwords." },
      { q: "Why is MD5 called insecure if it can't be reversed?", a: "Because collisions are easy: attackers can create two different files with the same MD5, for example a harmless and a malicious version. That breaks any use where MD5 vouches for authenticity." },
      { q: "How do I get the MD5 of a file?", a: "Use the MD5 File Checksum, which hashes files on your device without uploading them." },
      { q: "What should I use instead of MD5?", a: "SHA-256 for checksums and integrity, HMAC-SHA256 for authenticated messages, and Argon2 or bcrypt for passwords." },
      { q: "Is uppercase or lowercase MD5 correct?", a: "Both represent the same hash. Hex is case-insensitive, though most tools print lowercase. Compare with the Hash Comparator if you're unsure." },
    ],
  },

  "sha1-hash-generator": {
    title: "SHA-1 Hash Generator: Text to SHA-1 Online",
    description: "Generate the SHA-1 hash of any text: 40 hex characters, lowercase or uppercase. With test vectors, Git's SHA-1 explained, and why SHA-1 is retired for security.",
    intro: [
      "Paste text to get its SHA-1 hash, a 40-character hexadecimal value. SHA-1 shows up in Git commit IDs, older APIs and signature schemes, legacy checksums, and systems such as the “Have I Been Pwned” password range API.",
      "SHA-1 is retired for security. In 2017 Google and CWI Amsterdam published the first real collision (SHAttered), and chosen-prefix collisions followed in 2020. Use it only where a system requires it. " + EXACT,
    ],
    steps: ["Type or paste the text.", "Choose lowercase or uppercase.", "Copy the 40-character hash."],
    sections: [
      {
        h: "Known SHA-1 values",
        body: [
          {
            table: {
              columns: ["Input", "SHA-1"],
              rows: [
                ["(empty string)", "`da39a3ee5e6b4b0d3255bfef95601890afd80709`"],
                ["hello", "`aaf4c61ddcc5e8a2dabede0f3b482cd9aea9434d`"],
              ],
            },
          },
        ],
      },
      {
        h: "Why Git's hash differs from this one",
        body: [
          "Git doesn't hash a file's content alone. It hashes a header, the word blob, a space, the byte length and a null byte, followed by the content. So `git hash-object` on a file containing hello gives a different value from the SHA-1 of hello here. Both are correct; they hash different bytes. Newer Git can also use SHA-256 repositories.",
        ],
      },
    ],
    faq: [
      { q: "Is SHA-1 safe to use?", a: "Not for signatures, certificates or anything an attacker could forge, since collisions are practical. It's still acceptable inside HMAC (HMAC-SHA1) for legacy compatibility, and for non-security checksums." },
      { q: "What replaced SHA-1?", a: "SHA-256 in most places, with SHA-3 as an alternative standard. Browsers stopped trusting SHA-1 certificates in 2017." },
      { q: "How does Have I Been Pwned use SHA-1?", a: "Its Pwned Passwords API takes the first 5 characters of a password's SHA-1 hash and returns matching suffixes, so the full password never leaves your device. That's k-anonymity, not SHA-1 security." },
      { q: "How do I hash a file with SHA-1?", a: "Use the File Hash Generator, or `sha1sum file` on Linux and `shasum file` on macOS." },
      { q: "Can I compute several hashes at once?", a: "Yes, the Hash Generator (All Algorithms) shows MD5, SHA-1, SHA-256, SHA-3, BLAKE3 and more for the same text." },
    ],
  },

  "sha512-hash-generator": {
    title: "SHA-512 Hash Generator: Text to SHA-512 Online",
    description: "Generate the 128-character SHA-512 hash of any text. Test vectors, command-line equivalents, and when SHA-512 beats SHA-256. Runs in your browser.",
    intro: [
      "Paste text to get its SHA-512 hash, a 128-character hex digest from the SHA-2 family, alongside SHA-256. It's used for file checksums on Linux distributions and package managers, in Ed25519 signatures internally, in HMAC-SHA512 API signatures and in many key-derivation schemes.",
      "A useful quirk: SHA-512 works on 64-bit words, so on 64-bit computers it's often faster than SHA-256 for large inputs, despite the longer output. " + EXACT,
    ],
    steps: ["Type or paste the text.", "Choose lowercase or uppercase.", "Copy the 128-character hash."],
    sections: [
      {
        h: "Known SHA-512 values",
        body: [
          {
            table: {
              columns: ["Input", "SHA-512 (first 32 of 128 characters)"],
              rows: [
                ["(empty string)", "`cf83e1357eefb8bdf1542850d66d8007…`"],
                ["hello", "`9b71d224bd62f3785d96d46ad3ea3d73…`"],
              ],
            },
          },
        ],
      },
      {
        h: "SHA-512 vs SHA-256",
        body: [
          {
            table: {
              columns: ["", "SHA-256", "SHA-512"],
              rows: [
                ["Output", "64 hex characters", "128 hex characters"],
                ["Security today", "Strong", "Strong, with a larger margin"],
                ["Speed on 64-bit CPUs", "Fast (very fast with SHA hardware instructions)", "Often faster without hardware support"],
                ["Typical use", "Most checksums, TLS, blockchains", "Linux packages, HMAC-SHA512, Ed25519"],
              ],
            },
          },
          "Both are secure. Use whichever the system you're matching expects. Note that `$6$` password hashes on Linux use SHA-512-crypt, a slow iterated scheme, not a single SHA-512 of the password.",
        ],
      },
    ],
    faq: [
      { q: "Is SHA-512 more secure than SHA-256?", a: "It has a bigger security margin, but both are far beyond any practical attack. Neither is suitable for storing passwords on its own; use Argon2 or bcrypt for that." },
      { q: "How do I check a file's SHA-512?", a: "Use the SHA-512 File Checksum, or `sha512sum file` on Linux, `shasum -a 512 file` on macOS, or `Get-FileHash file -Algorithm SHA512` in PowerShell." },
      { q: "What is SHA-512/256?", a: "A variant that runs SHA-512's faster 64-bit computation but outputs 256 bits. It's not the same as SHA-256 and gives different hashes." },
      { q: "Can I sign API requests with SHA-512?", a: "Use HMAC-SHA512, which adds a secret key. The HMAC Generator computes it." },
      { q: "Why is my hash different from my code's?", a: "Check for a trailing newline, a different text encoding, or hex vs Base64 output. Some libraries return Base64 by default." },
    ],
  },

  "sha3-256-hash-generator": {
    title: "SHA3-256 Hash Generator: FIPS 202 SHA-3 Online",
    description: "Generate the SHA3-256 hash of any text, from the SHA-3 (Keccak-based) standard. Test vectors, plus how SHA3-256 differs from Ethereum's Keccak-256.",
    intro: [
      "Paste text to get its SHA3-256 hash, 64 hex characters from the SHA-3 standard (FIPS 202, 2015). SHA-3 is built on the Keccak sponge construction, a completely different design from SHA-2, so it's a strong backup should SHA-2 ever be weakened, and it's immune to the length-extension attacks that affect plain SHA-256.",
      EXACT,
    ],
    steps: ["Type or paste the text.", "Choose lowercase or uppercase.", "Copy the hash."],
    sections: [
      {
        h: "SHA3-256 is not Keccak-256",
        body: [
          "Ethereum adopted Keccak before it was finalised as SHA-3. NIST then changed the padding, so the two give different hashes for the same input. If you're working with Ethereum addresses, Solidity's `keccak256` or function selectors, use the Keccak-256 Hash Generator instead.",
          {
            table: {
              columns: ["Input", "SHA3-256", "Keccak-256"],
              rows: [
                ["(empty string)", "`a7ffc6f8bf1ed76651c14756a061d662f580ff4de43b49fa82d80a4b80f8434a`", "`c5d2460186f7233c927e7db2dcc703c0e500b653ca82273b7bfad8045d85a470`"],
                ["hello", "`3338be694f50c5f338814986cdf0686453a888b84f424d792af4b9202398f392`", "`1c8aff950685c2ed4bc3174f3472287b56d9517b9c948127319a09a7a36deac8`"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "Is SHA-3 better than SHA-256?", a: "Not stronger in practice: both are secure. SHA-3 is a different design, which provides diversity, and it resists length-extension attacks. SHA-256 is more widely supported and often faster in software." },
      { q: "How do I compute SHA3-256 in code?", a: "Python: `hashlib.sha3_256(b'hello').hexdigest()`. Node.js: `crypto.createHash('sha3-256')`. OpenSSL: `openssl dgst -sha3-256 file`." },
      { q: "Do I need the 512-bit version?", a: "Only if a specification requires it. The SHA3-512 Hash Generator produces the 128-character variant." },
      { q: "Can I hash files with SHA-3?", a: "The File Hash Generator supports several algorithms for files, computed on your device." },
      { q: "Why does my Ethereum library give a different value?", a: "It uses Keccak-256, the pre-standard padding. See the comparison table above." },
    ],
  },

  "sha3-512-hash-generator": {
    title: "SHA3-512 Hash Generator: SHA-3 512-bit Online",
    description: "Generate the 128-character SHA3-512 hash of any text. Test vectors, code examples, and when to pick SHA3-512 over SHA-512 or SHA3-256.",
    intro: [
      "Paste text to get its SHA3-512 hash, the 512-bit member of the SHA-3 family standardised in FIPS 202. It produces 128 hex characters and offers the largest security margin of the standard SHA-3 sizes. You'll meet it in specifications that require SHA-3 at the highest level, some post-quantum signature schemes, and systems that need a non-SHA-2 hash.",
      EXACT,
    ],
    steps: ["Type or paste the text.", "Choose lowercase or uppercase.", "Copy the 128-character hash."],
    sections: [
      {
        h: "Known SHA3-512 values",
        body: [
          {
            table: {
              columns: ["Input", "SHA3-512 (first 32 of 128 characters)"],
              rows: [
                ["(empty string)", "`a69f73cca23a9ac5c8b567dc185a756e…`"],
                ["hello", "`75d527c368f2efe848ecf6b073a36767…`"],
              ],
            },
          },
        ],
      },
      {
        h: "SHA3-512, SHA-512 or SHA3-256?",
        body: [
          {
            list: [
              "SHA-512 (SHA-2): the same output size, a different design, and faster in most software. Pick it unless something requires SHA-3.",
              "SHA3-256: plenty of security for almost everything, with a shorter output.",
              "SHA3-512: when a specification asks for it, or you want SHA-3's design with the maximum standard output size.",
            ],
          },
          "In Python, `hashlib.sha3_512(b'hello').hexdigest()`; in Node.js, `crypto.createHash('sha3-512')`; with OpenSSL, `openssl dgst -sha3-512 file`.",
        ],
      },
    ],
    faq: [
      { q: "Is SHA3-512 the same as SHA-512?", a: "No. Despite the similar name, they're unrelated designs and give completely different hashes. SHA-512 belongs to SHA-2; SHA3-512 belongs to SHA-3." },
      { q: "Is it the same as Keccak-512?", a: "No. Keccak-512 uses the original padding, as Ethereum's Keccak-256 does, so outputs differ." },
      { q: "Can I compare it with other algorithms at once?", a: "The Hash Generator (All Algorithms) shows SHA3-512 next to SHA-2, BLAKE and others for the same text." },
      { q: "Is SHA3-512 good for passwords?", a: "No fast hash is. Use the Argon2 Hash Generator or the Bcrypt Hash Generator for passwords." },
      { q: "Does it work offline?", a: "Yes. Once the page has loaded, hashing runs entirely in your browser." },
    ],
  },

  "keccak256-hash-generator": {
    title: "Keccak-256 Hash Generator for Ethereum & Solidity",
    description: "Compute Keccak-256 hashes as used by Ethereum and Solidity's keccak256. Test vectors, and why it differs from SHA3-256. Runs in your browser.",
    intro: [
      "Paste text to get its Keccak-256 hash, the hash function Ethereum uses everywhere: addresses (the last 20 bytes of the Keccak-256 of a public key), function selectors (the first 4 bytes of the hash of a function signature), event topics, and Solidity's built-in `keccak256`.",
      EXACT,
    ],
    steps: ["Type or paste the text, such as a function signature.", "Copy the hash.", "For a function selector, take the first 8 hex characters."],
    sections: [
      {
        h: "Function selectors and event topics",
        body: [
          "A Solidity function selector is the first 4 bytes of the Keccak-256 of the canonical signature, with no spaces and no parameter names:",
          {
            table: {
              columns: ["Signature", "Selector"],
              rows: [
                ["`transfer(address,uint256)`", "`a9059cbb`"],
                ["`approve(address,uint256)`", "`095ea7b3`"],
                ["`balanceOf(address)`", "`70a08231`"],
              ],
            },
          },
          "Event topics use the full 32-byte hash. For example, the ERC-20 `Transfer(address,address,uint256)` event's topic is the Keccak-256 of that exact string.",
        ],
      },
      {
        h: "Text vs bytes",
        body: [
          "This tool hashes the UTF-8 text you type. Solidity's `keccak256(abi.encodePacked(...))` and hashes of hex data (like `0x1234`) hash raw bytes instead, so typing a hex string here hashes its characters, not the bytes it represents. For signatures and strings, text hashing is exactly right.",
        ],
      },
    ],
    faq: [
      { q: "Is Keccak-256 the same as SHA3-256?", a: "No. Ethereum uses the original Keccak padding; SHA3-256 uses NIST's final padding. The empty string hashes to c5d24601… with Keccak-256 and a7ffc6f8… with SHA3-256. Use the SHA3-256 Hash Generator for the standard version." },
      { q: "How do I verify my selector is right?", a: "Hash the signature with no spaces, for example transfer(address,uint256), and compare the first 8 hex characters with your ABI." },
      { q: "Can I derive an Ethereum address from a public key here?", a: "Not directly: an address is the hash of the raw 64-byte public key, not of its text. Use a library such as ethers.js or viem for that." },
      { q: "How do I compute it in code?", a: "With ethers.js, `ethers.id('transfer(address,uint256)')`; with viem, `keccak256(toBytes('...'))`; in Python, `Web3.keccak(text='...')`." },
      { q: "Can I see other hashes too?", a: "The Hash Generator (All Algorithms) shows Keccak-256 alongside SHA-2, SHA-3 and BLAKE." },
    ],
  },
};
