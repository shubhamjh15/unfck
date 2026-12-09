import type { Guide } from "./types";

const EXACT = "Your text is hashed exactly as typed, encoded as UTF-8: a trailing space or line break changes the whole result. Everything runs in your browser, so the text is never sent anywhere.";

export const HASH_GUIDES_2: Record<string, Guide> = {
  "sha224-hash-generator": {
    title: "SHA-224 Hash Generator: Text to SHA-224",
    description: "Generate the 56-character SHA-224 hash of any text. Known values, how SHA-224 relates to SHA-256, and the commands that produce the same result.",
    intro: [
      "Paste text to get its SHA-224 hash, a 56-character hex digest. SHA-224 is part of the SHA-2 family: it runs the same algorithm as SHA-256 with different starting values, then keeps only the first 224 bits.",
      "You'll rarely choose SHA-224 for new work. It exists to give a 112-bit security level, matched to 2048-bit RSA keys and the P-224 curve, and it turns up when a protocol, test suite or legacy system names it. " + EXACT,
    ],
    steps: ["Type or paste the text.", "Choose lowercase or uppercase hex.", "Copy the 56-character hash."],
    sections: [
      {
        h: "Known SHA-224 values",
        body: [
          {
            table: {
              columns: ["Input", "SHA-224"],
              rows: [
                ["(empty string)", "`d14a028c2a3a2bc9476102bb288234c415a2b01f828ea62ac5b3e42f`"],
                ["hello", "`ea09ae9cc6768c50fcee903ed054556e5bfc8347907f12598aa24193`"],
                ["123456789", "`9b3e61bf29f17c75572fae2e86e17809a4513d07c8a18152acf34521`"],
              ],
            },
          },
          "SHA-224 is not the first 56 characters of the SHA-256 hash. Because the starting values differ, the two outputs share nothing. If you truncated a SHA-256 hash and it doesn't match, that's why.",
        ],
      },
      {
        h: "Producing the same hash elsewhere",
        body: [
          {
            list: [
              "Linux: `printf '%s' 'hello' | sha224sum`.",
              "macOS: `printf '%s' 'hello' | shasum -a 224`.",
              "OpenSSL: `printf '%s' 'hello' | openssl dgst -sha224`.",
              "Python: `hashlib.sha224(b'hello').hexdigest()`.",
            ],
          },
          "Use `printf` rather than `echo`: `echo` adds a line break, which gives a different hash from the one this page shows for the same word.",
        ],
      },
    ],
    faq: [
      { q: "Is SHA-224 secure?", a: "Yes. It has no known practical weakness. Its 112-bit collision resistance is lower than SHA-256's 128 bits, so pick the SHA-256 Hash Generator for new designs unless a spec asks for SHA-224." },
      { q: "Why does the Web Crypto API not offer SHA-224?", a: "Browsers' built-in `crypto.subtle.digest` only supports SHA-1, SHA-256, SHA-384 and SHA-512. This page uses a WebAssembly implementation, which is why SHA-224 still works here." },
      { q: "Can I hash a file with SHA-224?", a: "Run `sha224sum file` on Linux. For SHA-256, SHA-512, BLAKE3 and others on any device, use the File Hash Generator." },
    ],
  },

  "sha384-hash-generator": {
    title: "SHA-384 Hash Generator: Text to SHA-384",
    description: "Generate the 96-character SHA-384 hash of any text, with known values. Plus how to turn it into a Subresource Integrity (SRI) value, which needs base64.",
    intro: [
      "Paste text to get its SHA-384 hash, 96 hex characters long. SHA-384 is SHA-512 with different starting values, cut to 384 bits. You'll meet it in TLS 1.3 cipher suites such as `TLS_AES_256_GCM_SHA384`, in high-assurance government profiles, and most often in the `integrity` attribute of script and stylesheet tags.",
      "Because the output is truncated, SHA-384 is not vulnerable to length-extension attacks, which affect plain SHA-256 and SHA-512 when they're misused as a keyed hash. " + EXACT,
    ],
    steps: ["Type or paste the text.", "Choose lowercase or uppercase hex.", "Copy the 96-character hash."],
    sections: [
      {
        h: "Known SHA-384 values",
        body: [
          {
            table: {
              columns: ["Input", "SHA-384 (first 32 of 96 characters)"],
              rows: [
                ["(empty string)", "`38b060a751ac96384cd9327eb1b1e36a…`"],
                ["hello", "`59e1748777448c69de6b800d7a33bbfb…`"],
              ],
            },
          },
        ],
      },
      {
        h: "SHA-384 for Subresource Integrity",
        body: [
          "SRI attributes look like `integrity=\"sha384-WeF0h3dE…\"`. The part after the dash is the same digest, written in base64 instead of hex. You can't get it by running the hex through a text Base64 Encoder, because that encodes the hex characters rather than the raw digest bytes.",
          "Generate the real value from the exact file you serve:",
          { code: "openssl dgst -sha384 -binary script.js | openssl base64 -A" },
          "For the word hello, the hex digest on this page and the SRI form `sha384-WeF0h3dEjGnea4ANejO7+5/xtGPkQ1TDVTvNucZm+pASWjx5+QOXvfX2oT3oKGhP` are the same 48 bytes. Any change to the file, even a re-minification, changes the value, and the browser will then refuse to run the script.",
        ],
      },
    ],
    faq: [
      { q: "Is SHA-384 better than SHA-256?", a: "It has a larger security margin and resists length extension, and on 64-bit processors without SHA hardware instructions it can be faster. For ordinary checksums SHA-256 is equally safe and more widely expected." },
      { q: "How do I get SHA-384 in JavaScript?", a: "`crypto.subtle.digest('SHA-384', new TextEncoder().encode(text))` returns the raw bytes; convert them to hex or base64 as needed." },
      { q: "How do I hash a downloaded file with SHA-384?", a: "Use `sha384sum file`, `shasum -a 384 file`, or `Get-FileHash file -Algorithm SHA384` in PowerShell. The Checksum Verifier also recognises a 96-character checksum and tests the file against SHA-384." },
    ],
  },

  "blake2b-hash-generator": {
    title: "BLAKE2b Hash Generator: BLAKE2b-512 Online",
    description: "Generate the BLAKE2b-512 hash of any text, matching b2sum and Python's hashlib. Why libsodium's BLAKE2b gives a different value, with test vectors.",
    intro: [
      "Paste text to get its BLAKE2b hash. This page outputs BLAKE2b-512: 128 hex characters, the same as `b2sum` from GNU coreutils and `hashlib.blake2b()` in Python with default settings.",
      "BLAKE2 (2012, RFC 7693) was designed to be faster than MD5 in software while matching SHA-3's security. It sits inside Argon2, libsodium's generic hash and, as the BLAKE2s variant, WireGuard. " + EXACT,
    ],
    steps: ["Type or paste the text.", "Choose lowercase or uppercase hex.", "Copy the 128-character hash."],
    sections: [
      {
        h: "Known BLAKE2b-512 values",
        body: [
          {
            table: {
              columns: ["Input", "BLAKE2b-512 (first 32 of 128 characters)"],
              rows: [
                ["(empty string)", "`786a02f742015903c6c6fd852552d272…`"],
                ["hello", "`e4cfa39a3d37be31c59609e807970799…`"],
              ],
            },
          },
        ],
      },
      {
        h: "Why your BLAKE2b hash doesn't match",
        body: [
          "BLAKE2b writes the output length into its own setup, so BLAKE2b-256 is not the first half of BLAKE2b-512. The two values are completely unrelated. For hello, BLAKE2b-256 is `324dcf027dd4a30a…`, nothing like the 512-bit value above.",
          {
            table: {
              columns: ["Library or tool", "Default output", "Matches this page?"],
              rows: [
                ["`b2sum` (coreutils)", "512 bits", "Yes"],
                ["Python `hashlib.blake2b()`", "512 bits", "Yes"],
                ["libsodium `crypto_generichash`", "256 bits", "No: set the output length to 64 bytes"],
                ["`b2sum -l 256`", "256 bits", "No"],
                ["BLAKE2s (32-bit variant)", "256 bits", "No: a different algorithm"],
              ],
            },
          },
          "A key, salt or personalisation string also changes the output. This page uses none of them, which is the unkeyed default.",
        ],
      },
    ],
    faq: [
      { q: "BLAKE2b or BLAKE3?", a: "BLAKE3 is newer and faster, especially on large files, because it splits work across CPU cores. BLAKE2b is the safer pick when you need to match an existing system or a standard such as RFC 7693. Try the BLAKE3 Hash Generator to compare." },
      { q: "Is BLAKE2b secure for passwords?", a: "No, it's fast on purpose. Use the Argon2 Hash Generator, which is built on BLAKE2b but adds deliberate memory and time costs." },
      { q: "Can I see BLAKE2b next to other hashes?", a: "Yes. The Hash Generator (All Algorithms) shows BLAKE2b-512, BLAKE2s-256, BLAKE3 and about twenty other algorithms for the same text." },
    ],
  },

  "blake3-hash-generator": {
    title: "BLAKE3 Hash Generator: Fast BLAKE3 Online",
    description: "Generate the BLAKE3 hash of any text: 64 hex characters, matching b3sum. Known values, why BLAKE3 is so fast, and when to choose it over SHA-256.",
    intro: [
      "Paste text to get its BLAKE3 hash. The output is BLAKE3's default 256-bit digest, 64 hex characters, identical to what the official `b3sum` tool prints.",
      "BLAKE3 (2020) splits input into 1 KiB chunks arranged in a tree, so it can hash many chunks at once with SIMD instructions and several CPU cores. On large files it's typically several times faster than SHA-256 in software while staying a cryptographic hash. " + EXACT,
    ],
    steps: ["Type or paste the text.", "Choose lowercase or uppercase hex.", "Copy the 64-character hash."],
    sections: [
      {
        h: "Known BLAKE3 values",
        body: [
          {
            table: {
              columns: ["Input", "BLAKE3"],
              rows: [
                ["(empty string)", "`af1349b9f5f9a1a6a0404dea36dcc9499bcb25c9adc112b7cc9a93cae41f3262`"],
                ["hello", "`ea8f163db38682925e4491c5e58d4bb3506ef8c14eb78a86e908c5624a67200f`"],
              ],
            },
          },
        ],
      },
      {
        h: "BLAKE3 compared",
        body: [
          {
            table: {
              columns: ["", "BLAKE3", "SHA-256", "BLAKE2b"],
              rows: [
                ["Default output", "256 bits", "256 bits", "512 bits"],
                ["Parallel hashing", "Yes, built into the design", "No", "Only via a separate tree mode"],
                ["Extendable output", "Yes, any length", "No", "No"],
                ["Hardware acceleration", "SIMD on most CPUs", "SHA extensions on many CPUs", "SIMD"],
                ["Standardised by", "Published spec, no NIST/IETF standard", "NIST FIPS 180-4", "RFC 7693"],
              ],
            },
          },
          "Choose BLAKE3 for your own pipelines (deduplication, content addressing, build caches, large-file integrity). Choose SHA-256 when an outside party, a compliance rule or a published checksum expects it.",
        ],
      },
      {
        h: "Using BLAKE3 elsewhere",
        body: [
          {
            list: [
              "Command line: `b3sum file`, from the official BLAKE3 project.",
              "Python: the `blake3` package (`pip install blake3`); it's not in `hashlib`.",
              "Rust: the `blake3` crate. JavaScript: WebAssembly libraries such as `hash-wasm`, which this page uses.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Is BLAKE3 secure?", a: "Yes. It builds on BLAKE2, whose predecessor BLAKE was a SHA-3 finalist, and has no known practical attacks. Like any fast hash, it's not for passwords; use the Argon2 Hash Generator for those." },
      { q: "Why is the output 64 characters if BLAKE3 can be any length?", a: "64 hex characters (256 bits) is the default and what `b3sum` prints. Longer outputs begin with the same 64 characters, a property most hashes don't have." },
      { q: "Can I hash files with BLAKE3?", a: "Yes. Pick BLAKE3 in the File Hash Generator, or use the File Comparator (Hash), which offers BLAKE3 as its fastest option for checking whether files are identical." },
    ],
  },

  "ripemd160-hash-generator": {
    title: "RIPEMD-160 Hash Generator: Text to RIPEMD-160",
    description: "Generate the 40-character RIPEMD-160 hash of text. Test vectors, its role in Bitcoin addresses (HASH160), and why a text hasher can't hash a public key.",
    intro: [
      "Paste text to get its RIPEMD-160 hash, a 40-character hex digest. RIPEMD-160 was designed in Belgium in 1996 as an open alternative to the NSA-designed SHA family. Today its best-known job is inside Bitcoin, where addresses are built from `RIPEMD160(SHA256(public key))`, often called HASH160.",
      EXACT,
    ],
    steps: ["Type or paste the text.", "Choose lowercase or uppercase hex.", "Copy the 40-character hash."],
    sections: [
      {
        h: "Known RIPEMD-160 values",
        body: [
          {
            table: {
              columns: ["Input", "RIPEMD-160"],
              rows: [
                ["(empty string)", "`9c1185a5c5e9fc54612808977ee8f548b2258d31`"],
                ["hello", "`108f07b8382412612c048d07d13f814118445acd`"],
                ["123456789", "`d3d0379126c1e5e0ba70ad6e5e53ff6aeab9f4fa`"],
              ],
            },
          },
          "RIPEMD-160 and SHA-1 both produce 40 hex characters, so a bare 40-character value could be either. The Checksum Verifier tries both when you paste one.",
        ],
      },
      {
        h: "Hashing bytes vs hashing text",
        body: [
          "This tool hashes the characters you type. If you paste a public key as hex, such as `02a1b2…`, it hashes those letters and digits as text, not the 33 bytes they stand for, so the result won't match a Bitcoin HASH160. For keys and transaction data, use a library that hashes raw bytes, for example `hashlib.new('ripemd160', bytes.fromhex(...))` in Python, where the OpenSSL build supports it.",
        ],
      },
    ],
    faq: [
      { q: "Is RIPEMD-160 secure?", a: "No practical collision or preimage attack is known on the full 160-bit version, but its 80-bit collision margin is small by modern standards. Use SHA-256 or BLAKE3 for new designs." },
      { q: "Why does Python say ripemd160 is unsupported?", a: "Python's `hashlib.new('ripemd160')` relies on OpenSSL, and some OpenSSL 3 builds don't enable RIPEMD-160 by default. Libraries such as `pycryptodome` include their own implementation." },
      { q: "Is RIPEMD-160 related to SHA-1?", a: "Only in shape. Both produce 160 bits and descend from MD4-style designs, but they are different algorithms with unrelated outputs. Compare them side by side in the Hash Generator (All Algorithms)." },
    ],
  },

  "whirlpool-hash-generator": {
    title: "Whirlpool Hash Generator: Text to Whirlpool",
    description: "Generate the 128-character Whirlpool hash of any text, with known values and command-line equivalents. Where Whirlpool is still used and what to pick instead.",
    intro: [
      "Paste text to get its Whirlpool hash, a 512-bit digest written as 128 hex characters. Whirlpool was designed in 2000 by Vincent Rijmen, co-designer of AES, and Paulo Barreto, and it's standardised in ISO/IEC 10118-3.",
      "It's uncommon today but still turns up in VeraCrypt volume settings, some PHP code (`hash('whirlpool', …)`) and older integrity databases. " + EXACT,
    ],
    steps: ["Type or paste the text.", "Choose lowercase or uppercase hex.", "Copy the 128-character hash."],
    sections: [
      {
        h: "Known Whirlpool values",
        body: [
          {
            table: {
              columns: ["Input", "Whirlpool (first 32 of 128 characters)"],
              rows: [
                ["(empty string)", "`19fa61d75522a4669b44e39c1d2e1726…`"],
                ["hello", "`0a25f55d7308eca6b9567a7ed3bd1b46…`"],
              ],
            },
          },
          "These values are for the final version of Whirlpool (2003). The original 2000 version and the interim Whirlpool-T give different results, so very old software may disagree.",
        ],
      },
      {
        h: "Whirlpool elsewhere",
        body: [
          {
            list: [
              "PHP: `hash('whirlpool', 'hello')`.",
              "Command line: `rhash --whirlpool file`, or `openssl dgst -whirlpool` on OpenSSL builds that include it (OpenSSL 3 moved it to the legacy provider).",
              "128-character checksums are ambiguous: SHA-512, SHA3-512 and BLAKE2b-512 are the same length. The Checksum Verifier tries all four.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Is Whirlpool secure?", a: "No practical attack on the full hash is known. It's slower than SHA-512 and has far less library support, so it's mostly kept for compatibility." },
      { q: "Should I use Whirlpool for passwords?", a: "No. Like any general hash it's fast. Use the Argon2 Hash Generator or the Bcrypt Hash Generator." },
      { q: "What should I use instead?", a: "SHA-512 if you want a 512-bit SHA-2 digest, or SHA3-512 if you want a different design from SHA-2. Try the SHA-512 Hash Generator or the SHA3-512 Hash Generator." },
    ],
  },

  "crc32-checksum-calculator": {
    title: "CRC-32 Checksum Calculator: Text to CRC32",
    description: "Calculate the CRC-32 checksum of text as 8 hex digits, the same CRC used by ZIP, gzip and PNG. Check values, decimal conversion, and why cksum differs.",
    intro: [
      "Paste text to get its CRC-32 checksum: 8 hex digits (32 bits). This is the standard CRC-32 used by ZIP archives, gzip, PNG chunks and Ethernet frames, the same value Python's `zlib.crc32` returns.",
      "CRC-32 catches accidental damage such as flipped bits and truncation. It isn't a security hash: anyone can craft data to hit any CRC value they like. " + EXACT,
    ],
    steps: ["Type or paste the text.", "Choose lowercase or uppercase hex.", "Copy the 8-digit checksum."],
    sections: [
      {
        h: "Check values",
        body: [
          {
            table: {
              columns: ["Input", "CRC-32", "As decimal"],
              rows: [
                ["(empty string)", "`00000000`", "0"],
                ["hello", "`3610a686`", "907060870"],
                ["123456789", "`cbf43926`", "3421780262"],
              ],
            },
          },
          "`cbf43926` for 123456789 is the official check value for this CRC variant (polynomial `0x04C11DB7`, reflected). If your implementation gives something else for that input, it uses a different variant.",
        ],
      },
      {
        h: "Why other tools disagree",
        body: [
          {
            table: {
              columns: ["Tool", "Shows", "Why it differs"],
              rows: [
                ["Python `zlib.crc32`", "An integer", "Same CRC, printed as decimal. Use `format(zlib.crc32(b'hello'), '08x')`"],
                ["`cksum` (Linux/macOS)", "A different number", "POSIX cksum uses another CRC construction and mixes in the length"],
                ["CRC-32C (iSCSI, ext4, Btrfs)", "A different value", "Different polynomial: `e3069283` for 123456789"],
                ["Signed 32-bit languages", "A negative number", "Same bits read as signed. Add 2³² to get the unsigned value"],
              ],
            },
          },
          "Text to Hex shows exactly which bytes your text contains, and Hex to Decimal converts the 8-digit result to the integer form some APIs expect.",
        ],
      },
    ],
    faq: [
      { q: "Can I get the CRC-32 of a file?", a: "Yes. Choose CRC-32 in the File Hash Generator. On Windows, 7-Zip's right-click CRC SHA menu shows it too." },
      { q: "Is CRC-32 good enough to verify downloads?", a: "It reliably catches random corruption, but not tampering. Use SHA-256 for downloads; the Checksum Verifier checks a file against a published value." },
      { q: "CRC-32 or Adler-32?", a: "CRC-32 detects errors better, especially on short inputs. Adler-32 is slightly faster and is what zlib streams carry; the Adler-32 Checksum Calculator computes it." },
    ],
  },

  "adler32-checksum-calculator": {
    title: "Adler-32 Checksum Calculator: Text to Adler32",
    description: "Calculate the Adler-32 checksum of text, the 8-hex-digit value zlib stores after compressed data. Check values, how it works, and its weakness on short inputs.",
    intro: [
      "Paste text to get its Adler-32 checksum, 8 hex digits. Mark Adler designed it for zlib (RFC 1950), where it's stored after every zlib-compressed stream, the format inside PNG image data, PDF streams and many network protocols.",
      "Adler-32 keeps two running sums modulo 65,521 and joins them. That makes it very fast, but weaker than CRC-32 at catching errors in short messages. " + EXACT,
    ],
    steps: ["Type or paste the text.", "Choose lowercase or uppercase hex.", "Copy the 8-digit checksum."],
    sections: [
      {
        h: "Check values",
        body: [
          {
            table: {
              columns: ["Input", "Adler-32"],
              rows: [
                ["(empty string)", "`00000001`"],
                ["hello", "`062c0215`"],
                ["123456789", "`091e01de`"],
              ],
            },
          },
          "Empty input gives `00000001`, not zero, because the first sum starts at 1. Seeing that value usually means nothing was hashed.",
        ],
      },
      {
        h: "Reading the two halves",
        body: [
          "The first four hex digits are the sum of all the sums (B), and the last four are 1 plus the sum of the bytes (A). For hello, the bytes add up to 532, so A is 533, hex `0215`, the right half of `062c0215`. With short text, A barely grows, which is why short inputs use only a small part of the possible values and collide more easily.",
        ],
      },
    ],
    faq: [
      { q: "Where is Adler-32 used?", a: "Mainly in zlib streams, and through them in PNG and PDF compression. Gzip files use CRC-32 instead; calculate that with the CRC-32 Checksum Calculator." },
      { q: "How do I compute Adler-32 in Python?", a: "`format(zlib.adler32(b'hello'), '08x')` returns `062c0215`." },
      { q: "Is Adler-32 a security hash?", a: "No. It only detects accidental changes. Use the SHA-256 Hash Generator when the value must resist deliberate tampering." },
    ],
  },

  "xxhash-generator": {
    title: "xxHash Generator: xxHash64 of Any Text",
    description: "Generate the xxHash64 of text (seed 0), matching xxhsum and the Python xxhash package. Check values, where xxHash is used, and why it's not cryptographic.",
    intro: [
      "Paste text to get its xxHash64 value, 16 hex characters, computed with the default seed of 0. That matches `xxhsum` with its default 64-bit mode and `xxhash.xxh64(...).hexdigest()` in Python.",
      "xxHash by Yann Collet is built purely for speed: it runs close to memory bandwidth and appears in Zstandard and LZ4 frame checksums, databases, game engines and hash tables. It's not cryptographic, so it can't stop deliberate collisions. " + EXACT,
    ],
    steps: ["Type or paste the text.", "Choose lowercase or uppercase hex.", "Copy the 16-character hash."],
    sections: [
      {
        h: "Check values (seed 0)",
        body: [
          {
            table: {
              columns: ["Input", "xxHash64", "xxHash32"],
              rows: [
                ["(empty string)", "`ef46db3751d8e999`", "`02cc5d05`"],
                ["hello", "`26c7827d889f6da3`", "`fb0077f9`"],
              ],
            },
          },
          "This page outputs xxHash64. The xxHash32, XXH3-64 and XXH3-128 variants each give different values; the Hash Generator (All Algorithms) shows all four.",
        ],
      },
      {
        h: "When to use xxHash and when not to",
        body: [
          {
            table: {
              columns: ["Good fit", "Wrong tool"],
              rows: [
                ["Cache keys and hash tables", "Passwords or secrets"],
                ["Spotting changed files in your own sync or build tool", "Verifying downloads from someone else"],
                ["Checksums inside a compressed format", "Signatures or anything an attacker could forge"],
              ],
            },
          },
          "A different seed gives a completely different hash. If your value doesn't match, check whether the other system uses a non-zero seed.",
        ],
      },
    ],
    faq: [
      { q: "Can I xxHash a file?", a: "Yes. Choose xxHash64 in the File Hash Generator. On the command line, `xxhsum file` prints the same value." },
      { q: "Why might a library return a number instead of hex?", a: "Many libraries return the 64-bit integer. Its hex form is what this page shows; convert with Decimal to Hex if needed, keeping in mind some languages print it as signed." },
      { q: "Is xxHash faster than CRC-32?", a: "In software, usually yes, and it distributes values better. CRC-32 is still preferred where a format or protocol specifies it; use the CRC-32 Checksum Calculator for those." },
    ],
  },

  "hmac-generator": {
    title: "HMAC Generator: HMAC-SHA256 Signatures Online",
    description: "Create HMAC-SHA256, SHA-384 or SHA-512 signatures with a secret key, in hex or base64. Debug Stripe, GitHub, Slack and Shopify webhook signatures.",
    intro: [
      "Enter a message and a secret key to get its HMAC: a signature that proves the message came from someone holding the key and wasn't changed on the way. HMAC-SHA256 signs most webhooks, many REST API requests and HS256 JSON Web Tokens.",
      "The key lives only in this page's memory: it's never stored or sent, and it's gone when you close the tab. Even so, prefer a test key over a production secret.",
    ],
    steps: [
      "Paste the exact message, byte for byte.",
      "Enter the secret key.",
      "Pick the hash (SHA-256 unless the service says otherwise) and the output format, hex or base64.",
      "Compare the result with the signature you received.",
    ],
    sections: [
      {
        h: "Check it works",
        body: [
          "Message `The quick brown fox jumps over the lazy dog` with key `key` and SHA-256 gives:",
          { code: "hex     f7bc83f430538424b13298e6aa6fb143ef4d59a14946175997479dbc2d1a3cd8\nbase64  97yD9DBThCSxMpjmqm+xQ+9NWaFJRhdZl0edvC0aPNg=" },
          "Both lines are the same 32 bytes. Services differ only in how they write them.",
        ],
      },
      {
        h: "What popular webhooks sign",
        body: [
          {
            table: {
              columns: ["Service", "Message to sign", "Output", "Header"],
              rows: [
                ["GitHub", "Raw request body", "Hex, prefixed `sha256=`", "`X-Hub-Signature-256`"],
                ["Stripe", "`timestamp.body` (the `t=` value, a dot, the body)", "Hex", "`Stripe-Signature` (`v1=`)"],
                ["Slack", "`v0:timestamp:body`", "Hex, prefixed `v0=`", "`X-Slack-Signature`"],
                ["Shopify", "Raw request body", "Base64", "`X-Shopify-Hmac-Sha256`"],
              ],
            },
          },
          "Most failed verifications come from signing a re-serialised body. Frameworks parse JSON and re-encode it with different spacing or key order, so the bytes no longer match. Sign the raw body exactly as it arrived.",
        ],
      },
      {
        h: "Keys that look like hex or base64",
        body: [
          "This tool uses your key as text, encoded as UTF-8, which is how Stripe, GitHub and Slack secrets are meant to be used. Some systems hand you a key that represents raw bytes in hex or base64 and expect you to decode it first. If yours does, a signature from the decoded bytes won't match one made from the text here; check the service's docs for which it means.",
        ],
      },
    ],
    faq: [
      { q: "What's the difference between HMAC and a plain hash?", a: "Anyone can compute a plain SHA-256; only key holders can compute the HMAC. Use the SHA-256 Hash Generator for checksums and HMAC for authenticity." },
      { q: "Is HMAC-SHA1 or HMAC-MD5 still safe?", a: "HMAC stays sound even with older hashes because collisions don't break it directly, so they're acceptable for legacy compatibility. Choose SHA-256 for anything new." },
      { q: "How do I make an HS256 JWT?", a: "An HS256 signature is an HMAC-SHA256 over the encoded header and payload, in base64url. The JWT Generator (HS256) builds the whole token, and the JWT Decoder shows what's inside one." },
      { q: "How do I compare signatures safely in code?", a: "Use a constant-time comparison such as `crypto.timingSafeEqual` in Node or `hmac.compare_digest` in Python, never `==`, so timing doesn't leak how many characters matched." },
    ],
  },

  "bcrypt-generator": {
    title: "Bcrypt Hash Generator: Hash a Password Online",
    description: "Hash a password with bcrypt and a fresh random salt, choosing the cost factor. How to read a $2a$ hash, the 72-byte limit, and which cost to choose.",
    intro: [
      "Type a password to get a bcrypt hash: a 60-character string with the algorithm, cost and random salt built in, ready to store in a database. Each hash uses a new 16-byte salt from your browser's secure random source, so the same password gives a different hash every time. That's expected, and verification still works.",
      "Hashing runs in WebAssembly on your device. Nothing is sent or stored. For a real account, generate the hash in your own application instead; this page is for tests, seed data and learning.",
    ],
    steps: ["Type the password.", "Set the cost factor (10 is the common default).", "Generate and copy the 60-character hash."],
    sections: [
      {
        h: "Reading a bcrypt hash",
        body: [
          "A bcrypt hash such as `$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy` has four parts:",
          {
            list: [
              "`$2a$` is the version.",
              "`10$` is the cost: 2¹⁰, or 1,024 rounds of key setup.",
              "The next 22 characters are the salt.",
              "The last 31 characters are the hash itself.",
            ],
          },
          "Versions `$2a$`, `$2b$` and `$2y$` work the same way for normal passwords, and libraries accept them interchangeably. This tool writes `$2a$`. The Bcrypt Verifier accepts all three.",
        ],
      },
      {
        h: "Choosing the cost",
        body: [
          "Each step of cost doubles the work for you and for an attacker. OWASP's current guidance is a cost of at least 10. Aim for the highest value that keeps a login under a few hundred milliseconds on your server.",
          {
            table: {
              columns: ["Cost", "Relative time", "Typical use"],
              rows: [
                ["4", "1×", "Unit tests only"],
                ["10", "64×", "Common default, OWASP minimum"],
                ["12", "256×", "Stronger default on modern servers"],
                ["14", "1,024×", "High-value accounts, if login latency allows"],
              ],
            },
          },
        ],
      },
      {
        h: "The 72-byte limit",
        body: [
          "bcrypt ignores everything after the first 72 bytes of a password, which silently weakens long passphrases. Accented letters and emoji take 2 to 4 bytes each, so the limit can arrive well before 72 characters. This tool refuses longer inputs rather than truncating them. For long passphrases, use Argon2.",
        ],
      },
    ],
    faq: [
      { q: "Why do I get a different hash every time?", a: "Because each hash has its own random salt. Verification reads the salt from the stored hash, so any of them will match the password. Test one in the Bcrypt Verifier." },
      { q: "Bcrypt or Argon2?", a: "Argon2id is the newer recommendation because it also uses lots of memory, which hurts GPU cracking. bcrypt is still acceptable and very widely supported. Try the Argon2 Hash Generator." },
      { q: "Can a bcrypt hash be reversed?", a: "No. An attacker can only guess passwords and hash each guess, and the cost factor makes every guess slow. Weak passwords still fall, so pair bcrypt with a strength check such as the Password Strength Checker." },
      { q: "Should I add a pepper or pre-hash?", a: "Only with care: pre-hashing to raw bytes can introduce null bytes that some bcrypt libraries truncate at. If you need long passwords, switching to Argon2 is cleaner." },
    ],
  },

  "argon2-generator": {
    title: "Argon2 Hash Generator: Argon2id Online",
    description: "Hash a password with Argon2id, setting memory, iterations and parallelism. Read the encoded $argon2id$ string, and use OWASP and RFC 9106 parameters.",
    intro: [
      "Type a password to get an Argon2id hash in the standard encoded form, starting `$argon2id$v=19$`. Argon2 won the Password Hashing Competition in 2015 and is specified in RFC 9106. Argon2id is the variant recommended for passwords.",
      "Its strength comes from memory: every hash must fill and revisit a large block of RAM, which makes cracking on GPUs and custom chips expensive. Each hash uses a fresh 16-byte random salt and a 32-byte output, computed in WebAssembly on your device. Nothing is sent anywhere.",
    ],
    steps: [
      "Type the password.",
      "Set memory in KiB, iterations (time cost) and parallelism.",
      "Generate and copy the encoded hash.",
    ],
    sections: [
      {
        h: "Reading the encoded hash",
        body: [
          { code: "$argon2id$v=19$m=65536,t=3,p=1$<salt>$<hash>" },
          {
            list: [
              "`v=19` is version 1.3 of the algorithm.",
              "`m=65536` is memory in KiB, here 64 MiB.",
              "`t=3` is the number of passes over that memory.",
              "`p=1` is the number of parallel lanes.",
              "Salt and hash are base64 without padding.",
            ],
          },
          "Because the settings travel inside the string, you can raise them later: new hashes use the new values, and old ones still verify with their own. Check any stored hash with the Argon2 Verifier.",
        ],
      },
      {
        h: "Which parameters to use",
        body: [
          {
            table: {
              columns: ["Source", "Memory (m)", "Iterations (t)", "Parallelism (p)"],
              rows: [
                ["OWASP minimum", "19,456 KiB (19 MiB)", "2", "1"],
                ["This page's default", "65,536 KiB (64 MiB)", "3", "1"],
                ["RFC 9106, lower-memory option", "65,536 KiB (64 MiB)", "3", "4"],
                ["RFC 9106, first choice", "2 GiB", "1", "4"],
              ],
            },
          },
          "Pick the most memory your servers can afford for concurrent logins, then raise iterations until a hash takes roughly 200 to 500 ms. In a browser tab, very large memory settings may fail or freeze the page.",
        ],
      },
    ],
    faq: [
      { q: "Argon2id, Argon2i or Argon2d?", a: "Argon2id for passwords. It blends Argon2i's resistance to side-channel attacks with Argon2d's resistance to GPU cracking." },
      { q: "Why does the same password give different hashes?", a: "Each hash has a new random salt. Verification takes the salt and settings from the stored string, so every one of them matches the right password." },
      { q: "How does Argon2 compare with bcrypt and PBKDF2?", a: "Argon2id is memory-hard, so it holds up best against GPUs. bcrypt is a solid, widely supported second choice. PBKDF2 is mainly used where FIPS compliance requires it; see PBKDF2 Key Derivation and the Bcrypt Hash Generator." },
    ],
  },

  "pbkdf2-generator": {
    title: "PBKDF2 Key Derivation: PBKDF2-SHA256 Online",
    description: "Derive a key from a password with PBKDF2 (SHA-256, SHA-512 or SHA-1) and your own salt and iterations. Includes a WPA2 Wi-Fi test vector and OWASP counts.",
    intro: [
      "PBKDF2 stretches a password into a key by running HMAC thousands of times with a salt. It's specified in RFC 8018, built into every major platform, and used for Wi-Fi WPA2 keys, encrypted archives and FIPS-compliant password storage.",
      "Enter a password, an optional salt (left empty, a random 16-byte salt is generated and shown), the iteration count, hash and key length. Derivation runs in your browser's Web Crypto API, and nothing is sent anywhere.",
    ],
    steps: [
      "Type the password.",
      "Enter a salt, or leave it empty for a random one.",
      "Set iterations, hash and key length in bytes.",
      "Copy the hex key, and keep the salt and iteration count with it.",
    ],
    sections: [
      {
        h: "Reproduce a real test vector",
        body: [
          "WPA2 turns a Wi-Fi passphrase into a 256-bit key with PBKDF2-HMAC-SHA1, using the network name (SSID) as the salt and 4,096 iterations. The IEEE 802.11i test vector is passphrase `password` with SSID `IEEE`. Set salt to IEEE, iterations to 4096, hash to SHA-1 and length to 32, and you'll get:",
          { code: "f42c6fc52df0ebef9ebb4b90b38a5f902e83fe1b135a70e23aed762e9710a12e" },
          "For a SHA-256 check, password `password`, salt `salt`, 1 iteration and 32 bytes gives `120fb6cffcf8b32c43e7225256c4f837a86548c92ccc35480805987cb70be17b`.",
        ],
      },
      {
        h: "How many iterations",
        body: [
          {
            table: {
              columns: ["Hash", "OWASP minimum for password storage"],
              rows: [
                ["HMAC-SHA256", "600,000"],
                ["HMAC-SHA512", "210,000"],
                ["HMAC-SHA1", "1,300,000"],
              ],
            },
          },
          "These counts are high because PBKDF2 uses almost no memory, so GPUs can run many guesses in parallel. If you're free to choose, Argon2id resists that far better.",
        ],
      },
      {
        h: "Storing the result",
        body: [
          "Unlike bcrypt and Argon2, PBKDF2 gives you a bare key, not a self-describing string. To verify a password later you need the salt, the iteration count, the hash and the length, so store them together, as in `pbkdf2_sha256$600000$<salt>$<key>`. The salt typed into this tool is used as UTF-8 text; a random salt is shown as hex bytes.",
        ],
      },
    ],
    faq: [
      { q: "Is PBKDF2 still secure?", a: "Yes, with enough iterations, and it's the FIPS-approved option. Its weakness is low memory use. For new systems without FIPS constraints, the Argon2 Hash Generator is the stronger choice." },
      { q: "What key length should I choose?", a: "Match what you'll use the key for: 32 bytes for AES-256 or a 256-bit stored hash. Asking for more than the hash's output size makes PBKDF2 run extra full rounds with no added security." },
      { q: "Can I use PBKDF2 output as an HMAC key?", a: "Yes. Derived keys are often fed to HMAC or AES. If your HMAC tool reads keys as text, as the HMAC Generator does, convert carefully, because the derived key is raw bytes shown as hex." },
    ],
  },

  "hash-generator": {
    title: "Hash Generator: MD5, SHA-256, SHA-3 & 20+ More",
    description: "Hash text with 24 algorithms at once: MD5, SHA-1, SHA-2, SHA-3, Keccak, BLAKE2, BLAKE3, RIPEMD, Whirlpool, SM3, CRC and xxHash. Identify an unknown hash.",
    intro: [
      "Type text once and see its hash in 24 algorithms side by side, from MD5 and SHA-256 to SHA-3, BLAKE3 and xxHash. It's the quickest way to find which algorithm produced a hash you've been given, or to grab several digests of the same input.",
      EXACT,
    ],
    steps: ["Type or paste the text.", "Choose lowercase or uppercase hex.", "Copy any row, or the whole list."],
    sections: [
      {
        h: "Identify a hash by its length",
        body: [
          "If you have a hash and know the input it came from, type the input here and look for a matching row. If you only have the hash, its length narrows things down:",
          {
            table: {
              columns: ["Hex length", "Likely algorithms"],
              rows: [
                ["8", "CRC-32, CRC-32C, Adler-32, xxHash32"],
                ["16", "xxHash64, XXH3-64"],
                ["32", "MD5, XXH3-128"],
                ["40", "SHA-1, RIPEMD-160"],
                ["56", "SHA-224, SHA3-224"],
                ["64", "SHA-256, SHA3-256, Keccak-256, BLAKE2s, BLAKE3, SM3"],
                ["96", "SHA-384, SHA3-384"],
                ["128", "SHA-512, SHA3-512, BLAKE2b-512, Whirlpool"],
              ],
            },
          },
          "Strings starting with `$2a$`, `$argon2id$` or `$6$` aren't plain hashes but password hashes with a salt inside, and can't be reproduced by hashing the password here.",
        ],
      },
      {
        h: "Which algorithm for which job",
        body: [
          {
            table: {
              columns: ["Job", "Use", "Avoid"],
              rows: [
                ["Download checksums", "SHA-256", "MD5, SHA-1 (forgeable)"],
                ["Your own fast integrity checks", "BLAKE3, xxHash64", "CRC-32 on large data"],
                ["Ethereum and Solidity", "Keccak-256", "SHA3-256 (a different padding)"],
                ["Passwords", "Argon2id, bcrypt", "Every algorithm on this page"],
                ["Signing API messages", "HMAC-SHA256", "A plain hash of secret + message"],
              ],
            },
          },
          "Single-algorithm pages add test vectors and command-line equivalents: SHA-256 Hash Generator, MD5 Hash Generator, Keccak-256 Hash Generator and BLAKE3 Hash Generator.",
        ],
      },
    ],
    faq: [
      { q: "Can any of these hashes be decrypted?", a: "No. Hashes are one-way. Online “decrypters” only look up precomputed hashes of common inputs, which is why short or common values are guessable." },
      { q: "How do I hash a file instead of text?", a: "Use the File Hash Generator. It reads files in chunks on your device, so large files work and nothing is uploaded." },
      { q: "Why doesn't my hash match any row?", a: "Usually the input differs by an invisible character: a trailing line break, Windows CRLF line endings or a byte-order mark. Otherwise the hash may be keyed (HMAC) or salted." },
    ],
  },

  "file-hash-generator": {
    title: "File Hash Generator: SHA-256, MD5 & BLAKE3",
    description: "Hash files with SHA-256, SHA-512, SHA-1, MD5, BLAKE3, SHA3-256, CRC-32 or xxHash64 on your device. Handles huge files and outputs sha256sum format.",
    intro: [
      "Drop one or more files to get their checksums. Choose SHA-256, SHA-512, SHA-1, MD5, BLAKE3, SHA3-256, CRC-32 or xxHash64. Files are read in 4 MB chunks, so multi-gigabyte ISOs and videos work without loading everything into memory, and the progress bar shows real bytes hashed.",
      "Nothing is uploaded. Hashing happens on your device in WebAssembly, so it's safe for private documents, and as fast as your disk and processor allow.",
    ],
    steps: ["Drop one or more files.", "Pick the algorithm, and upper- or lowercase.", "Copy the table, or the text list in sha256sum format."],
    sections: [
      {
        h: "A checksum list you can verify later",
        body: [
          "The text output puts each hash, two spaces and the file name on one line, exactly the layout `sha256sum` uses. Save it as `SHA256SUMS` and anyone can check the files later:",
          { code: "sha256sum -c SHA256SUMS     # Linux\nshasum -a 256 -c SHA256SUMS # macOS" },
          "The same works with `md5sum -c` and `sha512sum -c` if you choose those algorithms.",
        ],
      },
      {
        h: "Which algorithm to choose",
        body: [
          {
            table: {
              columns: ["Algorithm", "Choose it when"],
              rows: [
                ["SHA-256", "Publishing or checking checksums, the safe default"],
                ["SHA-512", "A project publishes SHA-512 sums, as many Linux distributions do"],
                ["BLAKE3", "You want the fastest secure hash for your own large files"],
                ["MD5 / SHA-1", "Only to match an old published checksum"],
                ["CRC-32 / xxHash64", "Quick corruption checks where security doesn't matter"],
              ],
            },
          },
          "Hashes depend only on the bytes, not the name or date. Renaming a file doesn't change its hash; re-saving or re-compressing it almost always does.",
        ],
      },
    ],
    faq: [
      { q: "How do I check a download against a published checksum?", a: "Use the Checksum Verifier: drop the file, paste the published value and it tells you whether they match, working out the algorithm from the length." },
      { q: "How can I tell if two files are identical?", a: "Hash both and compare, or use the File Comparator (Hash), which does it in one step. For many files, the Duplicate File Checker groups identical ones." },
      { q: "What do built-in tools show for comparison?", a: "Windows PowerShell's `Get-FileHash` shows uppercase SHA-256 by default; tick Uppercase here to match. Linux and macOS print lowercase." },
    ],
  },

  "checksum-verifier": {
    title: "Checksum Verifier: Check a File's SHA-256 or MD5",
    description: "Verify a download against its published SHA-256, SHA-512, SHA-1 or MD5 checksum. Detects the algorithm from the length. Files never leave your device.",
    intro: [
      "Drop a downloaded file, paste the checksum from the publisher's site, and get a clear Match or No match. The verifier ignores spaces and case, works out the algorithm from the checksum's length, and hashes the file on your device without uploading it.",
      "A match proves your copy is byte-for-byte the file the checksum was made from. That catches broken downloads, and with a strong hash such as SHA-256 from a trustworthy page, it catches tampered mirrors too.",
    ],
    steps: [
      "Drop the downloaded file.",
      "Paste the expected checksum (hex) from the download page.",
      "Leave the algorithm on Detect, or pick it yourself.",
      "Read the result.",
    ],
    sections: [
      {
        h: "How detection works",
        body: [
          {
            table: {
              columns: ["Checksum length", "Algorithms tried, in order"],
              rows: [
                ["8", "CRC-32, Adler-32"],
                ["32", "MD5"],
                ["40", "SHA-1, RIPEMD-160"],
                ["56", "SHA-224, SHA3-224"],
                ["64", "SHA-256, SHA3-256, BLAKE2s, BLAKE3"],
                ["96", "SHA-384, SHA3-384"],
                ["128", "SHA-512, SHA3-512, BLAKE2b, Whirlpool"],
              ],
            },
          },
          "It stops at the first match and tells you which algorithm it was. For a 64-character value, a mismatch means the file was checked against all four candidates.",
        ],
      },
      {
        h: "If it says No match",
        body: [
          {
            list: [
              "Download again. An interrupted or proxy-altered download is the most common cause.",
              "Make sure the checksum is for the same file and version, for example the x64 installer and not the ARM one.",
              "Check the checksum is hex. Values in base64, like npm's `sha512-…` integrity strings or SRI hashes, need converting first.",
              "Don't trust a checksum served from the same compromised mirror as the file. Prefer the project's own HTTPS site or a signed checksum file.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Is MD5 good enough for verifying downloads?", a: "It catches accidental corruption reliably but can't rule out deliberate tampering, because MD5 collisions are easy to make. Prefer SHA-256 when the publisher offers it." },
      { q: "How do I verify without this tool?", a: "Windows: `Get-FileHash file` in PowerShell. macOS: `shasum -a 256 file`. Linux: `sha256sum file`. Then compare by eye, or paste both values into the Hash Comparator." },
      { q: "Can I get the checksum without comparing?", a: "Yes, use the SHA-256 File Checksum or the File Hash Generator to compute and copy it." },
    ],
  },

  "sha256-file-checksum": {
    title: "SHA-256 File Checksum: sha256sum Online",
    description: "Get the SHA-256 checksum of any file, even multi-gigabyte ones, without uploading it. Same output as sha256sum, Get-FileHash and shasum -a 256.",
    intro: [
      "Drop one or more files to get each one's SHA-256 checksum, the 64-character value most software projects publish next to their downloads. The output matches `sha256sum` on Linux, `shasum -a 256` on macOS and `Get-FileHash` in Windows PowerShell.",
      "Files are read in 4 MB chunks on your device and never uploaded, so it's safe for private files and works on large disk images.",
    ],
    steps: ["Drop the files.", "Tick Uppercase if you're matching Windows output.", "Copy the checksums."],
    sections: [
      {
        h: "Same result on every system",
        body: [
          {
            table: {
              columns: ["System", "Command", "Output case"],
              rows: [
                ["Linux", "`sha256sum file.iso`", "Lowercase"],
                ["macOS", "`shasum -a 256 file.iso`", "Lowercase"],
                ["Windows PowerShell", "`Get-FileHash file.iso`", "Uppercase"],
                ["Windows cmd", "`certutil -hashfile file.iso SHA256`", "Lowercase"],
              ],
            },
          },
          "Case doesn't matter: `AB12` and `ab12` are the same hash. The text output here uses the `hash  filename` layout, so a saved list works with `sha256sum -c`.",
        ],
      },
      {
        h: "Publishing checksums for your own files",
        body: [
          "If you share installers, datasets or backups, post the SHA-256 alongside them on a page you control over HTTPS. Recipients can then confirm they got exactly your file with the Checksum Verifier. Recompute the checksum after every rebuild, because even identical source code rarely produces byte-identical archives.",
        ],
      },
    ],
    faq: [
      { q: "Does renaming a file change its SHA-256?", a: "No. Only the contents count. Editing, re-saving or re-zipping the file changes it." },
      { q: "Can I use other algorithms?", a: "Yes. The File Hash Generator offers SHA-512, BLAKE3, MD5 and more, and the SHA-512 File Checksum and MD5 File Checksum are one-click versions." },
      { q: "How do I hash text rather than a file?", a: "Use the SHA-256 Hash Generator. A file's hash equals the text's hash only if the file has exactly those bytes, with no trailing line break." },
    ],
  },

  "hash-comparator": {
    title: "Hash Comparator: Compare Two Checksums",
    description: "Paste two hashes or checksums and see instantly whether they match, ignoring case, spaces and colons. Built for long SHA-256 values and cert fingerprints.",
    intro: [
      "Paste two hashes, one in each box, and get a clear Match or No match. Comparing 64-character checksums by eye is how mistakes slip through: the start and end match, but a character in the middle doesn't.",
      "The comparison ignores upper and lower case, spaces, line breaks and colons, so `AB:CD:EF` and `abcdef` count as the same. That covers PowerShell's uppercase output, checksums split across lines and certificate fingerprints written with colons.",
    ],
    steps: ["Paste the first hash.", "Paste the second hash.", "Read Match or No match."],
    sections: [
      {
        h: "What it doesn't ignore",
        body: [
          {
            list: [
              "A different algorithm. A SHA-1 and a SHA-256 of the same file never match; check both are the same length.",
              "Prefixes such as `sha256=` or `sha512-`. Remove them before pasting.",
              "Base64 against hex. The same digest written in each form won't match as text.",
            ],
          },
        ],
      },
      {
        h: "Related checks",
        body: [
          "To check a file against a published checksum in one go, use the Checksum Verifier. To compare two pieces of text by their hashes, use the Text Hash Comparator. To check whether whole files are identical, use the File Comparator (Hash).",
        ],
      },
    ],
    faq: [
      { q: "Is it safe to paste checksums here?", a: "Yes. The comparison happens in your browser, and checksums aren't secret anyway. Don't paste passwords or secret keys into any comparison tool." },
      { q: "Why would two checksums of the same file differ?", a: "Different algorithms, a different file version, or a corrupted download. Recompute with the File Hash Generator to see which." },
      { q: "Can it compare certificate fingerprints?", a: "Yes. Fingerprints such as `5E:FF:56:…` match the same value written without colons in either case." },
    ],
  },
};
