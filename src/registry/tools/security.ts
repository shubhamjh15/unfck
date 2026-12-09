import { family, opt, tool } from "../define";
import type { ToolDef } from "../types";

const e = family("security", "encode", "text", { live: true });
const ed = family("developer", "encode", "text", { live: true });
const h = family("security", "hash", "text", { live: true, capabilities: ["wasm"], processingMode: "browser-api" });
const hf = family("security", "hash", "file", { capabilities: ["wasm"], processingMode: "wasm-worker", inputFormats: ["any"], accept: "*/*" });

const caseOpt = opt.check("upper", "Uppercase hex");

const hashTool = (algo: string, label: string, id: string, extra: Partial<ToolDef> = {}) =>
  h(id, `${label} Hash Generator`, `Generate a ${label} hash of any text.`, {
    processor: "text-hash",
    params: { algo },
    options: [caseOpt],
    keywords: [label.toLowerCase(), `${label} hash`, "hash", "digest", "checksum"],
    aliases: [`${label} generator`, `${label} online`, `${label.toLowerCase()} encrypt`],
    about: `Computes the ${label} digest of your text encoded as UTF-8. The same input always gives the same hash, and a hash cannot be turned back into the text: hashing is one-way, not encryption.`,
    related: ["hash-generator", "file-hash-generator", "hmac-generator"],
    ...extra,
  });

