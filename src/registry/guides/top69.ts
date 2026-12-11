import type { Guide } from "./types";

/** Batch 69 (filter, GST, case and hashtag outputs are real). */
export const TOP_GUIDES_69: Record<string, Guide> = {
  "pdf-page-size-checker": {
    title: "PDF Page Size Checker: A4, Letter or Custom?",
    description: "Check every PDF page's size in mm and inches, see whether it's A4, Letter, Legal, A3 or A5, and spot mixed sizes and rotation. Free, no upload.",
    intro: [
      "Before you print, send a file to a print shop, or upload to a portal that demands “A4 only”, you need to know what size the PDF's pages really are. Many PDFs mix sizes: a Letter-sized scan in an A4 report, a landscape chart page, a receipt at an odd size. Most viewers only show the size of the page you're looking at.",
      "Choose a PDF and get a table of every page: its size in millimetres and inches, the standard paper name if it matches one, its orientation and any rotation. A summary tells you how many different sizes the document contains. The file is read in your browser.",
    ],
    steps: [
      "Choose the PDF.",
      "Read the table: one row per page, with size in mm and inches, paper name, orientation and rotation.",
      "Check “Different sizes” in the stats. Anything above 1 means the pages aren't all the same size.",
      "To make every page the same size, use Change PDF Page Size.",
    ],
    sections: [
      {
        h: "Standard sizes it recognises",
        body: [
          {
            table: {
              columns: ["Paper", "Millimetres", "Inches", "PDF points"],
              rows: [
                ["A4", "210 × 297", "8.27 × 11.69", "595 × 842"],
                ["US Letter", "215.9 × 279.4", "8.5 × 11", "612 × 792"],
                ["US Legal", "215.9 × 355.6", "8.5 × 14", "612 × 1008"],
                ["A3", "297 × 420", "11.69 × 16.54", "842 × 1191"],
                ["A5", "148 × 210", "5.83 × 8.27", "420 × 595"],
                ["Tabloid", "279.4 × 431.8", "11 × 17", "792 × 1224"],
              ],
            },
          },
          "A page within about 1 mm of a standard size gets its name, in either orientation, since landscape A4 is still A4. Anything else is listed as Custom, with its exact dimensions. PDF sizes are stored in points, at 72 points per inch, and this tool converts them for you.",
        ],
      },
      {
        h: "Reading the results",
        body: [
          {
            list: [
              "**A4 vs Letter:** they look similar but aren't the same. Letter is 6 mm wider and 18 mm shorter. Printing Letter on A4, or the reverse, either shrinks the page or clips the edges.",
              "**Orientation** is worked out from the page's stored width and height.",
              "**Rotation:** if a page has a rotation such as 90°, viewers turn it when displaying it. A page listed as Portrait with 90° rotation appears as landscape on screen.",
              "**Custom sizes** usually come from scans, phone “scan to PDF” apps, receipts, slides (often 10 × 5.63 in for 16:9 decks) or design exports.",
              "**Which box is measured:** the tool reports each page's full page area (the MediaBox). If a page has been cropped in a PDF editor, the visible area can be smaller. Crop PDF changes that visible area.",
            ],
          },
        ],
      },
      {
        h: "Checking page size in Acrobat, Preview and Chrome",
        body: [
          {
            table: {
              columns: ["App", "How"],
              rows: [
                ["Adobe Acrobat / Reader", "File → Properties → Description tab → Page Size (for the current page). Or hover over the bottom-left corner of the page"],
                ["Mac Preview", "Tools → Show Inspector (⌘I) → the General tab shows the page size"],
                ["Chrome / Edge PDF viewer", "Not shown directly. Use this tool"],
                ["Windows (any viewer)", "Print preview shows how the page fits the chosen paper, not the page's own size"],
              ],
            },
          },
          "All of these show one page at a time. This tool lists every page at once, which is quicker for long or mixed documents. To count pages without the size details, use the PDF Page Counter. To fit several pages on each sheet when printing, use N-up PDF (Pages per Sheet).",
        ],
      },
    ],
    faq: [
      { q: "How do I check the page size of a PDF?", a: "Choose the PDF here and you'll see every page's size in mm and inches, plus whether it's A4, Letter, Legal, A3, A5 or Tabloid. In Adobe Reader, File → Properties → Page Size shows the size of the current page only." },
      { q: "How do I know if my PDF is A4?", a: "Check it here: A4 pages are listed as “A4” (210 × 297 mm). Letter pages show as “Letter” (215.9 × 279.4 mm). If the stats show more than one size, some pages differ." },
      { q: "What size is A4 in inches and points?", a: "A4 is 8.27 × 11.69 inches, or 595 × 842 PDF points (72 points per inch). US Letter is 8.5 × 11 inches, or 612 × 792 points." },
      { q: "Why does my PDF have different page sizes?", a: "PDFs merged from different sources keep each page's own size: scans, Letter-sized documents from the US, landscape charts, slides. Use Change PDF Page Size to put every page on the same paper size." },
      { q: "How do I change the page size of a PDF?", a: "Use Change PDF Page Size to fit every page onto A4, Letter or another size. In Acrobat you can also use Print → Microsoft Print to PDF with a chosen paper size, though that converts the file through the printer driver." },
      { q: "Is my PDF uploaded?", a: "No. The page dimensions are read from the file in your browser, and nothing is sent to a server." },
    ],
  },

  "image-splitter": {
    title: "Split Image into Grid (Instagram 3×3 & Tiles)",
    description: "Cut an image into a grid of tiles: 3×3 Instagram grids, carousel panels or print tiles. Choose rows and columns; tiles are named by position.",
    intro: [
      "Splitting one picture into tiles has many uses: a giant 3×3 picture across your Instagram profile, a panorama cut into carousel slides, a poster printed in sections on A4 sheets, or sprite and texture tiles for a game.",
      "Choose an image, set the rows and columns, and download the tiles. Each one is named by its position, such as photo-r1c1.jpg for row 1, column 1, so you always know the order. Tiles are cut exactly, with no gaps or overlap, at full resolution. Nothing is uploaded.",
    ],
    steps: [
      "Choose the image, from JPG, PNG, HEIC, WebP and more.",
      "Set Rows and Columns: 3 × 3 for a classic Instagram grid, 1 × 3 for a row, 1 × 2 or 1 × 10 for a carousel panorama.",
      "Pick a format, or keep the original.",
      "Download the tiles, named -r1c1, -r1c2 … by row and column.",
    ],
    sections: [
      {
        h: "Posting an Instagram grid in the right order",
        body: [
          "Instagram shows your newest post at the top left of your profile, so a grid has to be posted backwards: the bottom-right tile first and the top-left tile last.",
          { code: "Post order for a 3 × 3 grid:\n1st  r3c3   2nd  r3c2   3rd  r3c1\n4th  r2c3   5th  r2c2   6th  r2c1\n7th  r1c3   8th  r1c2   9th  r1c1   ← posted last, shows top-left" },
          {
            list: [
              "**Tile shape:** Instagram's profile grid now shows posts as 3:4 portrait thumbnails. For tiles that line up perfectly, start from an image whose overall shape is 3:4 (for a 3 × 3 grid of 3:4 tiles), such as 3240 × 4320 px. A square image gives square tiles, which the grid crops slightly at the top and bottom.",
              "**Post them all in one go.** Anything you post later pushes the grid along by one and breaks the picture, unless you post in sets of three.",
              "**Pinned posts** sit at the top of the grid. Unpin them, or plan around them.",
            ],
          },
        ],
      },
      {
        h: "Carousel panorama",
        body: [
          "For a swipeable panorama, use 1 row and as many columns as slides, up to 20 on Instagram. Each slide should be 4:5 (1080 × 1350) or 1:1. So for 3 portrait slides, the whole image should be 3 × 1080 = 3240 px wide and 1350 px tall: crop it to 3240 × 1350 with the Image Cropper first, then split it into 1 × 3. Post the tiles in order, r1c1 first. Carousels go left to right, unlike the grid.",
        ],
      },
      {
        h: "Printing a big poster on small paper",
        body: [
          "To print a poster across several sheets, split it into as many rows and columns as sheets: 2 × 2 on four A4 sheets makes a poster about A2 size, and 3 × 3 makes one about A1. Print each tile at full page size and tape the tiles together. Your printer's margins will crop a few millimetres off each tile, so leave some space at the edges of the original. For high-quality prints, start from an image with enough pixels: about 3,500 × 5,000 for A2 at 150 dpi.",
        ],
      },
      {
        h: "In Photoshop, Illustrator and GIMP",
        body: [
          {
            list: [
              "**Photoshop:** select the Slice tool → right-click → Divide Slice (horizontally and vertically) → File → Export → Save for Web (Legacy) → All slices.",
              "**Illustrator:** Object → Path → Split Into Grid works on shapes. For images, use a clipping mask per tile, or slice in Photoshop.",
              "**GIMP:** Filters → Web → Slice, or the Guillotine command after adding guides (Image → Guides → New Guide by Percent).",
            ],
          },
          "This tool does the same job in seconds. To go the other way, putting images side by side or stacked, use Join Images. To resize the finished tiles to exact platform sizes, use the Social Media Image Resizer.",
        ],
      },
    ],
    faq: [
      { q: "How do I split an image into a grid?", a: "Choose the image here, set the rows and columns (for example 3 × 3), and download the tiles. Each tile is named by position, r1c1 to r3c3, and cut exactly at full resolution." },
      { q: "How do I split a picture for an Instagram grid?", a: "Split it 3 × 3, or 2 × 3 or 1 × 3, then post the tiles in reverse order, starting with the bottom-right (r3c3) and ending with the top-left (r1c1). Instagram's profile grid uses 3:4 thumbnails, so start from a 3:4 image for clean edges." },
      { q: "What order do I post Instagram grid pieces in?", a: "Backwards: last row first, right to left. For 3 × 3 that's r3c3, r3c2, r3c1, r2c3, r2c2, r2c1, r1c3, r1c2, r1c1. Newest posts appear at the top left, so the first tile you post ends up bottom right." },
      { q: "How do I make a seamless Instagram carousel?", a: "Make one wide image, for example 3240 × 1350 for three 4:5 slides, split it into 1 row × 3 columns, and post the tiles in order r1c1, r1c2, r1c3 as one carousel. The picture continues as people swipe." },
      { q: "Does splitting reduce image quality?", a: "No resizing happens: each tile contains the original pixels for its area. If you save as JPG or WebP, the tile is compressed once at high quality. Choose PNG for lossless tiles." },
      { q: "How do I split an image into tiles in Photoshop?", a: "Use the Slice tool, right-click the image and choose Divide Slice, set the number of rows and columns, then export with File → Export → Save for Web (Legacy) and choose All Slices." },
    ],
  },

  "csv-row-filter": {
    title: "CSV Row Filter: Keep Matching Rows Online",
    description: "Filter CSV rows by any column: equals, contains, starts or ends with, greater or less than a number, or empty. Case-insensitive by default. Private.",
    intro: [
      "Sometimes you only need part of a CSV: customers in one city, orders over $1,000, rows with a missing email, products whose SKU starts with “A-”. Opening a large file in Excel just to filter it is slow, and a filter there doesn't save a smaller file.",
      "Paste the CSV or open the file, pick a column by number or header name, choose a condition and a value, and get a new CSV containing only the matching rows, with the header kept. A count shows how many rows matched out of the total.",
    ],
    steps: [
      "Paste the CSV, or load a .csv, .tsv or .txt file. The delimiter is detected.",
      "Enter the Column: a number (1 = first column) or the header name, such as city.",
      "Choose a Condition and type the Value.",
      "Download the filtered CSV. The stats show “Matching rows: X of Y”.",
    ],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          { code: "name,city,amount\nAna,Lisbon,1200\nBen,Porto,850\nCara,lisbon,\"2,400\"\nDan,Faro," },
          {
            table: {
              columns: ["Filter", "Rows kept", "Note"],
              rows: [
                ["city equals lisbon", "Ana, Cara (2 of 4)", "Case-insensitive by default: Lisbon and lisbon both match"],
                ["amount > 1000", "Ana, Cara (2 of 4)", "\"2,400\" is read as 2400: commas and spaces are ignored in numbers"],
                ["amount is empty", "Dan (1 of 4)", "Find missing values"],
                ["city starts with P", "Ben (1 of 4)", ""],
              ],
            },
          },
        ],
      },
      {
        h: "All conditions",
        body: [
          {
            table: {
              columns: ["Condition", "Keeps rows where the cell…"],
              rows: [
                ["contains / does not contain", "includes (or doesn't include) the value anywhere"],
                ["equals / does not equal", "matches the value exactly (apart from case, unless Case sensitive is on)"],
                ["starts with / ends with", "begins or ends with the value"],
                ["> / ≥ / < / ≤ (number)", "compares as numbers, ignoring thousands separators and spaces"],
                ["is empty / is not empty", "has no content, or has content (spaces alone count as empty)"],
              ],
            },
          },
          "Number comparisons treat cells that aren't numbers, like “n/a”, as not matching. Currency symbols aren't stripped, so “$1,200” won't compare as a number. Remove the $ first, or filter with “starts with”. To combine conditions (city = Lisbon AND amount > 1000), run the filter twice: filter by city, then filter the result by amount.",
        ],
      },
      {
        h: "Filtering in Excel, Python and SQL",
        body: [
          { code: "' Excel 365: a new filtered range\n=FILTER(A2:C100, (B2:B100=\"Lisbon\")*(C2:C100>1000))\n\n# Python (pandas)\ndf[(df.city.str.lower() == \"lisbon\") & (df.amount > 1000)].to_csv(\"out.csv\", index=False)\n\n# Command line (csvkit)\ncsvgrep -c city -m Lisbon data.csv > lisbon.csv" },
          "To sort the filtered rows, use the CSV Sorter. To look at the data as a table first, use the CSV Viewer. To remove repeated rows, use the CSV Duplicate Row Remover. To split a big file into pieces instead of filtering it, use the CSV Splitter.",
        ],
      },
    ],
    faq: [
      { q: "How do I filter rows in a CSV file?", a: "Paste or open the CSV here, choose the column (by number or header name), a condition such as equals, contains or greater than, and a value. You get a new CSV with only the matching rows and the header, ready to download." },
      { q: "Can I filter by a column name instead of a number?", a: "Yes. Type the header name, such as email or city, in the Column box. Or use a number, where 1 is the first column." },
      { q: "Is the filter case-sensitive?", a: "Not by default: “lisbon” matches Lisbon and LISBON. Tick Case sensitive to match capitals exactly." },
      { q: "How do I find rows with missing values?", a: "Choose the column and the condition “is empty”. Rows where that cell is blank, or contains only spaces, are kept. Use “is not empty” to drop them instead." },
      { q: "Can I filter with multiple conditions?", a: "Run the tool once per condition: filter by the first, then paste the result back in and filter by the next. That gives AND logic. For OR, filter separately and combine the results." },
      { q: "Is my data uploaded?", a: "No. The CSV is parsed and filtered in your browser. Nothing is sent to a server, so customer and financial data stays private." },
    ],
  },

  "reverse-gst-calculator": {
    title: "Reverse GST Calculator: Remove GST from Price",
    description: "Find the price before GST and the GST amount inside a GST-inclusive price. ₹1,180 at 18% = ₹1,000 + ₹180 GST. Includes India's 2025 GST rates and the formula.",
    intro: [
      "Most prices you see in India include GST: a bill for ₹1,180, a quote of ₹11,800, a product at ₹2,099. For invoices, input tax credit, expense claims or price comparisons, you often need the reverse: how much of that is the base price, and how much is GST?",
      "Enter the GST-inclusive amount and choose the rate. You get the price excluding GST and the GST included, as you type. The rate list includes the slabs in force since 22 September 2025 (5%, 18% and 40%) and the special 3% and 0.25% rates, plus the old 12% and 28% slabs for older invoices.",
    ],
    steps: [
      "Enter the amount including GST, such as 1180.",
      "Choose the GST rate: 5%, 18% or 40%, a special rate, or 12% or 28% for bills from before 22 Sep 2025.",
      "Read the price excluding GST and the GST amount.",
    ],
    sections: [
      {
        h: "The formula, and the common mistake",
        body: [
          { code: "Price excluding GST = Inclusive amount ÷ (1 + rate ÷ 100)\nGST included        = Inclusive amount − Price excluding GST\n\n₹1,180 at 18%:  1,180 ÷ 1.18 = ₹1,000.00   GST = ₹180.00" },
          "The mistake is subtracting the rate from the total: 18% of ₹1,180 is ₹212.40, which would give ₹967.60. That's wrong, because the 18% was charged on the base price, not on the total. Always divide by 1 + rate.",
          {
            table: {
              columns: ["Inclusive amount", "Rate", "Excl. GST", "GST"],
              rows: [
                ["₹1,050", "5%", "₹1,000.00", "₹50.00"],
                ["₹1,180", "18%", "₹1,000.00", "₹180.00"],
                ["₹1,400", "40%", "₹1,000.00", "₹400.00"],
                ["₹1,030", "3% (gold)", "₹1,000.00", "₹30.00"],
              ],
              caption: "Real outputs from the calculator.",
            },
          },
          "Quick shortcuts: at 18%, GST is 18/118 of the inclusive price, about 15.25%. At 5% it's 5/105, about 4.76%.",
        ],
      },
      {
        h: "CGST, SGST and IGST",
        body: [
          "For a sale within one state, the GST is split equally into CGST (central) and SGST (state): ₹180 at 18% becomes ₹90 CGST + ₹90 SGST, each at 9%. For a sale between states, the whole amount is IGST. The total is the same either way; only how it appears on the invoice changes. To add GST to a price instead, use the GST Calculator.",
        ],
      },
      {
        h: "Reverse GST in Canada, Australia and New Zealand",
        body: [
          "The formula is the same everywhere: divide by 1 + rate. This calculator's rate list is built for India, so use these by hand:",
          {
            table: {
              columns: ["Country", "Rate", "Divide inclusive price by", "Shortcut"],
              rows: [
                ["Australia", "10% GST", "1.10", "GST = price ÷ 11"],
                ["New Zealand", "15% GST", "1.15", "GST = price × 3 ÷ 23"],
                ["Canada: Alberta, territories", "5% GST", "1.05", "GST = price ÷ 21"],
                ["Canada: Ontario", "13% HST", "1.13", ""],
                ["Canada: Nova Scotia", "14% HST", "1.14", "Lowered from 15% in April 2025"],
                ["Canada: other Atlantic provinces", "15% HST", "1.15", ""],
                ["Canada: BC, Manitoba, Saskatchewan", "5% GST + PST", "1.05 + the PST rate", "PST is separate; check the province's rate"],
              ],
            },
          },
          "Example (Australia): $110 including GST ÷ 1.10 = $100, so $10 is GST. For VAT countries, use the VAT Calculator. For US sales tax, use the Sales Tax Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How do I calculate reverse GST?", a: "Divide the GST-inclusive amount by (1 + rate/100) to get the price before GST, then subtract that from the inclusive amount to get the GST. ₹1,180 at 18% → 1,180 ÷ 1.18 = ₹1,000, so the GST is ₹180." },
      { q: "How do I remove 18% GST from a total?", a: "Divide by 1.18, not by subtracting 18%. ₹2,360 ÷ 1.18 = ₹2,000 base price, and ₹360 GST. Equivalently, the GST is 18/118 of the total." },
      { q: "What are the GST rates in India now?", a: "Since 22 September 2025 the main slabs are 5% and 18%, with 40% for luxury and sin goods. Special rates include 3% on gold and jewellery and 0.25% on rough diamonds, and some essentials are exempt (0%). The 12% and 28% slabs were removed for most goods." },
      { q: "How do I reverse calculate GST in Australia?", a: "Divide the GST-inclusive price by 11 to get the GST: $110 ÷ 11 = $10. The price before GST is the total ÷ 1.1, which is $100." },
      { q: "How do I reverse calculate GST in Canada?", a: "Divide the total by 1 plus the combined rate: 1.05 for 5% GST (Alberta), 1.13 for Ontario HST, 1.15 for most Atlantic provinces. In provinces with a separate PST, add the GST and PST rates together first." },
      { q: "Is GST calculated on the price including or excluding GST?", a: "On the price excluding GST. That's why removing GST means dividing by (1 + rate), not subtracting the rate from the total." },
    ],
  },

  "constant-case-converter": {
    title: "CONSTANT_CASE Converter (SCREAMING_SNAKE)",
    description: "Convert phrases, camelCase or kebab-case names into CONSTANT_CASE (SCREAMING_SNAKE_CASE) for constants and environment variables, line by line. Live.",
    intro: [
      "CONSTANT_CASE, also called SCREAMING_SNAKE_CASE, writes words in capitals joined by underscores: MAX_RETRY_COUNT, API_BASE_URL. It's the convention for constants in JavaScript, Python, Java, C and many other languages, for environment variables (DATABASE_URL), and for enum values and config keys.",
      "Paste one phrase or identifier per line and each one becomes CONSTANT_CASE as you type. Spaces, hyphens, underscores and changes from lower to upper case all mark word boundaries, so apiBaseUrl, api-base-url and “API base URL” all become API_BASE_URL.",
    ],
    steps: [
      "Paste the names or phrases, one per line.",
      "Each line is converted as you type.",
      "Copy the results into your code or .env file.",
    ],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          {
            table: {
              columns: ["Input", "CONSTANT_CASE"],
              rows: [
                ["max retry count", "MAX_RETRY_COUNT"],
                ["apiBaseUrl", "API_BASE_URL"],
                ["user-id", "USER_ID"],
                ["HTTPTimeout ms", "HTTP_TIMEOUT_MS"],
                ["Stripe Secret Key 2", "STRIPE_SECRET_KEY_2"],
              ],
            },
          },
          "Runs of capitals such as HTTP are kept together as one word, so HTTPTimeout becomes HTTP_TIMEOUT, not H_T_T_P_TIMEOUT.",
        ],
      },
      {
        h: "Where CONSTANT_CASE is used",
        body: [
          {
            list: [
              "**Environment variables:** DATABASE_URL, NODE_ENV, AWS_SECRET_ACCESS_KEY. Shells and .env files expect letters, digits and underscores, and must not start with a digit.",
              "**Constants:** const MAX_UPLOAD_MB = 50; in JavaScript or TypeScript, MAX_UPLOAD_MB = 50 in Python (by PEP 8 convention), static final int MAX_UPLOAD_MB in Java.",
              "**Enum members:** Status.IN_PROGRESS in Java and TypeScript, or Python enums.",
              "**Redux action types and event names:** USER_LOGGED_IN.",
              "**C and C++ macros:** #define BUFFER_SIZE 1024.",
            ],
          },
          "For ordinary variable names, use the camelCase Converter. For Python functions and database columns, use the snake_case Converter, the same idea in lowercase. For CSS and URLs, use the kebab-case Converter.",
        ],
      },
      {
        h: "Converting in code",
        body: [
          { code: "// JavaScript\nconst constantCase = s => s\n  .replace(/([a-z0-9])([A-Z])/g, \"$1_$2\")\n  .replace(/([A-Z]+)([A-Z][a-z])/g, \"$1_$2\")\n  .replace(/[\\s-]+/g, \"_\")\n  .toUpperCase();\n\n# Python\nimport re\ndef constant_case(s):\n    s = re.sub(r\"([a-z0-9])([A-Z])\", r\"\\1_\\2\", s)\n    return re.sub(r\"[\\s\\-]+\", \"_\", s).upper()" },
          "Libraries such as change-case (JavaScript) or inflection (Python) handle more edge cases, such as accents and numbers between words.",
        ],
      },
    ],
    faq: [
      { q: "What is CONSTANT_CASE?", a: "A naming style with all capital letters and underscores between words, such as MAX_RETRY_COUNT. It's used for constants, environment variables and enum values. It's also called SCREAMING_SNAKE_CASE or UPPER_SNAKE_CASE." },
      { q: "How do I convert camelCase to CONSTANT_CASE?", a: "Paste the camelCase names here, one per line. An underscore is inserted before each capital that starts a new word, and everything is uppercased: apiBaseUrl → API_BASE_URL, maxRetryCount → MAX_RETRY_COUNT." },
      { q: "Why are environment variables in CONSTANT_CASE?", a: "Unix convention: shells treat names as case-sensitive, and uppercase names separate system and app settings from ordinary shell variables, which are usually lowercase. Only letters, digits and underscores are allowed, so underscores separate the words." },
      { q: "Is SCREAMING_SNAKE_CASE the same as CONSTANT_CASE?", a: "Yes. Both names describe uppercase words joined by underscores. “Screaming” refers to the all-caps snake_case." },
      { q: "Should constants always be uppercase?", a: "It's a convention, not a rule. Java, C and Python style guides use it for true constants. In modern JavaScript, many teams keep CONSTANT_CASE only for fixed, module-level configuration values, and use camelCase for ordinary const variables." },
      { q: "Can I convert many names at once?", a: "Yes. Paste one name per line. Each line is converted separately, in the same order, so you can paste the result straight back into your code or .env file." },
    ],
  },

  "hashtag-extractor": {
    title: "Hashtag Extractor: List Every #Hashtag",
    description: "Extract every #hashtag from a caption, post, description or comments. Duplicates are removed ignoring case, and non-Latin scripts work. Copy as a list.",
    intro: [
      "Hashtags are scattered through captions, YouTube descriptions, tweets, comments and exported posts. To reuse a competitor's tag set, audit your own captions, build a hashtag bank, or count how many tags a post uses, you need them as a clean list.",
      "Paste any text and get every hashtag on its own line, in the order they first appear. Repeats are removed, even when the capitals differ (#Summer2026 and #summer2026 count as one). Letters in any script work: #café_culture and #日本 are found too. A counter shows how many unique hashtags there are.",
    ],
    steps: [
      "Paste the caption, description, post or comments.",
      "Every hashtag appears on its own line, without repeats.",
      "Check the count, and copy the list.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "Loving #Summer2026 vibes! #summer2026 #BeachLife #café_culture email me at a#b.com\nor see https://x.com/#anchor #1 #日本" },
          "Result: #Summer2026, #BeachLife, #café_culture, #anchor, #1, #日本 (6 hashtags).",
          {
            list: [
              "#summer2026 was dropped as a repeat of #Summer2026. The first spelling is kept.",
              "a#b.com was ignored, because a hashtag must start after a space or punctuation, not in the middle of a word.",
              "#anchor came from the link's #fragment and #1 from the text. Both look like hashtags, so remove them if they aren't real tags.",
            ],
          },
        ],
      },
      {
        h: "Getting hashtags from YouTube, Instagram and TikTok",
        body: [
          {
            table: {
              columns: ["Platform", "Where the hashtags are", "How to get the text"],
              rows: [
                ["YouTube videos and Shorts", "Description, and the up-to-3 tags shown above the title", "Expand the description (…more), select all and copy, then paste it here"],
                ["Instagram", "Caption, and often the first comment", "Copy the caption in the app (long-press) or on the web. Copy the first comment the same way"],
                ["TikTok", "Caption", "On the web, select the caption text. In the app, use Share → Copy link and open it in a browser"],
                ["X / Facebook / LinkedIn", "Post text", "Select and copy the post"],
              ],
            },
          },
          "YouTube's hidden tags, the keywords set in YouTube Studio, aren't in the description, so no text extractor can see them. Only browser extensions that read the page data can. Hashtags in the description are fully visible and are what this tool reads.",
        ],
      },
      {
        h: "How many hashtags to use",
        body: [
          {
            list: [
              "**Instagram:** the long-standing limit was 30, but Instagram recommends 3–5 relevant ones and has been moving to cap posts at 5. Big generic tags like #love bring little reach.",
              "**YouTube:** up to 15 in the description (more and YouTube ignores them all). The first 3 appear above the title.",
              "**TikTok:** 3–5 specific tags alongside the caption work well.",
              "**X / LinkedIn:** 1–3. More looks spammy and reduces engagement.",
            ],
          },
          "Relevance beats volume on every platform. Extract a competitor's tags, then keep only the ones that really describe your post. To pull out @usernames instead, use the Mention Extractor. For links, use the URL Extractor.",
        ],
      },
    ],
    faq: [
      { q: "How do I extract hashtags from text?", a: "Paste the text into this tool. Every #hashtag is listed on its own line, in the order it first appears, with duplicates removed regardless of capital letters. Copy the list or check the count." },
      { q: "How do I get the hashtags from a YouTube video?", a: "Open the video, expand the description, copy all of it and paste it here. Every hashtag is listed. YouTube Studio tags (hidden keywords) aren't part of the description, so they can't be extracted from the text." },
      { q: "How do I copy hashtags from an Instagram post?", a: "Copy the caption, and the first comment if the creator put tags there, then paste it here to get a clean list. On a phone, long-press the caption text to select it, or open the post on the web." },
      { q: "Does it work with hashtags in other languages?", a: "Yes. Letters from any script, plus digits and underscores, count as part of a hashtag, so #café_culture, #日本 and #сочи are all found." },
      { q: "Why are some non-hashtags included?", a: "Anything that looks like #word after a space or punctuation is treated as a hashtag, including a link's #anchor or #1 used as a number. Delete those from the list. A # in the middle of a word, like a#b, is ignored." },
      { q: "How many hashtags should I use on Instagram?", a: "3–5 relevant hashtags. That is what Instagram recommends, and it has been moving to cap posts at 5 (the old limit was 30). A few specific tags that match your content perform better than many broad ones." },
    ],
  },
};
