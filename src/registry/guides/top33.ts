import type { Guide } from "./types";

/** Batch 33 (JSON-to-XML example is real output). */
export const TOP_GUIDES_33: Record<string, Guide> = {
  "unit-price-calculator": {
    title: "Unit Price Calculator: Which Is the Better Deal?",
    description: "Compare two products by price per unit (per gram, litre, sheet or item) and see which is cheaper and by how much. For groceries, bulk buys and multipacks.",
    intro: [
      "Enter the price and quantity of two options and see the price per unit of each, which one is the better deal and by what percentage. 500 g for 4.99 versus 1,000 g for 8.49: the big pack works out 14.9% cheaper per gram.",
      "Use any unit, as long as both options use the same one: grams, millilitres, sheets, tablets, items or square feet.",
    ],
    steps: ["Enter price and quantity for option A.", "Enter price and quantity for option B (same unit).", "Read both unit prices and which is cheaper."],
    sections: [
      {
        h: "How it works",
        body: [
          { code: "Unit price = price ÷ quantity\n\nA: 4.99 ÷ 500 g = 0.00998 per g  (9.98 per kg)\nB: 8.49 ÷ 1,000 g = 0.00849 per g (8.49 per kg)\nB is (0.00998 − 0.00849) ÷ 0.00998 = 14.9% cheaper" },
          "Mixed units? Convert first: 1 lb = 453.6 g (Grams to Ounces helps), 1 US gal = 3.785 L.",
        ],
      },
      {
        h: "Tips for smart shopping",
        body: [
          {
            list: [
              "Bigger isn't always cheaper: multipacks and \"value\" sizes are sometimes more per unit.",
              "Compare the shelf-label unit price, but check the units match (per 100 g vs per kg).",
              "Factor in waste: a cheaper bulk pack you can't finish isn't a saving.",
              "For sale prices, work out the discounted price first with the Discount Calculator.",
            ],
          },
          "For two-for-one or percentage offers on a single item, the Percentage Calculator handles the maths.",
        ],
      },
    ],
    faq: [
      { q: "How do I calculate unit price?", a: "Divide the price by the quantity. 3.60 for 12 eggs is 0.30 per egg." },
      { q: "Is the bigger pack always cheaper?", a: "No. Compare unit prices: promotions on small packs often beat the large size." },
      { q: "Can I compare different units?", a: "Convert them to the same unit first, then enter the quantities." },
      { q: "Can I compare more than two items?", a: "Compare two at a time, keeping the winner each round." },
      { q: "Does it work for toilet paper or diapers?", a: "Yes, use sheets or items as the unit." },
    ],
  },

  "cubic-meters-to-cubic-feet": {
    title: "Cubic Meters to Cubic Feet (m³ to ft³)",
    description: "Convert cubic metres to cubic feet: 1 m³ = 35.3147 ft³. Chart including shipping container capacities, with the formula and the reverse conversion.",
    intro: [
      "Enter cubic metres and get cubic feet. One cubic metre is 35.3147 cubic feet, because a metre is 3.28084 feet and volume cubes it (3.28084³).",
      "You'll need it for shipping and moving volumes, container loads, room and storage sizes, concrete and soil, and appliance capacities.",
    ],
    steps: ["Enter the volume in m³.", "Read the volume in ft³.", "For other units, use the Volume Converter."],
    sections: [
      {
        h: "m³ to ft³ chart",
        body: [
          {
            table: {
              columns: ["m³", "ft³", "Example"],
              rows: [
                ["1", "35.31", ""],
                ["2", "70.63", "A small moving van load"],
                ["5", "176.57", ""],
                ["10", "353.15", "A 1–2 bedroom move"],
                ["20", "706.29", ""],
                ["33.2", "1,172", "20 ft container (internal)"],
                ["67.7", "2,391", "40 ft container (internal)"],
              ],
            },
          },
          { code: "ft³ = m³ × 35.3147\nm³ = ft³ × 0.0283168" },
          "1 m³ also equals 1,000 litres and about 264.2 US gallons. For a box or tank's volume from its dimensions, use the Volume Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How many cubic feet in a cubic metre?", a: "35.3147." },
      { q: "How do I convert cubic feet to cubic metres?", a: "Multiply by 0.0283168, or divide by 35.3147." },
      { q: "How many cubic metres in a 20 ft container?", a: "About 33 m³ internal volume (1,170 ft³); usable loading space is a little less." },
      { q: "How many litres in a cubic metre?", a: "1,000." },
      { q: "Why isn't it 3.28 times?", a: "Volume has three dimensions, so the length factor is cubed: 3.28084³ = 35.3147." },
    ],
  },

  "text-cleaner": {
    title: "Text Cleaner: Remove Hidden Characters Online",
    description: "Clean pasted text: remove zero-width spaces, soft hyphens, BOMs and control characters, straighten curly quotes, and collapse extra spaces and blank lines.",
    intro: [
      "Paste text copied from a PDF, Word, a website or a chat app and get a clean version: invisible characters removed (zero-width spaces, zero-width joiners, soft hyphens, byte-order marks and control characters), non-breaking spaces turned into normal spaces, curly quotes straightened, runs of spaces collapsed to one, spaces at line ends removed and three or more blank lines reduced to one.",
      "These hidden characters break code, CSV imports, form validation, search and word counts without being visible. Your text stays in your browser.",
    ],
    steps: ["Paste the text.", "Copy the cleaned result."],
    sections: [
      {
        h: "What gets fixed",
        body: [
          {
            table: {
              columns: ["Problem", "Character", "Becomes"],
              rows: [
                ["Zero-width space / joiners", "U+200B–U+200D", "Removed"],
                ["Byte-order mark", "U+FEFF", "Removed"],
                ["Soft hyphen", "U+00AD", "Removed"],
                ["Control characters", "U+0000–U+001F (except tab and newline), U+007F", "Removed"],
                ["Non-breaking space", "U+00A0", "Normal space"],
                ["Curly quotes", "“ ” ‘ ’", "\" and '"],
                ["Multiple spaces or tabs", "", "One space"],
                ["3+ blank lines", "", "One blank line"],
              ],
            },
          },
        ],
      },
      {
        h: "When you need something more specific",
        body: [
          "To only collapse whitespace, use the Whitespace Normalizer or Remove Extra Spaces; to only change quotes, the Straight Quote Converter; to join lines broken by a PDF, Remove Line Breaks. To see exactly which invisible characters a string contains, paste it into the Unicode Inspector.",
        ],
      },
    ],
    faq: [
      { q: "How do I remove hidden characters from text?", a: "Paste it here; zero-width spaces, soft hyphens, BOMs and control characters are removed." },
      { q: "Why does my copied code not run?", a: "It may contain curly quotes or non-breaking spaces from a document. Clean it here first." },
      { q: "Does it remove emoji or accents?", a: "No, only invisible and control characters, and curly quotes are straightened." },
      { q: "Does it keep paragraphs?", a: "Yes. Single blank lines between paragraphs are kept; only runs of 3+ are reduced." },
      { q: "Is my text uploaded?", a: "No." },
    ],
  },

  "text-to-ascii": {
    title: "Text to ASCII Codes: Character Code Converter",
    description: "Convert text to ASCII and Unicode character codes in decimal, hex or octal: A = 65, a = 97. One code per character, emoji included. With an ASCII chart.",
    intro: [
      "Type text and see the code of every character, separated by spaces, in decimal, hexadecimal or octal. \"Hi!\" is 72 105 33 in decimal. Characters beyond ASCII show their Unicode code point (é = 233, € = 8364, 😀 = 128512), so you get one code per visible character.",
      "To turn codes back into text, use ASCII Codes to Text.",
    ],
    steps: ["Type or paste the text.", "Choose decimal, hex or octal.", "Copy the codes."],
    sections: [
      {
        h: "ASCII chart (printable characters)",
        body: [
          {
            table: {
              columns: ["Dec", "Char", "Dec", "Char", "Dec", "Char"],
              rows: [
                [32, "space", 48, "0", 65, "A"],
                [33, "!", 57, "9", 90, "Z"],
                [34, "\"", 58, ":", 97, "a"],
                [35, "#", 63, "?", 122, "z"],
                [36, "$", 64, "@", 126, "~"],
              ],
            },
          },
          "Lowercase letters are uppercase + 32. Codes 0–31 and 127 are control characters (10 is a new line, 9 a tab).",
        ],
      },
      {
        h: "Codes vs bytes",
        body: [
          "These are code points, not UTF-8 bytes. For the bytes a file actually stores (é = c3 a9), use Text to Hex or Text to Binary. To see each character's name and properties, the Unicode Inspector.",
          { code: "Python: [ord(c) for c in 'Hi!']  → [72, 105, 33]\nJavaScript: [...'Hi!'].map(c => c.codePointAt(0))\nExcel: =CODE(\"A\") → 65, =UNICODE(\"€\") → 8364" },
        ],
      },
    ],
    faq: [
      { q: "What is the ASCII code for A?", a: "65 (hex 41). Lowercase a is 97." },
      { q: "What about characters outside ASCII?", a: "They show their Unicode code point, which is the same as ASCII for the first 128 characters." },
      { q: "How do I convert codes back to text?", a: "Paste them into ASCII Codes to Text." },
      { q: "What's the ASCII code for a space?", a: "32." },
      { q: "Is ASCII the same as Unicode?", a: "ASCII is the first 128 Unicode code points; Unicode extends it to over a million." },
    ],
  },

  "yaml-formatter": {
    title: "YAML Formatter: Beautify YAML Online",
    description: "Reformat YAML with consistent 2 or 4-space indentation using Prettier, keeping comments. For Kubernetes, Docker Compose, GitHub Actions and config files.",
    intro: [
      "Paste YAML or open a .yaml or .yml file and get it reformatted with consistent indentation (2 or 4 spaces) and tidy spacing by Prettier. Comments are kept and the data doesn't change, so it's safe on Kubernetes manifests, Docker Compose files, GitHub Actions workflows, Ansible playbooks and app configs.",
      "Everything runs in your browser; config files with secrets aren't uploaded.",
    ],
    steps: ["Paste YAML or open a file.", "Choose 2 or 4 spaces.", "Format, then copy or download."],
    sections: [
      {
        h: "Format, validate, convert",
        body: [
          {
            list: [
              "Formatting needs valid YAML. If it fails, find the error line in the YAML Validator.",
              "Most tools (Kubernetes, GitHub Actions, Compose) use 2-space indentation.",
              "Convert to JSON with YAML to JSON to inspect nested structure, or back with JSON to YAML.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Does formatting change my YAML's meaning?", a: "No. Only whitespace and layout change." },
      { q: "Are comments kept?", a: "Yes, Prettier keeps comments." },
      { q: "Can I format multi-document YAML?", a: "Yes, documents separated by --- are formatted in place." },
      { q: "Can it use tabs?", a: "No. YAML doesn't allow tabs for indentation." },
      { q: "Is my file uploaded?", a: "No." },
    ],
  },

  "json-to-xml": {
    title: "JSON to XML Converter: Attributes and Arrays",
    description: "Convert JSON to formatted XML. Keys starting with @_ become attributes, arrays become repeated elements, and a root element is added when needed. Runs locally.",
    intro: [
      "Paste JSON and get indented XML with an XML declaration. Objects become nested elements, arrays become repeated elements, and keys that start with @_ become attributes. If the JSON doesn't have a single top-level key, it's wrapped in a root element you can name.",
      "For {\"user\": {\"@_id\": \"7\", \"name\": \"Ada\", \"tags\": [\"a\", \"b\"]}} you get <user id=\"7\"> with a <name> element and two <tags> elements.",
    ],
    steps: ["Paste the JSON.", "Set the root element name, if needed.", "Copy or download the XML."],
    sections: [
      {
        h: "How JSON maps to XML",
        body: [
          { code: "{ \"user\": { \"@_id\": \"7\", \"name\": \"Ada\", \"tags\": [\"a\", \"b\"] } }\n\n<user id=\"7\">\n  <name>Ada</name>\n  <tags>a</tags>\n  <tags>b</tags>\n</user>" },
          {
            table: {
              columns: ["JSON", "XML"],
              rows: [
                ["Object key", "Element"],
                ["Key starting with @_", "Attribute"],
                ["Array", "The element repeated once per item"],
                ["Top-level array", "Items wrapped as <item> inside the root"],
                ["Empty string or null", "Self-closing element, like <b/>"],
              ],
            },
          },
        ],
      },
      {
        h: "Related",
        body: [
          "Convert back with XML to JSON (which writes attributes as @_ keys, so round trips match). Check the output with the XML Validator and tidy it with the XML Formatter. Invalid JSON? The JSON Validator shows the error.",
        ],
      },
    ],
    faq: [
      { q: "How do I add XML attributes from JSON?", a: "Prefix the key with @_: \"@_id\": \"7\" becomes id=\"7\"." },
      { q: "What happens to arrays?", a: "Each item becomes a repeated element with the array's key as its name." },
      { q: "Why was a root element added?", a: "XML needs exactly one root. If your JSON has several top-level keys or is an array, it's wrapped in the root name you set." },
      { q: "Are keys with spaces allowed?", a: "XML element names can't contain spaces; rename such keys first." },
      { q: "Is my data uploaded?", a: "No." },
    ],
  },
};
