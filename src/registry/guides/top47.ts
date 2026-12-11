import type { Guide } from "./types";

/** Batch 47. */
export const TOP_GUIDES_47: Record<string, Guide> = {
  "webp-compressor": {
    title: "WebP Compressor: Shrink WebP Images Online",
    description: "Compress WebP images to a smaller file size with a quality slider, in bulk, without changing format. See the saving and download a ZIP. No upload.",
    intro: [
      "Drop one or more WebP images and re-encode them smaller with the quality slider (70 by default, a good balance for photos). They stay WebP, keep their dimensions and transparency, and you see how much smaller each file got. Download them singly or together as a ZIP.",
      "Images are compressed in your browser, not uploaded.",
    ],
    steps: ["Drop your WebP files.", "Set the quality (lower = smaller).", "Compress and download."],
    sections: [
      {
        h: "Choosing a quality",
        body: [
          {
            table: {
              columns: ["Quality", "Result"],
              rows: [["80–90", "Near-identical, modest saving"], ["65–75", "Best balance for web photos"], ["50–60", "Smaller, slight softening"], ["Below 40", "Visible artefacts"]],
            },
          },
          "Compressing an already heavily compressed WebP saves little and costs quality, so check the result. Shrinking the dimensions with the Image Resizer often saves more than lowering quality.",
        ],
      },
      {
        h: "Other formats",
        body: [
          "For JPG and PNG use the Image Compressor; for even smaller files, convert to AVIF with WebP to AVIF. To hit an exact file size (like under 100 KB), use Compress Image to Exact Size.",
        ],
      },
    ],
    faq: [
      { q: "How do I reduce WebP file size?", a: "Lower the quality here, or reduce the dimensions first." },
      { q: "Does it keep transparency?", a: "Yes, WebP transparency is preserved." },
      { q: "Can I compress many WebP files at once?", a: "Yes, and download them as a ZIP." },
      { q: "Will metadata be removed?", a: "Yes, re-encoding drops EXIF data like GPS location." },
      { q: "Are my images uploaded?", a: "No." },
    ],
  },

  "energy-converter": {
    title: "Energy Converter: Joules, kWh, Calories, BTU",
    description: "Convert energy between joules, kilojoules, calories, kilocalories (food Calories), watt-hours, kWh, BTU, therms, foot-pounds and electronvolts.",
    intro: [
      "Enter an amount of energy, choose its unit and the unit you want, and see the result plus every other unit: J, kJ, cal, kcal (food Calories), Wh, kWh, BTU, US therms, foot-pounds and electronvolts. 1 kWh is 3.6 million joules, 3,412 BTU and about 860 kcal.",
    ],
    steps: ["Enter the energy.", "Choose the units to convert from and to.", "Read the result and the full list."],
    sections: [
      {
        h: "Common conversions",
        body: [
          {
            table: {
              columns: ["From", "Equals"],
              rows: [
                ["1 kWh", "3,600 kJ = 3,412 BTU = 860 kcal"],
                ["1 kcal (food Calorie)", "4.184 kJ"],
                ["1 BTU", "1,055 J"],
                ["1 US therm", "100,000 BTU = 29.3 kWh"],
                ["1 eV", "1.602 × 10⁻¹⁹ J"],
              ],
            },
          },
          "Food labels use kcal (written Calories) in the US and both kcal and kJ elsewhere: 250 kcal = 1,046 kJ. Gas bills use therms or kWh; electricity uses kWh.",
        ],
      },
      {
        h: "Energy vs power",
        body: [
          "Energy is an amount (kWh, joules); power is a rate (watts). A 2 kW heater running for 3 hours uses 6 kWh. Convert power units with the Power Converter and work out running costs with the Electricity Cost Calculator. For food energy specifically, Calories to Kilojoules and Kilojoules to Calories.",
        ],
      },
    ],
    faq: [
      { q: "How many joules in a kWh?", a: "3,600,000 (3.6 MJ)." },
      { q: "Is a Calorie the same as a calorie?", a: "A food Calorie (capital C) is a kilocalorie: 1,000 small calories." },
      { q: "How many kWh in a therm?", a: "About 29.31 kWh." },
      { q: "How do I convert kJ to kcal?", a: "Divide by 4.184: 1,000 kJ = 239 kcal." },
      { q: "What's an electronvolt used for?", a: "Atomic and particle physics, where energies are tiny." },
    ],
  },

  "rectangle-calculator": {
    title: "Rectangle Calculator: Area, Perimeter, Diagonal",
    description: "Find a rectangle's area, perimeter and diagonal from its width and height. For rooms, screens, gardens, paper and homework, with formulas and examples.",
    intro: [
      "Enter the width and height and get the area, the perimeter and the diagonal. A 4 × 3 rectangle has an area of 12, a perimeter of 14 and a diagonal of 5. Use any unit; area comes out in square units.",
    ],
    steps: ["Enter width and height in the same unit.", "Read area, perimeter and diagonal."],
    sections: [
      {
        h: "Formulas",
        body: [
          { code: "Area      = width × height\nPerimeter = 2 × (width + height)\nDiagonal  = √(width² + height²)" },
          {
            table: {
              columns: ["Example", "Width × height", "Answer"],
              rows: [
                ["Room floor area", "4.2 m × 3.5 m", "14.7 m²"],
                ["Fence around a garden", "12 m × 8 m", "40 m perimeter"],
                ["TV screen diagonal", "47.9 in × 27 in", "55.0 in"],
                ["A4 paper", "21 cm × 29.7 cm", "623.7 cm², diagonal 36.4 cm"],
              ],
            },
          },
        ],
      },
      {
        h: "Related",
        body: [
          "Squares: the Square Calculator. Circles: the Circle Calculator. Convert m² to ft² with the Area Converter. For boxes (3D), the Volume Calculator and Surface Area Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How do I find the area of a rectangle?", a: "Multiply width by height." },
      { q: "How do I find the perimeter?", a: "Add width and height and double it." },
      { q: "How do I find the diagonal?", a: "√(width² + height²), from Pythagoras." },
      { q: "How do I find the width from the area?", a: "Divide the area by the height." },
      { q: "How do I calculate square footage?", a: "Measure in feet and multiply length × width." },
    ],
  },

  "email-qr-code-generator": {
    title: "Email QR Code Generator: Pre-Filled Emails",
    description: "Create a QR code that opens a new email with the address, subject and message already filled in. For posters, feedback, support and events. PNG or SVG.",
    intro: [
      "Enter an email address, and optionally a subject and message, and get a QR code that opens the scanner's email app with everything pre-filled; they just tap Send. It uses a standard mailto: link that iPhone and Android cameras understand.",
      "Download a high-resolution PNG or vector SVG, and choose colours, error correction and the quiet zone. Nothing is stored or tracked.",
    ],
    steps: ["Enter the To address.", "Add a subject and message if you like.", "Download PNG or SVG and test-scan it."],
    sections: [
      {
        h: "Ideas",
        body: [
          {
            list: [
              "Feedback cards in a shop or restaurant (subject \"Feedback\").",
              "Event sign-ups or RSVP (subject \"RSVP – Summer party\").",
              "Support stickers on devices (subject with the device ID).",
              "Contests: \"Email us to enter\".",
            ],
          },
          "Keep the message short: a long body makes a denser code that's harder to scan. For a link, use the QR Code Generator; to share full contact details, the vCard QR Code Generator; for SMS, the SMS QR Code Generator.",
        ],
      },
    ],
    faq: [
      { q: "Does the email send automatically?", a: "No. Scanning opens a draft; the person reviews it and taps Send." },
      { q: "Does it work on all phones?", a: "Yes, as long as the phone has an email app set up." },
      { q: "Can I change the email later?", a: "No, it's a static code. Make a new one if the address changes." },
      { q: "Is the QR code tracked?", a: "No, it's static and doesn't go through any server." },
      { q: "What's the best size to print?", a: "At least 2 × 2 cm, larger for posters scanned from a distance." },
    ],
  },

  "isbn-barcode-generator": {
    title: "ISBN Barcode Generator: Book Barcodes (EAN-13)",
    description: "Create the EAN-13 barcode for a book from its 13-digit ISBN (978 or 979), with the check digit calculated or verified. PNG or SVG for your back cover.",
    intro: [
      "Enter your book's 13-digit ISBN (or the first 12 digits) and download the barcode for the back cover as a PNG or a vector SVG. An ISBN-13 is printed as an EAN-13 barcode starting with 978 or 979; the check digit is calculated for you, or verified if you type all 13.",
      "978316148410 becomes the barcode for 9783161484100. Size, colour and the number underneath are adjustable.",
    ],
    steps: ["Enter the ISBN-13 (hyphens removed).", "Adjust size and colour.", "Download SVG for print, PNG for previews."],
    sections: [
      {
        h: "Getting an ISBN",
        body: [
          "ISBNs are issued by your country's ISBN agency (Bowker in the US, Nielsen in the UK, and national agencies elsewhere); some countries give them free. Self-publishing platforms like Amazon KDP can assign one for their own edition. This tool draws the barcode; it can't issue an ISBN.",
          {
            list: [
              "Each format (paperback, hardback, ebook) needs its own ISBN.",
              "Old 10-digit ISBNs convert to 13 digits by adding 978 in front and recalculating the check digit.",
              "Bookshops often want a 5-digit price add-on next to the barcode (like 51499 for $14.99); add that in your cover design if required.",
            ],
          },
          "Other product barcodes: EAN-13 Barcode Generator and UPC-A Barcode Generator. All formats: the Barcode Generator.",
        ],
      },
    ],
    faq: [
      { q: "How do I make an ISBN barcode?", a: "Enter your 13-digit ISBN here and download the barcode." },
      { q: "Is an ISBN barcode the same as EAN-13?", a: "Yes, an ISBN-13 is encoded as an EAN-13 barcode beginning with 978 or 979." },
      { q: "Can I use a 10-digit ISBN?", a: "Convert it to ISBN-13 first: add 978 in front and recalculate the last digit." },
      { q: "What size should the barcode be?", a: "Around 37 × 26 mm is standard; most printers accept 80–120% of that." },
      { q: "Is it free?", a: "Yes, no watermark." },
    ],
  },

  "url-extractor": {
    title: "URL Extractor: Pull Every Link From Text",
    description: "Extract all http and https links from any text, email, document or page source, one per line, with duplicates removed and trailing punctuation cleaned off.",
    intro: [
      "Paste text and get every http:// and https:// link in it, one per line, with duplicates removed and trailing punctuation (like a full stop at the end of a sentence) trimmed off. You also get a count.",
      "Use it to collect links from emails, chat exports, documents, notes or a page's source. Nothing is uploaded.",
    ],
    steps: ["Paste the text.", "Keep Remove duplicates on or off.", "Copy the list of URLs."],
    sections: [
      {
        h: "URL Extractor or Link Extractor?",
        body: [
          "This tool finds raw URLs in any text. If you have HTML and want each link's anchor text, rel attributes and whether it's internal or external, use the Link Extractor instead.",
          "Once you have the list: inspect each URL's parts with the URL Parser, strip tracking parameters with the Tracking Parameter Remover, or decode %XX characters with the URL Decoder.",
        ],
      },
    ],
    faq: [
      { q: "How do I extract all links from text?", a: "Paste the text here and copy the list." },
      { q: "Does it find links without http?", a: "No, only links starting with http:// or https://, so plain words with dots aren't mistaken for links." },
      { q: "Does it fetch the pages?", a: "No, it only reads the text you paste." },
      { q: "Can I extract links from a PDF?", a: "Copy the PDF's text (or use PDF to Text) and paste it here." },
      { q: "Is my text uploaded?", a: "No." },
    ],
  },
};
