import type { Guide } from "./types";

export const WORK_GUIDES: Record<string, Guide> = {
  "csv-to-json": {
    title: "CSV to JSON Converter: Typed, Nested, Private",
    description: "Convert CSV to a JSON array of objects with numbers and true/false typed, leading zeros kept, and optional nesting from a.b columns. Runs in your browser.",
    intro: [
      "Paste CSV or open a .csv file and get a JSON array with one object per row, keyed by the header row. Numbers and true/false values are typed, so you get 42 and true rather than \"42\" and \"true\", and the delimiter (comma, semicolon, tab or pipe) is detected automatically.",
      "Parsing uses Papa Parse, which handles the cases naive converters break on: quoted fields containing commas, line breaks inside quotes, and escaped quotes. Values that only look like numbers stay text when converting would destroy them, such as ZIP codes and IDs with leading zeros. Your data is converted in the browser and never uploaded.",
    ],
    steps: [
      "Paste the CSV or open a file.",
      "Leave First row is the header on, unless your file has no header row.",
      "Turn on Turn a.b columns into nested objects if your columns use dot names like address.city.",
      "Copy or download the JSON.",
    ],
    sections: [
      {
        h: "What the output looks like",
        body: [
          "Input:",
          { code: "id,name,zip,active,address.city\n1,Ana,02134,true,Boston\n2,Ben,90210,false,Los Angeles" },
          "Output, with nesting turned on:",
          { code: '[\n  { "id": 1, "name": "Ana", "zip": "02134", "active": true, "address": { "city": "Boston" } },\n  { "id": 2, "name": "Ben", "zip": 90210, "active": false, "address": { "city": "Los Angeles" } }\n]' },
          "Note the two ZIP codes: 02134 stays a string because turning it into a number would drop the leading zero, while 90210 becomes a number. If a column must always be text, such as ZIP codes, phone numbers or account IDs, turn off Detect numbers and true/false so every value stays a string.",
        ],
      },
      {
        h: "How values are typed",
        body: [
          {
            table: {
              columns: ["CSV value", "JSON value", "Why"],
              rows: [
                ["42, -3.5, 1e6", "Number", "Plain numbers"],
                ["007, 02134", "String", "A leading zero would be lost"],
                ["4111111111111111", "String", "16+ digits can't be stored exactly as a JavaScript number"],
                ["true, FALSE", "true / false", "Any capitalisation"],
                ["null", "null", ""],
                ["(empty cell)", "\"\"", "Kept as an empty string"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "My CSV uses semicolons. Will it work?", a: "Yes. The delimiter is detected automatically; you can also set it by hand if detection picks the wrong one." },
      { q: "How do I convert JSON back to CSV?", a: "Use JSON to CSV, which flattens nested objects into dot-named columns, the reverse of the nesting option here." },
      { q: "Why do some characters look wrong (Ã© instead of é)?", a: "The file isn't UTF-8, usually because it was saved from an older Excel version. Fix it with the CSV Encoding Converter first, then convert." },
      { q: "Can I check the CSV before converting?", a: "The CSV Validator reports rows with the wrong number of fields and duplicate or empty headers, and the CSV Viewer shows it as a table." },
      { q: "What about Excel files?", a: "Use Excel to JSON for .xlsx, .xls and .ods files directly, without saving as CSV first." },
    ],
  },

  "excel-to-csv": {
    updated: "2026-12-29",
    title: "Excel to CSV Converter: XLSX, XLS & ODS",
    description: "Convert an .xlsx, .xls or .ods sheet to CSV in your browser. Pick the sheet and the delimiter; formulas export as their calculated values. Nothing is uploaded.",
    intro: [
      "Open an Excel workbook (.xlsx or the older .xls) or a LibreOffice .ods file and download any sheet as CSV. Choose which sheet by name (the first sheet is used if you leave it blank) and choose comma, semicolon, tab or pipe as the delimiter.",
      "Workbooks are read with SheetJS directly in your browser, so payroll sheets, customer lists and financial models never leave your device. Formulas are exported as their last calculated values, which is what you want in a CSV; charts, images, macros and formatting aren't carried over, because CSV can't hold them.",
    ],
    steps: [
      "Open the .xlsx, .xls or .ods file.",
      "Type the exact worksheet name, including spaces, or leave it empty for the first tab. Check the sheet named in the result before importing the CSV.",
      "Choose the delimiter: comma for most systems, semicolon for European Excel.",
      "Download the CSV.",
    ],
    sections: [
      {
        h: "What survives the conversion",
        body: [
          {
            table: {
              columns: ["In the workbook", "In the CSV"],
              rows: [
                ["Cell values and text", "Kept"],
                ["Formulas", "Their last calculated value"],
                ["Other sheets", "Not included: one sheet per CSV"],
                ["Formatting, colours, merged cells", "Lost (CSV is plain text)"],
                ["Charts, images, comments, macros", "Lost"],
              ],
            },
          },
          "To export every sheet at once, use the Excel Sheet Extractor, which saves each sheet as its own CSV. If the workbook has formulas that were never recalculated, open and save it in Excel first so the stored values are current.",
        ],
      },
      {
        h: "Doing it in Excel or Google Sheets",
        body: [
          {
            list: [
              "Excel: File → Save As → choose “CSV UTF-8 (Comma delimited)”. Plain “CSV” uses your system's legacy encoding and can mangle accents and non-Latin text.",
              "Google Sheets: File → Download → Comma-separated values. Only the current tab is exported.",
              "Numbers (Mac): File → Export To → CSV.",
            ],
          },
          "This converter is quicker when you don't have Excel installed, are on a shared or locked-down computer, or need a different delimiter.",
        ],
      },
    ],
    faq: [
      { q: "Can I convert all sheets at once?", a: "Use the Excel Sheet Extractor: it saves every sheet as a separate CSV." },
      { q: "Why do dates show up as numbers like 45999?", a: "Excel stores dates as serial numbers counted from 1900. If a date column arrives as numbers, the Excel Date Converter turns serials back into readable dates." },
      { q: "Can I get JSON instead of CSV?", a: "Yes, Excel to JSON converts a sheet straight to a JSON array of objects." },
      { q: "How do I go from CSV back to Excel?", a: "CSV to Excel builds a real .xlsx file, which avoids the encoding and leading-zero problems of opening a CSV directly in Excel." },
      { q: "Does it work with password-protected workbooks?", a: "No. Remove the password in Excel first (File → Info → Protect Workbook)." },
    ],
  },

  "emi-calculator": {
    title: "EMI Calculator: Home, Car & Personal Loan EMI",
    description: "Monthly EMI, total interest and a year-by-year schedule for any home, car or personal loan. Rupees with lakh grouping or any currency.",
    intro: [
      "Enter the loan amount, the annual interest rate and the tenure to get your monthly EMI, the total interest you'll pay, and a yearly schedule showing how each year's payments split between principal and interest.",
      "The schedule is the useful part. In the early years most of each EMI goes to interest, which is why prepaying early saves far more than prepaying late. The calculation is the standard reducing-balance formula banks use, so the result should match a bank's quote to within a rupee or two of rounding.",
    ],
    steps: [
      "Enter the loan amount and the interest rate per year.",
      "Set the tenure in years or months.",
      "Read the EMI, total interest and total payment.",
      "Check the yearly schedule to see how the balance falls over time.",
    ],
    sections: [
      {
        h: "The EMI formula",
        body: [
          "EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1), where P is the loan amount, r the monthly interest rate (annual rate ÷ 12 ÷ 100) and n the number of monthly payments.",
          "For a ₹25,00,000 home loan at 8.5% for 20 years: r = 0.0070833, n = 240, so the EMI is ₹21,696. In the very first month, ₹17,708 of that is interest and only ₹3,987 reduces the loan.",
        ],
      },
      {
        h: "How tenure and rate change the cost",
        body: [
          {
            table: {
              columns: ["₹25 lakh loan", "EMI", "Total interest", "Total paid"],
              rows: [
                ["8.5% for 15 years", "₹24,618", "₹19.31 lakh", "₹44.31 lakh"],
                ["8.5% for 20 years", "₹21,696", "₹27.07 lakh", "₹52.07 lakh"],
                ["8.5% for 25 years", "₹20,131", "₹35.39 lakh", "₹60.39 lakh"],
                ["9.0% for 20 years", "₹22,493", "₹28.98 lakh", "₹53.98 lakh"],
              ],
            },
          },
          "Stretching from 20 to 25 years lowers the EMI by about ₹1,565 a month, but adds more than ₹8 lakh of interest. Half a percentage point on the rate costs almost ₹2 lakh over 20 years, which is why it pays to negotiate the rate or switch lenders later.",
        ],
      },
      {
        h: "Ways to pay less interest",
        body: [
          {
            list: [
              "Prepay early: a lump sum in year 2 cuts far more interest than the same sum in year 15.",
              "Keep the EMI, shorten the tenure: when you prepay, ask the bank to reduce the tenure rather than the EMI. That saves more interest.",
              "Raise the EMI with your salary: even 5% more each year clears a 20-year loan years early.",
              "Watch floating rates: when repo-linked rates rise, banks often extend your tenure instead of raising the EMI, so check your statement.",
            ],
          },
          "The Loan Payoff Calculator shows how quickly a higher monthly payment clears the loan.",
        ],
      },
    ],
    faq: [
      { q: "Does the EMI include processing fees or insurance?", a: "No. It's the pure loan repayment. Processing fees, insurance bundled into the loan, and GST on fees are extra. Ask the lender for the APR or total cost to compare offers fairly." },
      { q: "Why doesn't my bank's EMI match exactly?", a: "Banks can differ in day-count conventions, the first-month broken-period interest, and rounding. Differences of a few rupees are normal; a big gap usually means a different rate or tenure." },
      { q: "Is this the same as a mortgage payment calculator?", a: "The maths is the same. The Mortgage Calculator adds a down payment and property-style inputs, and the Loan Calculator shows a month-by-month schedule." },
      { q: "Can I enter the tenure in months?", a: "Yes. Switch Tenure in to Months, which is useful for car and personal loans quoted as 36, 60 or 84 months." },
      { q: "What's the EMI on a ₹10 lakh personal loan at 10.5% for 5 years?", a: "₹21,494 a month, with ₹2.90 lakh of total interest." },
    ],
  },

  "unix-timestamp-converter": {
    updated: "2026-12-29",
    title: "Unix Timestamp Converter: Epoch to Date & Back",
    description: "Convert Unix timestamps in seconds, milliseconds, microseconds or nanoseconds to readable dates, and dates back to timestamps. Units detected automatically.",
    intro: [
      "A Unix timestamp describes a single instant. The local column displays that instant in the selected time zone. The UTC column gives you a fixed reference for comparing logs from different machines.",
      "It also works the other way: paste a date like 2026-12-03T10:00:00Z and get its timestamp. Paste up to 500 lines at once to convert a whole column from a log or a database export. Leave the box empty to see the current timestamp.",
    ],
    steps: [
      "Paste up to 500 nonempty lines, or leave the input empty to see the current time.",
      "For numeric input, select the unit named by your data source. Use Auto for mixed modern timestamps.",
      "Choose a time zone for the local display. For a date with a clock time, include Z or an explicit offset to make the instant unambiguous.",
      "Compare the UTC value and unit. Invalid lines stay visible in the table so you can correct them.",
    ],
    sections: [
      {
        h: "How the unit is detected",
        body: [
          {
            table: {
              columns: ["Digits (today)", "Unit", "Used by"],
              rows: [
                ["10", "Seconds", "Unix, PHP, Python time.time(), most APIs, JWT exp/iat"],
                ["13", "Milliseconds", "JavaScript Date.now(), Java System.currentTimeMillis()"],
                ["16", "Microseconds", "PostgreSQL internals, some logs and tracing tools"],
                ["19", "Nanoseconds", "Go time.UnixNano(), InfluxDB"],
              ],
            },
          },
          "Auto uses the number of digits before the decimal point, ignoring leading zeros and the sign. Up to 11 digits means seconds, 12 to 14 means milliseconds, 15 to 17 means microseconds and 18 or more means nanoseconds. Shorter values near 1970 can fit several units. Choose an explicit unit when you know it.",
        ],
      },
      {
        h: "Getting a timestamp in code",
        body: [
          {
            table: {
              columns: ["Where", "Current time in seconds", "Timestamp → date"],
              rows: [
                ["JavaScript", "`Math.floor(Date.now() / 1000)`", "`new Date(ts * 1000).toISOString()`"],
                ["Python", "`int(time.time())`", "`datetime.fromtimestamp(ts, timezone.utc)`"],
                ["Linux shell", "`date +%s`", "`date -d @1765000000`"],
                ["macOS shell", "`date +%s`", "`date -r 1765000000`"],
                ["PostgreSQL", "`extract(epoch from now())`", "`to_timestamp(1765000000)`"],
                ["MySQL", "`UNIX_TIMESTAMP()`", "`FROM_UNIXTIME(1765000000)`"],
                ["Excel", "", "`=A1/86400+DATE(1970,1,1)` (result is UTC)"],
              ],
            },
          },
        ],
      },
      {
        h: "How much precision survives the conversion?",
        body: [
          {
            list: [
              "Timestamps are always UTC. A timestamp has no time zone; only its display does.",
              "A date without a time, like 2026-12-03, is read as midnight UTC, but a date with a time and no zone, like 2026-12-03T10:00, is read in your browser's local time. Add Z or an offset (+05:30) to be explicit.",
              "The year 2038 problem: signed 32-bit seconds run out at 2147483647, which is 03:14:07 UTC on 19 January 2038. Store timestamps in 64-bit integers.",
              "Leap seconds aren't counted: every Unix day is exactly 86,400 seconds.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "What is a Unix timestamp?", a: "The number of seconds since 00:00:00 UTC on 1 January 1970, the Unix epoch. It's the same number everywhere in the world at a given moment." },
      { q: "How do I convert a specific date and time zone to a timestamp?", a: "Type the date with its offset, like 2026-12-03T10:00:00+05:30, or use Date to Unix Timestamp, where you enter the date and any IANA time zone separately." },
      { q: "Why does my timestamp show a date in 1970?", a: "A value in seconds read as milliseconds often lands in January 1970. Try 1700000000 as Seconds to see 14 November 2023 in UTC. The same digits read as Milliseconds land on 20 January 1970." },
      { q: "Are two matching dates proof that two log entries happened at the same instant?", a: "Only to the precision shown. The timestamps 1700000000999000000 and 1700000000999999999 nanoseconds both display 2023-11-14T22:13:20.999Z. Keep the original values to order events inside that millisecond." },
      { q: "How do I convert Excel serial dates?", a: "Excel counts days from 1900, not seconds from 1970. Use the Excel Date Converter for those." },
    ],
  },

  "date-difference-calculator": {
    title: "Date Difference Calculator: Days Between Dates",
    description: "Find the exact time between two dates in years, months and days, plus total days, weeks and weekdays. Option to count the end date. Free and instant.",
    intro: [
      "Pick a start date and an end date to get the gap in years, months and days, as well as total days, weeks, Monday–Friday weekdays, hours and minutes. Dates can be in either order; if the end is before the start, the result is negative.",
      "Turn on Include the end date when you're counting both days, like a hotel stay checked from the first to the last night, or a leave request from Monday to Friday inclusive. By default the end date isn't counted, which matches how most systems measure durations.",
    ],
    steps: [
      "Choose the start date and end date.",
      "Tick Include the end date if both days should count.",
      "Read the difference in years, months and days, plus the totals.",
    ],
    sections: [
      {
        h: "Counting the end date or not",
        body: [
          "From Monday 7 to Friday 11 December 2026 is 4 days without counting the end date, and 5 days with it. Use the default for ages, deadlines and “how long until”. Count the end date for leave, rentals and events where both the first and last day are used.",
          {
            table: {
              columns: ["From", "To", "Total days"],
              rows: [
                ["8 Dec 2026", "1 Jan 2027", "24"],
                ["1 Jan 2026", "25 Dec 2026", "358"],
                ["1 Feb 2024", "1 Mar 2024", "29 (leap year)"],
                ["1 Feb 2026", "1 Mar 2026", "28"],
              ],
            },
          },
        ],
      },
      {
        h: "Why months are tricky",
        body: [
          "Months have 28 to 31 days, so “1 month” isn't a fixed number of days. The calculator counts whole calendar months first, then the days left over: 31 January to 28 February is 28 days, and shows as 28 days rather than 1 month because February 31 doesn't exist. For contracts that say “30 days”, rely on the total days figure, not the month count.",
          "In a spreadsheet, `=B1-A1` gives total days, and `=DATEDIF(A1,B1,\"Y\")`, `\"YM\"` and `\"MD\"` give years, months and days. Note that Microsoft documents DATEDIF's \"MD\" unit as unreliable in some cases.",
        ],
      },
    ],
    faq: [
      { q: "Does it count weekends?", a: "Total days includes every day. The weekdays figure counts Monday to Friday only. To exclude public holidays too, use the Business Days Calculator, where you can add your own holiday dates." },
      { q: "How do I add 90 days to a date?", a: "Use the Date Calculator (Add / Subtract), which adds or subtracts days, weeks, months or years from any date." },
      { q: "How old am I in days?", a: "Enter your date of birth and today's date, or use the Age Calculator, which also shows your next birthday." },
      { q: "How many days until Christmas or a deadline?", a: "Set today as the start and the target as the end, or use the Days Until / Since Calculator, which counts from today automatically." },
      { q: "Does it account for leap years and time zones?", a: "Leap years, yes: 29 February is counted when it falls in the range. Time zones don't affect the result, because it compares calendar dates, not clock times." },
    ],
  },

  "diff-checker": {
    title: "Text Diff Checker: Compare Two Texts Online",
    description: "Compare two versions of any text or code and see what changed, highlighted by line, word or character. Private: both texts stay in your browser.",
    intro: [
      "Paste the original on one side and the changed version on the other to see every addition and deletion highlighted, with a count of added and removed lines, words or characters. Compare by line for code and config files, by word for prose and contracts, or by character to catch a single changed digit.",
      "Both texts stay in your browser, which matters when you're comparing contracts, credentials or unreleased code. The comparison uses jsdiff, an implementation of Myers' diff algorithm, the same approach behind `git diff`.",
    ],
    steps: [
      "Paste the original text on the left and the changed text on the right.",
      "Choose Lines, Words or Characters.",
      "Use Ignore whitespace (lines) or Ignore case (words) to hide changes that don't matter.",
      "Read the highlights and the added and removed counts.",
    ],
    sections: [
      {
        h: "Which comparison mode to use",
        body: [
          {
            table: {
              columns: ["Mode", "Best for", "Example"],
              rows: [
                ["Lines", "Code, config files, CSV, logs", "A changed line in a .env file"],
                ["Words", "Articles, contracts, emails", "“within 30 days” → “within 14 days”"],
                ["Characters", "IDs, numbers, single-character typos", "INV-20481 → INV-20418"],
              ],
            },
          },
          "Ignore whitespace stops re-indented code and trailing spaces from showing up as changes. Ignore case is handy for prose where only capitalisation changed.",
        ],
      },
      {
        h: "Comparing specific kinds of content",
        body: [
          {
            list: [
              "JSON: key order and formatting make text diffs noisy. JSON Diff compares the data itself and lists added, removed and changed paths.",
              "Two lists: to find items in one list but not the other, sort both first with Sort Lines Alphabetically, then compare by line.",
              "Very long texts: to just check whether two large texts are identical, the Text Hash Comparator compares their hashes.",
              "Word documents: Word's built-in Review → Compare keeps formatting and tracked changes, and is better for .docx files.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Is it safe to paste confidential documents?", a: "Yes. The comparison runs on your device and neither text is sent anywhere." },
      { q: "Can I compare two files?", a: "Paste each file's contents into the two boxes; any plain-text file works, such as .txt, .csv, .json, .md or source code." },
      { q: "Why does every line show as changed?", a: "Usually line endings (Windows CRLF vs Unix LF) or indentation differ. Turn on Ignore whitespace, or normalise line endings first with the Line Break Converter." },
      { q: "Can it compare PDFs or Word files?", a: "Extract the text first with PDF to Text or Word to Text, then compare the text here." },
      { q: "How is this different from git diff?", a: "It uses the same kind of algorithm, without needing a repository: useful for comparing snippets, emails, contract versions or anything outside version control." },
    ],
  },

  "gst-calculator": {
    title: "GST Calculator India: New 5%, 18% & 40% Rates",
    description: "Add or remove GST at India's current rates (5%, 18%, 40%) with the CGST, SGST and IGST split. Old 12% and 28% rates kept for pre-September 2025 invoices.",
    intro: [
      "Enter an amount, choose whether to add GST or remove it from a GST-inclusive price, and pick the rate. You get the price with and without GST, the GST amount, and the split: CGST + SGST (or UTGST) for a sale within a state, or IGST for a sale between states.",
      "The rates reflect GST 2.0, in force since 22 September 2025: 5% and 18% are the main slabs, 40% applies to luxury and sin goods, and the special 3% (gold, silver, jewellery) and 0.25% (rough diamonds and precious stones) rates remain. The old 12% and 28% slabs are still available, clearly labelled, for checking invoices from before the change.",
    ],
    steps: [
      "Choose Add GST, or Remove GST if the amount already includes it.",
      "Enter the amount and pick the GST rate.",
      "Read the totals and the CGST/SGST or IGST split for your invoice.",
    ],
    sections: [
      {
        h: "GST rates after the September 2025 reform",
        body: [
          {
            table: {
              columns: ["Rate", "Applies to (broadly)"],
              rows: [
                ["0% (nil or exempt)", "Unpacked staples, fresh produce, education, most healthcare, individual health and life insurance"],
                ["5%", "Everyday essentials and many goods and services moved down from 12%"],
                ["18%", "The standard rate: most goods and services, including many moved down from 28%"],
                ["40%", "Luxury and sin goods, such as tobacco products, pan masala and some high-end vehicles"],
                ["3% / 0.25%", "Gold, silver and jewellery / rough diamonds and precious stones"],
              ],
              caption: "Rates are set per HSN or SAC code. Check the current rate for your exact item before invoicing.",
            },
          },
        ],
      },
      {
        h: "Adding vs removing GST",
        body: [
          {
            table: {
              columns: ["", "Formula", "₹1,000 / ₹1,180 at 18%"],
              rows: [
                ["Add GST", "amount × (1 + rate ÷ 100)", "₹1,000 → ₹1,180 (GST ₹180)"],
                ["Remove GST", "amount ÷ (1 + rate ÷ 100)", "₹1,180 → ₹1,000 (GST ₹180)"],
              ],
            },
          },
          "The common mistake is removing GST by subtracting 18% of the inclusive price: 18% of ₹1,180 is ₹212.40, which overstates the tax by ₹32.40. Always divide by 1.18.",
        ],
      },
      {
        h: "CGST, SGST and IGST",
        body: [
          "For a sale within one state, GST is split equally between the centre and the state: 18% becomes 9% CGST + 9% SGST, or UTGST in a union territory without a legislature. For a sale between states, or an import, the full rate is charged as IGST. The total tax is the same either way; only the split on the invoice changes.",
        ],
      },
    ],
    faq: [
      { q: "Are the 12% and 28% GST slabs gone?", a: "Yes, from 22 September 2025, under GST 2.0. Most items moved from 12% to 5% and from 28% to 18%, while some luxury and sin goods moved to 40%. The old rates are kept here only for checking older invoices." },
      { q: "How do I calculate GST on ₹10,000 at 18%?", a: "₹10,000 × 18 ÷ 100 = ₹1,800 GST, for a total of ₹11,800. Within a state that's ₹900 CGST + ₹900 SGST." },
      { q: "How do I find the price before GST?", a: "Divide the inclusive price by 1 + rate ÷ 100. ₹5,900 including 18% GST is ₹5,900 ÷ 1.18 = ₹5,000 before tax. The Reverse GST Calculator does only this step." },
      { q: "Is this valid for VAT in other countries?", a: "The maths is identical, but the rates differ. Use the VAT Calculator for UK, EU and other VAT rates." },
      { q: "Is this tax advice?", a: "No. It does the arithmetic correctly, but the right rate depends on the HSN or SAC code of your goods or service. Check the GST portal or a tax professional for classification." },
    ],
  },

  "unzip-files": {
    title: "Unzip Files Online: Extract ZIP in Your Browser",
    description: "Open a ZIP file and download what's inside, one file at a time or all together. Runs in your browser with zip-bomb protection; nothing is uploaded.",
    intro: [
      "Open a .zip file to see every file inside, then download just the ones you need or all of them. It's the quickest way to get into a ZIP on a Chromebook, a locked-down work computer, or any device without an unzip app.",
      "The archive is opened in your browser's memory with fflate, never uploaded. To protect your device, archives that would expand beyond 2 GB, compress more than 1000:1 (a zip bomb), or contain over 10,000 entries are refused, and entries with unsafe paths like ../ are skipped. Mac clutter such as __MACOSX folders and .DS_Store files is left out. Nothing inside the archive is ever opened or run.",
    ],
    steps: [
      "Open the .zip file.",
      "Look through the list of files inside.",
      "Download the files you need, or all of them at once.",
    ],
    sections: [
      {
        h: "Unzipping without a tool",
        body: [
          {
            table: {
              columns: ["Device", "How"],
              rows: [
                ["Windows", "Right-click the ZIP → Extract All"],
                ["macOS", "Double-click the ZIP"],
                ["iPhone / iPad", "Files app → tap the ZIP"],
                ["Android", "Files by Google → tap the ZIP → Extract"],
                ["Linux / macOS terminal", "`unzip archive.zip -d folder`"],
              ],
            },
          },
          "Use this page when the built-in option fails, when you only want one file from a big archive, or when you'd rather not extract an unknown download onto your system.",
        ],
      },
      {
        h: "Archives this can't open",
        body: [
          {
            list: [
              "Password-protected ZIPs aren't supported yet. Use 7-Zip (Windows) or Keka (Mac).",
              "RAR and 7z files aren't supported. 7-Zip opens both.",
              "TAR and TAR.GZ archives open with Extract TAR / TAR.GZ.",
              "Single .gz files open with GZIP Decompress.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Is it safe to open a ZIP from an unknown sender here?", a: "Safer than extracting it onto your computer: files are only listed and downloaded, never opened or run, and zip bombs are refused. Downloaded files can still be malicious, so scan them before opening them." },
      { q: "Can I see what's inside without extracting anything?", a: "Yes. The ZIP Viewer lists names, sizes and dates without extracting." },
      { q: "How do I make a ZIP?", a: "Use Create ZIP to put files or a whole folder into an archive in your browser." },
      { q: "Why was my archive refused?", a: "It either expands beyond 2 GB, compresses more than 1000:1 (a sign of a zip bomb), or has more than 10,000 entries. A desktop tool like 7-Zip can handle very large archives." },
      { q: "Does it work on phones?", a: "Yes, in any modern mobile browser. Downloads go to your browser's download folder." },
    ],
  },
};
