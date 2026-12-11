import type { Guide } from "./types";

/** Batch 19: question-driven targets from keyword research + next by volume (examples are real processor output). */
export const TOP_GUIDES_19: Record<string, Guide> = {
  "png-to-pdf": {
    title: "PNG to PDF Converter: Combine PNGs Into One PDF",
    description: "Convert PNG images to PDF free: one image per page, in your order, with no quality loss. Fit to image, A4 or Letter, margins. Mac, Windows, iPhone tips.",
    intro: [
      "Drop one or more PNG images, put them in order and get a single PDF with each image on its own page. The PNG data is embedded as it is, so there's no recompression and no loss of quality: screenshots, scanned forms and diagrams stay pixel-sharp, and transparency is kept.",
      "Pages can match each image's own size, or use A4 or US Letter with portrait, landscape or automatic orientation and an optional margin in millimetres. Everything runs in your browser, so the images are never uploaded.",
    ],
    steps: [
      "Drop your PNG files onto the box, or choose them.",
      "Put them in order with the arrows.",
      "Choose the page size (same as image, A4 or Letter), orientation and margin, then create and download the PDF.",
    ],
    sections: [
      {
        h: "How to change PNG to PDF on any device",
        body: [
          {
            table: {
              columns: ["Where", "How"],
              rows: [
                ["Windows", "Open the PNG in Photos → Print → Microsoft Print to PDF → Print. One file at a time."],
                ["Mac", "Open the PNGs in Preview → File → Print → PDF → Save as PDF; select several in the sidebar for one PDF."],
                ["iPhone / iPad", "In Photos, tap Share → Print, then pinch out on the preview and Share the PDF. Or use this page in Safari."],
                ["Android", "Open the image → ⋮ → Print → Save as PDF."],
                ["This page", "Any device; many PNGs into one PDF, in your order, without recompression."],
              ],
            },
          },
        ],
      },
      {
        h: "Choosing a page size",
        body: [
          {
            list: [
              "Same as image: each page is exactly the size of its PNG, with no white borders. Best for screenshots and digital sharing.",
              "A4 or US Letter: images are fitted onto standard pages, best when the PDF will be printed or submitted on a form.",
              "Margin: adds white space around each image, useful for printing so nothing is cut off.",
            ],
          },
          "Got JPGs too? Images to PDF mixes formats; JPG to PDF handles photos. To combine the result with other PDFs use Merge PDF, and if the file is too big to email, Compress PDF.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert multiple PNG files into one PDF?", a: "Drop them all here, arrange the order and create the PDF: each PNG becomes one page." },
      { q: "Does converting PNG to PDF reduce quality?", a: "No. The PNG data is embedded unchanged, so the PDF looks identical to the images." },
      { q: "Is transparency kept?", a: "Yes, transparent areas stay transparent and show as white on a normal PDF viewer's page." },
      { q: "Is there a limit on the number of images?", a: "No set limit. Very many large images are limited only by your device's memory." },
      { q: "Is this a safe alternative to iLovePDF or Adobe?", a: "For privacy, yes: they upload your files, while this converts them on your device. Check it yourself in your browser's Network tab." },
    ],
  },

  "add-text-to-pdf": {
    title: "Add Text to PDF Free: Type on a PDF Online",
    description: "Add text to a PDF free: type on any page at a set position, size and colour, on one page, a range or all pages. No Adobe, no sign-up, no upload.",
    intro: [
      "Type the text, set where it goes (millimetres from the top-left corner of the page), its size and colour, and which pages to put it on, and download the PDF with the text written in. Use it for an \"Approved by\" line, a reference number, a date, a short note, or the same footer on every page.",
      "Pages accept 1, a list or range like 1,3-5, odd, even, last or all. Line breaks in your text become separate lines. The text is drawn into the real PDF with pdf-lib in your browser, so the document isn't uploaded.",
    ],
    steps: [
      "Drop your PDF onto the box.",
      "Type the text and set the position (from left and from top, in mm), font size and colour.",
      "Choose the pages (1, 2-4, odd, all…), then add the text and download the PDF.",
    ],
    sections: [
      {
        h: "Placing text exactly",
        body: [
          {
            table: {
              columns: ["Position", "From left", "From top"],
              rows: [
                ["Top-left header", "20 mm", "15 mm"],
                ["Top-right corner (A4)", "150 mm", "15 mm"],
                ["Bottom footer (A4, 297 mm tall)", "20 mm", "280 mm"],
                ["Bottom footer (US Letter, 279 mm tall)", "20 mm", "262 mm"],
              ],
            },
          },
          "A4 is 210 × 297 mm and US Letter 216 × 279 mm. To click and place text visually instead, with a choice of fonts, use the PDF Editor.",
        ],
      },
      {
        h: "Ways to add text to a PDF",
        body: [
          {
            table: {
              columns: ["Where", "How", "Cost"],
              rows: [
                ["Mac (Preview)", "Tools → Annotate → Text, or the Markup toolbar's T button", "Free"],
                ["iPhone / iPad", "Open the PDF in Files → Markup → + → Text", "Free"],
                ["Chrome / Edge", "Edge has a built-in Add text tool when you open a PDF; Chrome doesn't", "Free"],
                ["Adobe Acrobat Reader", "Fill & Sign → Add text", "Free"],
                ["This page", "Same text on many pages at a precise position, any device", "Free"],
              ],
            },
          },
          "For page numbers use Add Page Numbers to PDF; for a diagonal \"DRAFT\" or \"CONFIDENTIAL\", Add Watermark to PDF.",
        ],
      },
    ],
    faq: [
      { q: "How do I add text to a PDF without Adobe?", a: "Drop the PDF here, type your text and set its position. No Adobe account or software needed." },
      { q: "Can I add the same text to every page?", a: "Yes. Set Pages to all, or a range like 2-10." },
      { q: "Can I edit the existing text in a PDF?", a: "Not here. To change existing text, cover it with Whiteout in the PDF Editor and type the new text on top." },
      { q: "Which characters are supported?", a: "Latin letters, digits and common punctuation (standard PDF fonts). For other scripts, use the PDF Editor, which embeds them as an image of the text." },
      { q: "Is my PDF uploaded?", a: "No. The text is written into the PDF in your browser." },
    ],
  },

  "rounding-calculator": {
    title: "Rounding Calculator: Decimal Places, Bankers",
    description: "Round any number to decimal places, or to tens and hundreds, five ways: half away from zero, half to even (banker's), up, down and truncate.",
    intro: [
      "Enter a number and the decimal places you want, and see it rounded five ways at once: half away from zero (the school method), half to even (banker's rounding), up (ceiling), down (floor) and truncate. 2.665 to 2 places is 2.67 by the school method but 2.66 by banker's rounding.",
      "Use negative decimal places to round to tens, hundreds or thousands: −2 rounds 1,234.5678 to 1,200. The calculator also corrects for floating-point artefacts, so 2.675 rounds to 2.68 as you'd expect, unlike some programming languages.",
    ],
    steps: ["Enter the number.", "Enter decimal places (0 for whole numbers, −1 for tens, −2 for hundreds).", "Read each rounding method."],
    sections: [
      {
        h: "The five methods",
        body: [
          {
            table: {
              columns: ["Method", "2.665 → 2 dp", "−3.5 → 0 dp", "Used for"],
              rows: [
                ["Half away from zero", "2.67", "−4", "School maths, most everyday rounding"],
                ["Half to even (banker's)", "2.66", "−4", "Finance, statistics, IEEE 754, Python's round()"],
                ["Up (ceiling)", "2.67", "−3", "Packing, boxes or buses needed"],
                ["Down (floor)", "2.66", "−4", "Whole items you can afford"],
                ["Truncate", "2.66", "−3", "Cutting digits off, toward zero"],
              ],
            },
          },
          "Banker's rounding sends exact halves to the nearest even digit, so over many values the rounding errors cancel out instead of always pushing up.",
        ],
      },
      {
        h: "Rounding in Excel and code",
        body: [
          {
            table: {
              columns: ["Where", "Formula"],
              rows: [
                ["Excel / Sheets", "=ROUND(A1,2), =ROUNDUP(A1,2), =ROUNDDOWN(A1,2), =ROUND(A1,-2) for hundreds"],
                ["Python", "round(2.665, 2) → 2.67 or 2.66 depending on float representation; use decimal.Decimal for money"],
                ["JavaScript", "Math.round(x * 100) / 100 (floating-point surprises: 1.005 → 1)"],
              ],
            },
          },
          "To round to significant figures instead of decimal places, use the Significant Figures Calculator. For scientific notation, the Scientific Notation Converter.",
        ],
      },
    ],
    faq: [
      { q: "How do you round to 2 decimal places?", a: "Look at the third decimal: 5 or more rounds the second up, under 5 leaves it. 3.14159 → 3.14; 2.678 → 2.68." },
      { q: "How do I round to the nearest hundred?", a: "Use −2 decimal places: 1,234.5678 → 1,200; 1,250 → 1,300 (half away from zero)." },
      { q: "What is banker's rounding?", a: "Rounding exact halves to the nearest even number: 2.5 → 2, 3.5 → 4. It avoids an upward bias when rounding many numbers." },
      { q: "Why does Excel give a different result than JavaScript?", a: "Binary floating point can't store some decimals exactly (2.675 is really 2.67499999…). Excel and this calculator compensate; plain JavaScript and Python may not." },
      { q: "What's the difference between round down and truncate?", a: "For positive numbers they match. For negatives, round down goes to the lower number (−3.5 → −4) while truncate cuts toward zero (−3)." },
    ],
  },

  "quadratic-equation-solver": {
    title: "Quadratic Equation Solver: ax² + bx + c = 0",
    description: "Solve any quadratic equation with the quadratic formula: real or complex roots, the discriminant and the vertex. Worked examples and the method explained.",
    intro: [
      "Enter a, b and c for ax² + bx + c = 0 and get both roots, the discriminant and the vertex of the parabola. For x² − 3x + 2 = 0 the roots are 2 and 1, the discriminant is 1 and the vertex is (1.5, −0.25).",
      "When the discriminant is negative the roots are complex, and they're shown in a + bi form: 2x² + 4x + 5 = 0 gives −1 ± 1.2247i.",
    ],
    steps: ["Write the equation as ax² + bx + c = 0 (move everything to one side).", "Enter a, b and c, including negative signs.", "Read the roots, discriminant and vertex."],
    sections: [
      {
        h: "The quadratic formula",
        body: [
          { code: "x = (−b ± √(b² − 4ac)) ÷ 2a\n\nx² − 3x + 2 = 0:  a = 1, b = −3, c = 2\nb² − 4ac = 9 − 8 = 1\nx = (3 ± 1) ÷ 2  →  x = 2 or x = 1" },
          {
            table: {
              columns: ["Discriminant b² − 4ac", "Roots", "Graph"],
              rows: [
                ["Positive", "Two different real roots", "Crosses the x-axis twice"],
                ["Zero", "One repeated real root (x² + 2x + 1 → −1)", "Touches the x-axis at the vertex"],
                ["Negative", "Two complex roots", "Doesn't reach the x-axis"],
              ],
            },
          },
        ],
      },
      {
        h: "Other ways to solve it",
        body: [
          {
            list: [
              "Factoring: x² − 3x + 2 = (x − 1)(x − 2), so x = 1 or 2. Quick when the numbers are friendly.",
              "Completing the square: rewrite as (x − 1.5)² − 0.25 = 0. It also gives the vertex form.",
              "Vertex: x = −b ÷ 2a, the axis of symmetry, halfway between the roots.",
            ],
          },
          "For two linear equations in x and y, use the System of Equations Solver; to evaluate the result in a longer expression, the Scientific Calculator.",
        ],
      },
    ],
    faq: [
      { q: "What if a is 0?", a: "Then it isn't quadratic: bx + c = 0 is linear, with x = −c ÷ b. The solver asks for a non-zero a." },
      { q: "What does a negative discriminant mean?", a: "There are no real solutions; the parabola never meets the x-axis. The roots are a complex pair, shown with i." },
      { q: "How do I enter x² = 5x − 6?", a: "Move everything to one side: x² − 5x + 6 = 0, so a = 1, b = −5, c = 6. Roots: 3 and 2." },
      { q: "What is the vertex?", a: "The turning point of the parabola, at x = −b/2a. It's the minimum when a > 0 and the maximum when a < 0." },
      { q: "Can I use decimals or fractions?", a: "Decimals yes. Convert fractions to decimals first (1/2 = 0.5)." },
    ],
  },

  "exponent-calculator": {
    title: "Exponent Calculator: Powers, Negative, Fractional",
    description: "Raise any number to any power: whole, negative or fractional exponents. 2^10, 10^-3, 8^(1/3). Exponent rules, examples and very large results.",
    intro: [
      "Enter a base and an exponent and get the result: 2^10 = 1,024, 2^−3 = 0.125, and 8^(1/3) = 2 (a fractional exponent is a root). Very large and very small results are shown in scientific notation.",
      "Decimals, negatives and fractional powers all work, so it covers compound growth, scientific units and homework alike.",
    ],
    steps: ["Enter the base.", "Enter the exponent (decimals and negatives allowed).", "Read the result."],
    sections: [
      {
        h: "Exponent rules",
        body: [
          {
            table: {
              columns: ["Rule", "Example"],
              rows: [
                ["a^m × a^n = a^(m+n)", "2³ × 2² = 2⁵ = 32"],
                ["a^m ÷ a^n = a^(m−n)", "5⁴ ÷ 5² = 25"],
                ["(a^m)^n = a^(m×n)", "(3²)³ = 3⁶ = 729"],
                ["a^0 = 1", "7⁰ = 1"],
                ["a^−n = 1 ÷ a^n", "10^−3 = 0.001"],
                ["a^(1/n) = ⁿ√a", "16^(1/2) = 4"],
                ["a^(m/n) = (ⁿ√a)^m", "8^(2/3) = 4"],
              ],
            },
          },
        ],
      },
      {
        h: "Powers worth knowing",
        body: [
          {
            table: {
              columns: ["Power", "Value", "Where it shows up"],
              rows: [
                ["2^10", "1,024", "Kibibyte"],
                ["2^32", "4,294,967,296", "IPv4 addresses, 32-bit integers"],
                ["10^6", "1,000,000", "Mega"],
                ["10^−9", "0.000000001", "Nano"],
                ["1.07^10", "1.967", "7% growth for 10 years nearly doubles"],
              ],
            },
          },
          "To undo a power, use the Logarithm Calculator (which power gives this number?) or the Square Root Calculator. For compound growth with deposits, the Compound Interest Calculator.",
        ],
      },
    ],
    faq: [
      { q: "What is 2 to the power of 10?", a: "1,024." },
      { q: "What does a negative exponent mean?", a: "One over the positive power: 2^−3 = 1 ÷ 2³ = 0.125." },
      { q: "What is any number to the power of 0?", a: "1 (for any non-zero base). 0^0 is usually defined as 1 in algebra and computing." },
      { q: "How do I type exponents in Excel?", a: "=2^10 or =POWER(2,10)." },
      { q: "Can I raise a negative number to a fractional power?", a: "Only some: (−8)^(1/3) = −2 is real, but (−4)^(1/2) has no real answer. Use the Square Root Calculator for odd roots of negatives." },
    ],
  },

  "url-encoder": {
    title: "URL Encoder: Percent-Encode Text for URLs",
    description: "Percent-encode text for URLs: encode a query value, a whole URL, or form data with + for spaces. Shows what each mode escapes, with code equivalents.",
    intro: [
      "Paste text and get it percent-encoded so it's safe inside a URL: spaces become %20, & becomes %26, é becomes %C3%A9. Choose Component to encode a single value (a search term, a parameter, a path segment), URI to encode a whole URL while keeping its structure, or Form to use + for spaces as HTML forms do.",
      "\"café & bar/1?x=2\" encoded as a component becomes caf%C3%A9%20%26%20bar%2F1%3Fx%3D2. Encoding happens in your browser.",
    ],
    steps: ["Paste the text or URL.", "Choose Component, URI or Form.", "Copy the encoded result."],
    sections: [
      {
        h: "Which mode to use",
        body: [
          {
            table: {
              columns: ["Mode", "Same as", "Escapes / and ? and &", "Use for"],
              rows: [
                ["Component", "encodeURIComponent()", "Yes", "One query value or path segment"],
                ["URI", "encodeURI()", "No", "A full URL with spaces or accents in it"],
                ["Form", "encodeURIComponent() with + for space", "Yes", "application/x-www-form-urlencoded bodies"],
              ],
            },
          },
          "Example: encoding https://ex.com/a b?q=café&x=1 as a URI gives https://ex.com/a%20b?q=caf%C3%A9&x=1, keeping the ? and & that structure the URL.",
        ],
      },
      {
        h: "Encoding in code",
        body: [
          {
            table: {
              columns: ["Language", "Encode a value"],
              rows: [
                ["JavaScript", "encodeURIComponent(value)  or  new URLSearchParams({ q: value })"],
                ["Python", "urllib.parse.quote(value, safe='')  or  urlencode(dict)"],
                ["PHP", "rawurlencode($value)"],
                ["Excel", "=ENCODEURL(A1)"],
              ],
            },
          },
          "To decode, use the URL Decoder. To build campaign links with encoded parameters, the UTM Link Builder; to inspect each part of a URL, the URL Parser.",
        ],
      },
    ],
    faq: [
      { q: "Why do URLs need encoding?", a: "URLs may only contain a limited set of ASCII characters, and some (? & = / #) have special meanings. Encoding turns everything else into %XX bytes so the URL is read correctly." },
      { q: "Should spaces be %20 or +?", a: "%20 works everywhere. + means a space only in query strings and form bodies; choose Form mode for those." },
      { q: "Why is my URL encoded twice?", a: "If you see %2520, an already-encoded string was encoded again. Encode only the raw values, once." },
      { q: "Does it handle emoji and non-English text?", a: "Yes. Characters are encoded as their UTF-8 bytes, so 😀 becomes %F0%9F%98%80." },
      { q: "Is my text sent anywhere?", a: "No. Encoding happens in your browser." },
    ],
  },
};
