import type { Guide } from "./types";

export const EVERYDAY_GUIDES: Record<string, Guide> = {
  "percentage-calculator": {
    title: "Percentage Calculator: % Of, % Change, What %",
    description: "Work out X% of Y, what percent one number is of another, or the % change between two values. Shows the formula every time so you can check it.",
    intro: [
      "Three percentage questions cover almost everything people need: what is 15% of 240, what percent is 36 of 240, and how much did a value change from 80 to 92. Pick the question, type two numbers, and the answer appears with the formula used.",
      "Percentages trip people up not because the maths is hard but because it's easy to divide by the wrong number. The formula under each result names which value is the base, so you can repeat it on paper or in a spreadsheet and get the same answer.",
    ],
    steps: [
      "Choose the question: X% of Y, X is what % of Y, or % change from X to Y.",
      "Type X and Y. The answer updates as you type.",
      "Read the formula underneath to see exactly how it was worked out.",
    ],
    sections: [
      {
        h: "The three formulas, with examples",
        body: [
          {
            table: {
              columns: ["Question", "Formula", "Example"],
              rows: [
                ["What is X% of Y?", "X ÷ 100 × Y", "20% of 150 = 30"],
                ["X is what % of Y?", "X ÷ Y × 100", "36 is 15% of 240"],
                ["% change from X to Y", "(Y − X) ÷ |X| × 100", "80 → 92 is +15%"],
                ["X is Y% of what?", "X ÷ (Y ÷ 100)", "30 is 20% of 150"],
              ],
            },
          },
          "The last row isn't a separate mode, but it's the question people get wrong most often: if £45 is the price after 25% off, the original isn't £45 + 25%. It's £45 ÷ 0.75 = £60.",
        ],
      },
      {
        h: "Percentage traps worth knowing",
        body: [
          {
            list: [
              "Up and down aren't symmetric. A 50% rise followed by a 50% fall leaves you at 75% of where you started, not 100%.",
              "Percent vs percentage points. An interest rate going from 4% to 5% is a rise of 1 percentage point, but 25 percent.",
              "Change needs a starting point. From 80 to 100 is +25%; from 100 to 80 is −20%. If neither value is the “before”, use the Percentage Difference Calculator, which divides by the average of the two.",
              "A change from zero has no percentage. Going from 0 to 5 is an infinite increase, which is why the tool asks for a non-zero starting value.",
            ],
          },
        ],
      },
      {
        h: "The same sums in Excel or Google Sheets",
        body: [
          {
            table: {
              columns: ["You want", "Formula (A1 = X, B1 = Y)"],
              rows: [
                ["X% of Y", "`=A1/100*B1`"],
                ["X as a % of Y", "`=A1/B1` then format the cell as Percent"],
                ["% change from X to Y", "`=(B1-A1)/ABS(A1)` then format as Percent"],
                ["Increase Y by X%", "`=B1*(1+A1/100)`"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "How do I calculate a percentage of a number?", a: "Divide the percentage by 100 and multiply by the number. 15% of 240 is 15 ÷ 100 × 240 = 36." },
      { q: "How do I work out percentage increase?", a: "Subtract the old value from the new one, divide by the old value and multiply by 100. From 80 to 92: (92 − 80) ÷ 80 × 100 = 15%. To add a percentage to a number instead, use the Percentage Increase Calculator." },
      { q: "How do I find the original price before a discount?", a: "Divide the sale price by (1 − discount ÷ 100). A £45 item after 25% off was £45 ÷ 0.75 = £60. For sale prices and stacked deals, the Discount Calculator does it in one step." },
      { q: "What's the difference between percentage change and percentage difference?", a: "Percentage change measures from a starting value, so the direction matters. Percentage difference compares two values as equals, dividing by their average, so it's the same either way round." },
      { q: "How do I convert a percent to a decimal or a fraction?", a: "Divide by 100. 45% = 0.45 = 45/100 = 9/20, and 7.5% = 0.075. Going the other way, multiply a decimal by 100: 0.375 = 37.5%. For a fraction, divide top by bottom first: 3/8 = 0.375 = 37.5%. The Fraction Simplifier reduces 45/100 to 9/20." },
      { q: "Why is my percentage change over 100%?", a: "Because the value more than doubled. Going from 40 to 100 is +150%. A decrease can never go below −100%, which would mean falling below zero from a positive start." },
    ],
  },

  "color-contrast-checker": {
    updated: "2026-12-28",
    title: "Color Contrast Checker: WCAG AA/AAA & APCA",
    description: "Check text and background colours against WCAG 2 AA and AAA, see the APCA score, and get the closest text colour that passes when a pair fails.",
    intro: [
      "Test two colours before using them for a label, a text link or an icon. Check the actual background behind the content. For a gradient or photograph, test the lightest and darkest patches the text crosses.",
      "A single pair cannot establish page accessibility. Check hover, focus, error and selected states separately, and make sure a person can identify each state without colour alone.",
    ],
    steps: [
      "Enter the text colour and the background colour.",
      "Read the ratio and the AA and AAA results for your text size.",
      "If it fails, copy the suggested passing colour, or darken or lighten one side until it passes.",
    ],
    sections: [
      {
        h: "What the WCAG levels require",
        body: [
          {
            table: {
              columns: ["Content", "AA", "AAA"],
              rows: [
                ["Normal text", "4.5:1", "7:1"],
                ["Large text (24 px, or about 18.67 px bold)", "3:1", "4.5:1"],
                ["Icons, input borders, focus rings, chart lines", "3:1", "3:1"],
                ["Logos, disabled controls, decoration", "No requirement", "No requirement"],
              ],
            },
          },
          "For text, WCAG 2.2 covers minimum contrast in 1.4.3 and enhanced contrast in 1.4.6. Criterion 1.4.11 covers the contrast of visual information needed to identify interface components, states and meaningful graphics against adjacent colours.",
        ],
      },
      {
        h: "Why a grey that looks like 3.00 can fail",
        body: [
          "On white, #949494 gives 3.03:1. Change it to #959595 and the ratio falls to about 2.9953:1. A two-decimal display would hide that difference at the cutoff. The checker compares the full value before formatting the result.",
          "For a thin chart line, try a darker colour and add a visible label or a different line pattern. Check again against the actual plot background.",
        ],
      },
      {
        h: "Real colour pairs, measured",
        body: [
          {
            table: {
              columns: ["Text on background", "Ratio", "Normal text AA"],
              rows: [
                ["#767676 on white", "4.54:1", "Pass (the lightest grey that does)"],
                ["#777777 on white", "4.48:1", "Fail, by a hair"],
                ["#999999 on white", "2.85:1", "Fail: common for placeholder text"],
                ["White on #0070f3 (bright blue)", "4.55:1", "Pass"],
                ["White on #ff0000 (pure red)", "4.00:1", "Fail, but passes for large text"],
                ["White on #22c55e (bright green)", "2.28:1", "Fail: use dark text on bright greens"],
              ],
            },
          },
          "Bright yellows, greens and cyans are light colours, so white text on them almost always fails. Dark text on them usually passes easily.",
        ],
      },
      {
        h: "WCAG 2 or APCA?",
        body: [
          "Use the ratio for WCAG 2 checks. APCA gives a signed lightness contrast estimate. Switching the foreground and background changes its sign and can change its magnitude. An APCA score cannot replace a WCAG 2 pass or fail.",
        ],
      },
    ],
    faq: [
      { q: "What contrast ratio do I need?", a: "At least 4.5:1 for normal body text and 3:1 for large text and interface elements to meet WCAG AA, with exceptions for content such as logos and inactive controls." },
      { q: "What is the lightest grey I can use on white?", a: "#767676, at 4.54:1. One step lighter, #777777, is 4.48:1 and fails AA for normal text." },
      { q: "Does placeholder text need to pass contrast?", a: "Yes. WCAG treats placeholder text like any other text, so it needs 4.5:1. Light-grey placeholders are one of the most common accessibility failures." },
      { q: "How do I fix a pair that fails without changing my brand colour?", a: "Use the suggested colour: it keeps the hue and chroma and only changes lightness. Or keep the brand colour for large headings and buttons (3:1) and use a darker shade for body text. The Tailwind Color Scale Generator builds a full range of shades from one colour." },
      { q: "Can I check how my colours look to colour-blind users?", a: "A passing ratio does not guarantee that two colours are distinguishable. Use labels, shapes or patterns as well. To check that information isn't conveyed by colour alone, preview your design in the Color Blindness Simulator." },
    ],
  },

  "timezone-converter": {
    updated: "2026-12-29",
    title: "Time Zone Converter: Meeting Times, DST-Exact",
    description: "Convert a date and time from one time zone to many at once, with daylight saving applied for that exact date. Uses your browser's IANA time-zone data.",
    intro: [
      "Pick a date and time, the zone it's in, and the zones you want it in. You get the local time, UTC offset and abbreviation for every zone, side by side, which is what you need to schedule a call across offices.",
      "Conversions use your browser's IANA time-zone database, the same data your phone and calendar use. Daylight saving is applied for the exact date you choose, which matters: for a few weeks each year, Europe and North America change their clocks on different dates and the usual gap between them shifts by an hour.",
    ],
    steps: [
      "Enter the date and the time at the location where the meeting starts.",
      "In From time zone, enter a region and city such as America/New_York.",
      "If the time occurs twice, choose the earlier or later reading using the offset in the invite.",
      "Enter destinations separated by commas or new lines. Check the weekday as well as the time in each result.",
    ],
    sections: [
      {
        h: "Why zone names beat abbreviations",
        body: [
          "Abbreviations are ambiguous and often wrong. IST means India Standard Time, Israel Standard Time or Irish Standard Time. CST is US Central or China Standard Time, 14 hours apart. People write “PST” all summer, when the US West Coast is actually on PDT. IANA names like America/Los_Angeles avoid all of this, and they carry the full history of each region's clock changes.",
          {
            table: {
              columns: ["You might say", "Use this IANA name", "Notes"],
              rows: [
                ["Eastern / EST / EDT", "America/New_York", "UTC−5 in winter, UTC−4 in summer"],
                ["Pacific / PST / PDT", "America/Los_Angeles", "UTC−8 / UTC−7"],
                ["Arizona", "America/Phoenix", "No daylight saving: UTC−7 all year"],
                ["UK / GMT / BST", "Europe/London", "UTC+0 in winter, UTC+1 in summer"],
                ["Central Europe / CET", "Europe/Berlin or Europe/Paris", "UTC+1 / UTC+2"],
                ["India / IST", "Asia/Kolkata", "UTC+5:30, no daylight saving"],
                ["Nepal", "Asia/Kathmandu", "UTC+5:45"],
                ["Sydney / AEST / AEDT", "Australia/Sydney", "Summer is October to April"],
              ],
            },
          },
        ],
      },
      {
        h: "Why a recurring meeting can move by an hour",
        body: [
          "The US moves its clocks forward on the second Sunday of March and back on the first Sunday of November. The EU and UK change on the last Sunday of March and the last Sunday of October. So for about three weeks in March and one week around the start of November, New York is 4 hours behind London instead of 5. A recurring 9:00 New York meeting lands at 13:00 in London during those weeks, not 14:00.",
          "The southern hemisphere runs the opposite way: when Europe springs forward, Sydney falls back, so the London–Sydney gap swings between 9 and 11 hours across the year. India, China, Japan and most of Africa and South America don't use daylight saving at all.",
        ],
      },
    ],
    faq: [
      { q: "How do I find a meeting time that works in several countries?", a: "Enter a candidate time and list every attendee's zone. Aim for a slot that lands between about 08:00 and 18:00 local time for everyone; for US and India teams that usually means early morning in the US and evening in India." },
      { q: "Why does my weekly New York call change time in London?", a: "The two cities change clocks on different weekends. A 9 am New York meeting fell at 1 pm in London on 14 March 2025 and 2 pm on 4 April. Try both dates above before changing a recurring invite." },
      { q: "What's the difference between GMT and UTC?", a: "For scheduling they're the same time. UTC is the precise scientific standard; GMT is also the name of the UK's winter time zone, and the UK switches to BST (UTC+1) in summer, so “London time” isn't always GMT." },
      { q: "How do I convert a Unix timestamp to my time zone?", a: "Use the Unix Timestamp Converter, which turns seconds or milliseconds since 1970 into a readable date in any zone." },
      { q: "How do I count the days or working days to a deadline?", a: "The Date Difference Calculator gives the exact days, weeks and months between two dates, and the Business Days Calculator counts only working days, skipping weekends." },
      { q: "Why does a zone show an offset like +5:30 or +5:45?", a: "Not every zone is a whole number of hours from UTC. India is UTC+5:30, Nepal UTC+5:45, and parts of Australia UTC+9:30." },
    ],
  },

  "zip-files": {
    title: "Create a ZIP File Online: Files or a Whole Folder",
    description: "Put files or a whole folder into a ZIP archive in your browser, with a choice of compression level. Nothing is uploaded, and there's no size cap from us.",
    intro: [
      "Drop files, or a whole folder, and download them as one ZIP archive. Folder structure is kept, file modification dates are preserved, and duplicate names are numbered instead of overwritten. You can choose the compression level and optionally wrap everything in a named top-level folder.",
      "The archive is built in your browser with fflate, so your files never leave your device. That makes it safe for contracts, photos and client work, and there's no upload wait or size limit set by a server; the practical limit is your device's memory.",
    ],
    steps: [
      "Drop your files or a folder onto the box, or choose them.",
      "Pick a compression level. Normal is the right choice almost every time.",
      "Optionally type a folder name to put everything inside.",
      "Download the ZIP.",
    ],
    sections: [
      {
        h: "What zipping will and won't shrink",
        body: [
          "ZIP compression works well on files with repetition: text, CSV, JSON, code, logs, uncompressed BMP or WAV. It does almost nothing for files that are already compressed, like JPG, PNG, MP3, MP4, PDF and Office documents. These are stored as they are, without recompressing, since compressing them again wastes time and saves nothing.",
          {
            table: {
              columns: ["Content", "Typical saving"],
              rows: [
                ["Text, CSV, JSON, code, logs", "60–90%"],
                ["WAV audio, BMP images", "10–50%"],
                ["JPG, PNG, MP4, MP3", "Close to 0%"],
                ["PDF, DOCX, XLSX (already zipped internally)", "Close to 0%"],
              ],
            },
          },
          "To make photos or videos genuinely smaller, compress them first with the Image Compressor or the Video Compressor, then zip the results.",
        ],
      },
      {
        h: "Compression levels",
        body: [
          {
            list: [
              "Normal (level 6): the standard balance, and what most ZIP tools use by default.",
              "Maximum (level 9): a few percent smaller on text-heavy files, noticeably slower.",
              "Fast (level 1): quicker on large text-heavy sets, slightly bigger.",
              "Store only (level 0): no compression, just bundling. Fastest, and fine for photos and videos.",
            ],
          },
        ],
      },
      {
        h: "Zipping on Windows and Mac without a tool",
        body: [
          {
            table: {
              columns: ["System", "How"],
              rows: [
                ["Windows 11", "Select files → right-click → Compress to ZIP file"],
                ["Windows 10", "Select files → right-click → Send to → Compressed (zipped) folder"],
                ["macOS", "Select files → right-click → Compress"],
                ["Linux / macOS terminal", "`zip -r archive.zip folder/`"],
              ],
            },
          },
          "Those are quicker for a one-off on your own computer. This page helps on a locked-down work laptop, a Chromebook, or when you want to pick the compression level or add a top-level folder.",
        ],
      },
    ],
    faq: [
      { q: "Can I password-protect the ZIP?", a: "Not yet. For an encrypted archive, use 7-Zip (Windows) or Keka (Mac) with AES-256. Classic ZIP passwords are weak and easy to crack. To protect a single PDF, Password Protect PDF encrypts it with AES in your browser." },
      { q: "Will zipping get my files under an email limit?", a: "Only if they're mostly text or uncompressed data. Gmail allows 25 MB of attachments and Outlook usually 20 MB. Photos, videos and PDFs barely shrink in a ZIP, so compress them first or share a link instead." },
      { q: "How do I open or extract a ZIP?", a: "Double-click it on Windows or Mac. In the browser, Unzip / Extract ZIP extracts it on your device, and the ZIP Viewer lists what's inside without extracting." },
      { q: "Are folder structure and dates kept?", a: "Yes. When you add a folder, paths inside it are preserved, and each file keeps its original modification date." },
      { q: "Is there a file size limit?", a: "We don't set one. Everything happens in memory on your device, so archives of a few gigabytes depend on how much memory your browser can use." },
    ],
  },

  "compound-interest-calculator": {
    title: "Compound Interest Calculator with Monthly Deposits",
    description: "See how savings grow with compound interest and monthly contributions, year by year. Choose yearly to daily compounding and see the effective annual rate.",
    intro: [
      "Enter a starting amount, an annual interest rate, the number of years and an optional monthly contribution. You get the final balance, how much you put in, how much came from interest, and a year-by-year table showing the balance pulling away from your contributions.",
      "Compounding frequency is adjustable from yearly to daily, and the effective annual rate is shown so you can compare a savings account quoting monthly compounding with one quoting yearly. Monthly contributions are assumed at the end of each month, the usual convention for savings projections.",
    ],
    steps: [
      "Enter the starting amount and the annual interest rate.",
      "Set the number of years and how often interest compounds.",
      "Add a monthly contribution if you'll keep saving.",
      "Read the future value, total invested and interest earned, then scan the yearly table.",
    ],
    sections: [
      {
        h: "The formula",
        body: [
          "For a lump sum: A = P × (1 + r/n)^(n×t), where P is the starting amount, r the annual rate as a decimal, n the number of compounding periods per year and t the number of years. Monthly contributions are added as a series of deposits that each grow for the months remaining.",
          {
            table: {
              columns: ["£10,000 at 7% for 10 years", "Final balance"],
              rows: [
                ["Compounded yearly", "£19,671.51"],
                ["Compounded quarterly", "£20,015.97"],
                ["Compounded monthly", "£20,096.61"],
                ["Compounded daily", "£20,136.18"],
              ],
              caption: "More frequent compounding helps, but far less than the rate, the time and what you keep adding.",
            },
          },
        ],
      },
      {
        h: "Time matters more than anything else",
        body: [
          "Saving £300 a month at 8% (monthly compounding) for 30 years grows to about £447,108, from £108,000 of deposits. Start 10 years later and save for 20 years instead, and you end up with about £176,706. That's less than 40% of the 30-year result, even though you only paid in a third less.",
          "Adding £200 a month to the £10,000 example above, at 7% compounded monthly for 10 years, gives about £54,714 from £34,000 invested.",
        ],
      },
      {
        h: "Rules of thumb",
        body: [
          {
            list: [
              "Rule of 72: divide 72 by the annual rate to estimate the years to double. At 7%, about 10.3 years (the exact figure is 10.24).",
              "Effective annual rate: 12% compounded monthly is really 12.68% a year, and daily is 12.75%. This is the number to compare between accounts (AER or APY).",
              "The same maths works against you on debt: credit card interest compounds too. The Credit Card Payoff Calculator shows how long a balance takes to clear.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Is this result guaranteed?", a: "No. It assumes a fixed rate every year. Savings rates change and investment returns vary from year to year; it also ignores tax, fees and inflation. Treat it as a projection, and use the Inflation Calculator to see what a future sum is worth in today's money." },
      { q: "What's the difference between simple and compound interest?", a: "Simple interest is paid only on the original amount; compound interest is also paid on interest already earned. Over 10 years at 7%, £10,000 earns £7,000 simple interest but £9,671.51 compounded yearly. Compare with the Simple Interest Calculator." },
      { q: "Should I use this for a SIP or monthly investment plan?", a: "Set the starting amount to zero and enter your monthly investment as the contribution. The SIP Calculator does the same calculation in the form Indian mutual funds quote it." },
      { q: "How do I work out the annual growth rate I actually achieved?", a: "Use the CAGR Calculator with the start value, end value and number of years." },
      { q: "Does it matter whether I deposit at the start or end of each month?", a: "A little. Depositing at the start gives each payment one extra month of growth. This calculator uses the end-of-month convention, which gives a slightly conservative figure." },
    ],
  },

  "color-converter": {
    title: "Color Converter: HEX, RGB, HSL, OKLCH, CMYK",
    description: "Paste any colour and get HEX, RGB, HSL, HSV, HWB, CMYK, Lab, OKLCH and OKLab at once, plus the nearest CSS colour name. Every CSS syntax accepted.",
    intro: [
      "Paste a colour in any format, like `#7cffc4`, `rgb(124 255 196)`, `hsl(153 100% 74%)`, `oklch(…)` or just `coral`, and get it in every common format at once, ready to copy: HEX, RGB, HSL, HSV, HWB, CMYK, CIE Lab, OKLCH and OKLab, plus the nearest named CSS colour.",
      "It understands every CSS Color 4 syntax, including alpha in any form (`#RRGGBBAA`, `rgb(0 0 0 / 50%)`), bare r, g, b triples copied from design tools, and cmyk() values. Results include contrast against white and black, so you know straight away which text colour sits on it.",
    ],
    steps: [
      "Paste or type a colour in any format.",
      "Copy the format you need from the list.",
      "Check the contrast lines to pick white or black text for it.",
    ],
    sections: [
      {
        h: "Which format to use where",
        body: [
          {
            table: {
              columns: ["Format", "Use it for"],
              rows: [
                ["HEX", "Design handoff, brand guides, most CSS. 8 digits adds alpha: `#7cffc480`"],
                ["RGB", "Screens, code, image editors; the native model of displays"],
                ["HSL", "Quick tweaks by hand: change lightness without changing hue"],
                ["OKLCH", "Modern CSS palettes: equal lightness steps look equally light to the eye"],
                ["CMYK", "Rough print estimates only (see below)"],
                ["Lab", "Colour-difference measurements and print workflows"],
              ],
            },
          },
          "OKLCH is worth learning. In HSL, yellow and blue at “50% lightness” look completely different in brightness; in OKLCH, the same L value really looks equally light. That makes it ideal for generating shades, hover states and accessible palettes. Every current major browser supports `oklch()` in CSS.",
        ],
      },
      {
        h: "A note on CMYK",
        body: [
          "Screen-to-print conversion depends on the paper, ink and press, which is what ICC colour profiles describe. This converter uses the standard device-independent formula, which is fine for a ballpark value but not for press-ready artwork. For print jobs, set up the file in CMYK in your design app with the profile your printer gives you, and ask for a proof of important brand colours.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert HEX to RGB by hand?", a: "Split the six digits into three pairs and convert each from base 16. #7CFFC4 is 7C = 124, FF = 255, C4 = 196, so rgb(124, 255, 196). The HEX to RGB tool does just that conversion." },
      { q: "What's the name of this colour?", a: "The converter shows the nearest of the 148 CSS named colours, marked ≈ when it isn't an exact match. For a closer human-friendly name, try the Color Name Finder." },
      { q: "How do I make shades of a colour?", a: "The Tailwind Color Scale Generator builds an 11-step 50–950 scale, and the Color Palette Generator gives complementary, analogous and triadic sets." },
      { q: "Is the text colour readable on my colour?", a: "The converter shows contrast against white and black. For any specific pair, the Color Contrast Checker gives the full WCAG AA and AAA results." },
      { q: "Why does the same colour look different in print?", a: "Screens mix light (RGB) and printers mix ink (CMYK), and many bright screen colours, especially vivid greens and blues, simply can't be printed. Expect print to look duller." },
    ],
  },

  "json-to-csv": {
    title: "JSON to CSV Converter: Nested JSON to Spreadsheet",
    description: "Convert a JSON array to CSV for Excel or Google Sheets. Nested objects become dot-named columns, and every key across all records becomes a column.",
    intro: [
      "Paste JSON or open a .json file and get CSV you can open in Excel, Google Sheets or Numbers. Nested objects are flattened into dot-named columns (`address.city`), every key that appears in any record becomes a column, and records missing a key get an empty cell instead of shifting the data across.",
      "It accepts a plain array of objects, or an API response that wraps the array, like `{\"data\": […]}` or `{\"results\": […]}`: the first array inside the object is used. Conversion happens in your browser, so exports with customer or business data stay private.",
    ],
    steps: [
      "Paste the JSON, or open a .json file.",
      "Keep Flatten nested objects on for spreadsheet-friendly columns.",
      "Choose the delimiter: comma, or semicolon if your Excel uses a comma as the decimal separator.",
      "Copy or download the CSV.",
    ],
    sections: [
      {
        h: "How nested JSON becomes columns",
        body: [
          "Input:",
          { code: '[\n  { "id": 1, "name": "Ana", "address": { "city": "Lisbon" }, "tags": ["vip", "beta"] },\n  { "id": 2, "name": "Ben", "address": { "city": "Leeds", "zip": "LS1" } }\n]' },
          "Output:",
          { code: "id,name,address.city,tags,address.zip\n1,Ana,Lisbon,vip; beta,\n2,Ben,Leeds,,LS1" },
          {
            list: [
              "Nested objects become dot-named columns, like `address.city`.",
              "Arrays of plain values are joined into one cell with “; ”.",
              "Arrays of objects get numbered columns (`items.0.name`, `items.1.name`), so nothing is lost.",
              "Columns appear in the order keys are first seen.",
            ],
          },
        ],
      },
      {
        h: "Opening the CSV in Excel without problems",
        body: [
          {
            list: [
              "Accented letters look garbled (Ã©): Excel guessed the wrong encoding. Use Data → From Text/CSV and pick UTF-8, or convert straight to .xlsx with JSON to Excel.",
              "Everything lands in one column: your Excel expects semicolons (common in Europe). Re-export with the semicolon delimiter.",
              "Long IDs turn into 1.23E+15 or lose leading zeros: Excel converts them to numbers. Import via From Text/CSV and set that column to Text.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Can it convert a single JSON object, not an array?", a: "Yes. A single object becomes a one-row CSV, unless it contains an array, in which case that array's items become the rows." },
      { q: "How do I keep nested data as JSON instead of flattening it?", a: "Turn off Flatten nested objects. Nested values are then written into one cell as JSON text." },
      { q: "How do I convert CSV back to JSON?", a: "Use CSV to JSON. It detects numbers and booleans, and can rebuild nested objects from dot-named columns." },
      { q: "Can I just look at the JSON as a table?", a: "Yes: the JSON Table Viewer shows an array of objects as a sortable table without exporting anything." },
      { q: "Is there a size limit?", a: "Files of tens of megabytes convert in seconds. Very large files depend on your device's memory, since everything is processed locally." },
    ],
  },

  "discount-calculator": {
    title: "Discount Calculator: Sale Price & Stacked Deals",
    description: "Work out the sale price, how much you save and the real discount when two discounts stack, like 20% off plus an extra 10%. Any currency.",
    intro: [
      "Enter the original price and the discount to get the sale price and how much you save. Add a second, extra discount to see what stacked deals are really worth: “20% off, plus an extra 10% at checkout” is 28% off, not 30%, because the second discount applies to the already-reduced price.",
      "The effective discount line shows the combined percentage, so you can compare a stacked deal with a single flat one at a glance.",
    ],
    steps: [
      "Enter the original price and the discount percentage.",
      "Add an extra discount if a code or second promotion applies.",
      "Read the final price, the amount you save and the effective discount.",
    ],
    sections: [
      {
        h: "How stacked discounts combine",
        body: [
          "Two discounts multiply rather than add: final price = price × (1 − d1) × (1 − d2). The order doesn't matter; 20% then 10% gives the same price as 10% then 20%.",
          {
            table: {
              columns: ["Deal", "Looks like", "Actually"],
              rows: [
                ["20% + extra 10%", "30% off", "28% off"],
                ["30% + extra 20%", "50% off", "44% off"],
                ["50% + extra 50%", "100% off", "75% off"],
                ["Buy one, get one 50% off", "50% off", "25% off each, if you wanted two"],
                ["3 for 2", "", "33.3% off each"],
              ],
            },
          },
        ],
      },
      {
        h: "Checking a sale is real",
        body: [
          {
            list: [
              "Compare the sale price with what the item sold for recently, not with the crossed-out “was” price. Price-history extensions help.",
              "For different pack sizes, compare the price per unit; the Unit Price Calculator does this for you.",
              "A fixed amount off (£10 off £50) is a percentage too: 20%. Converting it makes deals easy to compare.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "How do I calculate a discount?", a: "Multiply the price by the discount and divide by 100 to get the saving, then subtract it. 25% off £80: £80 × 25 ÷ 100 = £20 saved, so you pay £60." },
      { q: "How do I find the original price from the sale price?", a: "Divide the sale price by (1 − discount ÷ 100). £60 after 25% off: £60 ÷ 0.75 = £80." },
      { q: "Is tax added before or after the discount?", a: "Almost always after: tax is charged on the price you actually pay. Use the Sales Tax Calculator, VAT Calculator or GST Calculator on the final price." },
      { q: "What percentage is £15 off £60?", a: "15 ÷ 60 × 100 = 25%. The Percentage Calculator works out any “X is what % of Y” question." },
      { q: "Why is 50% plus 50% not free?", a: "The second 50% is taken from the already-halved price. Half of half is a quarter, so you pay 25% of the original." },
    ],
  },
};
