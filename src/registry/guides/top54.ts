import type { Guide } from "./types";

/** Batch 54 (examples are real outputs). */
export const TOP_GUIDES_54: Record<string, Guide> = {
  "ms-to-kmh": {
    title: "m/s to km/h Converter: Metres per Second",
    description: "Convert metres per second to kilometres per hour: multiply by 3.6. 10 m/s = 36 km/h. Chart for wind, sprinting, physics problems and vehicles.",
    intro: [
      "Enter a speed in metres per second and get kilometres per hour: multiply by 3.6, because an hour has 3,600 seconds and a kilometre 1,000 metres. 10 m/s is 36 km/h; 27.78 m/s is 100 km/h.",
      "Metres per second is the SI unit used in physics, engineering and weather data; km/h is what most people picture.",
    ],
    steps: ["Enter the speed in m/s.", "Read km/h.", "For other units, use the Speed Converter."],
    sections: [
      {
        h: "m/s to km/h chart",
        body: [
          {
            table: {
              columns: ["m/s", "km/h", "Example"],
              rows: [
                ["1", "3.6", "Slow walk"],
                ["1.4", "5.0", "Typical walking pace"],
                ["5", "18", "Easy cycling"],
                ["10", "36", "Elite 100 m sprint average"],
                ["13.9", "50", "Town speed limit"],
                ["27.8", "100", "Motorway"],
                ["343", "1,235", "Speed of sound (20 °C)"],
              ],
            },
          },
          { code: "km/h = m/s × 3.6\nm/s = km/h ÷ 3.6" },
          "Weather wind speeds in m/s convert the same way: a 15 m/s wind is 54 km/h. For mph, multiply m/s by 2.237 or use km/h to mph. For travel time problems, the Speed, Distance & Time Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert m/s to km/h?", a: "Multiply by 3.6." },
      { q: "What is 20 m/s in km/h?", a: "72 km/h." },
      { q: "How do I convert km/h to m/s?", a: "Divide by 3.6: 90 km/h = 25 m/s." },
      { q: "Why 3.6?", a: "1 m/s = 3,600 m per hour = 3.6 km per hour." },
      { q: "How fast is 1 m/s in mph?", a: "About 2.237 mph." },
    ],
  },

  "prime-number-generator": {
    title: "Prime Number Generator: List Primes in a Range",
    description: "List every prime number in a range using the sieve of Eratosthenes: primes up to 100, 1,000 or millions, with the count. Ranges up to 10 million numbers.",
    intro: [
      "Enter a start and end and get every prime number in that range, plus how many there are. There are 25 primes up to 100, 168 up to 1,000 and 1,229 up to 10,000. Ranges of up to 10 million numbers are supported, using the sieve of Eratosthenes, with the first 100,000 primes shown.",
    ],
    steps: ["Enter From and To.", "Generate.", "Copy the comma-separated list."],
    sections: [
      {
        h: "Primes up to 100",
        body: [
          { code: "2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47,\n53, 59, 61, 67, 71, 73, 79, 83, 89, 97" },
          "A prime has exactly two divisors, 1 and itself. 2 is the only even prime; 1 isn't prime.",
        ],
      },
      {
        h: "How the sieve works",
        body: [
          {
            list: [
              "Write out all numbers up to the limit.",
              "Starting with 2, cross out every multiple of it (4, 6, 8…).",
              "Move to the next number not crossed out (3) and cross out its multiples, starting from its square (9).",
              "Repeat; whatever remains uncrossed is prime.",
            ],
            ordered: true,
          },
          "Check a single number with the Prime Number Checker, break a number into primes with the Prime Factorization Calculator, or list a number's factors with the Factor Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How many primes are there below 100?", a: "25." },
      { q: "Is 1 a prime number?", a: "No, primes need exactly two divisors." },
      { q: "What's the largest range I can use?", a: "Up to 10 million numbers in one go." },
      { q: "Are there infinitely many primes?", a: "Yes, proved by Euclid over 2,000 years ago." },
      { q: "What are twin primes?", a: "Primes two apart, like 11 and 13 or 41 and 43." },
    ],
  },

  "invoice-number-generator": {
    title: "Invoice Number Generator: Sequential Numbers",
    description: "Generate sequential invoice numbers like INV-2026-0001, INV-0001 or 2026-0001 with your prefix, start number and digit padding. Best practices for numbering.",
    intro: [
      "Choose a prefix, a format and where to start, and get a sequence of invoice numbers ready to use: INV-2026-0001, INV-2026-0002… Formats include prefix-year-number (INV-2026-0001), prefix-number (INV-0001) and year-number (2026-0001), with zero-padding to the number of digits you choose.",
    ],
    steps: ["Set the prefix and choose a format.", "Set the start number, digits and how many.", "Copy the list."],
    sections: [
      {
        h: "Invoice numbering rules",
        body: [
          {
            list: [
              "Every invoice needs a unique number; many tax authorities (including UK HMRC and EU VAT rules) require a unique, sequential series.",
              "Don't skip or reuse numbers; if you cancel an invoice, issue a credit note rather than deleting the number.",
              "Starting at 0001 is fine, but some businesses start higher (e.g. 1001) so they don't look brand new.",
              "Including the year makes it easy to restart the count each year while staying unique.",
            ],
          },
          "Create the invoice itself, with the number filled in, in the Invoice Generator. For realistic sample customers and amounts to test your invoicing setup, use the Fake Data Generator.",
        ],
      },
    ],
    faq: [
      { q: "What should my first invoice number be?", a: "Anything unique in your series, such as INV-2026-0001 or 1001." },
      { q: "Can I restart numbering each year?", a: "Yes, if the year is part of the number so every invoice stays unique." },
      { q: "Do invoice numbers have to be sequential?", a: "In many countries, yes, or at least unique and traceable. Check your local tax rules." },
      { q: "How many digits should I use?", a: "4 digits covers 9,999 invoices per series; use more if you invoice a lot." },
      { q: "Is anything stored?", a: "No, the numbers are generated in your browser." },
    ],
  },

  "pascal-case-converter": {
    title: "PascalCase Converter: Text to PascalCase",
    description: "Convert phrases, snake_case, kebab-case or camelCase to PascalCase, line by line. For class names, React components, C# and TypeScript types.",
    intro: [
      "Paste phrases or identifiers, one per line, and get PascalCase: each word capitalised and joined with no separators. \"user profile id\" becomes UserProfileId, get_http_response becomes GetHttpResponse, and my-component-name becomes MyComponentName.",
      "PascalCase (upper camel case) is the convention for class names in most languages, React components, C# methods and properties, and TypeScript types and interfaces.",
    ],
    steps: ["Paste identifiers or phrases, one per line.", "Copy the PascalCase versions."],
    sections: [
      {
        h: "Naming conventions compared",
        body: [
          {
            table: {
              columns: ["Style", "Example", "Used for"],
              rows: [
                ["PascalCase", "UserProfile", "Classes, components, types, C# members"],
                ["camelCase", "userProfile", "JavaScript variables and functions, JSON keys"],
                ["snake_case", "user_profile", "Python, Ruby, SQL columns"],
                ["kebab-case", "user-profile", "URLs, CSS classes, file names"],
                ["CONSTANT_CASE", "USER_PROFILE", "Constants, environment variables"],
              ],
            },
          },
          "Convert to the others with the camelCase Converter, snake_case Converter, kebab-case Converter and CONSTANT_CASE Converter, or all common cases at once with the Case Converter.",
        ],
      },
    ],
    faq: [
      { q: "What is PascalCase?", a: "Every word starts with a capital letter and there are no spaces: MyClassName." },
      { q: "What's the difference from camelCase?", a: "camelCase starts lowercase (myClassName); PascalCase starts uppercase." },
      { q: "How are acronyms handled?", a: "Words are capitalised, so http becomes Http (GetHttpResponse), the style most guides recommend." },
      { q: "Can I convert many names at once?", a: "Yes, one per line." },
      { q: "Is my text uploaded?", a: "No." },
    ],
  },

  "duplicate-file-checker": {
    title: "Duplicate File Checker: Find Identical Files",
    description: "Find identical files among many by comparing SHA-256 hashes: photos, documents, downloads. Groups duplicates even when names differ. Nothing is uploaded.",
    intro: [
      "Drop a set of files and see which ones are exact duplicates, grouped together with their shared SHA-256 hash. Matching is by content, not name, so copies like photo.jpg and photo (1).jpg are found, while files that merely share a name but differ aren't flagged.",
      "Files are hashed in your browser with WebAssembly, so even private photos and documents never leave your device.",
    ],
    steps: ["Drop the files to compare (two or more).", "Wait while each is hashed.", "Review the duplicate groups and delete the extras on your device."],
    sections: [
      {
        h: "What counts as a duplicate",
        body: [
          {
            list: [
              "Byte-for-byte identical files: same SHA-256 hash, whatever their names or dates.",
              "Not detected: the same photo resized, re-saved or edited, which changes the bytes. For visual comparison, use Image Compare.",
              "A SHA-256 match means the files are identical for all practical purposes; accidental collisions are effectively impossible.",
            ],
          },
          "To compare just two files, the File Comparator (Hash) shows both hashes; to get checksums for a list, the File Hash Generator.",
        ],
      },
    ],
    faq: [
      { q: "How do I find duplicate files?", a: "Drop the files here; identical ones are grouped by their SHA-256 hash." },
      { q: "Does it find similar photos?", a: "No, only exact copies. Edited or resized photos have different bytes." },
      { q: "Does it delete files?", a: "No, it only reports. You delete duplicates yourself." },
      { q: "How many files can I check?", a: "As many as your browser can handle; large files take longer to hash." },
      { q: "Are my files uploaded?", a: "No." },
    ],
  },

  "js-validator": {
    title: "JavaScript Syntax Checker: Find JS Errors",
    description: "Check JavaScript (and JSX) for syntax errors without running it, and see the error message and position. Safe for any code; nothing is executed or uploaded.",
    intro: [
      "Paste JavaScript and find out whether it parses. If there's a syntax error (a missing bracket, a stray comma, an unclosed string), you get the parser's message with the line and column. The code is parsed with Babel (via Prettier) and never executed, so it's safe to check code from anywhere.",
    ],
    steps: ["Paste the JavaScript.", "Check.", "Fix the reported error and check again."],
    sections: [
      {
        h: "Common syntax errors",
        body: [
          {
            table: {
              columns: ["Message", "Usual cause"],
              rows: [
                ["Unexpected token", "Missing comma, bracket or operator just before that point"],
                ["Unterminated string", "A quote isn't closed"],
                ["Unexpected end of input", "An unclosed { ( or ["],
                ["Missing semicolon (in some contexts)", "Two statements run together on one line"],
                ["'return' outside of function", "A return at the top level of a script"],
              ],
            },
          },
          "This checks syntax, not logic or types: code can parse and still throw at runtime. Format valid code with the JavaScript Formatter or shrink it with the JavaScript Minifier. For JSON, use the JSON Validator.",
        ],
      },
    ],
    faq: [
      { q: "How do I check JavaScript for errors?", a: "Paste it here to find syntax errors; run tests or a linter for logic errors." },
      { q: "Is my code executed?", a: "No, it's only parsed." },
      { q: "Does it support JSX and modern syntax?", a: "Yes, Babel parses modern JavaScript and JSX." },
      { q: "Does it check TypeScript?", a: "Not types. Use the TypeScript compiler for that." },
      { q: "Is my code uploaded?", a: "No." },
    ],
  },
};
