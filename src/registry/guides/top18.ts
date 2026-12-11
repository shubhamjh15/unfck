import type { Guide } from "./types";

/** High-demand tools, batch 18 (examples are real outputs of the processors). */
export const TOP_GUIDES_18: Record<string, Guide> = {
  "days-until-calculator": {
    title: "Days Until Calculator: How Many Days Until…",
    description: "Count how many days until a date, or since one: Christmas, a birthday, a trip, a deadline. Shows days, weeks and business days, counted from today.",
    intro: [
      "Pick a date and see how many days are left until it, or how many have passed since it, counted from today in your own time zone. You also get the count in weeks, as calendar time (years, months and days) and in business days (Monday to Friday), which is what matters for work deadlines.",
      "Use it for holidays, birthdays, weddings, due dates, trips, exams and project deadlines.",
    ],
    steps: ["Pick the date.", "Read the days until (or since), plus weeks and business days.", "Bookmark the page to check the countdown again."],
    sections: [
      {
        h: "How it counts",
        body: [
          {
            list: [
              "Days are counted between today's date and the target date, so tomorrow is 1 day away whatever the time.",
              "Weeks are shown as whole weeks plus days (for example 6 weeks 3 days), and a calendar breakdown gives years, months and days.",
              "Business days skip Saturdays and Sundays. Public holidays aren't removed; for that, use the Business Days Calculator with your holiday list.",
            ],
          },
        ],
      },
      {
        h: "Dates people count down to",
        body: [
          {
            table: {
              columns: ["Event", "Date"],
              rows: [
                ["New Year's Day", "1 January"],
                ["Valentine's Day", "14 February"],
                ["Halloween", "31 October"],
                ["Christmas", "25 December"],
                ["US Thanksgiving", "4th Thursday of November"],
                ["Your birthday", "Pick it in the date box"],
              ],
            },
          },
          "For the time between any two dates (not just from today), use the Date Difference Calculator. For a ticking timer with an alarm, the Countdown Timer. To find a date a number of days away, the Date Calculator (Add / Subtract).",
        ],
      },
    ],
    faq: [
      { q: "How many days until Christmas?", a: "Pick 25 December of this year and the days left are shown, counted from today." },
      { q: "Does it include today?", a: "No. It counts the days between today and the target date, so a date one week away shows 7." },
      { q: "Can it count days since a past date?", a: "Yes. Pick a past date and it shows how many days ago it was." },
      { q: "How many weeks until a date?", a: "The weeks figure is shown alongside the days." },
      { q: "How do I count days in Excel?", a: "=A1-TODAY() with the target date in A1, formatted as a number. =NETWORKDAYS(TODAY(),A1) gives business days." },
    ],
  },

  "julian-date-converter": {
    title: "Julian Date Converter: JD, MJD and Day of Year",
    description: "Convert dates to astronomical Julian Day and Modified Julian Date and back, plus the day-of-year (ordinal) date used on food and product codes.",
    intro: [
      "Type a date and time to get its Julian Day number (JD), its Modified Julian Date (MJD) and its day of year (ordinal date). Type a Julian Day number to get the date back. 3 December 2026 at 00:00 UTC is JD 2461377.5, MJD 61377 and day 337 of 2026.",
      "\"Julian date\" means two different things, and this tool covers both: astronomers' continuous day count, and the day-of-year number printed on food packaging, military paperwork and manufacturing codes.",
    ],
    steps: ["Enter a date (ISO format like 2026-12-03 or 2026-12-03T12:00:00Z) or a Julian Day number.", "Read JD, MJD and the day of year, or the date for a JD.", "Copy what you need."],
    sections: [
      {
        h: "Astronomical Julian Day",
        body: [
          "The Julian Day is the number of days since noon UTC on 1 January 4713 BC in the proleptic Julian calendar. Days start at noon, so midnight dates end in .5. It's used in astronomy, satellite tracking and software because it turns date arithmetic into simple subtraction.",
          {
            table: {
              columns: ["Moment (UTC)", "JD", "MJD"],
              rows: [
                ["2000-01-01 12:00 (J2000 epoch)", "2451545.0", "51544.5"],
                ["2026-12-03 00:00", "2461377.5", "61377.0"],
              ],
            },
          },
          "Modified Julian Date = JD − 2,400,000.5. It starts at midnight on 17 November 1858 and gives smaller numbers.",
        ],
      },
      {
        h: "Day-of-year \"Julian\" dates (YYDDD)",
        body: [
          "On food cans, egg cartons, batteries and in the US military, a \"Julian date\" usually means the year plus the day of the year: 26337 or 2026-337 is 3 December 2026. Day 001 is 1 January; day 365 is 31 December (366 in leap years). Read the code as year then day, and enter the matching date here to check it.",
          {
            table: {
              columns: ["Day of year", "Date (non-leap year)"],
              rows: [["001", "1 Jan"], ["032", "1 Feb"], ["060", "1 Mar"], ["091", "1 Apr"], ["182", "1 Jul"], ["274", "1 Oct"], ["335", "1 Dec"], ["365", "31 Dec"]],
            },
          },
          "To see which week a date falls in, use the Week Number Calculator; to convert between other date formats, the Date Format Converter.",
        ],
      },
    ],
    faq: [
      { q: "What is today's Julian date?", a: "Enter today's date and time to get the astronomical JD and the day of year." },
      { q: "Why does the Julian Day start at noon?", a: "So that a whole night of astronomical observations falls on a single date, a choice made in the 19th century." },
      { q: "What is a Julian date on food packaging?", a: "Usually the year and the day of the year (YYDDD or YDDD), for example 26045 is 14 February 2026." },
      { q: "Is the Julian Day related to the Julian calendar?", a: "Only by name. The Julian Day count works the same whichever calendar you use; the Julian calendar is the older calendar replaced by the Gregorian." },
      { q: "How do I get the day of year in Excel?", a: "=A1-DATE(YEAR(A1),1,0) for a date in A1." },
    ],
  },

  "markdown-to-pdf": {
    title: "Markdown to PDF Converter: Clean Typeset PDF",
    description: "Convert Markdown to a neatly typeset PDF: headings, lists, tables, code blocks and quotes on A4 or Letter, serif or sans. Free, private, no watermark.",
    intro: [
      "Paste Markdown, or open a .md file, and get a clean PDF document: headings, lists, tables, code blocks, quotes and embedded images are laid out on A4 or US Letter pages with sensible page breaks. Choose a serif or sans-serif font, the margins and the file name.",
      "Pages are rendered as high-resolution images of the typeset document, so the PDF looks exactly like the preview on every device, though its text isn't selectable or searchable. Nothing is uploaded.",
    ],
    steps: ["Paste Markdown or open a .md file.", "Set the file name, paper size, margin and font.", "Create and download the PDF."],
    sections: [
      {
        h: "Supported Markdown",
        body: [
          {
            table: {
              columns: ["Write", "Get"],
              rows: [
                ["# Heading, ## Subheading", "Headings"],
                ["**bold**, *italic*, `code`", "Inline formatting"],
                ["- item / 1. item", "Bullet and numbered lists"],
                ["| a | b | table rows", "Tables"],
                ["``` code blocks ```", "Monospaced code blocks"],
                ["> quote", "Block quotes"],
                ["![alt](data:image/png;base64,…)", "Embedded images (data URLs only)"],
              ],
            },
          },
          "Remote images (https:// links) aren't fetched. Turn a local image into a data URL with Image to Base64.",
        ],
      },
      {
        h: "Other outputs",
        body: [
          "Need editable output? Markdown to Word makes a .docx; Markdown to HTML gives web-ready HTML; plain text goes through Text to PDF. For a PDF with selectable text, convert to HTML and use your browser's Print → Save as PDF.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert a README.md to PDF?", a: "Open the .md file here (or paste its contents), choose the paper size and download the PDF." },
      { q: "Is the text in the PDF selectable?", a: "No, pages are images of the typeset document. Use Markdown to HTML and your browser's Save as PDF for selectable text." },
      { q: "Does it support GitHub-flavoured tables and code blocks?", a: "Yes: pipe tables and fenced code blocks are laid out." },
      { q: "Why are my images missing?", a: "Only embedded data-URL images are included; links to images on the web aren't downloaded." },
      { q: "Is my document uploaded?", a: "No. It's rendered in your browser." },
    ],
  },

  "decimal-to-binary": {
    title: "Decimal to Binary Converter: Base 10 to 2",
    description: "Convert decimal numbers to binary instantly, with exact BigInt precision for any size. Step-by-step division method, a 0–16 chart and code examples.",
    intro: [
      "Type a decimal number and get its binary form: 42 is 101010, 255 is 11111111 and 1,024 is 10000000000. Numbers of any size convert exactly using BigInt, and negative numbers are shown with a minus sign.",
      "For text rather than numbers (letters into 0s and 1s), use Text to Binary.",
    ],
    steps: ["Enter a whole decimal number.", "Read the binary result.", "For other bases, use the Number Base Converter."],
    sections: [
      {
        h: "How to convert by hand",
        body: [
          "Divide by 2 repeatedly and record the remainders, then read them from bottom to top:",
          { code: "42 ÷ 2 = 21 r 0\n21 ÷ 2 = 10 r 1\n10 ÷ 2 =  5 r 0\n 5 ÷ 2 =  2 r 1\n 2 ÷ 2 =  1 r 0\n 1 ÷ 2 =  0 r 1\n\n42 = 101010" },
          "Or subtract powers of two: 42 = 32 + 8 + 2, so the 32, 8 and 2 bits are 1: 101010.",
        ],
      },
      {
        h: "Decimal to binary chart",
        body: [
          {
            table: {
              columns: ["Decimal", "Binary", "Decimal", "Binary"],
              rows: [
                [0, "0", 9, "1001"],
                [1, "1", 10, "1010"],
                [2, "10", 11, "1011"],
                [3, "11", 12, "1100"],
                [4, "100", 13, "1101"],
                [5, "101", 14, "1110"],
                [6, "110", 15, "1111"],
                [7, "111", 16, "10000"],
                [8, "1000", 255, "11111111"],
              ],
            },
          },
          "Going the other way? Binary to Decimal. For hexadecimal, Decimal to Hex.",
        ],
      },
      {
        h: "In code and spreadsheets",
        body: [
          {
            table: {
              columns: ["Where", "Decimal to binary"],
              rows: [["Excel / Sheets", "=DEC2BIN(42)  (up to 511)"], ["Python", "bin(42)  → '0b101010'"], ["JavaScript", "(42).toString(2)"]],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "What is 10 in binary?", a: "1010." },
      { q: "What is 255 in binary?", a: "11111111: eight 1s, the largest value of one byte." },
      { q: "How do negative numbers work in binary?", a: "This tool writes them with a minus sign. Computers usually store them as two's complement, which depends on the number of bits." },
      { q: "Can it convert decimals like 0.5?", a: "No, whole numbers only. Fractions in binary use bits after a binary point (0.5 = 0.1)." },
      { q: "Is there a size limit?", a: "No practical limit; BigInt keeps every digit exact." },
    ],
  },

  "number-to-words": {
    title: "Number to Words Converter: Cheques & Amounts",
    description: "Write any number in English words, in international (million, billion) or Indian (lakh, crore) style, with a cheque-style version for amounts and decimals.",
    intro: [
      "Type a number and get it written out in English words, ready for cheques, invoices, contracts and forms. Choose international style (thousand, million, billion) or Indian style (thousand, lakh, crore). Decimals are read digit by digit, and amounts with up to two decimals also get a cheque-style version.",
      "1234567.89 in international style is \"one million two hundred and thirty-four thousand five hundred and sixty-seven point eight nine\", and on a cheque, \"One million two hundred and thirty-four thousand five hundred and sixty-seven and 89/100\". In Indian style it's \"twelve lakh thirty-four thousand five hundred and sixty-seven…\".",
    ],
    steps: ["Enter the number (commas are fine).", "Choose International or Indian style.", "Copy the words, the cheque style or the capitalised version."],
    sections: [
      {
        h: "International vs Indian numbering",
        body: [
          {
            table: {
              columns: ["Number", "International", "Indian"],
              rows: [
                ["1,00,000 / 100,000", "one hundred thousand", "one lakh"],
                ["10,00,000 / 1,000,000", "one million", "ten lakh"],
                ["1,00,00,000 / 10,000,000", "ten million", "one crore"],
                ["1,50,00,000 / 15,000,000", "fifteen million", "one crore fifty lakh"],
                ["100,00,00,000 / 1,000,000,000", "one billion", "one hundred crore"],
              ],
            },
          },
        ],
      },
      {
        h: "Writing amounts on a cheque",
        body: [
          {
            list: [
              "Write the whole amount in words, then the cents or paise as a fraction: \"Two thousand five hundred and 00/100\".",
              "Start at the far left of the line and draw a line through the empty space after, so nothing can be added.",
              "Many banks in India expect \"Rupees … only\": add those words around the result.",
              "The words must match the figures; if they differ, banks usually go by the words.",
            ],
          },
          "To go the other way, use Words to Number. Need Roman numerals instead? The Roman Numeral Converter.",
        ],
      },
    ],
    faq: [
      { q: "How do I write 1500 in words?", a: "One thousand five hundred." },
      { q: "How do I write an amount in words for a cheque?", a: "Enter the amount with its cents, such as 2500.00, and use the cheque-style line: \"Two thousand five hundred and 00/100\"." },
      { q: "What is 1 crore in millions?", a: "10 million. One lakh is 100,000." },
      { q: "Does it use 'and' after hundred?", a: "Yes, British and Indian style: \"one hundred and one\". Remove \"and\" if you follow strict US style." },
      { q: "How do I spell out numbers in Excel?", a: "Excel has no built-in function for this; most people use a VBA macro, or copy the words from a converter like this one." },
    ],
  },

  "significant-figures-calculator": {
    title: "Significant Figures Calculator: Count and Round",
    description: "Count significant figures in any number and round to any number of sig figs. Handles leading and trailing zeros, decimals and scientific notation.",
    intro: [
      "Enter a number to count its significant figures, and optionally round it to a given number of them. 0.004560 has 4 significant figures and rounds to 0.0046 at 2 s.f.; 3.14159 has 6 and rounds to 3.14 at 3 s.f. Scientific notation works too: 1.20e3 has 3.",
      "Whole numbers ending in zeros, like 1200, are treated as having trailing zeros that aren't significant (2 s.f.); add a decimal point (1200.) to mark them significant (4 s.f.).",
    ],
    steps: ["Enter the number exactly as written, keeping its zeros.", "Read the count of significant figures.", "Optionally enter how many s.f. to round to."],
    sections: [
      {
        h: "The rules",
        body: [
          {
            table: {
              columns: ["Rule", "Example", "Sig figs"],
              rows: [
                ["Non-zero digits always count", "3.14159", 6],
                ["Zeros between non-zero digits count", "1002", 4],
                ["Leading zeros never count", "0.0045", 2],
                ["Trailing zeros after a decimal point count", "0.004560", 4],
                ["Trailing zeros in a whole number are ambiguous (taken as not significant)", "1200", 2],
                ["A decimal point makes them significant", "1200.", 4],
                ["Scientific notation shows them explicitly", "1.20e3", 3],
                ["Trailing zero after the point", "100.0", 4],
              ],
            },
          },
        ],
      },
      {
        h: "Sig figs in calculations",
        body: [
          {
            list: [
              "Multiplying or dividing: round the answer to the fewest significant figures among the inputs. 2.5 × 3.42 = 8.55 → 8.6 (2 s.f.).",
              "Adding or subtracting: round to the fewest decimal places. 12.11 + 0.3 = 12.41 → 12.4.",
              "Exact numbers (counted items, defined conversions like 100 cm = 1 m) have unlimited significant figures.",
            ],
          },
          "To round to decimal places instead, use the Rounding Calculator; to write a number in scientific notation, the Scientific Notation Converter.",
        ],
      },
    ],
    faq: [
      { q: "How many significant figures does 0.00450 have?", a: "3: the leading zeros don't count, but the trailing zero after the decimal does." },
      { q: "How many sig figs in 100?", a: "Taken as 1, since trailing zeros without a decimal point are ambiguous. Write 100. for 3, or 1.00 × 10² to be explicit." },
      { q: "How do I round to 3 significant figures?", a: "Enter the number and 3 in Round to. 0.0123456 becomes 0.0123, and 98,765 becomes 98,800 (shown as 9.88e+4)." },
      { q: "Why does my result show e+?", a: "Rounding a large number to few significant figures is written in scientific notation so the precision is unambiguous." },
      { q: "Do zeros in the middle count?", a: "Yes. 40.07 has 4 significant figures." },
    ],
  },
};
