import type { Guide } from "./types";

/** Batch 53 (examples are real outputs). */
export const TOP_GUIDES_53: Record<string, Guide> = {
  "base32-encoder": {
    title: "Base32 Encoder: Encode Text to RFC 4648 Base32",
    description: "Encode text to Base32 (RFC 4648, A–Z and 2–7 with = padding): hello becomes NBSWY3DP. For case-insensitive codes, TOTP-style secrets and file names.",
    intro: [
      "Type text and get it encoded as Base32: the UTF-8 bytes written with the 32 characters A–Z and 2–7, padded with = to a multiple of 8. \"hello\" becomes NBSWY3DP and \"UNFCK\" becomes KVHEMQ2L.",
      "Base32 is case-insensitive and avoids easily confused characters (0, 1, 8), so it suits codes people read or type, file names on case-insensitive systems, and 2FA secrets. Encoding happens in your browser.",
    ],
    steps: ["Type or paste text.", "Copy the Base32 output.", "Decode it with the Base32 Decoder."],
    sections: [
      {
        h: "How it works",
        body: [
          "The bytes are split into 5-bit groups, and each group (0–31) maps to a character: A–Z for 0–25 and 2–7 for 26–31. Five bytes become exactly eight characters; shorter endings are padded with =.",
          {
            table: {
              columns: ["Text", "Base32"],
              rows: [["hello", "NBSWY3DP"], ["UNFCK", "KVHEMQ2L"], ["a", "ME======"]],
            },
          },
          "Base32 output is about 60% bigger than the input, versus 33% for Base64 (Base64 Encoder), so use it only where case-insensitivity matters.",
        ],
      },
    ],
    faq: [
      { q: "What is Base32 used for?", a: "TOTP 2FA secrets, onion addresses, some hashes and IDs that must survive case-insensitive systems or be typed by people." },
      { q: "Why does my output end with =?", a: "Padding to a multiple of 8 characters. Some systems omit it." },
      { q: "Is Base32 encryption?", a: "No, anyone can decode it." },
      { q: "Is it the same as Crockford Base32?", a: "No. This is RFC 4648 Base32; Crockford's variant uses a different alphabet." },
      { q: "Is my text uploaded?", a: "No." },
    ],
  },

  "punycode-converter": {
    title: "Punycode Converter: IDN Domains to xn--",
    description: "Convert internationalised domain names (münchen.de, 日本.jp) to Punycode xn-- form and back, one domain per line. For DNS records, SSL and spotting look-alikes.",
    intro: [
      "Enter domain names with non-ASCII characters and get their Punycode (ASCII) form, or paste xn-- names to decode them. münchen.de becomes xn--mnchen-3ya.de, bücher.example becomes xn--bcher-kva.example, and 日本.jp becomes xn--wgv71a.jp. Only labels that need it are converted, and you can do many domains at once, one per line.",
      "DNS only understands ASCII, so the Punycode form is what you enter in DNS records, some SSL tools and server configs.",
    ],
    steps: ["Choose encode or decode.", "Paste domains, one per line.", "Copy the converted names."],
    sections: [
      {
        h: "Spotting look-alike domains",
        body: [
          "Attackers register domains that look like real ones using similar characters from other alphabets, such as a Cyrillic а in place of a Latin a. Decoding a suspicious domain to Punycode exposes it: a genuine ASCII domain has no xn-- part. Browsers often show the xn-- form for mixed-script domains for this reason.",
          "Inspect suspicious characters with the Unicode Inspector, and the rest of a link with the URL Parser.",
        ],
      },
    ],
    faq: [
      { q: "What is Punycode?", a: "An encoding that represents Unicode domain labels in ASCII, prefixed with xn--." },
      { q: "Do I need Punycode for my DNS records?", a: "Yes, most DNS providers expect the xn-- form for internationalised names." },
      { q: "Does it convert the whole URL?", a: "It converts domain names. Paths and query strings use percent-encoding instead (URL Encoder)." },
      { q: "Are domains case-sensitive?", a: "No, they're lowercased before converting." },
      { q: "Is anything uploaded?", a: "No." },
    ],
  },

  "jwt-encoder": {
    title: "JWT Generator: Sign Test Tokens (HS256)",
    description: "Generate a signed JWT from a JSON payload and a secret, with HS256, HS384 or HS512, for testing APIs and auth flows. Signed locally with Web Crypto.",
    intro: [
      "Paste a JSON payload (claims like sub, name, exp), enter a secret and choose HS256, HS384 or HS512, and get a signed JSON Web Token. Signing uses your browser's Web Crypto API; the secret isn't sent anywhere.",
      "It's for development and testing: mocking an auth server, testing an API's token checks, or learning how JWTs are built. Never paste a production signing secret into any website.",
    ],
    steps: ["Paste the payload JSON.", "Enter a test secret and choose the algorithm.", "Generate and copy the token."],
    sections: [
      {
        h: "Anatomy of a JWT",
        body: [
          { code: "header.payload.signature\n\nheader    = base64url({\"alg\":\"HS256\",\"typ\":\"JWT\"})\npayload   = base64url({\"sub\":\"123\",\"name\":\"Test\",\"exp\":1796990400})\nsignature = base64url(HMAC-SHA256(header + \".\" + payload, secret))" },
          "The header and payload are only encoded, not encrypted: anyone can read them with the JWT Decoder. The signature proves they weren't changed by someone without the secret.",
        ],
      },
      {
        h: "Useful claims",
        body: [
          {
            table: {
              columns: ["Claim", "Meaning"],
              rows: [
                ["sub", "Subject (user ID)"],
                ["iat", "Issued at (Unix seconds)"],
                ["exp", "Expiry (Unix seconds)"],
                ["nbf", "Not valid before"],
                ["iss / aud", "Issuer / intended audience"],
              ],
            },
          },
          "Get exp and iat values with Date to Unix Timestamp. For HMAC on other data, the HMAC Generator.",
        ],
      },
    ],
    faq: [
      { q: "Is it safe to generate JWTs here?", a: "Signing happens locally, but only use test secrets. Never paste production keys into any website." },
      { q: "Does it support RS256?", a: "No, only HMAC algorithms (HS256/384/512)." },
      { q: "Can I put secrets in the payload?", a: "No. The payload is only Base64url-encoded; anyone can read it." },
      { q: "How do I verify the token?", a: "Your server verifies it with the same secret; you can inspect the contents with the JWT Decoder." },
      { q: "What does exp need to be?", a: "A Unix timestamp in seconds, not milliseconds." },
    ],
  },

  "rgb-to-hsl": {
    title: "RGB to HSL Converter: rgb() to hsl()",
    description: "Convert RGB colours to HSL in modern CSS syntax: rgb(255, 128, 0) is hsl(30.1 100% 50%). Accepts any CSS colour. Formula and why HSL helps with shades.",
    intro: [
      "Paste an rgb() value (or any CSS colour) and get its HSL equivalent: rgb(255, 128, 0) is hsl(30.1 100% 50%), and rgb(124, 255, 196) is hsl(153 100% 74.3%). Values follow the CSS Color 4 specification.",
    ],
    steps: ["Paste the RGB colour.", "Copy the hsl() value."],
    sections: [
      {
        h: "How RGB becomes HSL",
        body: [
          { code: "Scale R, G, B to 0–1. max, min = largest and smallest\nLightness L = (max + min) ÷ 2\nSaturation S = (max − min) ÷ (1 − |2L − 1|)   (0 if max = min)\nHue H = angle from which channel is largest (0° red, 120° green, 240° blue)" },
          "Use HSL to make shades: keep H and S, change L. For perceptually even shades, OKLCH (HEX to OKLCH) is more reliable. See every format in the Color Converter, or go back with HSL to RGB.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert RGB to HSL?", a: "Paste the rgb() value here and copy the result." },
      { q: "What does 100% saturation mean?", a: "The most vivid version of that hue at that lightness; 0% is grey." },
      { q: "Why is my lightness 50% for a bright colour?", a: "In HSL, pure colours sit at 50% lightness; 100% is always white." },
      { q: "Can I use HSL in CSS?", a: "Yes, hsl() works in all browsers." },
      { q: "Is anything uploaded?", a: "No." },
    ],
  },

  "sitemap-xml-validator": {
    title: "Sitemap Validator: Check sitemap.xml for Errors",
    description: "Validate a sitemap.xml against the sitemaps.org protocol: structure, namespace, absolute URLs on one host, lastmod dates, priority, duplicates and size limits.",
    intro: [
      "Paste your sitemap.xml (or open the file) and get a list of problems by the sitemaps.org rules: well-formed XML, the correct urlset root and namespace, absolute http(s) <loc> URLs all on one host, valid W3C lastmod dates, valid priority and changefreq values, duplicate URLs, and the 50,000-URL and 50 MB limits.",
      "It only analyses what you paste: nothing is fetched or sent.",
    ],
    steps: ["Open https://yoursite.com/sitemap.xml and copy its contents.", "Paste it here.", "Fix any problems listed, then resubmit in Search Console."],
    sections: [
      {
        h: "Common sitemap mistakes",
        body: [
          {
            table: {
              columns: ["Problem", "Fix"],
              rows: [
                ["Relative URLs (/about)", "Use full URLs: https://example.com/about"],
                ["Mixed hosts (www and non-www)", "Use one canonical host throughout"],
                ["lastmod like 11/12/2026", "Use ISO format: 2026-12-11"],
                ["Redirecting or 404 URLs", "List only live, canonical pages"],
                ["Duplicate URLs", "Each URL once"],
                ["Over 50,000 URLs", "Split into several sitemaps and a sitemap index"],
              ],
            },
          },
          "Create a clean sitemap with the Sitemap XML Generator, reference it in robots.txt (Robots.txt Generator), and check XML syntax alone with the XML Validator.",
        ],
      },
    ],
    faq: [
      { q: "How do I check my sitemap for errors?", a: "Paste its XML here; problems are listed with what to fix." },
      { q: "Does it check whether URLs work?", a: "No, it can't fetch pages. Search Console reports URLs that fail." },
      { q: "Does Google use priority and changefreq?", a: "No, Google ignores them, but invalid values are still flagged for correctness." },
      { q: "Can it validate sitemap index files?", a: "It's built for urlset sitemaps; for an index, validate each child sitemap." },
      { q: "Is my sitemap uploaded?", a: "No." },
    ],
  },

  "csv-validator": {
    title: "CSV Validator: Find Broken Rows and Quotes",
    description: "Validate a CSV: find rows with the wrong number of fields, unclosed quotes, duplicate or empty column names, with row numbers. Fix import errors fast.",
    intro: [
      "Paste or open a CSV and get a list of structural problems with their row numbers: rows with more or fewer fields than the header, quoting errors (like an unclosed quote), duplicate column names and empty column names. The delimiter is detected automatically.",
      "These are the errors behind most \"import failed\" messages in CRMs, databases and spreadsheets. Nothing is uploaded.",
    ],
    steps: ["Paste the CSV or open the file.", "Read the issues and their row numbers.", "Fix them and validate again."],
    sections: [
      {
        h: "Common causes",
        body: [
          {
            table: {
              columns: ["Issue", "Usual cause", "Fix"],
              rows: [
                ["Row has too many fields", "A comma inside a value without quotes", "Wrap the value in double quotes"],
                ["Row has too few fields", "A missing value or a line break inside a value", "Add the empty field, or quote the value"],
                ["Unclosed quote", "A stray \" in the text", "Escape it as \"\" inside a quoted field"],
                ["Duplicate column names", "Two columns called the same", "Rename one"],
              ],
            },
          },
          "Re-quote and clean the file with the CSV Formatter, view it as a table in the CSV Viewer, or strip empty rows with the CSV Cleaner.",
        ],
      },
    ],
    faq: [
      { q: "How do I validate a CSV file?", a: "Paste or open it here; issues are listed by row." },
      { q: "Does it check data types?", a: "No, it checks structure. For column types, use the CSV Data Type Inspector." },
      { q: "Why does my CSV import fail?", a: "Most often inconsistent field counts from unquoted commas. The row numbers here point to the culprits." },
      { q: "Does it handle semicolon-separated files?", a: "Yes, the delimiter is detected." },
      { q: "Is my file uploaded?", a: "No." },
    ],
  },
};
