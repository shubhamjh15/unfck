import type { Guide } from "./types";

/** Highest-demand tools, batch 7. */
export const TOP_GUIDES_7: Record<string, Guide> = {
  "color-palette-generator": {
    title: "Color Palette Generator: Harmonies From One Color",
    description: "Generate complementary, analogous, triadic, tetradic, split-complementary and monochrome palettes from one colour, balanced in OKLCH. Copy hex or CSS.",
    intro: [
      "Pick a base colour and a harmony, and get a ready-to-use palette: complementary, analogous, triadic, tetradic, split-complementary or monochrome. Copy the colours as a hex list or as CSS custom properties to paste straight into a stylesheet.",
      "The hues are rotated in OKLCH, a modern colour space that tracks how bright colours actually look. That keeps every colour in the palette at a similar perceived lightness, so the palette feels balanced. In the older HSL method, rotating the hue makes yellow jump out and blue sink.",
    ],
    steps: [
      "Choose your base colour with the picker or paste a hex code.",
      "Pick a harmony.",
      "Copy the hex list or the CSS variables.",
    ],
    sections: [
      {
        h: "Colour harmonies explained",
        body: [
          {
            table: {
              columns: ["Harmony", "How it's built", "Feels"],
              rows: [
                ["Complementary", "Base + the opposite hue (180°)", "High contrast, energetic; good for a call to action"],
                ["Analogous", "Neighbouring hues (about ±30°)", "Calm, natural, cohesive"],
                ["Triadic", "Three hues 120° apart", "Vibrant but balanced"],
                ["Split-complementary", "Base + the two hues either side of its opposite", "Contrast with less tension than complementary"],
                ["Tetradic", "Four hues in two complementary pairs", "Rich; pick one dominant colour"],
                ["Monochrome", "One hue in lighter and darker shades", "Elegant, simple, easy to get right"],
              ],
            },
          },
        ],
      },
      {
        h: "Turning a palette into a design",
        body: [
          {
            list: [
              "Use the 60-30-10 rule: 60% a neutral or dominant colour, 30% a secondary, 10% an accent.",
              "Keep text readable: check text and background pairs with the Color Contrast Checker (WCAG AA needs 4.5:1 for body text).",
              "Need a full ramp from 50 to 950 for a design system? The Tailwind Color Scale Generator builds one from any colour.",
              "Building from a photo or a brand image instead? The Color Palette Extractor pulls the main colours out of it.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "How do I choose a colour palette for a website?", a: "Start from your brand colour, generate an analogous or monochrome palette for backgrounds and surfaces, and add one complementary accent for buttons and links. Check contrast before you ship." },
      { q: "What is OKLCH?", a: "A colour space (lightness, chroma, hue) designed so equal number changes look like equal visual changes. Modern CSS supports it directly with oklch()." },
      { q: "Can I export the palette to CSS?", a: "Yes. Copy it as CSS custom properties (--color-1 and so on) or as a plain list of hex codes." },
      { q: "Why do my HSL palettes look uneven?", a: "HSL treats all hues as equally bright, but our eyes don't: at the same HSL lightness, yellow looks far lighter than blue. OKLCH corrects for that." },
      { q: "Can I convert the colours to RGB or CMYK?", a: "Yes, paste any hex into the Color Converter for RGB, HSL, CMYK and more." },
    ],
  },

  "body-fat-calculator": {
    title: "Body Fat Calculator: US Navy Tape Method",
    description: "Estimate your body fat percentage from height, neck, waist and hip measurements using the US Navy formula. How to measure, and body fat ranges by sex.",
    intro: [
      "Enter your height and a few tape-measure readings, neck and waist (and hips for women), and get an estimate of your body fat percentage using the US Navy circumference method. No calipers or scale needed.",
      "The Navy method is typically within 3–4 percentage points of lab measurements, which makes it good for tracking change over time with the same tape and technique. Measurements are calculated in your browser and never stored.",
    ],
    steps: [
      "Choose sex and enter your height in centimetres.",
      "Measure your neck and waist (and hips for women) as described below, in centimetres.",
      "Read your estimated body fat percentage.",
    ],
    sections: [
      {
        h: "How to measure",
        body: [
          {
            list: [
              "Neck: just below the larynx (Adam's apple), tape sloping slightly down to the front.",
              "Waist, men: horizontally at the navel.",
              "Waist, women: at the narrowest point, usually just above the navel.",
              "Hips, women: around the widest part of the buttocks.",
              "Stand relaxed, don't hold your breath in, keep the tape snug but not compressing the skin. Measure twice and use the average.",
            ],
          },
          "Inches to centimetres: multiply by 2.54.",
        ],
      },
      {
        h: "The US Navy formula",
        body: [
          { code: "Men:   %BF = 495 ÷ (1.0324 − 0.19077 × log10(waist − neck) + 0.15456 × log10(height)) − 450\nWomen: %BF = 495 ÷ (1.29579 − 0.35004 × log10(waist + hip − neck) + 0.221 × log10(height)) − 450" },
          "Example: a man 178 cm tall with a 38 cm neck and 85 cm waist comes out at about 16.4%. A woman 165 cm tall with a 33 cm neck, 76 cm waist and 100 cm hips comes out at about 29.9%.",
        ],
      },
      {
        h: "Body fat ranges",
        body: [
          {
            table: {
              caption: "American Council on Exercise categories",
              columns: ["Category", "Women", "Men"],
              rows: [
                ["Essential fat", "10–13%", "2–5%"],
                ["Athletes", "14–20%", "6–13%"],
                ["Fitness", "21–24%", "14–17%"],
                ["Average", "25–31%", "18–24%"],
                ["Obese", "32% and over", "25% and over"],
              ],
            },
          },
          "Body fat says more about health than weight alone; the BMI Calculator can't tell muscle from fat. To work out the calories for a change, use the Calorie & BMR Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How accurate is the Navy body fat method?", a: "Usually within 3–4 percentage points of DEXA or hydrostatic weighing for most people. It's less accurate for very muscular or very lean people." },
      { q: "Is body fat percentage better than BMI?", a: "It measures what BMI only guesses at. Two people with the same BMI can have very different body fat." },
      { q: "How often should I measure?", a: "Every 2–4 weeks, at the same time of day, with the same tape and technique." },
      { q: "Can I use inches?", a: "Enter centimetres; multiply inches by 2.54 first." },
      { q: "Is this medical advice?", a: "No. It's an estimate for general information." },
    ],
  },

  "pregnancy-due-date-calculator": {
    title: "Pregnancy Due Date Calculator: Due Date by LMP",
    description: "Estimate your due date, conception date and how many weeks pregnant you are from your last period, adjusted for your cycle length. With a trimester guide.",
    intro: [
      "Pick the first day of your last menstrual period (LMP) and your average cycle length, and see your estimated due date, the likely date of conception and, if you're pregnant now, how many weeks and days along you are.",
      "It uses Naegele's rule, the method most clinicians start with: LMP plus 280 days (40 weeks), adjusted when your cycle is longer or shorter than 28 days. Nothing you enter is stored or sent anywhere.",
    ],
    steps: [
      "Pick the first day of your last period.",
      "Enter your usual cycle length in days (28 if you're not sure).",
      "Read your due date, estimated conception date and gestational age today.",
    ],
    sections: [
      {
        h: "How the due date is calculated",
        body: [
          { code: "Due date = first day of last period + 280 days + (cycle length − 28)\nConception ≈ first day of last period + 14 days + (cycle length − 28)" },
          "Example: a last period starting 1 March 2026 with a 28-day cycle gives a due date of 6 December 2026. With a 32-day cycle, ovulation and the due date are both about 4 days later.",
          "Pregnancy is counted from the last period, not from conception, so at conception you're already counted as about 2 weeks pregnant.",
        ],
      },
      {
        h: "Trimesters and milestones",
        body: [
          {
            table: {
              columns: ["Weeks", "Stage"],
              rows: [
                ["4–6", "Positive home test; first prenatal appointment is usually booked"],
                ["8–14", "Dating ultrasound, which can adjust your due date"],
                ["Up to 13+6", "First trimester"],
                ["18–22", "Anatomy (anomaly) scan"],
                ["14–27", "Second trimester"],
                ["28–40", "Third trimester"],
                ["37–42", "Term: most babies are born in this window"],
              ],
            },
          },
          "To count days between any two dates, such as until a scan, use the Date Difference Calculator; to see which calendar week a date falls in for work leave planning, the Week Number Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How accurate is a due date?", a: "It's an estimate. Only about 4% of babies arrive on the exact day; most come within two weeks either side. An early ultrasound is more accurate and your clinician may change your date after it." },
      { q: "How many weeks pregnant am I?", a: "Enter your LMP and the calculator shows your gestational age today in weeks and days." },
      { q: "What if my cycles are irregular?", a: "LMP-based dates are less reliable then. A dating scan gives a better estimate." },
      { q: "What if I know my conception date?", a: "Add 266 days (38 weeks) to the conception date. For IVF, your clinic gives the date from the transfer day." },
      { q: "Is this medical advice?", a: "No. It's for general information; follow your midwife's or doctor's advice." },
    ],
  },

  "average-calculator": {
    title: "Average Calculator: Mean of a List of Numbers",
    description: "Find the average (mean) of any list of numbers, plus the sum, count, geometric mean and harmonic mean. Paste from Excel; separators don't matter.",
    intro: [
      "Paste or type your numbers, separated by commas, spaces or new lines, and get the average immediately, along with the count and sum. When every number is positive, you also get the geometric mean and the harmonic mean, which are the right averages for growth rates and speeds.",
      "You can paste a whole column straight from Excel or Google Sheets.",
    ],
    steps: [
      "Paste or type your numbers in any format.",
      "Read the mean, count and sum.",
      "Use the geometric or harmonic mean when it fits your data (see below).",
    ],
    sections: [
      {
        h: "How to calculate an average",
        body: [
          { code: "Average (mean) = sum of values ÷ number of values\n\n4 + 8 + 15 + 16 + 23 + 42 = 108;  108 ÷ 6 = 18" },
          "For the same numbers the geometric mean is 13.965 and the harmonic mean is 10.5. They're always in that order: arithmetic ≥ geometric ≥ harmonic.",
        ],
      },
      {
        h: "Which average to use",
        body: [
          {
            table: {
              columns: ["Average", "Use it for", "Example"],
              rows: [
                ["Arithmetic mean", "Most everyday data: scores, prices, temperatures", "Average test score"],
                ["Geometric mean", "Growth rates and ratios that multiply", "Returns of +10%, −20%, +30% average 4.6% a year, not 6.7%"],
                ["Harmonic mean", "Rates over the same distance", "60 km/h there and 40 km/h back averages 48 km/h, not 50"],
                ["Median", "Skewed data like incomes and house prices", "Use the Median Calculator"],
                ["Weighted mean", "Values that count differently", "Grades with different credits: the Weighted Average Calculator"],
              ],
            },
          },
        ],
      },
      {
        h: "Averages in Excel and Google Sheets",
        body: [
          "=AVERAGE(A1:A10) for the mean, =GEOMEAN(A1:A10) and =HARMEAN(A1:A10) for the others. Blank cells are skipped but zeros count. For the full picture (median, mode, standard deviation and quartiles), use the Statistics Calculator.",
        ],
      },
    ],
    faq: [
      { q: "What's the difference between average and mean?", a: "In everyday use they're the same: add the values and divide by how many there are. Strictly, mean, median and mode are all kinds of average." },
      { q: "How do I average percentages?", a: "If each percentage comes from a group of the same size, average them normally. If group sizes differ, weight each by its size, or work from the underlying counts." },
      { q: "Why is there no geometric mean for my numbers?", a: "Geometric and harmonic means only work when every value is positive, so they're hidden when your list contains zero or negatives." },
      { q: "How do I find what score I need to reach an average?", a: "Multiply the target average by the total number of scores, subtract the sum you have so far; the rest is what you need. For grades, the Final Grade Calculator does it for you." },
      { q: "Can I paste numbers with thousands separators?", a: "Use plain numbers without thousands separators, so 1,200 isn't read as 1 and 200. Decimals with a point work." },
    ],
  },

  "base64-decoder": {
    title: "Base64 Decoder: Decode Base64 to Text Online",
    description: "Decode Base64 to readable text instantly, standard or URL-safe, with or without padding. Handles UTF-8 and data: URIs. Runs locally: your data stays private.",
    intro: [
      "Paste a Base64 string and see the decoded text right away. It accepts standard Base64 (with + and /) and the URL-safe variant (with - and _) used in JWTs and URLs, with or without the = padding at the end, and ignores line breaks and spaces. A data: URI prefix such as data:text/plain;base64, is stripped automatically.",
      "The bytes are decoded as UTF-8, so accented letters, non-Latin scripts and emoji come out correctly. Decoding happens in your browser, which matters because Base64 often hides API keys, tokens and credentials.",
    ],
    steps: [
      "Paste the Base64 text.",
      "Read the decoded text as you type.",
      "If you get an error, check for characters outside A–Z, a–z, 0–9, + / - _ and =.",
    ],
    sections: [
      {
        h: "Examples",
        body: [
          {
            table: {
              columns: ["Base64", "Decoded"],
              rows: [
                ["SGVsbG8sIHdvcmxkIQ==", "Hello, world!"],
                ["dW5mY2suc2l0ZQ", "unfck.site (URL-safe, no padding)"],
                ["Y2Fmw6k=", "café (UTF-8)"],
                ["dXNlcjpwYXNzd29yZA==", "user:password (an HTTP Basic auth header)"],
              ],
            },
          },
          "That last one is why Base64 is never security: anyone can decode it. Basic auth headers, Kubernetes secrets and many config files only encode values, they don't encrypt them.",
        ],
      },
      {
        h: "When the result looks like gibberish",
        body: [
          {
            list: [
              "It's probably binary data, not text: an image, PDF or compressed file. If it's an image, use Base64 to Image to see and download it.",
              "It may be a JWT: three Base64url parts separated by dots. The JWT Decoder shows the header and payload properly.",
              "It may be encrypted before encoding; decoding then gives random bytes, which is expected.",
              "To encode text back into Base64, use the Base64 Encoder.",
            ],
          },
        ],
      },
      {
        h: "Decoding Base64 elsewhere",
        body: [
          {
            table: {
              columns: ["Where", "Command"],
              rows: [
                ["macOS / Linux", "echo 'SGVsbG8=' | base64 --decode"],
                ["Windows PowerShell", "[Text.Encoding]::UTF8.GetString([Convert]::FromBase64String('SGVsbG8='))"],
                ["Python", "base64.b64decode('SGVsbG8=').decode()"],
                ["JavaScript", "new TextDecoder().decode(Uint8Array.from(atob('SGVsbG8='), c => c.charCodeAt(0)))"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "Is Base64 encryption?", a: "No. It's an encoding that turns bytes into text-safe characters, and anyone can reverse it. Never use it to protect secrets." },
      { q: "What's the difference between Base64 and Base64url?", a: "Base64url replaces + with - and / with _ so the result is safe in URLs and filenames, and often drops the = padding. This decoder accepts both." },
      { q: "Is it safe to paste tokens and keys here?", a: "Decoding runs entirely in your browser; nothing is sent to a server. Still treat any secret you've exposed as compromised if you pasted it somewhere untrusted." },
      { q: "Why does my string end in = or ==?", a: "Padding: Base64 works in groups of 3 bytes, and = fills in when the data isn't a multiple of 3. It can be left off; it's added back automatically." },
      { q: "Can I decode a Base64 image?", a: "Use Base64 to Image, which shows the picture and lets you download it as a file." },
    ],
  },

  "caesar-cipher": {
    title: "Caesar Cipher: Encode, Decode and Shift Text",
    description: "Encode or decode a Caesar cipher with any shift. Letters move along the alphabet, case is kept, and numbers and punctuation pass through. With a crack method.",
    intro: [
      "Type a message, choose a shift and whether to encode or decode, and the Caesar cipher moves every letter that many places along the alphabet. With the classic shift of 3, A becomes D, B becomes E and Z wraps around to C. Upper and lower case are preserved, and numbers, spaces and punctuation pass through unchanged.",
      "It's great for puzzles, escape rooms, geocaches and teaching how encryption started, but it offers no real security: there are only 25 possible keys.",
    ],
    steps: [
      "Type or paste your text.",
      "Set the shift (3 is Caesar's own) and choose Encode or Decode.",
      "Copy the result. To decode, use the same shift with Decode.",
    ],
    sections: [
      {
        h: "How it works",
        body: [
          {
            table: {
              caption: "Shift of 3",
              columns: ["Plain", "A", "B", "C", "D", "…", "X", "Y", "Z"],
              rows: [["Cipher", "D", "E", "F", "G", "…", "A", "B", "C"]],
            },
          },
          "Example: HELLO WORLD with shift 3 becomes KHOOR ZRUOG. Decoding shifts back by the same amount. A shift of 13 is ROT13, which is its own inverse; a negative shift goes the other way.",
        ],
      },
      {
        h: "How to crack a Caesar cipher without the key",
        body: [
          {
            list: [
              "Brute force: try Decode with shifts 1 to 25 and read which result is English. It takes seconds.",
              "Frequency: E is the most common English letter. If the ciphertext's most common letter is H, the shift is probably 3.",
              "Short words: a single-letter word is usually A or I; a common three-letter word is often THE.",
            ],
          },
          "For a cipher that resists simple frequency analysis, try the Vigenère Cipher, which uses a keyword. The Atbash Cipher reverses the alphabet instead of shifting it, and the ROT13 Encoder / Decoder is the shift-13 special case.",
        ],
      },
    ],
    faq: [
      { q: "How do I decode a Caesar cipher?", a: "Choose Decode and enter the shift used to encode it. If you don't know the shift, try each from 1 to 25 until the text makes sense." },
      { q: "What shift did Julius Caesar use?", a: "According to Suetonius, a shift of 3." },
      { q: "Is the Caesar cipher secure?", a: "No. With only 25 possible shifts, anyone can break it by trying them all. Use it for fun and learning only." },
      { q: "Does it work with numbers?", a: "Numbers, spaces and punctuation are left as they are; only the letters A–Z and a–z shift." },
      { q: "How do I write a Caesar cipher in Python?", a: "''.join(chr((ord(c) - 65 + k) % 26 + 65) if c.isupper() else chr((ord(c) - 97 + k) % 26 + 97) if c.islower() else c for c in text)" },
    ],
  },
};