export const securityTools: ToolDef[] = [
  /* --- encoding --- */
  ed("base64-encoder", "Base64 Encoder", "Encode text to Base64 (UTF-8 safe, optional URL-safe).", {
    options: [opt.check("urlSafe", "URL-safe (- _ and no padding)"), opt.check("wrap", "Wrap at 76 characters (MIME)")],
    keywords: ["base64 encode", "btoa"], aliases: ["text to base64", "encode base64"], isFeatured: true,
    about: "Text is first encoded as UTF-8, so emoji and accented letters round-trip correctly (plain btoa() fails on them). Base64 is an encoding, not encryption: anyone can decode it.",
    related: ["base64-decoder", "image-to-base64", "base64-to-image"],
  }),
  ed("base64-decoder", "Base64 Decoder", "Decode Base64 (standard or URL-safe) back to text.", { keywords: ["base64 decode", "atob"], aliases: ["base64 to text", "decode base64"], related: ["base64-encoder", "base64-to-image"] }),
  ed("url-encoder", "URL Encoder", "Percent-encode text for URLs and query strings.", { options: [opt.select("mode", "Encode as", [["component", "Query value / path segment (encodeURIComponent)"], ["uri", "Whole URL (encodeURI)"], ["form", "Form data (spaces as +)"]])], keywords: ["percent encoding", "urlencode"], aliases: ["encode url", "url escape"], related: ["url-decoder", "url-parser"] }),
  ed("url-decoder", "URL Decoder", "Decode %XX percent-encoded URLs and query strings.", { options: [opt.check("plusAsSpace", "Treat + as space", true)], keywords: ["percent decoding", "urldecode"], aliases: ["decode url", "url unescape"], related: ["url-encoder", "url-parser"] }),
  ed("html-entity-encoder", "HTML Entity Encoder", "Escape <, >, &, quotes and optionally all non-ASCII characters.", { options: [opt.select("mode", "Escape", [["basic", "Only HTML-special characters"], ["named", "Also non-ASCII (named where possible)"], ["decimal", "Also non-ASCII (&#123;)"], ["hex", "Also non-ASCII (&#x7B;)"]])], keywords: ["html escape", "encode html"], aliases: ["html encoder", "escape html"], related: ["html-entity-decoder"] }),
  ed("html-entity-decoder", "HTML Entity Decoder", "Turn &amp;, &#39; and &eacute; back into characters.", { keywords: ["html unescape", "decode html"], aliases: ["html decoder", "unescape html"], related: ["html-entity-encoder", "remove-html-tags"] }),
  ed("text-to-binary", "Text to Binary", "Convert text to 8-bit binary (UTF-8 bytes).", { options: [opt.select("separator", "Separate bytes", [["space", "With spaces"], ["none", "No separator"]])], keywords: ["binary code", "01"], aliases: ["binary translator", "text to 0 and 1"], related: ["binary-to-text", "text-to-hex"] }),
  ed("binary-to-text", "Binary to Text", "Decode 8-bit binary back to text.", { keywords: ["binary decoder", "binary translator"], related: ["text-to-binary"] }),
  ed("text-to-hex", "Text to Hex", "Convert text to hexadecimal UTF-8 bytes.", { options: [opt.select("separator", "Separator", [["none", "None"], ["space", "Space"], ["colon", "Colon"]]), opt.check("upper", "Uppercase")], keywords: ["hex encode", "hexadecimal"], aliases: ["string to hex"], related: ["hex-to-text", "text-to-binary"] }),
  ed("hex-to-text", "Hex to Text", "Decode hexadecimal bytes back to text.", { keywords: ["hex decode"], aliases: ["hex to string", "hex to ascii"], related: ["text-to-hex"] }),
  ed("text-to-ascii", "Text to ASCII Codes", "Show the character code of every character (decimal, hex or octal).", { options: [opt.select("base", "Base", [["10", "Decimal"], ["16", "Hexadecimal"], ["8", "Octal"]])], keywords: ["ascii code", "char code", "character codes"], aliases: ["ascii converter"], related: ["ascii-to-text", "unicode-inspector"] }),
  ed("ascii-to-text", "ASCII Codes to Text", "Turn character codes like 72 105 back into text.", { options: [opt.select("base", "Base", [["10", "Decimal"], ["16", "Hexadecimal"], ["8", "Octal"]])], keywords: ["char codes to text"], related: ["text-to-ascii"] }),
  ed("unicode-escape", "Unicode Escape Converter", "Turn characters into \\u escapes, U+ notation, CSS or HTML escapes.", { options: [opt.select("format", "Format", [["js", "\\uXXXX (JS/JSON/Java)"], ["es6", "\\u{X} (ES6)"], ["u+", "U+XXXX"], ["css", "CSS \\XXXX"], ["html", "HTML &#xXXXX;"]]), opt.check("all", "Escape ASCII too")], keywords: ["unicode converter", "escape unicode"], aliases: ["unicode converter", "unicode text converter"], related: ["unicode-unescape", "unicode-inspector"] }),
  ed("unicode-unescape", "Unicode Unescape", "Turn \\uXXXX, \\u{X}, \\xXX and U+XXXX back into characters.", { keywords: ["decode unicode escapes"], related: ["unicode-escape"] }),
  ed("unicode-inspector", "Unicode Inspector", "See every character's code point, UTF-8 bytes and type.", { keywords: ["code point", "character info", "invisible characters"], aliases: ["unicode lookup", "character inspector"], related: ["unicode-escape", "text-cleaner"] }),
  e("rot13", "ROT13 Encoder / Decoder", "Rotate letters by 13. Running it twice gives back the original.", { keywords: ["rot13", "rotate"], aliases: ["rot13 decoder", "rot13 encoder"], related: ["caesar-cipher", "rot47"] }),
  e("rot47", "ROT47 Encoder / Decoder", "Rotate printable ASCII by 47, scrambling digits and symbols too.", { keywords: ["rot47"], related: ["rot13"] }),
  e("caesar-cipher", "Caesar Cipher", "Shift letters by a fixed amount to encode or decode.", { options: [opt.num("shift", "Shift", 3, { min: -25, max: 25 }), opt.select("mode", "Mode", [["encode", "Encode"], ["decode", "Decode"]])], keywords: ["shift cipher", "caesar"], aliases: ["caesar decoder"], limitations: ["A historical cipher. It offers no security."], related: ["vigenere-cipher", "rot13", "atbash-cipher"] }),
  e("vigenere-cipher", "Vigen\u00e8re Cipher", "Encode or decode with a keyword-based Vigen\u00e8re cipher.", { options: [opt.text("key", "Key", "LEMON"), opt.select("mode", "Mode", [["encode", "Encode"], ["decode", "Decode"]])], keywords: ["vigenere"], aliases: ["vigenere decoder"], limitations: ["Historical cipher for learning and puzzles; not secure."], related: ["caesar-cipher"] }),
  e("atbash-cipher", "Atbash Cipher", "Mirror the alphabet: A\u2194Z, B\u2194Y.", { keywords: ["atbash"], related: ["caesar-cipher"] }),
  e("xor-cipher", "XOR Cipher (Demo)", "XOR text with a repeating key and see the bytes in hex.", { options: [opt.text("key", "Key", "key"), opt.select("mode", "Mode", [["encode", "Text \u2192 hex"], ["decode", "Hex \u2192 text"]])], keywords: ["xor encrypt"], aliases: ["xor demonstration tool"], limitations: ["A teaching demonstration. Repeating-key XOR is trivially breakable."], related: ["caesar-cipher"] }),
  e("morse-code-translator", "Morse Code Translator", "Translate text to Morse code and back. Detects direction automatically.", { options: [opt.select("mode", "Direction", [["auto", "Detect automatically"], ["encode", "Text \u2192 Morse"], ["decode", "Morse \u2192 text"]])], keywords: ["morse", "dots dashes"], aliases: ["morse code converter", "morse decoder"], related: ["nato-phonetic-alphabet"] }),
  e("nato-phonetic-alphabet", "NATO Phonetic Alphabet Converter", "Spell text out as Alfa Bravo Charlie.", { keywords: ["phonetic alphabet", "spelling alphabet"], aliases: ["alpha bravo charlie"], related: ["morse-code-translator"] }),
  ed("string-escaper", "String Escaper", "Escape text for JSON, JavaScript, CSV, SQL, regex, XML or shell.", { options: [opt.select("lang", "Escape for", [["json", "JSON string"], ["js", "JavaScript string"], ["csv", "CSV field"], ["sql", "SQL string literal"], ["regex", "Regular expression"], ["xml", "XML/HTML text"], ["shell", "POSIX shell (single-quoted)"]])], keywords: ["escape string", "javascript escape", "json escape"], aliases: ["javascript escape", "escape quotes"], related: ["string-unescaper", "regex-escape"] }),
  ed("string-unescaper", "String Unescaper", "Unescape JSON, JavaScript, CSV, SQL or XML strings.", { options: [opt.select("lang", "Unescape from", [["json", "JSON string"], ["js", "JavaScript string"], ["csv", "CSV field"], ["sql", "SQL string literal"], ["xml", "XML/HTML text"]])], keywords: ["unescape string", "javascript unescape"], related: ["string-escaper"] }),
  ed("base32-encoder", "Base32 Encoder", "Encode text to RFC 4648 Base32.", { keywords: ["base32"], related: ["base32-decoder", "base64-encoder"] }),
  ed("base32-decoder", "Base32 Decoder", "Decode RFC 4648 Base32 to text.", { keywords: ["base32 decode"], related: ["base32-encoder"] }),
  ed("base58-encoder", "Base58 Encoder", "Encode text with the Bitcoin Base58 alphabet.", { keywords: ["base58", "bitcoin"], related: ["base58-decoder"] }),
  ed("base58-decoder", "Base58 Decoder", "Decode Bitcoin-alphabet Base58 to text.", { keywords: ["base58 decode"], related: ["base58-encoder"] }),
  family("web", "encode", "text", { live: true })("punycode-converter", "Punycode Converter", "Convert international domain names to xn-- Punycode and back.", { options: [opt.select("mode", "Direction", [["encode", "Unicode \u2192 Punycode"], ["decode", "Punycode \u2192 Unicode"]])], keywords: ["idn", "internationalized domain", "xn--"], aliases: ["idn converter"], related: ["url-parser"] }),
  ed("quoted-printable-encoder", "Quoted-Printable Encoder", "Encode text as MIME quoted-printable for email.", { keywords: ["quoted printable", "mime", "email encoding"], related: ["quoted-printable-decoder"] }),
  ed("quoted-printable-decoder", "Quoted-Printable Decoder", "Decode =C3=A9 style quoted-printable email text.", { keywords: ["quoted printable decode"], related: ["quoted-printable-encoder"] }),
  ed("utf8-encoder", "UTF-8 Encoder", "See the UTF-8 bytes of any text in hex.", { keywords: ["utf8 bytes"], aliases: ["utf-8 encoder"], related: ["utf8-decoder", "text-to-hex"] }),
  ed("utf8-decoder", "UTF-8 Decoder", "Decode UTF-8 hex bytes to text, rejecting invalid sequences.", { keywords: ["utf8 decode"], aliases: ["utf-8 decoder"], related: ["utf8-encoder"] }),

  /* --- hashes --- */
  h("hash-generator", "Hash Generator (All Algorithms)", "MD5, SHA-1, SHA-256, SHA-512, SHA-3, BLAKE3, CRC32 and more at once.", { options: [caseOpt], keywords: ["hash", "checksum", "digest", "all hashes"], aliases: ["hash calculator", "online hash"], isFeatured: false, related: ["sha256-hash-generator", "file-hash-generator", "hmac-generator"] }),
  hashTool("md5", "MD5", "md5-hash-generator", { limitations: ["MD5 is not secure: collisions can be produced in seconds. Use it only to compare files or legacy systems."] }),
  hashTool("sha1", "SHA-1", "sha1-hash-generator", { limitations: ["SHA-1 is legacy: practical collisions exist. Don't use it for signatures or passwords."] }),
  hashTool("sha224", "SHA-224", "sha224-hash-generator"),
  hashTool("sha256", "SHA-256", "sha256-hash-generator"),
  hashTool("sha384", "SHA-384", "sha384-hash-generator"),
  hashTool("sha512", "SHA-512", "sha512-hash-generator"),
  hashTool("sha3-256", "SHA3-256", "sha3-256-hash-generator"),
  hashTool("sha3-512", "SHA3-512", "sha3-512-hash-generator"),
  hashTool("keccak-256", "Keccak-256", "keccak256-hash-generator", { keywords: ["keccak", "ethereum", "solidity"] }),
  hashTool("blake2b", "BLAKE2b", "blake2b-hash-generator"),
  hashTool("blake3", "BLAKE3", "blake3-hash-generator"),
  hashTool("ripemd160", "RIPEMD-160", "ripemd160-hash-generator"),
  hashTool("whirlpool", "Whirlpool", "whirlpool-hash-generator"),
  hashTool("crc32", "CRC-32", "crc32-checksum-calculator", { name: "CRC-32 Checksum Calculator", description: "Calculate the CRC-32 checksum of text (as used by ZIP and PNG).", limitations: ["CRC-32 detects accidental changes only; it is not a security hash."] }),
  hashTool("adler32", "Adler-32", "adler32-checksum-calculator", { name: "Adler-32 Checksum Calculator", description: "Calculate the Adler-32 checksum used by zlib.", limitations: ["A fast checksum, not a security hash."] }),
  hashTool("xxhash64", "xxHash64", "xxhash-generator", { name: "xxHash Generator", description: "Fast non-cryptographic xxHash64 of text." }),
  hf("file-hash-generator", "File Hash Generator", "Get the SHA-256 (or MD5, SHA-1, SHA-512, BLAKE3\u2026) checksum of any file.", {
    processor: "file-hash", multiple: true,
    options: [opt.select("algo", "Algorithm", [["sha256", "SHA-256"], ["sha512", "SHA-512"], ["sha1", "SHA-1"], ["md5", "MD5"], ["blake3", "BLAKE3"], ["sha3-256", "SHA3-256"], ["crc32", "CRC-32"], ["xxhash64", "xxHash64"]]), caseOpt],
    keywords: ["file checksum", "file hash", "sha256sum", "md5sum"], aliases: ["checksum calculator", "file checksum"],
    about: "Reads your file in 4 MB chunks and feeds them to the hash function, so even multi-gigabyte files work without loading everything into memory. Progress is the real fraction of bytes hashed.",
    related: ["checksum-verifier", "sha256-file-checksum", "duplicate-file-checker"],
  }),
  hf("sha256-file-checksum", "SHA-256 File Checksum", "Calculate the SHA-256 checksum of a file, like sha256sum.", { processor: "file-hash", params: { algos: ["sha256"] }, multiple: true, options: [caseOpt], keywords: ["sha256sum", "verify download"], related: ["checksum-verifier", "file-hash-generator"] }),
  hf("sha512-file-checksum", "SHA-512 File Checksum", "Calculate the SHA-512 checksum of a file.", { processor: "file-hash", params: { algos: ["sha512"] }, multiple: true, options: [caseOpt], keywords: ["sha512sum"], related: ["sha256-file-checksum"] }),
  hf("md5-file-checksum", "MD5 File Checksum", "Calculate the MD5 checksum of a file, like md5sum.", { processor: "file-hash", params: { algos: ["md5"] }, multiple: true, options: [caseOpt], keywords: ["md5sum", "md5 of file"], limitations: ["MD5 detects accidental corruption but not deliberate tampering."], related: ["sha256-file-checksum"] }),
  hf("checksum-verifier", "Checksum Verifier", "Check a downloaded file against its published checksum. Detects the algorithm.", { options: [opt.text("expected", "Expected checksum", "", { placeholder: "paste the hex checksum" }), opt.select("algo", "Algorithm", [["auto", "Detect from length"], ["sha256", "SHA-256"], ["sha512", "SHA-512"], ["sha1", "SHA-1"], ["md5", "MD5"], ["sha384", "SHA-384"], ["blake3", "BLAKE3"]])], keywords: ["verify checksum", "file checksum verifier", "verify download"], aliases: ["file checksum verifier", "checksum calculator"], related: ["file-hash-generator"] }),
  hf("file-hash-comparator", "File Comparator (Hash)", "Check whether two or more files are byte-for-byte identical.", { multiple: true, minFiles: 2, options: [opt.select("algo", "Algorithm", [["sha256", "SHA-256"], ["blake3", "BLAKE3 (fastest)"], ["md5", "MD5"]])], keywords: ["compare files", "identical files"], aliases: ["file hash comparator", "file comparator"], related: ["duplicate-file-checker"] }),
  hf("duplicate-file-checker", "Duplicate File Checker", "Find identical files among many, using SHA-256 hashes.", { multiple: true, minFiles: 2, keywords: ["duplicate files", "find duplicates"], related: ["file-hash-comparator"] }),
  family("security", "hash", "text2", { capabilities: ["wasm"] })("text-hash-comparator", "Text Hash Comparator", "Hash two texts and check if they're identical.", { inputLabel: "Text A", input2Label: "Text B", options: [opt.select("algo", "Algorithm", [["sha256", "SHA-256"], ["md5", "MD5"], ["sha512", "SHA-512"]])], keywords: ["compare text hash"], related: ["hash-comparator"] }),
  family("security", "hash", "text2", { live: true })("hash-comparator", "Hash Comparator", "Compare two hashes or checksums, ignoring case, spaces and colons.", { inputLabel: "Hash A", input2Label: "Hash B", keywords: ["compare checksums", "compare hashes"], related: ["checksum-verifier"] }),
  h("hmac-generator", "HMAC Generator", "Create HMAC-SHA256/384/512 signatures with a secret key.", { live: false, options: [opt.text("key", "Secret key"), opt.select("algo", "Hash", [["SHA-256", "SHA-256"], ["SHA-384", "SHA-384"], ["SHA-512", "SHA-512"], ["SHA-1", "SHA-1 (legacy)"], ["MD5", "MD5 (legacy)"]]), opt.select("format", "Output", [["hex", "Hex"], ["base64", "Base64"]])], keywords: ["hmac", "webhook signature", "hmac sha256"], aliases: ["hmac sha256 generator"], about: "Uses the Web Crypto API. Your key is held only in this page's memory, never stored or sent, and disappears when you close the tab.", related: ["hash-generator", "jwt-decoder"] }),
  h("bcrypt-generator", "Bcrypt Hash Generator", "Hash a password with bcrypt and a random salt.", { live: false, options: [opt.range("cost", "Cost factor", 10, 4, 15)], keywords: ["bcrypt", "password hash"], aliases: ["bcrypt online"], about: "Generates a fresh random 16-byte salt for every hash with the Web Crypto random source, then runs bcrypt in WebAssembly. Each extra cost step doubles the time.", related: ["bcrypt-verifier", "argon2-generator"] }),
  family("security", "hash", "text2", { capabilities: ["wasm"] })("bcrypt-verifier", "Bcrypt Verifier", "Check whether a password matches a bcrypt hash.", { inputLabel: "Password", input2Label: "Bcrypt hash", keywords: ["bcrypt check", "verify bcrypt"], related: ["bcrypt-generator"] }),
  h("argon2-generator", "Argon2 Hash Generator", "Hash a password with Argon2id, the modern password-hashing standard.", { live: false, options: [opt.num("iterations", "Iterations", 3, { min: 1, max: 20 }), opt.num("memory", "Memory (KiB)", 65536, { min: 1024, max: 1048576 }), opt.num("parallelism", "Parallelism", 1, { min: 1, max: 8 })], keywords: ["argon2", "argon2id"], related: ["argon2-verifier", "bcrypt-generator"] }),
  family("security", "hash", "text2", { capabilities: ["wasm"] })("argon2-verifier", "Argon2 Verifier", "Check a password against an Argon2 hash.", { inputLabel: "Password", input2Label: "Argon2 hash", keywords: ["argon2 verify"], related: ["argon2-generator"] }),
  h("pbkdf2-generator", "PBKDF2 Key Derivation", "Derive a key from a password with PBKDF2 (Web Crypto).", { live: false, options: [opt.text("salt", "Salt (empty = random)"), opt.num("iterations", "Iterations", 600000, { min: 1 }), opt.select("hash", "Hash", [["SHA-256", "SHA-256"], ["SHA-512", "SHA-512"], ["SHA-1", "SHA-1"]]), opt.num("length", "Key length (bytes)", 32, { min: 1, max: 128 })], keywords: ["pbkdf2", "key derivation"], related: ["argon2-generator"] }),
  h("password-strength-checker", "Password Strength Checker", "Estimate how hard a password is to crack, privately.", { keywords: ["password strength", "how strong is my password"], aliases: ["password strength estimator", "password meter"], about: "Estimates entropy from the character sets and length, then penalises common passwords, sequences, repeats and years. The password never leaves this page; nothing is sent to a breach database.", related: ["password-generator", "passphrase-generator"] }),
];

export { tool };
