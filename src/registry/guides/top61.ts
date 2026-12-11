import type { Guide } from "./types";

/** Batch 61 (counts, Prettier, QP and salary figures are real outputs). */
export const TOP_GUIDES_61: Record<string, Guide> = {
  "vowel-counter": {
    title: "Vowel and Consonant Counter (Live)",
    description: "Count the vowels and consonants in any text as you type. Accented letters count as their base letter, and Y counts as a consonant. Free and private.",
    intro: [
      "Counting vowels by hand is fine for one word and miserable for a paragraph. Teachers use vowel counts in phonics worksheets, puzzle setters and word-game players check letter balance, and programming students use them to check their own vowel-counting code.",
      "Type or paste text and two numbers update live: vowels and consonants. Only letters are counted, so spaces, digits and punctuation are ignored. Accented letters are counted by their base letter, so é is a vowel and ç is a consonant.",
    ],
    steps: [
      "Type or paste your text. The counts update as you type.",
      "Read the Vowels and Consonants totals.",
      "Add the two to get the number of letters. Spaces, digits and punctuation are not in either count.",
    ],
    sections: [
      {
        h: "Examples (real counts)",
        body: [
          {
            table: {
              columns: ["Text", "Vowels", "Consonants"],
              rows: [
                ["The quick brown fox jumps over the lazy dog", "11", "24"],
                ["rhythm myth crème brûlée", "5", "16"],
              ],
            },
          },
          "The pangram has all 26 letters and 35 letters in total: 11 vowels and 24 consonants. In the second line, “rhythm” and “myth” have no vowels at all under the a-e-i-o-u rule. Their y's are counted as consonants. è, û and é are counted as e, u and e.",
        ],
      },
      {
        h: "The rules the counter follows",
        body: [
          {
            list: [
              "**Vowels are a, e, i, o and u**, in upper or lower case.",
              "**Y always counts as a consonant.** In English, y acts as a vowel in words like “gym” and “happy” and as a consonant in “yes”. Deciding which needs a dictionary, so the counter uses one simple rule.",
              "**Accents are removed before counting.** á, à, â, ä and å all count as a; ñ counts as n.",
              "**Only the 26 Latin letters count.** Digits, spaces, punctuation and emoji are skipped. Letters with no plain form, such as ß, æ and ø, and letters from other alphabets, such as Greek or Cyrillic, are in neither total.",
            ],
          },
          "Because of the y rule, the result is a count of letters, not of vowel sounds. “Happy” has one vowel letter, a, but two vowel sounds. If you need sounds or syllables, these totals are a starting point, not the answer.",
        ],
      },
      {
        h: "For students: the classic exercise",
        body: [
          "“Count the vowels in a string” is one of the first exercises in most programming courses. Use this tool to check your program's answers. A typical solution in JavaScript:",
          { code: "const countVowels = (s) =>\n  (s.normalize(\"NFD\").replace(/[\\u0300-\\u036f]/g, \"\")\n    .toLowerCase().match(/[aeiou]/g) || []).length;\n\ncountVowels(\"The quick brown fox jumps over the lazy dog\"); // 11" },
          "Without the normalize step, accented vowels such as é aren't counted, so your answer differs from the tool's on text like “café”.",
        ],
      },
      {
        h: "Related counters",
        body: [
          "For total characters with and without spaces, use the Character Counter. For words, sentences and reading time, use the Word Counter. To see which letters and words appear most often, use the Word Frequency Counter.",
        ],
      },
    ],
    faq: [
      { q: "How do I count the vowels in a sentence?", a: "Paste the sentence into this tool and read the Vowels number; it updates as you type. It counts a, e, i, o and u in any case, including accented forms, and ignores everything that isn't a letter." },
      { q: "Is Y a vowel or a consonant?", a: "Both, depending on the word: y is a consonant in “yes” and acts as a vowel in “gym” and “sky”. This counter always treats y as a consonant, the usual rule in school exercises and programming tasks. If your rule differs, add the y's to the vowel total yourself." },
      { q: "How many vowels are in the alphabet?", a: "Five vowel letters, a, e, i, o and u, and sometimes y. That leaves 21 consonants, or 20 if you count y as a vowel. Spoken English has many more vowel sounds than vowel letters: around 14 to 20, depending on the accent." },
      { q: "Does it count accented vowels like é?", a: "Yes. Accents are removed before counting, so é, è, ê and ë all count as e. ç counts as c, a consonant." },
      { q: "Are numbers and spaces counted?", a: "No. Only letters are counted. Spaces, digits, punctuation and symbols are left out of both totals, so vowels plus consonants equals the number of letters." },
      { q: "Which words have no vowels?", a: "Under the a-e-i-o-u rule, English words with no vowels include rhythm, myth, gym, lynx, crypt, nymph, shy, sky, fly and try. All of them use y as the vowel sound. The counter shows 0 vowels for them." },
    ],
  },

  "add-line-numbers": {
    title: "Add Line Numbers to Text (Live)",
    description: "Number every line of text or code. Choose the starting number and the separator, and zero-pad numbers so they line up. Line endings are kept. Free and private.",
    intro: [
      "Numbered lines make text easy to talk about: “see line 42” in a code review, a transcript, a legal draft, a poem being workshopped, or a list you're about to paste into a ticket. Most chat apps and forms won't number lines for you.",
      "Paste text and every line gets a number at the start. You choose the first number, what goes between the number and the text (“. ” by default), and whether numbers are zero-padded so they line up: 01, 02 … 10. The output updates as you type.",
    ],
    steps: [
      "Paste your text or code.",
      "Set Start at if the numbering shouldn't begin at 1, for example to continue from an earlier excerpt.",
      "Change the separator: “. ” gives “1. text”, “) ” gives “1) text”, a tab gives a column, and “: ” suits code references.",
      "Tick Zero-pad numbers to give every number the same width, then copy the result.",
    ],
    sections: [
      {
        h: "What the options do",
        body: [
          {
            table: {
              columns: ["Setting", "Example output"],
              rows: [
                ["Default (start 1, “. ”)", "1. First line\n2. Second line"],
                ["Separator “) ”", "1) First line"],
                ["Separator “ | ”", "1 | First line"],
                ["Separator Tab", "1→First line (a real tab character)"],
                ["Start at 100", "100. First line\n101. Second line"],
                ["Zero-pad, 12 lines", "01. … 09. … 10. … 12."],
              ],
            },
          },
          "Zero-padding uses the width of the last number. With 12 lines, numbers are padded to two digits; with 120 lines, to three (001 … 120). Starting at 95 with 10 lines also gives three digits (095 … 104), because the last number has three.",
        ],
      },
      {
        h: "Details worth knowing",
        body: [
          {
            list: [
              "**Every line is numbered, including blank ones.** That keeps the numbers matching an editor's line numbers. If you don't want blank lines numbered, run Remove Empty Lines first.",
              "**Line endings are kept.** Windows (CRLF) text stays CRLF, and Unix (LF) text stays LF.",
              "**Nothing else changes.** Leading spaces and tabs stay where they are, so indented code keeps its shape after the number.",
              "**Undo is easy.** Remove Line Numbers strips the numbers off again, including the separator.",
            ],
          },
        ],
      },
      {
        h: "Common uses",
        body: [
          {
            list: [
              "**Code snippets in chat or email:** number them so reviewers can say “line 14 looks wrong”.",
              "**Transcripts and interviews:** researchers cite quotes by line number.",
              "**Lists:** turn a pasted list of names or tasks into a numbered list. For a Markdown list, keep the “. ” separator.",
              "**Poetry and scripts:** number lines for workshops and rehearsals.",
              "**Legal and contract drafts:** add line references when no word processor is at hand.",
            ],
          },
          "To add other text to the start or end of every line, such as quotes, bullets or commas, use Add Prefix and Suffix to Lines. To count the lines without numbering them, use the Line Counter.",
        ],
      },
    ],
    faq: [
      { q: "How do I add line numbers to text?", a: "Paste the text into this tool. Each line gets a number followed by “. ” as you type. You can change the start number and the separator, and turn on zero-padding, then copy the result." },
      { q: "How do I number lines starting from a different number?", a: "Set Start at to the first number you want, such as 51 to continue an excerpt that ended at 50. Each following line counts up from there." },
      { q: "Can I add line numbers in Word or Google Docs?", a: "Word has Layout → Line Numbers, but those numbers only appear on the page and are lost when you copy the text. Google Docs has line numbers in recent versions with the same limitation. This tool puts the numbers into the text itself, so they survive copy and paste anywhere." },
      { q: "How do I make the numbers line up?", a: "Turn on Zero-pad numbers. Every number gets the width of the largest one: 01–12, or 001–120. Or use a tab as the separator, so the text starts at the same tab stop." },
      { q: "Are blank lines numbered?", a: "Yes, so the numbers match line numbers in a code editor. To skip blank lines, remove them first with Remove Empty Lines, then number the result." },
      { q: "How do I remove line numbers afterwards?", a: "Use Remove Line Numbers. It strips a leading number and the separator after it from each line, giving back the original text." },
    ],
  },

  "quoted-printable-decoder": {
    title: "Quoted-Printable Decoder (=C3=A9 to é)",
    description: "Decode quoted-printable email text, the =C3=A9 and =20 style, back into readable UTF-8. Soft line breaks ending in = are joined. Live, in your browser.",
    intro: [
      "Open the raw source of an email (“Show original” in Gmail, “View source” in Outlook or Apple Mail) and you often see text like Caf=C3=A9 and lines ending in a lone =. That is quoted-printable (QP), the encoding email uses to carry accented letters, long lines and special characters through mail systems built for plain ASCII.",
      "Paste the encoded text and the readable version appears as you type. Every =XX is turned back into its byte, the bytes are read as UTF-8, and soft line breaks (a = at the end of a line) are removed, so wrapped lines join up again.",
    ],
    steps: [
      "Copy the quoted-printable part of the message: the text after a Content-Transfer-Encoding: quoted-printable header.",
      "Paste it in. The decoded text appears as you type.",
      "Copy the result. If you get an error about invalid UTF-8, see the charset section below.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "Caf=C3=A9 au lait =E2=80=94 na=C3=AFve r=C3=A9sum=C3=A9=\nok =3D fine" },
          "decodes to:",
          { code: "Café au lait — naïve résuméok = fine" },
          "=C3=A9 is the two UTF-8 bytes of é. =E2=80=94 is the three bytes of an em dash. The = at the end of the first line is a soft line break: the encoder added it only to keep lines under 76 characters, so the decoder removes it, and “résumé” runs straight into “ok”. =3D is how QP writes a real equals sign.",
        ],
      },
      {
        h: "How quoted-printable works",
        body: [
          {
            table: {
              columns: ["Encoded", "Means"],
              rows: [
                ["=XX (two hex digits)", "One byte with that value. =41 is A, =20 is a space, =C3=A9 is é in UTF-8"],
                ["= at the end of a line", "Soft line break: remove it and join the lines"],
                ["=3D", "A literal equals sign"],
                ["=0D=0A", "A real line break (CRLF) inside the text"],
                ["Plain printable ASCII", "Stays as it is, which is why QP text is mostly readable"],
              ],
            },
          },
          "Quoted-printable is defined in RFC 2045, which also limits encoded lines to 76 characters. Email programs choose QP for mostly-ASCII text with a few special characters, because the result stays mostly readable. For binary attachments and images they use Base64 instead; decode those with the Base64 Decoder.",
        ],
      },
      {
        h: "Charsets: when decoding fails",
        body: [
          "The decoder reads the bytes as UTF-8, the charset of almost all modern email. Older messages may use ISO-8859-1 or Windows-1252, where é is the single byte =E9. That byte on its own isn't valid UTF-8, so the tool shows an error instead of guessing. Check the Content-Type header for charset=…: if it isn't UTF-8, open the message in a mail client, which converts the charset for you.",
        ],
      },
      {
        h: "Subject lines (=?UTF-8?Q?…?=)",
        body: [
          "Email headers use a close relative called Q-encoding, wrapped like =?UTF-8?Q?Caf=C3=A9_menu?=. To decode one here, delete the =?UTF-8?Q? at the start and the ?= at the end, and replace underscores with spaces, since Q-encoding uses _ for a space. Then paste what's left. If the wrapper says ?B? instead of ?Q?, the text is Base64.",
          "To go the other way and encode text as quoted-printable, use the Quoted-Printable Encoder.",
        ],
      },
    ],
    faq: [
      { q: "What does =C3=A9 mean in an email?", a: "It is the letter é in quoted-printable encoding. In UTF-8, é is two bytes, hex C3 and A9, and quoted-printable writes each byte as = followed by its two hex digits. Paste the text into this decoder to turn all of them back into normal characters." },
      { q: "What does =20 mean?", a: "A space. Hex 20 is the code for a space character. Quoted-printable writes a space as =20 when it comes at the end of a line, so mail servers that strip trailing spaces don't remove it." },
      { q: "Why do lines in the email source end with =?", a: "A = at the end of a line is a soft line break. Quoted-printable keeps lines under 76 characters, so long lines are split and each split is marked with =. The decoder removes these markers and rejoins the lines." },
      { q: "How do I decode =3D?", a: "=3D is a literal equals sign. Because = is the escape character in quoted-printable, a real equals sign has to be written as =3D. The decoder turns it back into =." },
      { q: "Why does it say the text isn't valid UTF-8?", a: "The message probably uses an older charset, such as ISO-8859-1, where accented letters are single bytes like =E9. The decoder reads UTF-8 only. Check the email's Content-Type header for the charset, and open the message in a mail client to read it." },
      { q: "Is quoted-printable the same as URL encoding?", a: "They are similar but not the same. URL encoding writes a byte as %C3 and a space as + or %20. Quoted-printable writes a byte as =C3, leaves spaces as they are, and adds soft line breaks. For URL encoding use the URL Decoder." },
    ],
  },

  "typescript-formatter": {
    title: "TypeScript Formatter (Prettier, TS & TSX)",
    description: "Beautify TypeScript and TSX with Prettier, in your browser. Choose 2 spaces, 4 spaces or tabs, semicolons on or off, and single or double quotes.",
    intro: [
      "Code pasted from a chat, a minified bundle or an old project often arrives as one long line, or with indentation that's all over the place. Reading it is hard and diffing it is harder.",
      "Paste TypeScript or TSX and click format. It runs Prettier 3, the formatter most TypeScript projects use, entirely in your browser. You choose the indentation, whether statements end in semicolons, and which quotes to use. Lines wrap at 80 characters, Prettier's default.",
    ],
    steps: [
      "Paste TypeScript, or open a .ts or .tsx file.",
      "Pick the indent: 2 spaces (the default), 4 spaces or tabs.",
      "Set Semicolons and Single quotes to match your project's style.",
      "Format, then copy the result or download it as a .ts file.",
    ],
    sections: [
      {
        h: "Example (real Prettier output)",
        body: [
          "Input:",
          { code: "interface User{id:number;name:string;roles?:string[]}\nexport const greet=(u:User):string=>{return 'Hello, '+u.name}\nfunction first<T>(xs:T[]):T|undefined{return xs[0]}" },
          "Output with the defaults (2 spaces, semicolons, double quotes):",
          { code: "interface User {\n  id: number;\n  name: string;\n  roles?: string[];\n}\nexport const greet = (u: User): string => {\n  return \"Hello, \" + u.name;\n};\nfunction first<T>(xs: T[]): T | undefined {\n  return xs[0];\n}" },
          "Prettier puts each interface member on its own line, spaces out the generics and the union type, adds the missing semicolon after the arrow function, and switches the quotes to double. Turn on Single quotes and the string becomes 'Hello, '.",
        ],
      },
      {
        h: "Matching your project's Prettier config",
        body: [
          "If your project has a .prettierrc, set the options here to match it, and the output will be identical to what your editor produces:",
          {
            table: {
              columns: [".prettierrc setting", "Option here"],
              rows: [
                ["\"tabWidth\": 2 or 4", "Indent: 2 spaces / 4 spaces"],
                ["\"useTabs\": true", "Indent: Tabs"],
                ["\"semi\": false", "Semicolons off"],
                ["\"singleQuote\": true", "Single quotes on"],
                ["\"printWidth\"", "Fixed at 80 here (Prettier's default)"],
              ],
            },
          },
          "Other Prettier defaults apply too: trailing commas wherever they're valid, double quotes in JSX attributes, and parentheses around single arrow-function parameters.",
        ],
      },
      {
        h: "What it does and doesn't do",
        body: [
          {
            list: [
              "**It formats; it doesn't type-check.** Code with type errors formats fine. Code with syntax errors, such as a missing brace, fails, and the error shows where Prettier got stuck.",
              "**It handles TSX.** JSX inside .tsx files is formatted too.",
              "**It keeps comments.** Comments stay attached to the code they describe.",
              "**It doesn't change behaviour.** Prettier only changes whitespace, quotes, semicolons and parentheses, never the logic.",
              "**It's private.** Prettier runs in your browser, so proprietary code never leaves your machine.",
            ],
          },
          "For plain JavaScript use the JavaScript Formatter, and for the opposite job the JavaScript Minifier. To generate TypeScript types from a sample API response, use JSON to TypeScript.",
        ],
      },
    ],
    faq: [
      { q: "How do I format TypeScript code online?", a: "Paste the code into this tool, choose the indent, semicolons and quote style, and format. It runs Prettier 3 with the TypeScript parser in your browser and returns cleanly formatted code you can copy or download as .ts." },
      { q: "Does it support TSX and React?", a: "Yes. Prettier's TypeScript parser handles JSX in .tsx files, so React components with type annotations format correctly." },
      { q: "Why do I get a syntax error?", a: "Prettier has to parse the code before it can format it, so a missing bracket, an unclosed string or a stray character stops it. The error message gives the line and column. Fix that spot and format again." },
      { q: "Is this the same as running Prettier locally?", a: "Yes, for the options shown. It is the same Prettier engine with the TypeScript plugin. The line width is fixed at 80. If your project uses a different printWidth or plugins such as import sorting, the output may differ slightly." },
      { q: "Can I use tabs instead of spaces?", a: "Yes. Choose Tabs in the Indent option. Prettier will indent with tab characters (useTabs: true)." },
      { q: "Is my code uploaded?", a: "No. Prettier is loaded into the page and runs locally. Your code is never sent to a server." },
    ],
  },

  "annual-to-monthly-salary": {
    title: "Annual to Monthly Salary Calculator",
    description: "Split a yearly salary into monthly, bi-weekly, weekly and hourly pay. For example, $60,000 a year is $5,000 a month and $28.85 an hour. Gross, before tax.",
    intro: [
      "A job ad says $60,000 a year, but your rent and bills are monthly and your paycheck may come every two weeks. Converting by hand is easy to get slightly wrong. Is it ÷12 or ÷13? Are there 26 pay periods or 24?",
      "Enter the annual salary and see it as monthly, bi-weekly (26 pay periods), weekly and hourly pay, all at once. Add a currency symbol if you like; the maths is the same in any currency. All figures are gross, before tax.",
    ],
    steps: [
      "Enter the yearly salary, for example 60000.",
      "Optionally type a currency symbol such as $, £, € or ₹.",
      "Read the monthly, bi-weekly, weekly and hourly figures. They update as you type.",
    ],
    sections: [
      {
        h: "Common salaries, converted",
        body: [
          {
            table: {
              columns: ["Annual", "Monthly (÷12)", "Bi-weekly (÷26)", "Weekly (÷52)", "Hourly (÷2,080)"],
              rows: [
                ["$50,000", "$4,166.67", "$1,923.08", "$961.54", "$24.04"],
                ["$60,000", "$5,000.00", "$2,307.69", "$1,153.85", "$28.85"],
                ["$100,000", "$8,333.33", "$3,846.15", "$1,923.08", "$48.08"],
              ],
              caption: "Gross pay. Hourly assumes 40 hours a week for 52 weeks.",
            },
          },
        ],
      },
      {
        h: "The formulas",
        body: [
          {
            list: [
              "**Monthly** = annual ÷ 12",
              "**Bi-weekly** = annual ÷ 26, since a paycheck every two weeks gives 26 a year",
              "**Weekly** = annual ÷ 52",
              "**Hourly** = annual ÷ 52 ÷ 40 = annual ÷ 2,080, the standard full-time US work year",
            ],
          },
          "**Semi-monthly** pay, twice a month on fixed dates, is annual ÷ 24. It isn't shown separately: halve the monthly figure. $60,000 is $2,500 per semi-monthly check, compared with $2,307.69 bi-weekly. Bi-weekly checks are smaller, but two months a year contain three paydays.",
          "A quick mental shortcut: hourly ≈ annual ÷ 2,000, so $60,000 is roughly $30 an hour. The exact figure, $28.85, is a little lower.",
        ],
      },
      {
        h: "Gross vs take-home pay",
        body: [
          "These are gross figures: what you earn before income tax, social security or national insurance, pension contributions and health insurance come out. Take-home pay is often 20–35% lower, depending on where you live and what you pay into. For the net figure, use a payroll calculator for your country, or check a payslip.",
          "The hourly figure also assumes you're paid for all 52 weeks. That's true for salaried jobs with paid holidays. Comparing a salary with a contract day rate is different: contractors usually bill only around 46–48 weeks a year.",
        ],
      },
      {
        h: "Related calculators",
        body: [
          "To go the other way, from an hourly wage to a yearly salary, use Hourly to Annual Salary. To convert between any pay periods with your own hours per week, use the Salary Calculator. To total the hours on a timesheet, use the Work Hours Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How much is $60,000 a year per month?", a: "$5,000 a month before tax ($60,000 ÷ 12). Bi-weekly that is $2,307.69, weekly $1,153.85, and hourly $28.85 for a 40-hour week." },
      { q: "How do I convert annual salary to monthly?", a: "Divide by 12. A $75,000 salary is $6,250 a month gross. This calculator also shows bi-weekly (÷26), weekly (÷52) and hourly (÷2,080) pay at the same time." },
      { q: "How do I convert a yearly salary to hourly?", a: "Divide by 2,080, which is 40 hours × 52 weeks. $50,000 a year is about $24.04 an hour. A quick estimate is to halve the salary and drop the last three zeros: $50,000 → about $25 an hour." },
      { q: "Are there 24 or 26 pay periods in a year?", a: "It depends on the schedule. Bi-weekly pay (every other Friday, say) has 26 paychecks a year. Semi-monthly pay (the 15th and the last day of the month) has 24. This calculator shows bi-weekly. For semi-monthly, halve the monthly figure." },
      { q: "Is this before or after tax?", a: "Before tax. All figures are gross pay. Take-home pay depends on your country's income tax, social contributions and any pension or benefit deductions." },
      { q: "Does it work in pounds, euros or rupees?", a: "Yes. The maths is the same in any currency. Enter a symbol such as £, € or ₹ to show it on the results. With ₹, amounts use Indian digit grouping (lakhs and crores)." },
    ],
  },

  "ean-13-barcode-generator": {
    title: "EAN-13 Barcode Generator (Check Digit Added)",
    description: "Make EAN-13 retail barcodes from 12 digits, with the check digit worked out for you, or check a full 13-digit number. Download a PNG or SVG. Free, no sign-up.",
    intro: [
      "EAN-13 is the barcode on almost every retail product outside North America, and on many inside it: the 13-digit code the shop scans at the till. Packaging designers, small brands and shop owners need clean EAN-13 artwork for labels, and the check digit has to be exactly right.",
      "Enter 12 digits and the tool calculates the 13th, the check digit, and draws the barcode. Enter all 13 and it checks that the last digit is correct before drawing. You can set the bar height, bar width and colour, show or hide the number underneath, and download a PNG or a scalable SVG.",
    ],
    steps: [
      "Enter your number: 12 digits, or 13 if you already have the check digit. The example 590123412345 becomes 5901234123457.",
      "Adjust the bar height and bar width if you need to. The width is the thinnest bar in pixels.",
      "Keep “Show the number” on for retail. The digits under the bars are the human-readable backup if a scan fails.",
      "Download an SVG for print artwork, or a PNG for labels and screens.",
    ],
    sections: [
      {
        h: "How the check digit is calculated",
        body: [
          "The 13th digit catches typing and scanning errors. Working through the first 12 digits from the left, multiply them by 1, 3, 1, 3 and so on, add the results, and take the number that brings the total up to the next multiple of 10. For 590123412345:",
          { code: "5×1 + 9×3 + 0×1 + 1×3 + 2×1 + 3×3 + 4×1 + 1×3 + 2×1 + 3×3 + 4×1 + 5×3\n= 5 + 27 + 0 + 3 + 2 + 9 + 4 + 3 + 2 + 9 + 4 + 15 = 83\nnext multiple of 10 is 90 → check digit = 7\nfull code: 5901234123457" },
          "If you enter 13 digits and the last one is wrong, the tool says which digit it should be, rather than drawing a barcode that won't scan at the till.",
        ],
      },
      {
        h: "What the 13 digits mean",
        body: [
          {
            table: {
              columns: ["Part", "Digits", "Meaning"],
              rows: [
                ["GS1 prefix", "First 2–3", "The GS1 member organisation that issued the company prefix, such as 50 for the UK or 400–440 for Germany. It does not mean the product was made there"],
                ["Company prefix", "Next several", "Identifies the brand owner, who licenses it from GS1"],
                ["Item reference", "The rest, up to digit 12", "Chosen by the company for each product and variant"],
                ["Check digit", "13th", "Calculated from the other 12"],
              ],
            },
          },
        ],
      },
      {
        h: "Can I just make up a number?",
        body: [
          "You can generate a barcode for any 12 digits, and it will scan. Selling through retailers is different. Supermarkets, Amazon and most marketplaces require a number from a company prefix licensed from GS1, so the code is unique worldwide and points to your company. Made-up numbers may clash with real products and can get listings removed. For internal use, such as stock in your own shop or a library, numbers starting with 20–29 are reserved by GS1 for in-store use and won't clash with retail products.",
          "Books use EAN-13 too: an ISBN-13 is an EAN-13 starting with 978 or 979. For those, the ISBN Barcode Generator accepts the ISBN directly.",
        ],
      },
      {
        h: "Printing tips",
        body: [
          {
            list: [
              "**Size:** the standard EAN-13 symbol is about 37.3 × 25.9 mm. It can be scaled from 80% to 200%. Below 80%, scanners start to fail.",
              "**Use the SVG for print.** It is vector, so bars stay crisp at any size. A PNG scaled up gets blurry edges.",
              "**Contrast:** dark bars on a white or light background. Red bars don't scan, because many scanners use red light.",
              "**Quiet zone:** leave clear space beside the bars, at least 11 bar widths on the left and 7 on the right. Don't let text or graphics crowd the code.",
              "**Test it:** scan the printed proof with a phone app or a till scanner before the full print run.",
            ],
          },
          "For US and Canadian retail, use the UPC-A Barcode Generator; small packs may need the EAN-8 Barcode Generator. For warehouse labels with letters in them, use the Code 128 Barcode Generator. To encode a link instead of a product number, use the QR Code Generator. The Barcode Generator offers every format in one place.",
        ],
      },
    ],
    faq: [
      { q: "How do I generate an EAN-13 barcode?", a: "Enter the first 12 digits of your EAN number. The tool calculates the 13th, the check digit, and draws the barcode with the number underneath. Download it as a PNG for labels or an SVG for print artwork." },
      { q: "How is the EAN-13 check digit calculated?", a: "Multiply the 12 digits by 1 and 3 alternately from the left, add up the results, and the check digit is whatever brings the total to the next multiple of 10. For 590123412345 the sum is 83, so the check digit is 7. The tool does this automatically." },
      { q: "What's the difference between EAN-13 and UPC-A?", a: "UPC-A has 12 digits and is used mainly in the US and Canada. EAN-13 has 13 digits and is used worldwide. A UPC-A code is an EAN-13 with a leading 0, and scanners everywhere read both." },
      { q: "Do I need to buy barcodes from GS1?", a: "To sell through retailers and major marketplaces, yes: they require a GS1-licensed number so each product is unique worldwide. For internal stock or your own shop, any number works. Numbers starting with 20–29 are set aside for in-store use." },
      { q: "Why does it say my check digit is wrong?", a: "You entered 13 digits, and the last one doesn't match the one calculated from the first 12. This usually means a typo. The message tells you the correct digit. Or enter only the first 12 digits and the tool adds it." },
      { q: "What size should an EAN-13 barcode be?", a: "The nominal size is about 37.3 mm wide by 25.9 mm tall, including the number. It can be scaled from 80% to 200% of that. Download the SVG so the barcode stays sharp at whatever size you place it." },
    ],
  },
};
