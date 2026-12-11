import type { Guide } from "./types";

/** Batch 64 (table, flattener, Fibonacci and storage figures are real outputs). */
export const TOP_GUIDES_64: Record<string, Guide> = {
  "table-to-json": {
    title: "Table to JSON Converter (CSV, Markdown, HTML)",
    description: "Convert a CSV, Markdown or HTML table into a JSON array of objects. The header row becomes the keys, and numbers, true/false and null are typed. Private.",
    intro: [
      "Tables are everywhere: a spreadsheet export, a Markdown table in a README, an HTML table on a web page. Your code, API mock or config wants JSON. Converting by hand means typing every key and quote and hoping you don't miss a comma.",
      "Paste any of the three table formats and get a JSON array with one object per row. The first row becomes the keys. Values that look like numbers, true/false or null are typed, and everything else stays a string. The format is detected automatically: a <table> tag means HTML, pipes mean Markdown, and anything else is read as CSV.",
    ],
    steps: [
      "Paste the table: CSV or TSV from Excel or Sheets, a Markdown table, or HTML containing a <table>.",
      "Click convert. The format is detected automatically.",
      "Check the keys, which come from the header row, and the value types.",
      "Copy the JSON or download it as a .json file.",
    ],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          "A Markdown table:",
          { code: "| name | age | active |\n|---|---|---|\n| Ana | 34 | true |\n| Ben | 007 | false |" },
          { code: "[\n  { \"name\": \"Ana\", \"age\": 34, \"active\": true },\n  { \"name\": \"Ben\", \"age\": \"007\", \"active\": false }\n]" },
          "34 became a number and true/false became booleans. “007” stayed a string, because turning it into the number 7 would lose its leading zeros. That matters for ZIP codes, phone numbers and IDs.",
          "A CSV with an empty cell and the word null:",
          { code: "sku,price,notes\nA-1,19.99,\nB-2,5,null\n\n→ [ { \"sku\": \"A-1\", \"price\": 19.99, \"notes\": \"\" },\n    { \"sku\": \"B-2\", \"price\": 5, \"notes\": null } ]" },
        ],
      },
      {
        h: "Type rules",
        body: [
          {
            table: {
              columns: ["Cell", "JSON value"],
              rows: [
                ["42, -3.5, 1e6", "Number"],
                ["007, 0123 (leading zero)", "String, so the zeros are kept"],
                ["Numbers of 16 or more characters", "String, so no precision is lost"],
                ["true / false (any case)", "Boolean"],
                ["null (any case)", "null"],
                ["Empty cell", "\"\" (empty string)"],
                ["Anything else", "String, as written"],
              ],
            },
          },
          "For HTML, every <tr> becomes a row and both <th> and <td> cells are read. Inner tags are dropped, keeping just the text, and runs of whitespace are collapsed. Only the first table in the HTML is used. For Markdown, the --- separator line is skipped, and escaped pipes (\\|) inside cells are kept as |.",
        ],
      },
      {
        h: "Getting tables from other places",
        body: [
          {
            list: [
              "**Excel or Google Sheets:** select the cells and copy. The clipboard holds tab-separated text, which pastes straight in. For whole workbooks, Excel to JSON reads .xlsx files directly.",
              "**A web page:** right-click the table → Inspect, copy the <table> element's outer HTML and paste it. HTML Table to CSV does the same job if you'd rather have CSV.",
              "**A PDF:** copy the table text into a spreadsheet first, or extract it with a PDF tool, then paste it here as CSV.",
              "**SQL Server:** you don't need a converter, because SQL Server can produce JSON itself: SELECT * FROM table FOR JSON AUTO. PostgreSQL has json_agg(row_to_json(t)), and MySQL has JSON_ARRAYAGG(JSON_OBJECT(…)).",
            ],
          },
          "To view JSON as a table again, use the JSON Table Viewer. To turn dotted keys like address.city into nested objects, run the result through the JSON Unflattener. For CSV-only conversion with more options, such as choosing the delimiter or turning type detection off, use CSV to JSON.",
        ],
      },
      {
        h: "In code",
        body: [
          { code: "// JavaScript: an HTML table on the current page\nconst [head, ...rows] = [...document.querySelector(\"table\").rows]\n  .map(r => [...r.cells].map(c => c.innerText.trim()));\nconst json = rows.map(r => Object.fromEntries(head.map((h, i) => [h, r[i]])));\n\n# Python (pandas)\nimport pandas as pd\npd.read_html(\"page.html\")[0].to_json(orient=\"records\")" },
        ],
      },
    ],
    faq: [
      { q: "How do I convert a table to JSON?", a: "Paste the table (CSV, Markdown or HTML) into this tool. The header row becomes the keys, and each other row becomes an object in a JSON array. Numbers, booleans and null are typed automatically." },
      { q: "How do I convert an Excel table to JSON?", a: "Select the cells in Excel, copy, and paste them here: Excel copies as tab-separated text, which the tool reads as a table. To convert a whole .xlsx file, sheet by sheet, use Excel to JSON." },
      { q: "How do I convert an HTML table to JSON?", a: "Paste HTML that contains the <table>. The tool reads every row's <th> and <td> cells, uses the first row as keys, and outputs a JSON array. Inner tags are removed and only the text is kept." },
      { q: "Why is my number a string in the JSON?", a: "It has a leading zero, like 007 or 01234, or it's 16 or more characters long. Converting those to numbers would drop the zeros or lose precision, so they're kept as strings. Change them in the JSON if you really want numbers." },
      { q: "How do I convert a SQL Server table to JSON?", a: "Use SQL Server's built-in JSON support: SELECT * FROM MyTable FOR JSON AUTO, or FOR JSON PATH for more control. If you already have the result grid, copy it with headers and paste it here." },
      { q: "Can it convert a Markdown table to JSON?", a: "Yes. Paste the Markdown table, with the header row, the --- separator row and the data rows. The separator is skipped, and each data row becomes an object keyed by the header." },
    ],
  },

  "json-array-flattener": {
    title: "JSON Flattener: Nested JSON to Dot Notation",
    description: "Flatten nested JSON into single-level dot-notation keys like user.address.city. Works on objects and arrays of objects, with a custom separator. Private.",
    intro: [
      "Nested JSON is great for APIs and awkward everywhere else. Spreadsheets, CSV exports, SQL tables, search indexes, analytics tools and environment variables all want flat key-value pairs. Flattening turns {\"user\": {\"address\": {\"city\": \"Lisbon\"}}} into {\"user.address.city\": \"Lisbon\"}: one level, every value with its full path as its key.",
      "Paste JSON and get it flattened with dot notation, or any separator you choose, such as _ or /. If you paste an array of objects, each object is flattened separately, so the result is ready to become CSV rows.",
    ],
    steps: [
      "Paste the JSON: one object, or an array of objects.",
      "Optionally change the separator from “.” to “_”, “/”, “__” or anything else.",
      "Copy the flattened JSON or download it.",
      "To go back, use the JSON Unflattener with the same separator.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "{\n  \"user\": { \"name\": \"Ana\", \"address\": { \"city\": \"Lisbon\", \"zip\": \"1000\" } },\n  \"tags\": [\"a\", \"b\"],\n  \"orders\": [ { \"id\": 1, \"total\": 9.5 }, { \"id\": 2, \"total\": 20 } ],\n  \"meta\": {}\n}" },
          "flattens to:",
          { code: "{\n  \"user.name\": \"Ana\",\n  \"user.address.city\": \"Lisbon\",\n  \"user.address.zip\": \"1000\",\n  \"tags\": \"a; b\",\n  \"orders.0.id\": 1,\n  \"orders.0.total\": 9.5,\n  \"orders.1.id\": 2,\n  \"orders.1.total\": 20,\n  \"meta\": \"\"\n}" },
        ],
      },
      {
        h: "How each kind of value is handled",
        body: [
          {
            table: {
              columns: ["Value", "Flattened as"],
              rows: [
                ["Nested object", "Keys joined with the separator: user.address.city"],
                ["Array containing objects", "One key per item, using its index: orders.0.id, orders.1.id"],
                ["Array of plain values", "Joined into one string with “; ”: \"a; b\""],
                ["Empty object {}", "The key with an empty string"],
                ["Numbers, booleans, null", "Kept as they are"],
                ["Top-level array of objects", "Each object flattened separately, giving an array of flat records"],
              ],
            },
          },
          "Joining plain arrays into one string keeps the output to one column per field, which suits spreadsheets and CSV. The catch is that the JSON Unflattener can't turn \"a; b\" back into an array. If you need a perfect round trip, keep plain arrays out of the data you flatten, or split them afterwards.",
        ],
      },
      {
        h: "When to flatten",
        body: [
          {
            list: [
              "**JSON to CSV or Excel:** each flattened key becomes a column. JSON to CSV and JSON to Excel flatten nested data automatically, but flattening here first lets you see and tweak the columns.",
              "**Translation files (i18n):** many translation platforms want flat keys, such as home.hero.title.",
              "**Environment variables and config:** with a “__” separator, server.port becomes server__port, the convention .NET and some other frameworks use.",
              "**Comparing JSON:** two flattened objects line up path by path, so differences are easy to spot. JSON Diff does this for you.",
              "**Search and analytics indexes** that only accept one level of fields.",
            ],
          },
        ],
      },
      {
        h: "Flattening in Python, Spark, Snowflake and Excel",
        body: [
          { code: "# Python (pandas)\nimport pandas as pd\npd.json_normalize(data, sep=\".\")\n\n# PySpark: select nested fields with dots, explode arrays\ndf.select(\"user.name\", \"user.address.city\")\nfrom pyspark.sql.functions import explode\ndf.withColumn(\"order\", explode(\"orders\"))\n\n-- Snowflake\nSELECT f.path, f.value FROM t, LATERAL FLATTEN(input => t.json, RECURSIVE => TRUE) f;" },
          "In Excel, Power Query does it: Data → Get Data → From File → From JSON, then use the expand arrows on Record and List columns. For a one-off file, flattening here and pasting the result as CSV is often faster. To see every path in a document without changing it, use the JSON Path Lister.",
        ],
      },
    ],
    faq: [
      { q: "How do I flatten nested JSON?", a: "Paste it into this tool. Each nested value gets a single key made of its full path, such as user.address.city, so the result is a one-level object. For an array of objects, each object is flattened separately." },
      { q: "How do I flatten JSON in Python?", a: "Use pandas.json_normalize(data, sep=\".\"), which flattens nested objects into columns, or write a short recursive function. For a quick one-off, paste the JSON here and copy the result." },
      { q: "How are arrays flattened?", a: "Arrays that contain objects are flattened by index: orders.0.id, orders.1.id. Arrays of plain values, like [\"a\", \"b\"], are joined into one string, \"a; b\", so they fit in a single column." },
      { q: "Can I use a different separator than a dot?", a: "Yes. Set the separator to _, /, __ or any other text. With an underscore, {\"a\": {\"b\": 1}} becomes {\"a_b\": 1}. Use a separator that doesn't appear in your keys, so the result can be unflattened cleanly." },
      { q: "How do I unflatten JSON back to nested?", a: "Use the JSON Unflattener with the same separator. It splits each key on the separator and rebuilds the nesting. Plain arrays that were joined with “; ” come back as strings." },
      { q: "How do I flatten JSON in Snowflake or PySpark?", a: "In Snowflake, use LATERAL FLATTEN(input => col, RECURSIVE => TRUE) to get a row per path. In PySpark, select nested fields with dot paths (\"user.address.city\") and use explode() for arrays." },
    ],
  },

  "data-storage-converter": {
    title: "Data Storage Converter: KB, MB, GB, TB, GiB",
    description: "Convert bytes, KB, MB, GB and TB, binary KiB, MiB, GiB and TiB, and bits. See why a 1 TB drive shows as 931 GB, with a full conversion table.",
    intro: [
      "Storage units are confusing for a real reason: there are two systems. Drive makers and networks count in powers of 1,000 (1 GB = 1,000,000,000 bytes). Windows and many programs count in powers of 1,024 (1 GiB = 1,073,741,824 bytes), but often still label it “GB”. That's why a new “1 TB” drive shows up as 931 GB.",
      "Enter a value and pick the units. You get the conversion plus the same amount in every other unit: decimal (kB, MB, GB, TB, PB), binary (KiB, MiB, GiB, TiB), and bits (bit, kbit, Mbit, Gbit) for network speeds.",
    ],
    steps: [
      "Enter the amount, for example 1.",
      "Choose From and To, for example TB → GiB.",
      "Read the result, and the table below it with the value in every other unit.",
    ],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          {
            table: {
              columns: ["Convert", "Result", "Why it matters"],
              rows: [
                ["1 TB → GiB", "931.32 GiB", "What Windows shows for a “1 TB” drive"],
                ["500 GB → GiB", "465.66 GiB", "A “500 GB” SSD in Windows"],
                ["1 GiB → MB", "1,073.74 MB", "A binary gigabyte in decimal megabytes"],
                ["1 GB → MB", "1,000 MB", "Decimal stays round"],
                ["100 Mbit → MB", "12.5 MB", "A 100 Mbps connection moves at most 12.5 MB per second"],
              ],
            },
          },
        ],
      },
      {
        h: "Decimal vs binary units",
        body: [
          {
            table: {
              columns: ["Decimal (SI)", "Bytes", "Binary (IEC)", "Bytes", "Difference"],
              rows: [
                ["1 kB", "1,000", "1 KiB", "1,024", "2.4%"],
                ["1 MB", "1,000,000", "1 MiB", "1,048,576", "4.9%"],
                ["1 GB", "1,000,000,000", "1 GiB", "1,073,741,824", "7.4%"],
                ["1 TB", "1,000,000,000,000", "1 TiB", "1,099,511,627,776", "10.0%"],
              ],
            },
          },
          "The gap grows with each step, so it's barely noticeable for kilobytes and about 10% for terabytes. Who uses which:",
          {
            list: [
              "**Decimal (GB):** drive and USB stick makers, network speeds, macOS since 10.6, iOS, Android, and most cloud storage pricing.",
              "**Binary (GiB, often labelled GB):** Windows File Explorer, RAM sizes (16 GB of RAM is really 16 GiB), Linux tools such as df -h, and many cloud VM memory specs.",
            ],
          },
          "Nobody is cheating you: a “1 TB” drive does hold 1,000,000,000,000 bytes. Windows shows the same bytes in binary units and still calls them “GB”.",
        ],
      },
      {
        h: "Bits vs bytes",
        body: [
          "A byte is 8 bits. Storage is measured in bytes (capital B), and network speed in bits per second (lowercase b). Divide a connection speed by 8 to get the most it can download per second: 100 Mbps → 12.5 MB/s, 1 Gbps → 125 MB/s. Real downloads are a little slower because of protocol overhead. To estimate how long a file takes to download, use the Download Time Calculator. For how much traffic a website uses, use the Website Bandwidth Calculator.",
        ],
      },
      {
        h: "Handy reference",
        body: [
          {
            list: [
              "A photo from a phone: about 2–5 MB (HEIC) or 3–8 MB (JPEG).",
              "A minute of 1080p video: about 100–200 MB. In 4K: about 350–500 MB.",
              "An MP3 song: about 1 MB per minute at 128 kbps.",
              "1 TB holds roughly 250,000 phone photos or 80–150 hours of 1080p video.",
              "A typical web page: 1–3 MB.",
            ],
          },
          "To see how much a compression step saved, use the Compression Ratio Calculator.",
        ],
      },
    ],
    faq: [
      { q: "Why does my 1 TB hard drive only show 931 GB?", a: "The drive holds 1,000,000,000,000 bytes, which is 1 TB in decimal units. Windows divides by 1,024³ instead of 1,000³ and shows 931.32 binary gigabytes (GiB), but labels them GB. No space is missing; the same bytes are counted in a different unit. Formatting overhead takes a little more." },
      { q: "How many MB are in a GB?", a: "1,000 MB in decimal units, which drive makers, networks and macOS use. In binary units, 1 GiB = 1,024 MiB, which Windows and RAM sizes use. The converter shows both." },
      { q: "What is the difference between GB and GiB?", a: "GB (gigabyte) is 1,000,000,000 bytes. GiB (gibibyte) is 1,073,741,824 bytes (1,024³), about 7.4% more. The IEC introduced the “i” names in 1998 to end the confusion, but many programs still show binary values labelled GB." },
      { q: "How many GB is a TB?", a: "1,000 GB in decimal units, or 1,024 GiB per TiB in binary. A 1 TB drive shows as about 931 GiB in Windows." },
      { q: "How do I convert Mbps to MB/s?", a: "Divide by 8, since there are 8 bits in a byte. 100 Mbps = 12.5 MB/s, 500 Mbps = 62.5 MB/s, and 1 Gbps = 125 MB/s. Choose Mbit → MB in the converter to check." },
      { q: "Is 1 KB 1,000 or 1,024 bytes?", a: "Officially 1 kB = 1,000 bytes and 1 KiB = 1,024 bytes. In everyday use, especially older software and Windows, “KB” often means 1,024. When precision matters, write KiB for the binary unit." },
    ],
  },

  "fibonacci-generator": {
    title: "Fibonacci Sequence Generator (Exact, Huge)",
    description: "List Fibonacci numbers exactly, up to 5,000 terms, with no rounding even when they are hundreds of digits long. Plus the formula, the golden ratio and code.",
    intro: [
      "The Fibonacci sequence starts 0, 1, and each number after that is the sum of the two before it: 0, 1, 1, 2, 3, 5, 8, 13, 21… It turns up in maths classes, coding interviews, nature (sunflower seed spirals, pinecones), art and design (the golden ratio), and agile planning, where teams estimate in Fibonacci points.",
      "Enter how many terms you want, up to 5,000, and get the sequence as a comma-separated list. It uses exact whole-number arithmetic, so even the 5,000th term, a number over 1,000 digits long, is correct to the last digit. Spreadsheets start rounding after about 75 terms, and JavaScript numbers after about 79.",
    ],
    steps: [
      "Enter How many terms. The default is 20.",
      "Read the list, which starts with 0 and 1.",
      "The stats show the last term. Very long numbers are cut short in the stats but complete in the list.",
      "Copy the list into your code, spreadsheet or homework.",
    ],
    sections: [
      {
        h: "The first 20 terms (real output)",
        body: [
          { code: "0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610, 987, 1597, 2584, 4181" },
          "The list starts at F(0) = 0, so the tool's term n is F(n − 1). Term 20 is 4181 = F(19), and term 100 is 218,922,995,834,555,169,026 = F(99). Some textbooks start at 1, 1 instead. Their F(n) is the same as here; only the 0 at the start is missing.",
        ],
      },
      {
        h: "How the sequence is calculated",
        body: [
          { code: "F(0) = 0\nF(1) = 1\nF(n) = F(n − 1) + F(n − 2)     for n ≥ 2\n\nExample: F(7) = F(6) + F(5) = 8 + 5 = 13" },
          "There's also a closed-form formula, Binet's formula, which uses the golden ratio φ = (1 + √5) / 2 ≈ 1.6180339887:",
          { code: "F(n) = (φⁿ − (1 − φ)ⁿ) / √5     ≈ round(φⁿ / √5)" },
          "It's elegant, but with ordinary floating-point numbers it goes wrong from about F(71), once the numbers outgrow the precision available. That's why this tool adds exact whole numbers instead.",
        ],
      },
      {
        h: "Fibonacci and the golden ratio",
        body: [
          "Divide any Fibonacci number by the one before it and you get closer and closer to φ ≈ 1.618: 8/5 = 1.6, 13/8 = 1.625, 21/13 ≈ 1.6154, 89/55 ≈ 1.61818. Draw squares with Fibonacci side lengths and connect their corners with quarter circles, and you get the Fibonacci spiral, an approximation of the golden spiral used in design and photography composition.",
          {
            list: [
              "**Nature:** sunflowers often have 34 and 55, or 55 and 89, seed spirals going each way. Pinecones and pineapples show 5, 8 and 13. Many flowers have 3, 5 or 8 petals.",
              "**Agile estimation:** story points of 1, 2, 3, 5, 8, 13, 21. The growing gaps reflect growing uncertainty.",
              "**Trading:** Fibonacci retracement levels (23.6%, 38.2%, 61.8%) come from ratios between terms.",
              "**Unit conversion trick:** consecutive Fibonacci numbers approximate miles to kilometres, because φ ≈ 1.609 is close to the km in a mile: 5 mi ≈ 8 km, 8 mi ≈ 13 km.",
            ],
          },
        ],
      },
      {
        h: "Fibonacci in code",
        body: [
          { code: "# Python: iterative, exact (Python ints have no size limit)\ndef fib(n):\n    a, b = 0, 1\n    out = []\n    for _ in range(n):\n        out.append(a)\n        a, b = b, a + b\n    return out\n\n// JavaScript: use BigInt past F(78) (Number loses precision)\nfunction fib(n) {\n  const out = [0n, 1n];\n  while (out.length < n) out.push(out.at(-1) + out.at(-2));\n  return out.slice(0, n);\n}\n\n// Java: long overflows after F(92); use BigInteger for more" },
          "Avoid the naive recursive version, fib(n) = fib(n-1) + fib(n-2) with no caching. It recomputes the same values exponentially many times, so fib(50) can take minutes. The loop above takes microseconds. For prime numbers instead, use the Prime Number Generator, or the Prime Number Checker to test a single number.",
        ],
      },
    ],
    faq: [
      { q: "What is the Fibonacci sequence?", a: "A sequence where each number is the sum of the two before it, starting from 0 and 1: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89… It's named after Leonardo of Pisa (Fibonacci), who described it in 1202, although Indian mathematicians knew it centuries earlier." },
      { q: "How do you calculate the Fibonacci sequence?", a: "Start with 0 and 1, then add the last two numbers to get the next one: 0+1=1, 1+1=2, 1+2=3, 2+3=5, and so on. For the nth term directly, Binet's formula F(n) ≈ φⁿ/√5, rounded, works for small n." },
      { q: "What are the first 10 Fibonacci numbers?", a: "0, 1, 1, 2, 3, 5, 8, 13, 21, 34. If your course starts at 1, they are 1, 1, 2, 3, 5, 8, 13, 21, 34, 55." },
      { q: "How do I write a Fibonacci program in Python?", a: "Use a loop with two variables: a, b = 0, 1; then repeat a, b = b, a + b and collect a each time. Python's integers have no size limit, so it stays exact for huge terms. Avoid naive recursion, which gets very slow past about 30 terms." },
      { q: "What is the 100th Fibonacci number?", a: "With the usual numbering F(0) = 0, F(100) = 354,224,848,179,261,915,075. This tool lists from F(0), so the 100th item in its list is F(99) = 218,922,995,834,555,169,026. Generate 101 terms to see F(100)." },
      { q: "How is Fibonacci related to the golden ratio?", a: "The ratio of consecutive Fibonacci numbers gets closer to the golden ratio φ ≈ 1.618034 the further you go: 13/8 = 1.625, 55/34 ≈ 1.6176, 144/89 ≈ 1.61798. The limit is exactly φ." },
      { q: "How do you pronounce Fibonacci?", a: "fib-oh-NAH-chee, with the stress on the third syllable and the double c said like “ch” in “cheese”." },
    ],
  },

  "open-graph-meta-generator": {
    title: "Open Graph Tag Generator (og: Meta Tags)",
    description: "Generate Open Graph meta tags (og:title, og:description, og:image, og:url) so links show rich previews on Facebook, LinkedIn, WhatsApp, Slack and Discord.",
    intro: [
      "When someone shares your link on Facebook, LinkedIn, WhatsApp, Slack, Discord or iMessage, the app looks for Open Graph tags in your page's <head> to build the preview card: the title, the description and, most importantly, the image. Without them, you get a bare URL or whatever text and image the app happens to pick.",
      "Fill in the title, description, page URL and image URL, choose the type (website, article or product), and copy ready-to-paste og: tags. Special characters are escaped, so quotes and ampersands can't break your HTML. You also see the title and description lengths, with warnings if they're too long or too short.",
    ],
    steps: [
      "Enter the title as you want it to appear on the card, which can differ from the page's <title>.",
      "Write a description of 1–2 sentences, about 120–160 characters.",
      "Enter the page's full URL, and an absolute image URL (https://…) for a 1200 × 630 image.",
      "Pick the type and an optional site name, then copy the tags into your page's <head>.",
    ],
    sections: [
      {
        h: "What you get",
        body: [
          { code: "<meta property=\"og:type\" content=\"website\">\n<meta property=\"og:title\" content=\"My page\">\n<meta property=\"og:description\" content=\"…\">\n<meta property=\"og:url\" content=\"https://example.com/page\">\n<meta property=\"og:image\" content=\"https://example.com/share.jpg\">\n<meta property=\"og:image:width\" content=\"1200\">\n<meta property=\"og:image:height\" content=\"630\">\n<meta property=\"og:site_name\" content=\"Example\">" },
          {
            table: {
              columns: ["Tag", "What it does"],
              rows: [
                ["og:title", "The bold headline on the card. Keep it under about 60 characters, or it gets cut off"],
                ["og:description", "One or two lines under the title. Some apps hide it on mobile"],
                ["og:image", "The preview image. Must be an absolute URL that crawlers can reach without logging in"],
                ["og:image:width / height", "Tell apps the size up front, so the image shows on the first share instead of after a delay"],
                ["og:url", "The canonical address. Shares of URL variants, such as ?utm=…, are combined under it"],
                ["og:type", "website for most pages, article for blog posts and news, product for shop items"],
                ["og:site_name", "Your brand name, shown above or below the title on some platforms"],
              ],
            },
          },
        ],
      },
      {
        h: "The share image: get it right",
        body: [
          {
            list: [
              "**Size:** 1200 × 630 px (1.91:1). That works on Facebook, LinkedIn, WhatsApp, Slack and Discord, and as an X large card. Use the Open Graph Image Resizer to make one from any picture.",
              "**Format and weight:** JPG or PNG, under about 1 MB. WhatsApp may skip images that are too large; under 300 KB is safest.",
              "**Safe area:** keep text and logos away from the edges, because some apps crop to a square or 2:1.",
              "**Absolute HTTPS URL:** https://example.com/og.jpg works; /og.jpg doesn't.",
              "**Public:** the image must not need a login or cookie, and robots.txt must not block it.",
            ],
          },
        ],
      },
      {
        h: "How to add Open Graph tags to your site",
        body: [
          {
            list: [
              "**Plain HTML:** paste the tags inside <head>, before </head>, on every page, each with its own values.",
              "**WordPress:** SEO plugins such as Yoast and Rank Math add og: tags automatically and let you set the image per post. Don't add a second set by hand.",
              "**Next.js:** use the metadata export, metadata = { openGraph: { title, description, images: [...] } }, and Next writes the tags.",
              "**Shopify, Squarespace, Wix:** set the social sharing image and description in each page's SEO settings; the platform writes the tags.",
            ],
          },
          "X (Twitter) reads og: tags as a fallback, but the X / Twitter Card Generator adds twitter:card so you get the large-image layout. For the title, description, canonical, OG and X tags all at once, use the Meta Tag Generator.",
        ],
      },
      {
        h: "How to test Open Graph tags",
        body: [
          {
            list: [
              "**Facebook Sharing Debugger** (developers.facebook.com/tools/debug): shows what Facebook sees. Click “Scrape Again” to clear its cache after you change tags.",
              "**LinkedIn Post Inspector** (linkedin.com/post-inspector): shows the preview and refreshes LinkedIn's cache.",
              "**Slack, Discord, WhatsApp:** paste the link into a private chat with yourself. These apps cache previews too, so add ?v=2 to the URL to force a fresh fetch while testing.",
              "**View source:** open your page, press Ctrl+U (Cmd+Option+U on a Mac) and search for og:. The tags must be in the HTML the server sends. Tags added later by JavaScript are often missed, because many crawlers don't run JavaScript.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "What are Open Graph tags?", a: "Meta tags in a page's <head>, such as og:title, og:description and og:image, that tell social apps how to show a link preview. Facebook created the Open Graph protocol in 2010, and LinkedIn, WhatsApp, Slack, Discord, iMessage and others now read it." },
      { q: "How do I add Open Graph tags to my website?", a: "Generate the tags here and paste them into the <head> of each page, with values specific to that page. On WordPress, use an SEO plugin. On Next.js, use the metadata API's openGraph field. On hosted builders, set the social title, description and image in each page's SEO settings." },
      { q: "What size should an og:image be?", a: "1200 × 630 px (1.91:1), JPG or PNG, ideally under 1 MB, and under 300 KB for WhatsApp. Use an absolute https:// URL that's publicly reachable. This size also works as an X large-image card." },
      { q: "Why is my link preview not showing the image?", a: "The usual causes: the og:image URL is relative or http, the image is too large or blocked by robots.txt or a login, the tags are added by JavaScript after the page loads, or the platform cached an old preview. Fix the tag, then re-scrape in Facebook's Sharing Debugger or LinkedIn's Post Inspector." },
      { q: "How do I check my Open Graph tags?", a: "Use Facebook's Sharing Debugger or LinkedIn's Post Inspector to see the parsed tags and a preview, or view the page source and search for og:. Paste the link in a private chat in Slack or WhatsApp to see the real card." },
      { q: "Do Open Graph tags help SEO?", a: "Not directly: Google doesn't use og: tags for ranking. But better previews get more clicks and shares on social media, which brings traffic and visibility. Google uses your <title> and meta description for search results, which the Meta Tag Generator also creates." },
    ],
  },

  "remove-leading-spaces": {
    title: "Remove Leading Spaces from Every Line",
    description: "Strip spaces, tabs and non-breaking spaces from the start of every line, keeping everything else. Fixes indented pastes and Excel TRIM failures. Live.",
    intro: [
      "Text copied from PDFs, emails, code, websites or old systems often arrives with spaces or tabs at the start of each line. That breaks alignment, stops spreadsheets matching values, and makes lists look ragged.",
      "Paste the text and the leading whitespace is removed from every line as you type. Ordinary spaces, tabs and non-breaking spaces (the invisible character behind most “TRIM isn't working” problems in Excel) are all removed. Spaces between words and at the end of lines are left alone, and so are your line breaks.",
    ],
    steps: [
      "Paste the text or column of values.",
      "Leading spaces, tabs and non-breaking spaces disappear from every line.",
      "Copy the result. Each line's text, its trailing characters and the line breaks are unchanged.",
    ],
    sections: [
      {
        h: "What is and isn't removed",
        body: [
          {
            table: {
              columns: ["Character", "At the start of a line"],
              rows: [
                ["Space", "Removed"],
                ["Tab", "Removed"],
                ["Non-breaking space (U+00A0, &nbsp;)", "Removed"],
                ["Spaces between words", "Kept"],
                ["Trailing spaces at line ends", "Kept: use Remove Trailing Spaces"],
                ["Blank lines", "Kept, but emptied if they held only spaces"],
                ["Other Unicode spaces (em space, ideographic space)", "Kept: run Whitespace Normalizer first"],
              ],
            },
          },
          "To strip both ends of every line at once, use Trim Lines. To also collapse double spaces between words, use Remove Extra Spaces.",
        ],
      },
      {
        h: "Excel: when TRIM doesn't remove the leading spaces",
        body: [
          "Excel's TRIM removes ordinary spaces (character 32) only. Data pasted from web pages very often contains non-breaking spaces (character 160) instead, which look identical but survive TRIM. That's why “TRIM not working” is such a common search. Your options:",
          { code: "=TRIM(SUBSTITUTE(A1, CHAR(160), \" \"))     ' swap NBSP for a normal space, then trim\n=TRIM(CLEAN(A1))                           ' also removes line breaks and other control characters" },
          "Or copy the column, paste it here (it removes leading NBSPs as well), and paste the result back. Note that TRIM also squeezes double spaces between words down to one, while this tool touches only the start of each line.",
          "Other places where leading spaces cause trouble:",
          {
            list: [
              "**VLOOKUP or XLOOKUP returns #N/A** although the value looks the same: a hidden leading space doesn't match.",
              "**Numbers stored as text:** “ 42” with a leading space won't sum. Remove the space, then use Text to Columns or VALUE().",
              "**Sorting:** values with a leading space sort before everything else.",
            ],
          },
        ],
      },
      {
        h: "In SQL, Python and other tools",
        body: [
          { code: "-- SQL\nSELECT LTRIM(name) FROM customers;        -- SQL Server, MySQL, PostgreSQL, Oracle\nUPDATE customers SET name = LTRIM(name);   -- clean the column for good\n\n# Python\ntext = \"\\n\".join(line.lstrip() for line in text.splitlines())\n\n// JavaScript\ntext.split(\"\\n\").map(l => l.trimStart()).join(\"\\n\");\n\n# sed\nsed 's/^[ \\t]*//' file.txt" },
          "LTRIM in SQL Server before 2022 removes only spaces, not tabs or NBSPs. Python's lstrip() and JavaScript's trimStart() remove all Unicode whitespace, so they go further than this tool. In Alteryx, use a Data Cleansing tool, or a Formula with TrimLeft([Field]).",
          "For code where you want to keep the relative indentation and only convert it, use the Tab to Space Converter or the Space to Tab Converter.",
        ],
      },
    ],
    faq: [
      { q: "How do I remove leading spaces from text?", a: "Paste the text into this tool. Spaces, tabs and non-breaking spaces at the start of every line are removed as you type, and everything else stays as it was. Copy the cleaned text back out." },
      { q: "How do I remove leading spaces in Excel?", a: "Use =TRIM(A1) in a helper column, then copy and paste as values. If TRIM leaves spaces, they're non-breaking spaces: use =TRIM(SUBSTITUTE(A1,CHAR(160),\" \")). Or paste the column here, which removes both kinds at the start of each line." },
      { q: "Why is TRIM not removing spaces in Excel?", a: "The “spaces” are probably non-breaking spaces (CHAR(160)), common in data copied from websites. TRIM removes only normal spaces (CHAR(32)). Replace them first with SUBSTITUTE(A1,CHAR(160),\" \"), then TRIM." },
      { q: "How do I remove leading spaces in SQL?", a: "Use LTRIM(column), as in SELECT LTRIM(name) FROM table. To fix the data permanently, run UPDATE table SET name = LTRIM(name). Use TRIM() to strip both sides." },
      { q: "How do I remove leading spaces in Python?", a: "Use str.lstrip(): \"   hello\".lstrip() gives \"hello\". For every line of a block of text, use \"\\n\".join(l.lstrip() for l in text.splitlines())." },
      { q: "Does it remove spaces between words?", a: "No. Only whitespace at the very start of each line is removed. To collapse multiple spaces between words, use Remove Extra Spaces. To remove every space, use Remove All Spaces." },
    ],
  },
};
