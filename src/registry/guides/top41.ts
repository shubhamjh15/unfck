import type { Guide } from "./types";

/** Batch 41 (cron examples are real outputs). */
export const TOP_GUIDES_41: Record<string, Guide> = {
  "image-watermark": {
    title: "Watermark Images Online: Batch Text Watermark",
    description: "Add a text watermark to many photos at once: tiled diagonally across the image or in a corner, with opacity, size and colour control. Free, no upload.",
    intro: [
      "Type your watermark text (like © Your Name or your website), choose tiled diagonal or a position (any corner or the centre), and set the opacity, size and colour. Every image you drop gets the same watermark, so a whole shoot or product catalogue is done in one go.",
      "Images are processed on your device and saved in their original format or another; they're never uploaded, which matters for unreleased work.",
    ],
    steps: ["Drop your images.", "Type the watermark text and choose tiled or a position.", "Set opacity, size and colour, then download."],
    sections: [
      {
        h: "Tiled or corner?",
        body: [
          {
            table: {
              columns: ["Style", "Protects against", "Best for"],
              rows: [
                ["Tiled diagonal", "Cropping and easy removal", "Proofs for clients, stock previews, documents"],
                ["Corner", "Casual reuse, adds credit", "Portfolio and social posts where the image should stay clean"],
                ["Centre", "Most reuse", "Samples you don't want used at all"],
              ],
            },
          },
          "Around 30–40% opacity is visible without ruining the image. White text with low opacity works on dark photos; use a dark colour on bright ones.",
        ],
      },
      {
        h: "Related",
        body: [
          "To put a caption bar on images instead, use Add Text to Image. For PDFs, Add Watermark to PDF. To strip location and camera data before posting, Remove EXIF Metadata.",
        ],
      },
    ],
    faq: [
      { q: "How do I watermark many photos at once?", a: "Drop them all here; each gets the same watermark." },
      { q: "Can I use a logo as a watermark?", a: "This tool adds text. For a logo, place it as an image in the Photo Editor." },
      { q: "Can watermarks be removed?", a: "Corner marks can be cropped or edited out; tiled watermarks are much harder to remove." },
      { q: "Does it reduce quality?", a: "Only the watermark is added. Saving as PNG avoids any extra compression." },
      { q: "Are my images uploaded?", a: "No." },
    ],
  },

  "excel-to-json": {
    updated: "2026-12-29",
    title: "Excel to JSON Converter: XLSX to JSON Array",
    description: "Convert an Excel sheet (.xlsx, .xls, .ods or CSV) to a JSON array of objects using the header row as keys, with numbers and true/false detected. No upload.",
    intro: [
      "Drop a spreadsheet and get its first sheet (or a sheet you name) as a JSON array of objects: the header row becomes the keys and every following row becomes an object. Numbers and true/false values are detected so they come out as real JSON numbers and booleans, not strings.",
      "It reads .xlsx, .xls, .ods and .csv with SheetJS in your browser. Formulas export as their last calculated value; charts, images and formatting aren't carried over.",
    ],
    steps: [
      "Open your workbook. Enter the exact tab name or leave it empty for the first worksheet.",
      "Check which row supplies the property names. Compare an identifier and a date with the source sheet to catch unwanted type changes.",
      "Check the sheet name and record count, then copy the JSON or download the file.",
    ],
    sections: [
      {
        h: "Example",
        body: [
          {
            table: {
              columns: ["name", "age", "active"],
              rows: [["Ada", 36, "TRUE"], ["Linus", 29, "FALSE"]],
            },
          },
          { code: "[\n  { \"name\": \"Ada\", \"age\": 36, \"active\": true },\n  { \"name\": \"Linus\", \"age\": 29, \"active\": false }\n]" },
          "Untick type detection to keep every value as a string, which is safer for IDs with leading zeros and phone numbers.",
        ],
      },
      {
        h: "Tips",
        body: [
          {
            list: [
              "Make sure row 1 holds clean, unique column names; they become the JSON keys.",
              "Remove merged cells and title rows above the header first.",
              "Dates may come out as numbers or text depending on how the cell was stored; format them as text in Excel if you need exact strings.",
            ],
          },
          "Going the other way? JSON to Excel. For CSV instead, Excel to CSV; to view the JSON as a table, the JSON Table Viewer.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert Excel to JSON?", a: "Drop the file here; the header row becomes the keys and each row an object." },
      { q: "Can I convert a specific sheet?", a: "Yes, type its name in the sheet box." },
      { q: "Are formulas converted?", a: "Their last calculated values are exported, not the formulas." },
      { q: "Why did my leading zeros disappear?", a: "Type detection turned them into numbers. Untick it to keep strings." },
      { q: "Is my spreadsheet uploaded?", a: "No." },
    ],
  },

  "area-converter": {
    title: "Area Converter: m², ft², Acres, Hectares and More",
    description: "Convert area between square metres, square feet, acres, hectares, square miles, km², yards, inches, guntha and bigha, and see every unit at once.",
    intro: [
      "Enter an area, choose its unit and the unit you want, and see the result plus the same area in every other unit: mm², cm², m², hectares, km², in², ft², yd², acres, square miles, and the Indian land units guntha and bigha (Rajasthan pucca).",
      "1 square metre is 10.764 square feet; 1 hectare is 2.471 acres; 1 acre is 43,560 ft².",
    ],
    steps: ["Enter the area.", "Choose the units to convert from and to.", "Read the result and the full list."],
    sections: [
      {
        h: "Common conversions",
        body: [
          {
            table: {
              columns: ["From", "Equals"],
              rows: [
                ["1 m²", "10.764 ft² = 1.196 yd²"],
                ["1 ft²", "0.0929 m² = 144 in²"],
                ["1 acre", "4,046.86 m² = 43,560 ft²"],
                ["1 hectare", "10,000 m² = 2.471 acres"],
                ["1 km²", "100 ha = 247.1 acres"],
                ["1 square mile", "640 acres = 2.59 km²"],
                ["1 guntha", "101.17 m² = 1,089 ft²"],
              ],
            },
          },
          "Area units are squared, so converting means squaring the length factor: 1 m = 3.2808 ft, so 1 m² = 3.2808² = 10.764 ft².",
          "Quick pages: Square Feet to Square Meters, Square Meters to Square Feet, Acres to Hectares, Acres to Square Feet, Guntha to Square Feet. To work out an area from dimensions, the Square Calculator, Rectangle Calculator or Circle Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How many square feet in a square metre?", a: "10.764." },
      { q: "How many acres in a hectare?", a: "2.471." },
      { q: "How do I calculate the area of a room?", a: "Multiply length by width in the same unit, then convert here if needed." },
      { q: "Why is the bigha listed as Rajasthan pucca?", a: "The bigha varies by state; this uses the Rajasthan pucca bigha (2,529 m²). Check the local value before using it." },
      { q: "How many square metres in an acre?", a: "4,046.86." },
    ],
  },

  "gcd-calculator": {
    title: "GCD Calculator: Greatest Common Divisor (HCF)",
    description: "Find the greatest common divisor (GCD), also called HCF or GCF, of two or more whole numbers. Euclid's method explained, with examples and uses.",
    intro: [
      "Enter two or more whole numbers and get their greatest common divisor: the largest number that divides all of them exactly. The GCD of 48, 180 and 300 is 12. It's also called the highest common factor (HCF) or greatest common factor (GCF).",
      "Exact big-integer arithmetic means even very large numbers are handled correctly.",
    ],
    steps: ["Enter the numbers, separated by commas or spaces.", "Read the GCD."],
    sections: [
      {
        h: "Euclid's algorithm",
        body: [
          "Replace the larger number by the remainder of dividing it by the smaller, until the remainder is 0. The last non-zero number is the GCD:",
          { code: "GCD(180, 48): 180 = 3×48 + 36\n              48 = 1×36 + 12\n              36 = 3×12 + 0   → GCD = 12\n\nFor more numbers: GCD(48, 180, 300) = GCD(GCD(48, 180), 300) = GCD(12, 300) = 12" },
          "With prime factors: 48 = 2⁴ × 3, 180 = 2² × 3² × 5, 300 = 2² × 3 × 5². Take the lowest power of each shared prime: 2² × 3 = 12. The Prime Factorization Calculator gives these.",
        ],
      },
      {
        h: "Where you use it",
        body: [
          {
            list: [
              "Simplifying fractions: 48/180 ÷ 12 = 4/15. The Fraction Simplifier does it directly.",
              "Simplifying ratios: 1920 : 1080 ÷ 120 = 16 : 9 (the Ratio Simplifier).",
              "Cutting things into equal pieces with no waste: two boards of 48 and 180 cm cut into equal lengths of at most 12 cm.",
              "The LCM: LCM(a, b) = a × b ÷ GCD(a, b), which the LCM Calculator uses.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Is GCD the same as HCF and GCF?", a: "Yes, three names for the same thing." },
      { q: "What is the GCD of two prime numbers?", a: "1. Numbers whose GCD is 1 are called coprime." },
      { q: "What is the GCD of 0 and a number?", a: "The number itself: GCD(0, 7) = 7." },
      { q: "How do I find the GCD in Excel?", a: "=GCD(48, 180, 300) returns 12." },
      { q: "Can I enter negative numbers?", a: "The GCD is reported as a positive number." },
    ],
  },

  "pin-generator": {
    title: "PIN Generator: Random Secure PIN Codes",
    description: "Generate random 4 or 6-digit PINs (any length from 3 to 32) that avoid the most common choices like 1234, 0000, repeats and straight runs. Secure randomness.",
    intro: [
      "Choose the number of digits and how many PINs you need, and get random PINs that skip the obvious ones: the 20 most common PINs (1234, 1111, 0000, 1212, 6969…), repeated digits and straight runs like 2345 or 8765. Every digit comes from your browser's cryptographically secure random source.",
      "Use them for phone and SIM PINs, door codes, bank cards you can choose a PIN for, and app locks. Nothing is stored or sent.",
    ],
    steps: ["Set the number of digits (4 or 6 is typical).", "Set how many and keep Avoid common PINs on.", "Pick one and memorise it."],
    sections: [
      {
        h: "How strong is a PIN?",
        body: [
          {
            table: {
              columns: ["Digits", "Possible PINs", "Notes"],
              rows: [
                ["4", "10,000", "The 20 most common PINs cover a big share of real ones"],
                ["6", "1,000,000", "Much better; most phones allow it"],
                ["8", "100,000,000", "For door codes and safes where allowed"],
              ],
            },
          },
          "PINs are protected mainly by lockouts after a few wrong tries, so avoiding guessable patterns matters more than length. Don't use birthdays or years (19xx, 20xx).",
        ],
      },
      {
        h: "Other secrets",
        body: [
          "For accounts, use a long password from the Password Generator or a memorable passphrase from the Passphrase Generator, and check existing ones with the Password Strength Checker. For random numbers in a range, the Random Number Generator.",
        ],
      },
    ],
    faq: [
      { q: "What is a good 4-digit PIN?", a: "A random one that isn't a pattern, year or date: generate a few here and pick one." },
      { q: "Which PINs should I avoid?", a: "1234, 0000, 1111, 1212, repeats, straight runs and years or birthdays." },
      { q: "Is a 6-digit PIN better?", a: "Yes: 100 times more combinations than 4 digits." },
      { q: "Are the PINs stored?", a: "No, they're generated in your browser only." },
      { q: "Can I generate longer PINs?", a: "Yes, from 3 up to 32 digits." },
    ],
  },

  "cron-expression-generator": {
    title: "Cron Expression Generator: Build a Cron Schedule",
    description: "Build a cron expression by picking a schedule: every N minutes or hours, daily, weekdays, weekly, monthly or yearly at a set time. Copy the crontab line.",
    intro: [
      "Pick how often a job should run (every minute, every N minutes, hourly, every N hours, daily, weekdays, weekly, monthly or yearly) and the time, and get the standard 5-field cron expression to paste into crontab, GitHub Actions, Kubernetes CronJobs or your scheduler.",
      "Every day at 09:00 is 0 9 * * *; weekdays at 08:30 is 30 8 * * 1-5; every 15 minutes is */15 * * * *.",
    ],
    steps: ["Choose how often it runs.", "Set the minute, hour, weekday or day of month as needed.", "Copy the expression."],
    sections: [
      {
        h: "Cron syntax",
        body: [
          { code: "┌ minute (0–59)\n│ ┌ hour (0–23)\n│ │ ┌ day of month (1–31)\n│ │ │ ┌ month (1–12)\n│ │ │ │ ┌ day of week (0–6, Sunday = 0)\n* * * * *" },
          {
            table: {
              columns: ["Schedule", "Expression"],
              rows: [
                ["Every 15 minutes", "*/15 * * * *"],
                ["Every hour at :30", "30 * * * *"],
                ["Every 6 hours", "0 */6 * * *"],
                ["Every day at 09:00", "0 9 * * *"],
                ["Weekdays at 08:30", "30 8 * * 1-5"],
                ["Mondays at 09:00", "0 9 * * 1"],
                ["1st of every month at 09:00", "0 9 1 * *"],
                ["Every year on 1 January at midnight", "0 0 1 1 *"],
              ],
            },
          },
        ],
      },
      {
        h: "Gotchas",
        body: [
          {
            list: [
              "Time zone: cron runs in the server's zone; GitHub Actions uses UTC.",
              "Day-of-month and day-of-week together usually means either matches (OR), not both.",
              "Some systems (Quartz, AWS) use 6 fields with seconds or a year; this generates the standard 5.",
            ],
          },
          "To read an existing expression in plain English, use the Cron Expression Explainer. To check when a UTC schedule fires in your local time, the Time Zone Converter.",
        ],
      },
    ],
    faq: [
      { q: "What does */5 mean in cron?", a: "Every 5 units: */5 in the minute field runs at 0, 5, 10… minutes past each hour." },
      { q: "How do I run a cron job every weekday?", a: "Use 1-5 in the day-of-week field: 0 9 * * 1-5 runs at 09:00 Monday to Friday." },
      { q: "What time zone does cron use?", a: "The system's time zone, unless your scheduler lets you set one. GitHub Actions schedules are in UTC." },
      { q: "Is Sunday 0 or 7?", a: "Both work in most cron implementations." },
      { q: "Can cron run every 90 minutes?", a: "Not with a single standard expression; use two jobs or a scheduler that supports intervals." },
    ],
  },
};
