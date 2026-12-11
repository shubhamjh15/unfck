import type { Guide } from "./types";

/** Batch 44. */
export const TOP_GUIDES_44: Record<string, Guide> = {
  "phone-number-extractor": {
    title: "Phone Number Extractor: Find Numbers in Text",
    description: "Extract phone numbers from any text: emails, web pages, PDFs and spreadsheets. Finds numbers of 7–15 digits in common formats, duplicates removed. Private.",
    intro: [
      "Paste text and get every phone-number-like sequence in it, one per line, with duplicates removed and a count. It recognises common formats: international (+44 20 7946 0958), US ((555) 123-4567, 555.123.4567) and plain digits, anything with 7 to 15 digits, the range of real phone numbers.",
      "It's pattern-based, so it finds number-shaped strings without checking that a number exists. Your text stays in your browser.",
    ],
    steps: ["Paste the text.", "Copy the extracted numbers.", "Review the list for any false matches, like order IDs."],
    sections: [
      {
        h: "What it matches",
        body: [
          {
            table: {
              columns: ["In the text", "Found"],
              rows: [
                ["Call +1 (555) 123-4567 today", "+1 (555) 123-4567"],
                ["Tel: 020 7946 0958", "020 7946 0958"],
                ["Mobile 98765 43210", "98765 43210"],
                ["Order #12345", "Not found (only 5 digits)"],
              ],
            },
          },
          "Long digit strings like invoice numbers or dates written as numbers can match too; skim the results. Numbers are kept as written, so you may want to normalise them (for example to +country format) before importing into a CRM.",
        ],
      },
      {
        h: "Related extractors",
        body: [
          "Pull out email addresses with the Email Extractor, web links with the URL Extractor, and any numbers at all with the Number Extractor. Remove repeated lines from a combined list with Remove Duplicate Lines.",
        ],
      },
    ],
    faq: [
      { q: "How do I extract phone numbers from text?", a: "Paste the text here; numbers with 7–15 digits are listed." },
      { q: "Does it validate numbers?", a: "No, it finds number-shaped strings. Validation needs a phone-number library or carrier lookup." },
      { q: "Can it extract numbers from a PDF or Excel?", a: "Copy the text (or use PDF to Text) and paste it here." },
      { q: "Does it keep the formatting?", a: "Yes, numbers appear as written in the text." },
      { q: "Is my text uploaded?", a: "No." },
    ],
  },

  "text-splitter": {
    title: "Text Splitter: Split Text by Comma or Delimiter",
    description: "Split text on any delimiter (comma, semicolon, pipe, tab or a word) into separate lines, trimmed, with empty pieces removed. One item per line.",
    intro: [
      "Paste text, enter what to split on (a comma by default, or a semicolon, pipe, tab (\\t), a word or any characters) and get each piece on its own line, with spaces trimmed and empty pieces removed. \"apples, pears,, plums\" becomes three lines: apples, pears, plums.",
      "It's the quick way to turn a comma-separated list of emails, tags or keywords into a column for a spreadsheet.",
    ],
    steps: ["Paste the text.", "Enter the delimiter (\\t for tab, \\n for new line).", "Copy the lines."],
    sections: [
      {
        h: "Common splits",
        body: [
          {
            table: {
              columns: ["Input", "Split on", "Result"],
              rows: [
                ["a@x.com, b@y.com, c@z.com", ",", "3 lines"],
                ["red|green|blue", "|", "3 lines"],
                ["2024-06-01", "-", "2024 / 06 / 01"],
                ["one and two and three", " and ", "3 lines"],
              ],
            },
          },
          "To do the reverse, joining lines into one with a separator, use the Text Merger (Join Lines). To split by size instead of a delimiter, use word wrap with the Word Wrap tool. For CSV with quoted fields, open it in the CSV Viewer instead of splitting on commas.",
        ],
      },
    ],
    faq: [
      { q: "How do I split a comma-separated list into lines?", a: "Paste it and keep the delimiter as a comma." },
      { q: "How do I split on a tab or new line?", a: "Type \\t for tab or \\n for new line in the delimiter box." },
      { q: "Can I split on a word?", a: "Yes, any text works as the delimiter, including spaces around it." },
      { q: "How do I split text in Excel?", a: "Data → Text to Columns, or =TEXTSPLIT(A1, \",\") in Excel 365." },
      { q: "Is my text uploaded?", a: "No." },
    ],
  },

  "image-background-color": {
    title: "Change Image Background Color: Fill Transparency",
    description: "Fill the transparent background of PNG, WebP or GIF images with a solid colour, such as white for marketplaces or a brand colour. Batch process, no upload.",
    intro: [
      "Drop images with transparent backgrounds (logos, product cut-outs, icons, stickers) and fill the transparency with a solid colour of your choice. White is the default, which is what many marketplaces, print shops and document tools require.",
      "Process a batch at once and save in the original format or convert, for example to JPG, which doesn't support transparency. Images stay on your device.",
    ],
    steps: ["Drop your images with transparent backgrounds.", "Choose the background colour.", "Apply and download."],
    sections: [
      {
        h: "When you need this",
        body: [
          {
            list: [
              "Product photos for Amazon, eBay or Etsy, which want pure white backgrounds.",
              "Logos for documents, slides or email signatures where transparency shows as black.",
              "Converting a transparent PNG to JPG without a black background.",
              "Matching a cut-out to a brand colour.",
            ],
          },
          "This fills transparent areas; it doesn't remove an existing background from a photo. For a border of colour around the image, use Add Padding to Image; to round corners with transparency, Round Image Corners.",
        ],
      },
    ],
    faq: [
      { q: "Can it remove a photo's background?", a: "No. It fills areas that are already transparent. Background removal needs a cut-out tool first." },
      { q: "Why did my transparent PNG turn black?", a: "Some apps and JPG conversion show transparency as black. Fill it with white here first." },
      { q: "Can I use any colour?", a: "Yes, pick any colour or type a hex code." },
      { q: "Does it work on images without transparency?", a: "They'll look unchanged, since there's nothing transparent to fill." },
      { q: "Are my images uploaded?", a: "No." },
    ],
  },

  "image-info": {
    title: "Image Dimensions Checker: Size, DPI, Aspect",
    description: "Check an image's width and height in pixels, megapixels, aspect ratio, DPI, real format and file size, for one or many images. Works with HEIC. No upload.",
    intro: [
      "Drop one or more images and see a table of each one's dimensions in pixels, megapixels, simplified aspect ratio (16:9, 4:3, 4:5…), DPI (if set), real format (detected from the file contents, not the extension) and file size.",
      "It's the quick way to check whether images meet an upload requirement, will print sharply, or share the same shape before making a collage. Nothing is uploaded.",
    ],
    steps: ["Drop your images.", "Read the table.", "Resize or convert any that don't fit your requirement."],
    sections: [
      {
        h: "DPI and print size",
        body: [
          "DPI is just a label for printing; it doesn't change the pixels. Print size = pixels ÷ DPI: at 300 dpi, a 3000 px wide image prints 10 inches (25.4 cm) wide. For sharp prints aim for 300 px per inch; 150 is acceptable for posters viewed from a distance.",
          {
            table: {
              columns: ["Print size", "Pixels needed at 300 dpi"],
              rows: [["4 × 6 in (10 × 15 cm)", "1200 × 1800"], ["5 × 7 in", "1500 × 2100"], ["8 × 10 in", "2400 × 3000"], ["A4 (8.3 × 11.7 in)", "2480 × 3508"]],
            },
          },
        ],
      },
      {
        h: "Next steps",
        body: [
          "Resize to exact dimensions with the Image Resizer, change the shape with Change Aspect Ratio (Pad), or read camera and location data with the EXIF Metadata Viewer.",
        ],
      },
    ],
    faq: [
      { q: "How do I check an image's dimensions?", a: "Drop it here to see width × height in pixels." },
      { q: "Why does my image say DPI not set?", a: "Many images (screenshots, web images) have no DPI tag. It doesn't affect quality on screen." },
      { q: "How do I find the aspect ratio?", a: "It's calculated for you: 1920 × 1080 shows 16:9, 1080 × 1350 shows 4:5." },
      { q: "Why is the format different from the extension?", a: "The file was renamed. The real format is detected from its contents." },
      { q: "Are my images uploaded?", a: "No." },
    ],
  },

  "break-even-calculator": {
    title: "Break-Even Calculator: Units and Revenue Needed",
    description: "Find how many units you must sell to cover fixed costs, the break-even revenue, contribution per unit and contribution margin. Formula and worked example.",
    intro: [
      "Enter your fixed costs, the price per unit and the variable cost per unit, and see how many units you need to sell to break even, the revenue that represents, and your contribution per unit and margin. With 10,000 in fixed costs, a price of 50 and variable costs of 30 per unit, you break even at 500 units (25,000 in revenue), with a 40% contribution margin.",
    ],
    steps: ["Enter fixed costs (rent, salaries, software, for the period).", "Enter the price and variable cost per unit.", "Read break-even units and revenue."],
    sections: [
      {
        h: "Formula",
        body: [
          { code: "Contribution per unit = price − variable cost\nBreak-even units = fixed costs ÷ contribution per unit\nBreak-even revenue = units × price\nContribution margin = contribution ÷ price × 100\n\n10,000 ÷ (50 − 30) = 500 units" },
          "Every unit sold beyond break-even adds its contribution (20 here) to profit.",
        ],
      },
      {
        h: "Using it to decide",
        body: [
          {
            list: [
              "Pricing: raising the price to 55 cuts break-even to 400 units.",
              "Costs: lowering variable cost to 25 also gives 400 units.",
              "Targets: to make 5,000 profit, you need (10,000 + 5,000) ÷ 20 = 750 units.",
            ],
          },
          "Check margins on single products with the Profit Calculator, set prices with the Markup Calculator, and see return on an investment with the ROI Calculator.",
        ],
      },
    ],
    faq: [
      { q: "What is the break-even point?", a: "The sales level where revenue exactly covers all costs, so profit is zero." },
      { q: "What are fixed vs variable costs?", a: "Fixed costs don't change with sales (rent, salaries); variable costs rise with each unit (materials, shipping, payment fees)." },
      { q: "What if the price is lower than the variable cost?", a: "You lose money on every sale and never break even; the calculator says so." },
      { q: "How do I calculate break-even in Excel?", a: "=fixed/(price-variable)." },
      { q: "Does it work for services?", a: "Yes, treat an hour or a project as the unit." },
    ],
  },

  "frequency-converter": {
    title: "Frequency Converter: Hz, kHz, MHz, GHz, RPM",
    description: "Convert frequency between hertz, kilohertz, megahertz, gigahertz and revolutions per minute (RPM), and see every unit at once. Radio, audio, CPUs and motors.",
    intro: [
      "Enter a frequency, pick its unit and the unit you want, and see the result plus the same frequency in every other unit: Hz, kHz, MHz, GHz and RPM. 1 MHz is 1,000 kHz; 2.4 GHz is 2,400 MHz; 60 Hz is 3,600 RPM.",
    ],
    steps: ["Enter the frequency.", "Choose the units to convert from and to.", "Read the result and the full list."],
    sections: [
      {
        h: "Frequencies in everyday life",
        body: [
          {
            table: {
              columns: ["Thing", "Frequency"],
              rows: [
                ["Mains electricity", "50 Hz (Europe, Asia) or 60 Hz (Americas)"],
                ["Concert A (tuning note)", "440 Hz"],
                ["Human hearing", "about 20 Hz – 20 kHz"],
                ["FM radio", "87.5 – 108 MHz"],
                ["Wi-Fi", "2.4, 5 and 6 GHz"],
                ["Modern CPU clock", "3 – 5 GHz"],
                ["Hard drive spin", "5,400 or 7,200 RPM (90 or 120 Hz)"],
              ],
            },
          },
          "RPM is revolutions per minute: divide by 60 for hertz. To hear a frequency, use the Tone Generator; to find the musical note of a sound, the Online Tuner.",
        ],
      },
    ],
    faq: [
      { q: "How many kHz in a MHz?", a: "1,000." },
      { q: "How do I convert RPM to Hz?", a: "Divide by 60: 3,000 RPM = 50 Hz." },
      { q: "What does GHz mean for a processor?", a: "Billions of clock cycles per second. 3.5 GHz is 3.5 billion cycles per second." },
      { q: "What is the period of a frequency?", a: "1 ÷ frequency: 50 Hz has a period of 20 ms." },
      { q: "Is Hz the same as cycles per second?", a: "Yes, 1 Hz is one cycle per second." },
    ],
  },
};
