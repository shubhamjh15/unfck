import type { Guide } from "./types";

/** Batch 28. */
export const TOP_GUIDES_28: Record<string, Guide> = {
  "prime-factorization": {
    title: "Prime Factorization Calculator: Factor Trees",
    description: "Break any whole number into its prime factors, in exponent form (360 = 2³ × 3² × 5) and expanded, with the number of divisors. Methods and examples.",
    intro: [
      "Enter a whole number and get its prime factorization in exponent form and expanded, plus how many divisors it has. 360 = 2³ × 3² × 5 = 2 × 2 × 2 × 3 × 3 × 5, and it has 24 divisors.",
      "Every whole number above 1 has exactly one prime factorization (the fundamental theorem of arithmetic), which is why it's the key to GCDs, LCMs, simplifying fractions and roots.",
    ],
    steps: ["Enter a whole number of 2 or more.", "Read the prime factors in exponent and expanded form.", "Use the divisor count if you need it."],
    sections: [
      {
        h: "How to find prime factors by hand",
        body: [
          "Divide by the smallest prime that goes in, and repeat on the result until you reach 1:",
          { code: "360 ÷ 2 = 180\n180 ÷ 2 = 90\n 90 ÷ 2 = 45\n 45 ÷ 3 = 15\n 15 ÷ 3 = 5\n  5 ÷ 5 = 1\n\n360 = 2³ × 3² × 5" },
          "A factor tree does the same thing visually: split 360 into 36 × 10, then 36 into 6 × 6, and so on until every branch ends in a prime.",
        ],
      },
      {
        h: "What prime factors are good for",
        body: [
          {
            table: {
              columns: ["Task", "How"],
              rows: [
                ["Number of divisors", "Add 1 to each exponent and multiply: (3+1)(2+1)(1+1) = 24"],
                ["GCD of two numbers", "Lowest power of each shared prime"],
                ["LCM of two numbers", "Highest power of every prime"],
                ["Simplify √360", "Pull out pairs: √(2² × 3² × 10) = 6√10"],
                ["Check for a perfect square", "All exponents even"],
              ],
            },
          },
          "List every divisor with the Factor Calculator; test a single number with the Prime Number Checker; or go straight to the GCD Calculator and LCM Calculator.",
        ],
      },
    ],
    faq: [
      { q: "What is the prime factorization of 100?", a: "2² × 5²." },
      { q: "Is 1 a prime number?", a: "No. Primes have exactly two divisors, 1 and themselves, so 1 isn't prime and doesn't appear in factorizations." },
      { q: "What if the number is prime?", a: "Its factorization is just itself, for example 97 = 97." },
      { q: "Can it factor large numbers?", a: "Yes, it uses exact big-integer arithmetic. Numbers with two very large prime factors take longer, which is the idea behind RSA encryption." },
      { q: "What's the difference between factors and prime factors?", a: "Factors are every number that divides it (1, 2, 3, 4, 5, 6, 8…); prime factors are only the primes that multiply to make it." },
    ],
  },

  "italic-text-generator": {
    title: "Italic Text Generator: Copy and Paste Italics",
    description: "Turn text into 𝑖𝑡𝑎𝑙𝑖𝑐 Unicode letters to paste into Instagram, X, LinkedIn, TikTok and bios, where italic formatting isn't available. Free and instant.",
    intro: [
      "Type your text and get an 𝑖𝑡𝑎𝑙𝑖𝑐 version you can copy and paste anywhere that has no formatting buttons: Instagram captions and bios, X posts, LinkedIn headlines, YouTube and TikTok descriptions. Letters A–Z and a–z are converted; numbers, spaces and punctuation stay as they are.",
      "It swaps each letter for its look-alike in Unicode's Mathematical Italic block, so it travels as plain text and shows as italic on almost every device.",
    ],
    steps: ["Type or paste your text.", "Copy the italic result.", "Paste it into your post or bio."],
    sections: [
      {
        h: "Use it with care",
        body: [
          {
            list: [
              "Screen readers may read italic Unicode letters as \"mathematical italic small a\" or skip them, so keep key information in normal text.",
              "Search and hashtags don't match these letters, so don't italicise names or hashtags people need to find.",
              "Use it for emphasis on a word or short phrase, titles of books and films, or a quote.",
            ],
          },
          "Other styles: Bold Text Generator, Cursive Text Generator, Strikethrough Text Generator.",
        ],
      },
      {
        h: "Native italics where they exist",
        body: [
          {
            table: {
              columns: ["Where", "How"],
              rows: [
                ["WhatsApp", "_text_"],
                ["Discord, Reddit, Slack, GitHub", "*text* or _text_"],
                ["Word, Google Docs", "Ctrl + I (Cmd + I on Mac)"],
                ["Instagram, X, LinkedIn, Facebook", "No native italics: paste generated text"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "How do I write in italics on Instagram?", a: "Generate italic text here and paste it into your caption or bio." },
      { q: "Why does the letter h look different?", a: "Unicode has no italic h in the main block, so the Planck constant symbol ℎ is used, which looks the same in most fonts." },
      { q: "Can I italicise numbers?", a: "No, Unicode has no italic digits, so numbers stay upright." },
      { q: "Will it work on every phone?", a: "On almost all modern phones and computers. A few older systems show boxes." },
      { q: "Is it a font?", a: "No, special characters you copy and paste; no font install needed." },
    ],
  },

  "xml-validator": {
    title: "XML Validator: Check XML Is Well-Formed",
    description: "Validate XML instantly: check it's well-formed and see the exact line and column of any error. For sitemaps, RSS, SVG, configs and APIs. Runs locally.",
    intro: [
      "Paste XML and find out if it's well-formed: every tag closed and properly nested, attributes quoted, one root element. If it isn't, you get the error message with the line and column, so you can jump straight to the problem.",
      "It checks well-formedness, not a specific schema (DTD or XSD). Nothing you paste is uploaded.",
    ],
    steps: ["Paste the XML.", "Read Well-formed ✓, or the error with line and column.", "Fix it, then format it with the XML Formatter if you like."],
    sections: [
      {
        h: "Well-formed vs valid",
        body: [
          "Well-formed means the XML follows the syntax rules, so any parser can read it. Valid means it also matches a schema that says which elements and attributes are allowed. A sitemap can be well-formed but invalid if it uses a wrong tag name. This tool checks the first; for sitemap-specific rules, use the Sitemap Validator.",
        ],
      },
      {
        h: "Common errors",
        body: [
          {
            table: {
              columns: ["Error", "Cause", "Fix"],
              rows: [
                ["Unclosed tag", "<item> without </item>", "Close it, or self-close: <item/>"],
                ["Mismatched tag", "<a><b></a></b>", "Close in reverse order"],
                ["Invalid character", "A raw & or < in text", "&amp; and &lt;, or CDATA"],
                ["Unquoted attribute", "<a id=1>", "<a id=\"1\">"],
                ["Multiple roots", "Two top-level elements", "Wrap in one root"],
                ["Text before the declaration", "Blank line before <?xml", "Start the file with <?xml"],
              ],
            },
          },
          "Converting? XML to JSON turns valid XML into JSON. Compact it with the XML Minifier.",
        ],
      },
    ],
    faq: [
      { q: "How do I check if XML is valid?", a: "Paste it here. It's checked for well-formedness and any error shows its line and column." },
      { q: "Does it validate against an XSD schema?", a: "No, only well-formedness." },
      { q: "Can I validate an RSS feed or SVG?", a: "Yes, both are XML; paste the file's contents." },
      { q: "Is my XML uploaded?", a: "No." },
      { q: "Why does an & break my XML?", a: "& starts an entity in XML. Write it as &amp; in text and attribute values." },
    ],
  },

  "online-protractor": {
    title: "Online Protractor: Measure Angles on Screen",
    description: "Measure angles on screen with a draggable 180° protractor, or draw a line to get its angle. Reads degrees, supplement and radians. Free, works on any device.",
    intro: [
      "Drag the protractor's arm to read an angle in degrees, along with its supplement (180° minus the angle) and the value in radians. Or switch to Measure mode and draw a line in any direction to get its angle from horizontal.",
      "Use it on a photo or diagram on your screen, for homework, design layouts, woodworking plans or checking the angle of a slope in a picture. It's part of the calibrated Online Ruler, so the same page also measures lengths.",
    ],
    steps: ["Choose Protractor at the top.", "Line up the base with one side of the angle and drag the arm to the other.", "Read degrees, supplement and radians, or use Measure to draw a line."],
    sections: [
      {
        h: "How to measure an angle with a protractor",
        body: [
          {
            list: [
              "Put the protractor's centre point on the angle's vertex.",
              "Line up the 0° baseline with one arm of the angle.",
              "Read where the other arm crosses the scale.",
              "Angles under 90° are acute, exactly 90° right, between 90° and 180° obtuse.",
            ],
            ordered: true,
          },
          "Angles are the same at any zoom level, so unlike lengths they don't need calibration.",
        ],
      },
      {
        h: "Related tools",
        body: [
          "Measure lengths with the Online Ruler. Convert degrees to radians with Degrees to Radians, or work out a triangle's angles from its sides with the Triangle Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How do I measure an angle in a photo?", a: "Open the photo on screen, then use Measure mode to draw along each side, or line up the protractor over it." },
      { q: "What's the supplement of an angle?", a: "180° minus the angle: the supplement of 65° is 115°." },
      { q: "Can it measure angles over 180°?", a: "The protractor reads up to 180°. For a reflex angle, subtract the reading from 360°." },
      { q: "Does it work on a phone?", a: "Yes, drag with your finger." },
      { q: "Do I need to calibrate it?", a: "Not for angles. Calibration only matters for measuring lengths with the ruler." },
    ],
  },

  "webcam-recorder": {
    title: "Webcam Recorder: Record Video Online, Free",
    description: "Record video from your webcam with sound in the browser: 720p or 1080p, countdown, pause and resume, multiple takes. Download MP4 or WebM, or just the MP3.",
    intro: [
      "Pick a camera, a microphone and the quality (720p or 1080p), press Record and talk. A countdown gives you a moment to get ready, a level meter shows your sound, and you can pause and resume or record several takes and keep the best.",
      "Download each take as MP4 or WebM (depending on what your browser records), or save just the audio as MP3. There's no watermark and no time limit, and nothing is uploaded: the video stays in your browser until you download it.",
    ],
    steps: ["Pick a camera, microphone and quality.", "Press Record and allow access.", "Stop, preview, then download the video or the MP3."],
    sections: [
      {
        h: "Look and sound better on camera",
        body: [
          {
            list: [
              "Face a window or lamp; avoid bright light behind you.",
              "Camera at eye level, framed from mid-chest up.",
              "Use earbuds or a headset mic for clearer sound than a laptop mic.",
              "Check your camera first with the Webcam Test, and your mic with the Microphone Test.",
            ],
          },
        ],
      },
      {
        h: "After recording",
        body: [
          "Cut the start and end with the Video Trimmer, shrink the file for email with the Video Compressor, or convert WebM to MP4 with WebM to MP4. Recording a presentation? Capture your slides with the Screen Recorder instead; for voice only, the Voice Recorder.",
        ],
      },
    ],
    faq: [
      { q: "Is there a time limit?", a: "No. Long recordings use more memory, so download takes as you go." },
      { q: "Does it add a watermark?", a: "No." },
      { q: "Is my video uploaded?", a: "No. It's recorded and kept in your browser until you download it; closing the tab discards it." },
      { q: "Why is my video WebM, not MP4?", a: "Browsers record in the formats they support; Chrome often uses WebM. Convert it with WebM to MP4 if you need MP4." },
      { q: "Can I record on my phone?", a: "Yes, in Safari or Chrome. Choose the front or back camera from the list." },
    ],
  },

  "profit-calculator": {
    title: "Profit Calculator: Profit, Margin and Markup",
    description: "Enter cost and selling price to get profit or loss, profit margin and markup percentage. Margin vs markup explained with formulas and a quick reference table.",
    intro: [
      "Enter what an item costs you and what you sell it for, and get the profit (or loss), the margin (profit as a share of the selling price) and the markup (profit as a share of the cost). Cost 60, price 100 gives a profit of 40, a 40% margin and a 66.67% markup.",
    ],
    steps: ["Enter the cost.", "Enter the selling price.", "Read the profit, margin and markup."],
    sections: [
      {
        h: "Margin vs markup",
        body: [
          { code: "Profit = price − cost\nMargin = profit ÷ price × 100\nMarkup = profit ÷ cost × 100" },
          {
            table: {
              columns: ["Markup", "Margin"],
              rows: [["25%", "20%"], ["50%", "33.3%"], ["66.7%", "40%"], ["100%", "50%"], ["150%", "60%"], ["200%", "66.7%"]],
            },
          },
          "Margin can never reach 100%, but markup can go far beyond it. Mixing them up is a classic pricing mistake: a \"50% markup\" is only a 33% margin.",
        ],
      },
      {
        h: "Pricing from a target",
        body: [
          "To hit a target margin, price = cost ÷ (1 − margin). For a 40% margin on a cost of 60: 60 ÷ 0.6 = 100. The Profit Margin Calculator and Markup Calculator do these directly; the Break-Even Calculator shows how many units cover your fixed costs.",
        ],
      },
    ],
    faq: [
      { q: "How do I calculate profit margin?", a: "Profit ÷ selling price × 100. Selling at 100 with a cost of 60 is a 40% margin." },
      { q: "What is a good profit margin?", a: "It varies by industry: grocery retail often runs a few percent, software and services 20% or more. Compare with your sector." },
      { q: "Is markup the same as margin?", a: "No. Markup is based on cost, margin on price. The same profit gives a higher markup percentage than margin percentage." },
      { q: "What does a negative result mean?", a: "A loss: the cost is higher than the selling price." },
      { q: "Does it include tax?", a: "Enter prices before tax for a true margin. Add tax separately with the Sales Tax Calculator or VAT Calculator." },
    ],
  },
};
