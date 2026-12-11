import type { Guide } from "./types";

/** High-demand tools, batch 11. */
export const TOP_GUIDES_11: Record<string, Guide> = {
  "lorem-ipsum-generator": {
    title: "Lorem Ipsum Generator: Paragraphs, Words, HTML",
    description: "Generate lorem ipsum placeholder text by paragraphs, sentences or words, starting with the classic opening or not, as plain text or wrapped in HTML <p> tags.",
    intro: [
      "Choose paragraphs, sentences or words, how many you need, and get placeholder text instantly. Start with the classic \"Lorem ipsum dolor sit amet…\" or leave it off for text that doesn't look obviously fake, and tick the option to wrap each paragraph in <p> tags for pasting into HTML.",
      "Lorem ipsum lets layouts be judged on shape and rhythm without readers getting distracted by real words. It's generated in your browser, as much as you like.",
    ],
    steps: [
      "Choose Paragraphs, Sentences or Words, and how many.",
      "Tick whether to start with \"Lorem ipsum dolor sit amet\" and whether to wrap in <p> tags.",
      "Copy the text.",
    ],
    sections: [
      {
        h: "Where lorem ipsum comes from",
        body: [
          "It's scrambled Latin from Cicero's De finibus bonorum et malorum (On the Ends of Good and Evil), written in 45 BC. The familiar passage starts mid-word: \"dolorem ipsum\" (pain itself) became \"lorem ipsum\". Typesetters have used it as dummy text since at least the 1500s, and it spread to desktop publishing in the 1980s.",
        ],
      },
      {
        h: "How much text do I need?",
        body: [
          {
            table: {
              columns: ["Element", "Typical length"],
              rows: [
                ["Headline", "4–10 words"],
                ["Button or label", "1–3 words"],
                ["Card or teaser", "1–2 sentences (20–40 words)"],
                ["Blog paragraph", "3–5 sentences (60–100 words)"],
                ["Product description", "1–2 paragraphs"],
                ["Long-form article mock-up", "8–15 paragraphs"],
              ],
            },
          },
          "Check how long a draft really is with the Word Counter, and estimate read time with the Reading Time Calculator.",
        ],
      },
      {
        h: "When not to use lorem ipsum",
        body: [
          "Use real or realistic copy as early as you can for anything the client will judge on meaning: headlines, calls to action, forms and error messages. Real words are often longer or shorter than the placeholder and break layouts that looked fine. For realistic names, emails and addresses in tables and forms, use the Fake Data Generator.",
        ],
      },
    ],
    faq: [
      { q: "What does lorem ipsum mean?", a: "It's a corrupted extract of Latin, roughly \"pain itself\", from a text by Cicero. As used today it doesn't mean anything; that's the point." },
      { q: "Can I generate lorem ipsum in HTML?", a: "Yes: tick Wrap in <p> tags and each paragraph comes out as a separate <p> element." },
      { q: "How do I get lorem ipsum in Word or VS Code?", a: "In Word, type =lorem(3,5) and press Enter for 3 paragraphs of 5 sentences. In VS Code, type lorem and press Tab (Emmet), or lorem50 for 50 words." },
      { q: "Is lorem ipsum free to use?", a: "Yes. It's centuries-old public domain text." },
      { q: "Can I get text without 'Lorem ipsum' at the start?", a: "Yes, untick the classic start option." },
    ],
  },

  "business-days-calculator": {
    title: "Business Days Calculator: Working Days Between",
    description: "Count working days between two dates, excluding weekends and your own holidays. Saturday–Sunday, Friday–Saturday or Sunday-only weekends. Like NETWORKDAYS.",
    intro: [
      "Pick a start and end date and see how many business days lie between them, with weekends taken out. Add your own holidays, one date per line, and they're excluded too; a holiday that falls on a weekend isn't counted twice.",
      "Choose the weekend that fits your country: Saturday and Sunday, Friday and Saturday (used in much of the Middle East), Sunday only, or no weekend. Decide whether the end date itself counts.",
    ],
    steps: [
      "Enter the start and end dates.",
      "Choose your weekend pattern and whether to include the end date.",
      "Add holidays, one date per line (YYYY-MM-DD), and read the number of business days.",
    ],
    sections: [
      {
        h: "Worked example",
        body: [
          "From Friday 11 December 2026 to Thursday 31 December 2026, including both ends, with a Saturday–Sunday weekend: 1 day in the first week, then 5, 5 and 4 = 15 business days. Add 2026-12-25 as a holiday and it's 14.",
        ],
      },
      {
        h: "Common deadlines in business days",
        body: [
          {
            table: {
              columns: ["Rule", "Business days", "Usual meaning"],
              rows: [
                ["Shipping: 3–5 business days", "3–5", "Order Friday → arrives Wednesday to Friday next week"],
                ["Bank transfer settles", "1–3", "Weekends and bank holidays don't count"],
                ["Notice periods", "Often in calendar days", "Check your contract wording"],
                ["Refunds: 5–10 business days", "5–10", "1–2 calendar weeks"],
              ],
            },
          },
          "To find the date that is N business days after a start date, add days with the Date Calculator (Add / Subtract) and check the result here. For every day including weekends, use the Date Difference Calculator; for hours worked in each day, the Work Hours Calculator.",
        ],
      },
      {
        h: "In Excel and Google Sheets",
        body: [
          {
            table: {
              columns: ["Need", "Formula"],
              rows: [
                ["Business days between dates", "=NETWORKDAYS(A1, B1, holidays)"],
                ["Custom weekend (Fri–Sat)", "=NETWORKDAYS.INTL(A1, B1, 7, holidays)"],
                ["Date N business days later", "=WORKDAY(A1, 10, holidays)"],
              ],
            },
          },
          "NETWORKDAYS counts both the start and end date, like this calculator with \"Include the end date\" ticked.",
        ],
      },
    ],
    faq: [
      { q: "How many business days are in a year?", a: "About 260 or 261 (52 weeks × 5, plus one or two days), minus public holidays: roughly 250 in the US and 252–254 in the UK." },
      { q: "Are public holidays excluded automatically?", a: "No, because they differ by country, state and company. Paste your holiday dates, one per line." },
      { q: "Is Saturday a business day?", a: "Usually not for offices and banks. Choose Sunday only as the weekend if you work six days a week." },
      { q: "Does it include the start date?", a: "Yes. Untick Include the end date if you want to count up to but not including the end date." },
      { q: "How many working days are in a month?", a: "Usually 20 to 23, depending on how the weekends fall and on holidays." },
    ],
  },

  "triangle-calculator": {
    title: "Triangle Calculator: Area, Angles From 3 Sides",
    description: "Enter three sides to get a triangle's area (Heron's formula), perimeter, all three angles and its type: right, acute, obtuse, scalene or isosceles.",
    intro: [
      "Enter the lengths of all three sides and get the area, the perimeter, all three angles in degrees and what type of triangle it is: equilateral, isosceles or scalene, and right, acute or obtuse. For sides 3, 4 and 5 you get an area of 6, a perimeter of 12 and angles of 36.87°, 53.13° and 90°.",
      "Impossible side lengths are caught: any two sides must add up to more than the third.",
    ],
    steps: ["Enter sides a, b and c in the same unit.", "Read the area, perimeter, angles and type.", "Area is in square units of what you entered."],
    sections: [
      {
        h: "Formulas used",
        body: [
          { code: "Perimeter P = a + b + c\nSemi-perimeter s = P ÷ 2\nArea (Heron) = √( s(s − a)(s − b)(s − c) )\nAngle A = arccos( (b² + c² − a²) ÷ 2bc )   (law of cosines)" },
          "Example: sides 7, 8 and 9 give s = 12 and area = √(12 × 5 × 4 × 3) = √720 = 26.83. The angles are 48.19°, 58.41° and 73.40°, so it's an acute scalene triangle.",
        ],
      },
      {
        h: "Triangle types",
        body: [
          {
            table: {
              columns: ["By sides", "Meaning", "By angles", "Meaning"],
              rows: [
                ["Equilateral", "All sides equal (angles 60°)", "Acute", "All angles under 90°"],
                ["Isosceles", "Two sides equal", "Right", "One angle exactly 90°"],
                ["Scalene", "No sides equal", "Obtuse", "One angle over 90°"],
              ],
            },
          },
        ],
      },
      {
        h: "Other triangle problems",
        body: [
          "If you know two sides of a right triangle, the Pythagorean Theorem Calculator finds the third. If you know the base and height, the area is simply ½ × base × height. To convert the angles to radians, use Degrees to Radians.",
        ],
      },
    ],
    faq: [
      { q: "How do I find the area of a triangle with three sides?", a: "Use Heron's formula: work out s = (a + b + c) ÷ 2, then area = √(s(s−a)(s−b)(s−c)). Enter the sides here to get it instantly." },
      { q: "How do I check if three lengths can make a triangle?", a: "Each pair of sides must add up to more than the third side. 2, 3 and 6 fail because 2 + 3 < 6." },
      { q: "How do I know if a triangle is a right triangle?", a: "If a² + b² = c² for the longest side c. The calculator labels it as right." },
      { q: "Do the angles always add up to 180°?", a: "Yes, in any flat (Euclidean) triangle." },
      { q: "Can I calculate a triangle from angles?", a: "Not here: this tool needs three sides. Angles alone fix the shape but not the size." },
    ],
  },

  "qr-code-reader": {
    title: "QR Code Reader: Scan a QR Code From an Image",
    description: "Read a QR code from a photo or screenshot online, no app needed. Works with dark mode and blurry phone photos. The image stays on your device.",
    intro: [
      "Drop or paste an image that contains a QR code (a screenshot, a photo, a saved image) and see what it says: a link, Wi-Fi details, a contact card, text or a payment code. It's the way to read a QR code that's already on your screen, where you can't point your phone's camera at it.",
      "The decoder (jsQR) tries several scales and inverted colours, so phone photos and white-on-black dark-mode screenshots usually work. Your image is decoded in your browser and never uploaded.",
    ],
    steps: [
      "Drop the image onto the box, choose it, or paste it with Ctrl + V.",
      "The decoded content appears.",
      "Check a link before opening it, then copy the text.",
    ],
    sections: [
      {
        h: "What a QR code can contain",
        body: [
          {
            table: {
              columns: ["Starts with", "Type", "What to do"],
              rows: [
                ["https://", "Website link", "Check the domain before you open it"],
                ["WIFI:T:WPA;S:…;P:…;;", "Wi-Fi network", "S is the network name, P the password"],
                ["BEGIN:VCARD", "Contact card", "Copy into your contacts"],
                ["mailto: / tel: / SMSTO:", "Email, phone or text message", "Your device opens the app"],
                ["upi:// or bank formats", "Payment request", "Verify the payee before paying"],
                ["Plain text", "Message or code", "Copy it"],
              ],
            },
          },
        ],
      },
      {
        h: "Staying safe with QR codes",
        body: [
          "QR codes are a common phishing route (\"quishing\") because you can't see the link before scanning. Read the domain carefully: look-alikes like paypa1.com or long random subdomains are red flags. Be especially wary of codes stuck over parking meters, in unexpected emails or on letters asking you to pay or log in.",
        ],
      },
      {
        h: "If the code won't read",
        body: [
          {
            list: [
              "Crop the image so the QR code fills most of it, with a little quiet border.",
              "Make sure all three corner squares are visible and the code isn't cut off.",
              "Avoid glare and heavy blur; take a straighter photo.",
              "Very damaged or very small codes may be unreadable at any setting.",
            ],
          },
          "To make your own QR code, use the QR Code Generator; for Wi-Fi sharing, the Wi-Fi QR Code Generator.",
        ],
      },
    ],
    faq: [
      { q: "How do I scan a QR code on my screen?", a: "Take a screenshot (or copy the image) and paste it here. No phone needed." },
      { q: "How do I scan a QR code from a photo on my phone?", a: "Open this page in your phone's browser, tap the box and choose the photo from your gallery. Recent iPhones and Android phones can also read QR codes in photos directly from the Photos or Google Lens app." },
      { q: "Is my image uploaded?", a: "No. The QR code is decoded in your browser." },
      { q: "Can it read barcodes too?", a: "No, only QR codes. Regular one-dimensional barcodes need a barcode scanner." },
      { q: "Can it read several QR codes in one image?", a: "It reads one code per image. Crop the image to each code in turn." },
    ],
  },

  "upc-a-barcode-generator": {
    title: "UPC Barcode Generator: Free UPC-A, PNG or SVG",
    description: "Create UPC-A barcodes for US and Canadian retail. Enter 11 digits and the check digit is calculated, or 12 to verify it. Download PNG or vector SVG.",
    intro: [
      "Enter your product's UPC number and download a scannable UPC-A barcode as a PNG or a vector SVG for packaging and labels. Type 11 digits and the 12th, the check digit, is calculated for you; type all 12 and a wrong check digit is caught before you print thousands of labels that won't scan.",
      "Adjust the bar height, bar width and colour, and show or hide the number under the bars.",
    ],
    steps: ["Enter 11 digits (or 12 with the check digit).", "Adjust size and colour if you need to.", "Download PNG or SVG."],
    sections: [
      {
        h: "How a UPC-A number is built",
        body: [
          {
            list: [
              "Number system digit and GS1 company prefix: assigned to your company by GS1 US.",
              "Item reference: the number you give each product (and each size or colour variant).",
              "Check digit: calculated from the other 11.",
            ],
            ordered: true,
          },
          { code: "Check digit: add the digits in odd positions × 3, plus the digits in even positions;\nthe check digit brings the total up to the next multiple of 10.\n\n03600029145 → (0+6+0+2+1+5)×3 + (3+0+0+9+4) = 42 + 16 = 58 → check digit 2" },
        ],
      },
      {
        h: "UPC vs EAN vs other barcodes",
        body: [
          "UPC-A (12 digits) is used in the US and Canada; EAN-13 (13 digits) everywhere else, and US scanners read both. A UPC-A number becomes an EAN-13 by adding a leading 0. If you sell internationally, the EAN-13 Barcode Generator makes the 13-digit version. For internal stock labels, Code 128 in the Barcode Generator holds letters too.",
        ],
      },
      {
        h: "Printing tips",
        body: [
          {
            list: [
              "The standard UPC-A size is about 37.3 × 25.9 mm (100% magnification); retailers usually accept 80%–200%.",
              "Black bars on white scan best. Leave the white margins on both sides.",
              "Use SVG for print so the bars stay crisp.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "How do I get a UPC code for my product?", a: "Buy a GS1 company prefix (or a single GTIN) from GS1 US, assign a number, then generate the barcode here. Amazon and major retailers check numbers against the GS1 database." },
      { q: "Can I make up my own UPC number?", a: "For internal use, yes; for selling through retailers, no. Invented numbers may belong to another company and will be rejected." },
      { q: "Why does it say my check digit is wrong?", a: "The last digit doesn't match the other 11, which means there's a typo. Enter the first 11 digits and let the generator add the correct one." },
      { q: "Is this UPC generator free?", a: "Yes, with no watermark and no limit." },
      { q: "What's the difference between UPC-A and UPC-E?", a: "UPC-E is a compressed 8-digit version for very small packages; it's only possible for some numbers. This tool makes UPC-A." },
    ],
  },

  "bold-text-generator": {
    title: "Bold Text Generator: Copy and Paste 𝐁𝐨𝐥𝐝 Text",
    description: "Turn text into 𝐛𝐨𝐥𝐝 Unicode letters you can paste into Instagram, X, LinkedIn, TikTok and Facebook bios, posts and names, where real bold isn't allowed.",
    intro: [
      "Type text and get a 𝐛𝐨𝐥𝐝 version you can copy and paste anywhere that doesn't offer formatting: Instagram bios and captions, X posts, LinkedIn headlines, TikTok and YouTube descriptions. Letters A–Z, a–z and digits 0–9 are converted; spaces and punctuation stay as they are.",
      "It works by swapping each letter for its look-alike in Unicode's Mathematical Bold block, so it isn't a font: it travels as plain text and looks bold on almost every phone and computer.",
    ],
    steps: ["Type or paste your text.", "Copy the bold result.", "Paste it into your bio, post or name field."],
    sections: [
      {
        h: "Before you use it",
        body: [
          {
            list: [
              "Screen readers may read each bold letter as \"mathematical bold capital A\" or skip it entirely, so keep important information in normal text.",
              "Search engines and in-app search don't treat 𝐛𝐨𝐥𝐝 as the same word as bold, so a bolded name or keyword won't be found.",
              "Use it sparingly for emphasis: a word or a short headline, not whole paragraphs.",
              "A few older devices show empty boxes instead of the characters.",
            ],
          },
        ],
      },
      {
        h: "Where it works",
        body: [
          {
            table: {
              columns: ["Platform", "Works in"],
              rows: [
                ["Instagram", "Bio, captions, comments, name"],
                ["LinkedIn", "Posts, headline, about section"],
                ["X (Twitter)", "Posts, bio, display name"],
                ["Facebook", "Posts and comments"],
                ["TikTok / YouTube", "Bio and descriptions"],
                ["WhatsApp, Slack, Discord", "Use their own *bold* or **bold** formatting instead"],
              ],
            },
          },
          "Other styles: Italic Text Generator, Cursive Text Generator, and Strikethrough Text Generator for crossed-out text.",
        ],
      },
    ],
    faq: [
      { q: "How do I make text bold on Instagram?", a: "Instagram has no bold option, so generate the bold version here and paste it into your bio or caption." },
      { q: "Does bold text affect SEO or hashtags?", a: "Yes, negatively: bold Unicode letters are different characters, so bolded words aren't searchable and bold hashtags won't link. Keep hashtags in normal text." },
      { q: "Why does my bold text show boxes?", a: "The device or app doesn't have a font with those Unicode characters. Most modern phones and browsers do." },
      { q: "Can I bold numbers and symbols?", a: "Digits 0–9 are converted. Punctuation and emoji are left as they are." },
      { q: "How do I make bold text on LinkedIn?", a: "LinkedIn posts don't support formatting, so paste generated bold text. Use it for a heading or a key phrase only, for accessibility." },
    ],
  },
};
