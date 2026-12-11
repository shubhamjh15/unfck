import type { Guide } from "./types";

/** Batch 43 (table and bandwidth examples are real outputs). */
export const TOP_GUIDES_43: Record<string, Guide> = {
  "bandwidth-calculator": {
    title: "Website Bandwidth Calculator: Monthly GB Needed",
    description: "Estimate how much monthly bandwidth a website needs from page views and average page size, with a safety factor, plus average throughput in Mbps.",
    intro: [
      "Enter your monthly page views, the average page size in MB and a safety factor for traffic spikes, and see the monthly bandwidth in GB and the average throughput in Mbps. 100,000 views of 2.5 MB pages with a 1.5 safety factor need about 375 GB a month, averaging 1.16 Mbps.",
      "Use it to choose a hosting plan, estimate CDN costs or check whether a traffic spike will hit your limits.",
    ],
    steps: ["Enter monthly page views.", "Enter average page size in MB.", "Set a safety factor (1.5 is a sensible buffer) and read the result."],
    sections: [
      {
        h: "Formula",
        body: [
          { code: "Monthly GB = page views × page size (MB) × safety factor ÷ 1000\nAverage Mbps = GB × 8,000 ÷ (30 × 86,400)" },
          "Average throughput is spread evenly over a month; real traffic peaks in the day can be 5–10 times higher, which is why the safety factor matters.",
        ],
      },
      {
        h: "Finding your page size",
        body: [
          {
            list: [
              "Open your browser's DevTools → Network tab, reload, and read the transferred size at the bottom.",
              "Repeat visitors download less, because images and scripts are cached.",
              "Images are usually the biggest share; compress them with the Image Compressor and serve WebP or AVIF to cut bandwidth.",
            ],
          },
          "For a single file transfer time, use the Download Time Calculator; to convert units, the Data Storage Converter.",
        ],
      },
    ],
    faq: [
      { q: "How much bandwidth does my website need?", a: "Multiply monthly page views by average page size, then add a buffer. Enter your figures here." },
      { q: "What's a typical page size?", a: "Many pages are 1–3 MB; lightweight pages are under 500 KB." },
      { q: "Does a CDN reduce bandwidth?", a: "It reduces bandwidth from your origin server, since the CDN serves cached files, but the total delivered to visitors is the same." },
      { q: "What is the safety factor?", a: "A multiplier for spikes and growth. 1.5 means 50% headroom." },
      { q: "Is GB here 1,000 or 1,024 MB?", a: "1,000 MB, as hosting providers usually count." },
    ],
  },

  "cooking-measurement-converter": {
    title: "Cooking Measurement Converter: Cups, Tbsp, mL",
    description: "Convert cooking measurements between US and metric cups, tablespoons, teaspoons, fluid ounces, pints, quarts, gallons, millilitres and litres.",
    intro: [
      "Enter an amount, pick its unit and the unit you want, and see the conversion plus every other kitchen unit at once: millilitres, litres, teaspoons, tablespoons, US cups (240 mL), metric cups (250 mL), fluid ounces, pints, quarts and gallons.",
      "It converts volumes. Turning cups into grams depends on the ingredient, so see the guide below for common ingredients.",
    ],
    steps: ["Enter the amount.", "Choose the units to convert from and to.", "Read the result and the full list."],
    sections: [
      {
        h: "Kitchen equivalents (US)",
        body: [
          {
            table: {
              columns: ["Unit", "Equals"],
              rows: [
                ["1 tablespoon", "3 teaspoons = 14.8 mL"],
                ["1 fluid ounce", "2 tablespoons = 29.6 mL"],
                ["1 cup", "16 tablespoons = 8 fl oz = 240 mL (legal cup)"],
                ["1 pint", "2 cups = 473 mL"],
                ["1 quart", "4 cups = 946 mL"],
                ["1 gallon", "16 cups = 3.785 L"],
              ],
            },
          },
        ],
      },
      {
        h: "Cups to grams for common ingredients",
        body: [
          {
            table: {
              columns: ["Ingredient", "1 US cup ≈"],
              rows: [
                ["Water, milk", "240 g"],
                ["Plain / all-purpose flour", "120–125 g"],
                ["Granulated sugar", "200 g"],
                ["Brown sugar (packed)", "210–220 g"],
                ["Butter", "227 g (2 sticks)"],
                ["Rolled oats", "90 g"],
                ["Honey", "340 g"],
                ["Uncooked rice", "185–200 g"],
              ],
            },
          },
          "These are typical values; how you fill the cup changes them. Weighing is more accurate for baking. For single conversions, Cups to mL and Tablespoons to mL; for weights, Grams to Ounces.",
        ],
      },
    ],
    faq: [
      { q: "How many tablespoons in a cup?", a: "16 US tablespoons." },
      { q: "How many teaspoons in a tablespoon?", a: "3 (4 in Australia)." },
      { q: "Is a US cup the same as a metric cup?", a: "No: 240 mL versus 250 mL. Both are available here." },
      { q: "How many grams is a cup of flour?", a: "About 120–125 g of plain flour, spooned and levelled." },
      { q: "How many mL is a fluid ounce?", a: "29.57 mL (US); a UK fluid ounce is 28.41 mL." },
    ],
  },

  "decimal-to-octal": {
    title: "Decimal to Octal Converter: Base 10 to Base 8",
    description: "Convert decimal numbers to octal instantly, exact for any size. Division method, a chart, and Unix file permissions (chmod 755) explained in octal.",
    intro: [
      "Type a decimal number and get its octal (base-8) value: 8 is 10, 64 is 100, 255 is 377 and 493 is 755. Any size converts exactly using BigInt.",
      "Octal is used most in Unix and Linux file permissions, where each digit packs three permission bits.",
    ],
    steps: ["Enter a decimal number.", "Read the octal value.", "For other bases, the Number Base Converter."],
    sections: [
      {
        h: "How to convert",
        body: [
          { code: "Divide by 8 and read the remainders backwards:\n255 ÷ 8 = 31 r 7\n 31 ÷ 8 =  3 r 7\n  3 ÷ 8 =  0 r 3   →  255 = 377 (octal)" },
          {
            table: {
              columns: ["Decimal", "Octal", "Decimal", "Octal"],
              rows: [[7, "7", 64, "100"], [8, "10", 100, "144"], [9, "11", 255, "377"], [16, "20", 493, "755"], [63, "77", 511, "777"]],
            },
          },
        ],
      },
      {
        h: "Octal file permissions",
        body: [
          "In chmod, each octal digit is read (4) + write (2) + execute (1) for owner, group and others. 755 = rwxr-xr-x (owner can do everything, others read and execute); 644 = rw-r--r--. That's why permissions are written in octal.",
          "Going the other way? Octal to Decimal. For binary or hex, Decimal to Binary and Decimal to Hex.",
        ],
      },
    ],
    faq: [
      { q: "What is 100 in octal?", a: "144." },
      { q: "Why do octal numbers start with 0 in code?", a: "In C and older JavaScript, a leading 0 marks octal (0755); modern code uses 0o755." },
      { q: "What digits does octal use?", a: "0 to 7 only." },
      { q: "How do I convert decimal to octal in Excel?", a: "=DEC2OCT(255) returns 377." },
      { q: "Is there a size limit?", a: "No practical limit." },
    ],
  },

  "vcard-qr-code-generator": {
    title: "vCard QR Code Generator: Contact QR Code",
    description: "Create a QR code with your contact details (name, company, title, phone, email, website, address). Scanning adds you to contacts. PNG or SVG, free.",
    intro: [
      "Fill in your name, company, job title, phone, email, website and address, and get a QR code that adds you to someone's contacts when they scan it with their phone camera. It's encoded as a standard vCard 3.0, which iPhone and Android both read.",
      "Download it as a high-resolution PNG or a vector SVG for business cards, email signatures, name badges and conference slides. Choose colours, error correction and the quiet zone. Your details are encoded in your browser and not stored anywhere.",
    ],
    steps: ["Enter your contact details (only the name is required).", "Adjust colours, error correction and size if you like.", "Download PNG or SVG and test-scan it."],
    sections: [
      {
        h: "Tips for business cards",
        body: [
          {
            list: [
              "Fewer fields make a simpler, easier-to-scan code. Include what people need: name, phone, email.",
              "Print it at least 2 × 2 cm (about 0.8 in), with a white border around it.",
              "Keep dark modules on a light background and test with both iPhone and Android cameras.",
              "Use SVG for print so the code stays crisp.",
            ],
          },
        ],
      },
      {
        h: "Static vs dynamic",
        body: [
          "This is a static QR code: the contact details are inside the code itself, so it works forever without any service, but you'll need a new code if your details change. Dynamic QR services store a link instead and can track scans, but stop working if the subscription ends. For a link or plain text, use the QR Code Generator; for Wi-Fi access, the Wi-Fi QR Code Generator; to check a code, the QR Code Reader.",
        ],
      },
    ],
    faq: [
      { q: "How do I make a QR code for my contact info?", a: "Fill in the fields here and download the code. Scanning it offers to save you as a contact." },
      { q: "Does it work on iPhone and Android?", a: "Yes, both camera apps read vCard QR codes." },
      { q: "Does the QR code expire?", a: "No. It's static, with your details inside, and works forever." },
      { q: "Can I add a photo or logo?", a: "Not inside the vCard. Keep it simple for reliable scanning." },
      { q: "Is my information stored?", a: "No, the code is generated in your browser." },
    ],
  },

  "code-39-barcode-generator": {
    title: "Code 39 Barcode Generator: IDs and Badges",
    description: "Create Code 39 barcodes for ID badges, asset tags and industrial labels: capital letters, digits and - . $ / + % space. Download PNG or SVG, free.",
    intro: [
      "Type a value (capital letters A–Z, digits 0–9 and the symbols - . $ / + % and space) and download a Code 39 barcode as PNG or SVG. Code 39 is one of the oldest and most widely supported barcode types, common on employee badges, library cards, asset tags, and automotive and defence labelling.",
      "Adjust the height, bar width and colour, and whether the text appears underneath.",
    ],
    steps: ["Type the value in capitals.", "Adjust size and colour.", "Download PNG or SVG."],
    sections: [
      {
        h: "Code 39 or Code 128?",
        body: [
          {
            table: {
              columns: ["", "Code 39", "Code 128"],
              rows: [
                ["Characters", "A–Z, 0–9, - . $ / + % space", "All 128 ASCII characters"],
                ["Lowercase", "No", "Yes"],
                ["Width for the same data", "Wider", "More compact"],
                ["Check digit", "Optional", "Built in"],
                ["Best for", "Systems that require Code 39, badges", "Most new labels"],
              ],
            },
          },
          "Choose Code 39 when an existing system or specification asks for it; otherwise the Code 128 Barcode Generator is usually better. For other types, the Barcode Generator.",
        ],
      },
    ],
    faq: [
      { q: "Can Code 39 encode lowercase letters?", a: "Not in standard Code 39. Use capitals, or Code 128 for mixed case." },
      { q: "What are the asterisks in Code 39?", a: "Start and stop characters (*), added automatically; don't type them." },
      { q: "Can I print it on badges?", a: "Yes. Use SVG for sharp printing and leave a margin either side." },
      { q: "Is it free?", a: "Yes, no watermark or limits." },
      { q: "Will any scanner read it?", a: "Virtually all handheld barcode scanners support Code 39." },
    ],
  },

  "html-table-generator": {
    title: "HTML Table Generator: Accessible Table Markup",
    description: "Generate clean, accessible HTML table markup with a header row (th scope=\"col\"), an optional caption and the rows and columns you need. Copy and fill in.",
    intro: [
      "Choose the number of rows and columns and an optional caption, and get clean HTML table markup: a <caption>, a <thead> with <th scope=\"col\"> header cells, and a <tbody> with empty cells to fill in. It follows accessibility good practice so screen readers can announce headers.",
    ],
    steps: ["Set rows, columns and caption.", "Copy the markup.", "Fill in the headers and cells."],
    sections: [
      {
        h: "Example output",
        body: [
          { code: "<table>\n  <caption>Prices</caption>\n  <thead>\n    <tr><th scope=\"col\">Column 1</th><th scope=\"col\">Column 2</th><th scope=\"col\">Column 3</th></tr>\n  </thead>\n  <tbody>\n    <tr><td></td><td></td><td></td></tr>\n    <tr><td></td><td></td><td></td></tr>\n  </tbody>\n</table>" },
        ],
      },
      {
        h: "Accessible tables",
        body: [
          {
            list: [
              "Use tables for data, not page layout.",
              "Give every column a <th> with scope=\"col\", and row headers scope=\"row\".",
              "A <caption> says what the table is about, for everyone.",
              "Avoid merged cells where possible; they're hard for screen readers.",
            ],
          },
          "Have the data already? CSV to HTML Table builds the full table from a spreadsheet, and HTML Table to CSV goes the other way. For Markdown, the Markdown Table Generator.",
        ],
      },
    ],
    faq: [
      { q: "How do I make a table in HTML?", a: "Use <table> with <tr> rows, <th> header cells and <td> data cells. Generate the skeleton here." },
      { q: "What does scope=\"col\" do?", a: "Tells assistive technology that the header applies to the column below it." },
      { q: "Does it include CSS?", a: "No, it's plain markup so it inherits your site's styles." },
      { q: "Can I convert a spreadsheet to an HTML table?", a: "Yes, with CSV to HTML Table." },
      { q: "Is anything uploaded?", a: "No." },
    ],
  },
};
