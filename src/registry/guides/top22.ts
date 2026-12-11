import type { Guide } from "./types";

/** Batch 22. */
export const TOP_GUIDES_22: Record<string, Guide> = {
  "email-extractor": {
    title: "Email Extractor: Pull Email Addresses From Text",
    description: "Extract every email address from any text, page source, CSV or document, one per line, with duplicates removed. Runs in your browser; nothing is uploaded.",
    intro: [
      "Paste any text (an email thread, a web page's source, a CSV export, a document) and get every email address in it, one per line, ready to copy into a spreadsheet or contact list. Duplicates are removed by default, ignoring upper and lower case, and you see how many were found.",
      "The extraction runs in your browser, which matters when the text is a customer list or an inbox export.",
    ],
    steps: ["Paste the text.", "Leave Remove duplicates on (or off to keep every occurrence).", "Copy the list of emails."],
    sections: [
      {
        h: "What it finds",
        body: [
          "Anything shaped like name@domain.tld: letters, digits and . _ % + - before the @, and a domain with a dot and an ending of at least two letters. So jane.doe+news@mail.example.co.uk is found in full. Obfuscated addresses like \"jane at example dot com\" are not, by design of the pattern.",
          {
            table: {
              columns: ["Text", "Extracted"],
              rows: [
                ["Contact Jane <jane@acme.com> or sales@acme.com.", "jane@acme.com, sales@acme.com"],
                ["mailto:hello@unfck.site?subject=Hi", "hello@unfck.site"],
                ["JANE@ACME.COM and jane@acme.com", "JANE@ACME.COM (duplicate removed)"],
              ],
            },
          },
        ],
      },
      {
        h: "Cleaning up the list",
        body: [
          {
            list: [
              "Sort it with Sort Lines Alphabetically, or lowercase it first with the Lowercase Converter so duplicates group together.",
              "Need phone numbers or links too? Use the Phone Number Extractor and URL Extractor.",
              "Only email people who agreed to hear from you: anti-spam laws (CAN-SPAM, GDPR) apply to scraped addresses.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "How do I extract emails from a PDF?", a: "Copy the text out of the PDF (or use PDF to Text), paste it here, and the addresses are listed." },
      { q: "How do I extract emails from an Excel sheet?", a: "Copy the column or the whole sheet and paste it here; separators don't matter." },
      { q: "Can it find emails on a website?", a: "Paste the page's text or source (Ctrl + U in most browsers). It doesn't fetch web pages itself." },
      { q: "Does it validate that the email exists?", a: "No. It finds addresses that look valid; it doesn't check mailboxes." },
      { q: "Is my text uploaded?", a: "No. Extraction happens in your browser." },
    ],
  },

  "upside-down-text": {
    title: "Upside Down Text Generator: ʇxǝʇ uʍop ǝpısdn",
    description: "Flip text upside down with Unicode look-alike letters, ready to copy and paste into chats, bios and posts. Reversed so it reads correctly when turned over.",
    intro: [
      "Type something and get it flipped upside down: \"text\" becomes \"ʇxǝʇ\". Each letter is swapped for a Unicode character that looks like it turned 180°, and the order is reversed so it reads properly if you turn your screen over.",
      "Copy and paste it anywhere text goes: Instagram, TikTok, Discord, WhatsApp, X, usernames and game names.",
    ],
    steps: ["Type or paste your text.", "Copy the upside-down result.", "Paste it where you like."],
    sections: [
      {
        h: "How it works",
        body: [
          "There's no real upside-down font. Instead, letters are replaced by look-alikes from other alphabets and symbol sets: e → ǝ, t → ʇ, h → ɥ, a → ɐ, y → ʎ, and the whole string is reversed. A few letters (like o, s, x, z) look the same both ways. Characters without a look-alike are left as they are.",
        ],
      },
      {
        h: "Other text tricks",
        body: [
          "Mirror text without flipping it with the Text Reverser. For styled letters, try the Small Caps Text Generator, Bold Text Generator or Cursive Text Generator. Keep accessibility in mind: screen readers read these as odd symbols, so don't use them for important information.",
        ],
      },
    ],
    faq: [
      { q: "How do I type upside down?", a: "Type normally here and copy the flipped version. There's no keyboard setting for it." },
      { q: "Does upside-down text work on Instagram and TikTok?", a: "Yes, it's plain Unicode, so it pastes into bios, captions and comments." },
      { q: "Why are some characters not flipped?", a: "Not every letter or symbol has an upside-down look-alike in Unicode; those stay as typed." },
      { q: "Can I flip it back?", a: "Not reliably: running it through again reverses the order but leaves some look-alike letters (\"Hello World\" comes back as \"Hǝllo Woɹld\"). Keep your original text." },
      { q: "Is it the same as backwards text?", a: "No. Backwards text only reverses the order; upside-down text also swaps each letter for a flipped version." },
    ],
  },

  "sql-formatter": {
    title: "SQL Formatter: Beautify SQL Queries Online",
    description: "Format and beautify SQL for MySQL, PostgreSQL, SQL Server, SQLite, Oracle, BigQuery, Snowflake and more. Uppercase keywords, 2 or 4 spaces. Runs locally.",
    intro: [
      "Paste a messy query and get it laid out with one clause per line, consistent indentation and keywords in UPPERCASE, lowercase or as written. Choose the dialect (Standard SQL, MySQL, MariaDB, PostgreSQL, SQLite, SQL Server T-SQL, Oracle PL/SQL, BigQuery, Snowflake, Redshift or Spark SQL) so its special syntax is understood.",
      "Formatting runs in your browser, so queries with table names, customer data or credentials never leave your machine. If the formatter can't parse something, it shows the parser's error instead of mangling the query.",
    ],
    steps: ["Paste SQL or open a .sql file.", "Pick the dialect, keyword case and indent.", "Copy or download the formatted SQL."],
    sections: [
      {
        h: "Before and after",
        body: [
          { code: "select u.id,u.name,count(o.id) orders from users u left join orders o on o.user_id=u.id where u.active=1 group by u.id,u.name order by orders desc" },
          { code: "SELECT\n  u.id,\n  u.name,\n  count(o.id) orders\nFROM\n  users u\n  LEFT JOIN orders o ON o.user_id = u.id\nWHERE\n  u.active = 1\nGROUP BY\n  u.id,\n  u.name\nORDER BY\n  orders DESC" },
        ],
      },
      {
        h: "SQL style that helps reviews",
        body: [
          {
            list: [
              "One clause per line (SELECT, FROM, WHERE…) makes diffs readable in code review.",
              "Keywords in uppercase, identifiers in lowercase, is the most common convention.",
              "Use explicit JOIN … ON instead of commas in FROM.",
              "Alias with AS for clarity, and qualify columns when joining.",
            ],
          },
          "To compress a query onto one line for a config file or log, use the SQL Minifier. To turn a CSV into INSERT statements, CSV to SQL.",
        ],
      },
    ],
    faq: [
      { q: "Does it validate my SQL?", a: "Only loosely: it must be parseable to format. It doesn't check that tables or columns exist; run it in your database for that." },
      { q: "Which databases are supported?", a: "Standard SQL, MySQL, MariaDB, PostgreSQL, SQLite, SQL Server, Oracle PL/SQL, BigQuery, Snowflake, Redshift and Spark SQL." },
      { q: "Is my query sent anywhere?", a: "No. It's formatted in your browser." },
      { q: "Can I keep keywords as I wrote them?", a: "Yes, choose As written for keyword case." },
      { q: "How do I format SQL in VS Code or SSMS?", a: "VS Code: install a SQL formatter extension and press Shift + Alt + F. SSMS has no built-in formatter; use an add-in or paste here." },
    ],
  },

  "mouse-tester": {
    title: "Mouse Tester: Buttons, Double Click, Polling Rate",
    description: "Test every mouse button, side buttons and the scroll wheel, catch double-click faults, estimate polling rate and run a clicks-per-second test.",
    intro: [
      "Click, right-click, middle-click and press the back and forward side buttons inside the test area: each button lights up on the drawing and is counted. Scroll and tilt the wheel to count its steps. If a single press registers as a fast double-click, the tool points it out: that's the classic sign of a failing switch.",
      "Move the mouse quickly to estimate its polling rate, and run a clicks-per-second (CPS) test over 1 to 60 seconds.",
    ],
    steps: ["Press each button inside the box, including side buttons.", "Scroll up and down, and tilt the wheel if it can.", "Move fast for a polling-rate estimate, or start the CPS test."],
    sections: [
      {
        h: "Diagnosing common faults",
        body: [
          {
            table: {
              columns: ["Symptom", "What you'll see", "Likely cause"],
              rows: [
                ["Double-clicking on its own", "Two clicks logged from one press", "Worn switch (very common on older mice)"],
                ["Click not registering", "Button doesn't light", "Dead switch, driver remap, or low battery"],
                ["Wheel jumps up and down", "Mixed scroll directions", "Dirty or worn wheel encoder"],
                ["Side buttons do nothing", "Not counted", "Disabled or remapped in the mouse software"],
                ["Cursor stutters", "Low or uneven polling rate", "Wireless interference, USB hub, power saving"],
              ],
            },
          },
        ],
      },
      {
        h: "Polling rate and CPS",
        body: [
          "Polling rate is how often the mouse reports to the computer: 125 Hz for basic mice, 500–1,000 Hz for gaming mice, up to 8,000 Hz for some. Browsers can cap pointer events, so the figure here is a lower bound. For clicks per second, most people manage 6–8 with normal clicking; jitter and butterfly clicking push past 10–15.",
          "Test your keyboard with the Keyboard Tester and your reflexes with the Reaction Time Test.",
        ],
      },
    ],
    faq: [
      { q: "How do I test if my mouse is double clicking?", a: "Click slowly, once at a time, in the test area. If one press is logged as two, the switch is failing." },
      { q: "How do I fix a double-clicking mouse?", a: "Try another USB port and turn off any button remapping. If it persists, the switch is worn: replace the switch, use the warranty or replace the mouse." },
      { q: "Can I test the back and forward buttons?", a: "Yes, they're detected inside the test area without navigating the page." },
      { q: "Why is my polling rate lower than advertised?", a: "Browsers limit how many pointer events they deliver, so web tests show a lower bound. Check the mouse software for the configured rate." },
      { q: "What's a good CPS score?", a: "6–8 is typical, 10+ is fast, and 15+ usually needs special clicking techniques." },
    ],
  },

  "dead-pixel-test": {
    title: "Dead Pixel Test: Check Your Screen, Fix Stuck",
    description: "Fullscreen dead pixel test: cycle colours to find dead and stuck pixels, backlight bleed and banding, plus a stuck-pixel fixer you drag over the spot.",
    intro: [
      "Start the fullscreen test and step through black, white, red, green, blue, cyan, magenta, yellow, greys and a custom colour. Dead pixels show up as dark dots on bright colours, stuck pixels as coloured dots on black, and black screens reveal backlight bleed and uneven tint. Gradient strips show banding and crushed shadows.",
      "If you find a stuck pixel, the fixer flashes rapidly changing colours in a square you can drag over it, which sometimes revives it. The flasher isn't suitable for people with photosensitive epilepsy.",
    ],
    steps: [
      "Clean the screen so dust isn't mistaken for a pixel.",
      "Start the fullscreen test; click or press → to change colour, Esc to exit.",
      "For a stuck pixel, run the fixer over it for 10–30 minutes.",
    ],
    sections: [
      {
        h: "Dead, stuck or hot?",
        body: [
          {
            table: {
              columns: ["Type", "Looks like", "Fixable?"],
              rows: [
                ["Dead pixel", "Always black, most visible on white", "No: the transistor has failed"],
                ["Stuck pixel", "Always red, green or blue, visible on black", "Sometimes, with the flashing fixer or gentle pressure"],
                ["Hot pixel", "Always white", "Rarely"],
                ["Dust or debris", "Moves or blurs when you change viewing angle", "Clean the screen"],
              ],
            },
          },
        ],
      },
      {
        h: "Before you buy or return",
        body: [
          {
            list: [
              "Test new monitors, laptops and TVs within the return window.",
              "Check the maker's pixel policy: many allow a few defective pixels before a replacement under warranty (ISO 9241-307 classes).",
              "Test a used screen in person with this page before paying.",
            ],
          },
          "While you're testing, check motion smoothness with the Refresh Rate Test and the real resolution and scaling with Screen Resolution & Display Info.",
        ],
      },
    ],
    faq: [
      { q: "How do I check for dead pixels?", a: "Run the fullscreen test and look closely at each solid colour, especially white and black." },
      { q: "Can a dead pixel be fixed?", a: "A truly dead (black) pixel can't. A stuck coloured pixel can sometimes be revived with the flashing fixer." },
      { q: "How long should I run the stuck pixel fixer?", a: "10 to 30 minutes, and repeat a few times if needed. If nothing changes after an hour or so, it's unlikely to recover." },
      { q: "Does it work on phones and TVs?", a: "Yes, in any browser that can go fullscreen, including smart TV browsers." },
      { q: "Is the flashing safe?", a: "It's harmless for the screen, but avoid looking at it if you're sensitive to flashing lights." },
    ],
  },

  "weighted-average-calculator": {
    title: "Weighted Average Calculator: Grades and More",
    description: "Calculate a weighted average from value and weight pairs: grades with percentage weights, prices with quantities, portfolios. Weights don't need to add to 100.",
    intro: [
      "Enter one value and its weight per line, like \"85 0.3\", and get the weighted average and the total weight. Weights can be percentages (30), decimals (0.3), credits, quantities or anything else: they don't need to add up to 1 or 100, because the result divides by their total.",
      "With 85 at 30%, 92 at 50% and 78 at 20%, the weighted average is 87.1, compared with a plain average of 85.",
    ],
    steps: ["Enter one \"value weight\" pair per line (space, comma or semicolon between).", "Read the weighted average and total weight."],
    sections: [
      {
        h: "Formula",
        body: [
          { code: "Weighted average = Σ(value × weight) ÷ Σ(weight)\n\n(85×0.3 + 92×0.5 + 78×0.2) ÷ (0.3 + 0.5 + 0.2)\n= (25.5 + 46 + 15.6) ÷ 1 = 87.1" },
        ],
      },
      {
        h: "Common uses",
        body: [
          {
            table: {
              columns: ["Use", "Value", "Weight"],
              rows: [
                ["Course grade", "Score on each part", "Its % of the final grade"],
                ["GPA", "Grade points", "Credit hours (or use the GPA Calculator)"],
                ["Average purchase price", "Price per share or unit", "Quantity bought"],
                ["Portfolio return", "Each holding's return", "Its share of the portfolio"],
                ["Survey ratings", "Rating (1–5)", "Number of responses"],
              ],
            },
          },
          "If every item counts equally, the Average Calculator is simpler. To find the exam score needed to reach a target grade, use the Final Grade Calculator.",
        ],
      },
    ],
    faq: [
      { q: "Do the weights need to add up to 100%?", a: "No. The calculation divides by the total weight, so 30/50/20 and 0.3/0.5/0.2 give the same result." },
      { q: "What if some grades are missing?", a: "Leave them out: the average is then over the parts you have, which shows your current standing." },
      { q: "How do I calculate a weighted average in Excel?", a: "=SUMPRODUCT(A2:A10,B2:B10)/SUM(B2:B10) with values in A and weights in B." },
      { q: "What's the difference from a normal average?", a: "A normal average treats every value equally; a weighted average lets some count more." },
      { q: "Can weights be zero or negative?", a: "Zero weights are allowed (that item doesn't count). Negative weights aren't meaningful for averages." },
    ],
  },
};
