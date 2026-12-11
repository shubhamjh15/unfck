import type { Guide } from "./types";

/** Batch 37. */
export const TOP_GUIDES_37: Record<string, Guide> = {
  "image-hue": {
    title: "Hue Shifter: Change Image Colours Online",
    description: "Rotate every colour in an image around the colour wheel by −180° to +180°: turn blue to green or recolour graphics. Batch, any format, no upload.",
    intro: [
      "Drop images and shift the hue of every pixel by an angle from −180° to +180°. A +120° shift turns reds green, greens blue and blues red; 180° swaps each colour for its opposite. It uses the same colour-rotation matrix as CSS hue-rotate(), which keeps perceived brightness roughly constant, so the image keeps its shading.",
      "It's a quick way to make colour variants of icons, illustrations, product mock-ups and backgrounds. Batch processing works, and nothing is uploaded.",
    ],
    steps: ["Drop your images.", "Set the hue shift in degrees.", "Apply and download."],
    sections: [
      {
        h: "Common shifts",
        body: [
          {
            table: {
              columns: ["Shift", "Red becomes roughly", "Blue becomes roughly"],
              rows: [["+30°", "Orange", "Purple-blue"], ["+60°", "Yellow", "Magenta"], ["+120°", "Green", "Red"], ["+180°", "Cyan", "Yellow"], ["−120°", "Blue", "Green"]],
            },
          },
          "Hue shifts change all colours together; skin tones and natural scenes look odd quickly. To recolour just one element, edit the original artwork.",
        ],
      },
      {
        h: "Related adjustments",
        body: [
          "Boost or mute colours with the Saturation Adjuster, lighten with the Brightness Adjuster, add punch with the Contrast Adjuster, or flip to the photographic negative with Invert Colors. For everything in one place with a live preview, the Photo Editor.",
        ],
      },
    ],
    faq: [
      { q: "How do I change the colour of an image?", a: "Shift the hue here to rotate every colour, or use the Photo Editor's hue and tint controls for subtler changes." },
      { q: "Does it change black, white and grey?", a: "No. Neutral colours have no hue, so they stay the same." },
      { q: "Can I shift many images at once?", a: "Yes, all get the same shift." },
      { q: "What's the difference from inverting?", a: "Inverting also flips lightness (white becomes black); a 180° hue shift keeps brightness roughly the same." },
      { q: "Are my images uploaded?", a: "No." },
    ],
  },

  "vat-calculator": {
    title: "VAT Calculator: Add or Remove VAT (UK 20%)",
    description: "Add VAT to a net price or remove it from a gross price at any rate: UK 20% or 5%, EU rates from 17% to 27%. Formulas, common mistakes and a rate table.",
    intro: [
      "Choose Add or Remove, enter the amount and the VAT rate, and get the net, VAT and gross figures. Adding 20% VAT to £100 gives £20 VAT and £120 gross; removing 20% VAT from £120 gives £100 net and £20 VAT.",
      "It works for any rate and currency: UK standard (20%) and reduced (5%) rates, EU rates, and VAT in the Gulf and elsewhere.",
    ],
    steps: ["Choose Add VAT or Remove VAT.", "Enter the amount and the VAT rate.", "Read the net, VAT and gross amounts."],
    sections: [
      {
        h: "Formulas",
        body: [
          { code: "Add VAT:    gross = net × (1 + rate ÷ 100)\nRemove VAT: net = gross ÷ (1 + rate ÷ 100)\n            VAT = gross − net\n\nAt 20%, the VAT inside a gross price is gross ÷ 6." },
          "The classic mistake: removing 20% VAT by taking 20% off the gross. £120 − 20% = £96, which is wrong; the right answer is £120 ÷ 1.2 = £100.",
        ],
      },
      {
        h: "Standard VAT rates",
        body: [
          {
            table: {
              columns: ["Country", "Standard rate", "Country", "Standard rate"],
              rows: [
                ["United Kingdom", "20%", "Ireland", "23%"],
                ["Germany", "19%", "Netherlands", "21%"],
                ["France", "20%", "Spain", "21%"],
                ["Italy", "22%", "Sweden", "25%"],
                ["Luxembourg", "17% (lowest in EU)", "Hungary", "27% (highest in EU)"],
                ["UAE", "5%", "Saudi Arabia", "15%"],
              ],
            },
          },
          "Most countries also have reduced rates for food, books or energy, and rates change, so check your tax authority. For US-style sales tax added at the till, use the Sales Tax Calculator; for India, Australia and other GST countries, the GST Calculator. Invoicing? The Invoice Generator adds VAT per line.",
        ],
      },
    ],
    faq: [
      { q: "How do I add 20% VAT?", a: "Multiply by 1.2. £250 + 20% VAT = £300." },
      { q: "How do I remove 20% VAT from a price?", a: "Divide by 1.2. £300 including VAT is £250 net; the VAT is £50." },
      { q: "How do I work out VAT at 5%?", a: "Add: × 1.05. Remove: ÷ 1.05." },
      { q: "What's the difference between VAT and sales tax?", a: "VAT is charged at each stage of production and usually included in shop prices; US sales tax is charged once, at the final sale, and added at checkout." },
      { q: "Can I use other currencies?", a: "Yes, change the currency symbol." },
    ],
  },

  "speed-converter": {
    title: "Speed Converter: km/h, mph, m/s, Knots, Mach",
    description: "Convert speed between km/h, mph, m/s, knots, feet per second and Mach, and see every unit at once. For driving, running, wind, aviation and physics.",
    intro: [
      "Enter a speed, pick its unit and the unit you want, and see the result and the same speed in every other unit: metres per second, kilometres per hour, miles per hour, knots, feet per second and Mach (at sea level, 15 °C). 100 km/h is 62.14 mph, 27.78 m/s and 54.0 knots.",
    ],
    steps: ["Enter the speed.", "Choose the units to convert from and to.", "Read the result and the full list."],
    sections: [
      {
        h: "Conversion factors",
        body: [
          {
            table: {
              columns: ["1 of", "Equals"],
              rows: [
                ["1 m/s", "3.6 km/h = 2.237 mph"],
                ["1 km/h", "0.6214 mph = 0.2778 m/s"],
                ["1 mph", "1.609 km/h = 0.447 m/s"],
                ["1 knot", "1.852 km/h = 1.151 mph"],
                ["Mach 1", "340.29 m/s ≈ 1,225 km/h ≈ 761 mph (sea level, 15 °C)"],
              ],
            },
          },
          "Knots (nautical miles per hour) are used at sea, in aviation and for wind speeds in many forecasts. Mach depends on air temperature, so Mach 1 is slower at cruising altitude.",
        ],
      },
      {
        h: "Related",
        body: [
          "Quick single conversions: km/h to mph and mph to km/h. For travel times and distances, the Speed, Distance & Time Calculator; for running, the Running Pace Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert km/h to mph?", a: "Divide by 1.609, or multiply by 0.6214." },
      { q: "How do I convert m/s to km/h?", a: "Multiply by 3.6." },
      { q: "How fast is a knot?", a: "1.852 km/h or 1.151 mph." },
      { q: "How fast is Mach 1?", a: "About 1,225 km/h (761 mph) at sea level and 15 °C." },
      { q: "What is a fast running speed?", a: "Recreational runners average 8–12 km/h; elite sprinters reach about 37 km/h (10+ m/s)." },
    ],
  },

  "sort-words": {
    title: "Sort Words Alphabetically: A–Z or Z–A Online",
    description: "Sort the words in any text alphabetically, A–Z or Z–A, with natural, accent-aware ordering. Paste a sentence, list or paragraph and copy the sorted words.",
    intro: [
      "Paste text and every word is sorted alphabetically, A to Z or Z to A, and joined with single spaces. Sorting is natural and language-aware: accented letters sort with their base letter, and numbers inside words sort by value (item2 before item10).",
      "Use it for word games, vocabulary lists, tags and keywords, or tidying a list typed on one line.",
    ],
    steps: ["Paste the text.", "Choose A–Z or Z–A.", "Copy the sorted words."],
    sections: [
      {
        h: "Words or lines?",
        body: [
          "This tool splits on any whitespace and sorts individual words. To sort a list where each line is an item (names, URLs, addresses), use Sort Lines Alphabetically, which keeps each line together. To remove repeated words after sorting, use the Duplicate Word Remover; to count how often each word appears, the Word Frequency Counter.",
          {
            table: {
              columns: ["Input", "Sorted A–Z"],
              rows: [
                ["pear Apple banana cherry", "Apple banana cherry pear"],
                ["item10 item2 item1", "item1 item2 item10"],
                ["zèbre zebra Zoe", "zebra zèbre Zoe"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "How do I alphabetize words?", a: "Paste them here and choose A–Z." },
      { q: "Does punctuation stay attached?", a: "Yes, words are split on spaces, so \"end.\" stays \"end.\". Remove punctuation first with the Punctuation Remover if needed." },
      { q: "Is sorting case-sensitive?", a: "No, capitals and lowercase are sorted together alphabetically." },
      { q: "How do I sort words in Excel?", a: "Put one word per cell in a column and use Data → Sort A to Z, or =SORT(A1:A20)." },
      { q: "Is my text uploaded?", a: "No." },
    ],
  },

  "word-wrap": {
    title: "Word Wrap Tool: Wrap Text at N Characters",
    description: "Wrap long lines at a fixed width (80 characters by default) without breaking words, or force-break long words. For emails, code comments and terminals.",
    intro: [
      "Paste text and every long line is wrapped at the width you choose (80 characters by default), breaking only at spaces so words stay whole. Tick the option to also break words longer than the width, such as long URLs. Existing line breaks are kept.",
      "Use it for plain-text emails, commit messages and code comments, README files, terminal output, SMS-length chunks or fixed-width forms.",
    ],
    steps: ["Paste the text.", "Set the maximum line width.", "Copy the wrapped text."],
    sections: [
      {
        h: "Common widths",
        body: [
          {
            table: {
              columns: ["Width", "Used for"],
              rows: [
                ["50", "Git commit subject line"],
                ["72", "Git commit body, plain-text email (RFC guidance)"],
                ["80", "Terminals, code style guides, classic text files"],
                ["100–120", "Modern code style guides"],
              ],
            },
          },
        ],
      },
      {
        h: "The opposite",
        body: [
          "To join hard-wrapped lines back into flowing paragraphs (for example text copied from a PDF), use Remove Line Breaks. To split text into chunks of a set size rather than lines, use the Text Splitter.",
        ],
      },
    ],
    faq: [
      { q: "What does word wrap mean?", a: "Breaking long lines at word boundaries so no line is longer than a set width." },
      { q: "Will it break words in half?", a: "Only if you tick Break words longer than the width; otherwise long words stay on their own line." },
      { q: "Are existing line breaks kept?", a: "Yes, each original line is wrapped separately." },
      { q: "How do I wrap text in Excel?", a: "That's a display setting: Home → Wrap Text. This tool inserts real line breaks." },
      { q: "Is my text uploaded?", a: "No." },
    ],
  },

  "text-template-replacer": {
    title: "Text Template Replacer: Fill {{placeholders}}",
    description: "Fill {{name}} placeholders in a text template from name = value pairs or JSON. Missing values are flagged. For emails, messages, docs and code snippets.",
    intro: [
      "Write a template with {{placeholders}}, give the values as name = value lines (or a JSON object), and get the filled-in text. \"Hi {{name}}, your order {{order}} ships today.\" with name = Sam and order = #1042 becomes \"Hi Sam, your order #1042 ships today.\"",
      "Placeholders with no value are left in place and listed in a warning, so nothing slips through unfilled. Everything runs in your browser.",
    ],
    steps: [
      "Write the template using {{name}} placeholders.",
      "In the second box, enter values as name = value (or name: value) per line, or a JSON object.",
      "Copy the filled text.",
    ],
    sections: [
      {
        h: "Syntax",
        body: [
          { code: "Template:\nDear {{ first_name }},\nYour plan {{plan}} renews on {{renewal.date}}.\n\nValues (lines):\nfirst_name = Priya\nplan = Pro\nrenewal.date = 1 March\n\nValues (JSON):\n{\"first_name\": \"Priya\", \"plan\": \"Pro\", \"renewal.date\": \"1 March\"}" },
          {
            list: [
              "Names may contain letters, numbers, _ . and -; spaces inside the braces are ignored.",
              "With JSON, keys must match the placeholder text exactly (a key \"renewal.date\", not a nested object).",
              "The same placeholder can appear many times; all are filled.",
            ],
          },
        ],
      },
      {
        h: "Related",
        body: [
          "For a one-off swap without placeholders, use Find and Replace. To add the same text to the start or end of every line, Add Prefix and Suffix to Lines. For realistic sample values, the Fake Data Generator.",
        ],
      },
    ],
    faq: [
      { q: "Can I fill a template for many people at once?", a: "This fills one set of values at a time. Run it per person, or use a mail-merge feature for large batches." },
      { q: "What happens if a value is missing?", a: "The placeholder is left as {{name}} and a warning lists it." },
      { q: "Can I use single braces like {name}?", a: "No, use double braces: {{name}}." },
      { q: "Can values contain line breaks?", a: "With JSON, yes (use \\n). With name = value lines, each value is one line." },
      { q: "Is my text uploaded?", a: "No." },
    ],
  },
};
