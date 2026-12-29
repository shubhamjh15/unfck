import type { Guide } from "./types";

/** Batch 24. */
export const TOP_GUIDES_24: Record<string, Guide> = {
  "gif-to-png": {
    title: "GIF to PNG Converter: Still Image From a GIF",
    description: "Convert GIF to PNG: save the first frame of each GIF as a lossless PNG with transparency. Batch convert and download a ZIP. For every frame, use the extractor.",
    intro: [
      "Drop one or more GIFs and get PNG images: lossless, with transparency kept. For animated GIFs, the first frame is saved; to get every frame as a separate PNG, use the GIF Frame Extractor.",
      "Convert several files at once and download them together as a ZIP. Nothing is uploaded.",
    ],
    steps: ["Drop your GIF files onto the box.", "Convert.", "Download each PNG, or all of them as a ZIP."],
    sections: [
      {
        h: "Why convert GIF to PNG?",
        body: [
          {
            list: [
              "PNG supports millions of colours and smooth (partial) transparency; GIF has 256 colours and on/off transparency. Converting keeps what the GIF has; it doesn't add colours that were lost.",
              "Many editors, document tools and upload forms handle PNG better than GIF.",
              "You need a still image, such as a thumbnail or a slide, from an animation.",
            ],
          },
          "To shrink the PNG, use the PNG Compressor; to change to JPG or WebP, the Image Converter. To build a new GIF from images, Images to GIF.",
        ],
      },
    ],
    faq: [
      { q: "Which frame of an animated GIF is converted?", a: "The first frame. The GIF Frame Extractor saves every frame." },
      { q: "Does PNG keep the GIF's transparency?", a: "Yes." },
      { q: "Will the PNG look better than the GIF?", a: "It will look identical. PNG can't restore colours the GIF format already reduced to 256." },
      { q: "Why is the PNG bigger?", a: "PNG stores full colour, while GIF's 256-colour palette is compact. Use the PNG Compressor if size matters." },
      { q: "Is my GIF uploaded?", a: "No, conversion happens in your browser." },
    ],
  },

  "weight-converter": {
    title: "Weight Converter: kg, lb, oz, Stone, Grams",
    description: "Convert weight and mass between kilograms, pounds, ounces, stones, grams, tonnes, carats, troy ounces and tola, and see every unit at once. Exact definitions.",
    intro: [
      "Enter a weight, choose its unit and the unit you want, and see the result along with the same weight in every other unit: milligrams, grams, kilograms, tonnes, ounces, pounds, stones, US and UK tons, carats, troy ounces and tola.",
      "Conversions use exact definitions (1 lb = 0.45359237 kg exactly), so results are precise to 10 significant figures.",
    ],
    steps: ["Enter the weight.", "Choose the units to convert from and to.", "Read the result and the full list below."],
    sections: [
      {
        h: "Common conversions",
        body: [
          {
            table: {
              columns: ["From", "Equals"],
              rows: [
                ["1 kg", "2.2046 lb = 35.274 oz"],
                ["1 lb", "0.4536 kg = 16 oz = 453.6 g"],
                ["1 oz", "28.35 g"],
                ["1 stone", "14 lb = 6.350 kg"],
                ["1 tonne (metric)", "1,000 kg = 2,204.6 lb"],
                ["1 US (short) ton", "2,000 lb = 907.2 kg"],
                ["1 UK (long) ton", "2,240 lb = 1,016 kg"],
                ["1 troy ounce", "31.103 g (precious metals)"],
                ["1 carat", "0.2 g (gemstones)"],
                ["1 tola", "11.664 g (gold in South Asia)"],
              ],
            },
          },
          "Quick estimate: kilograms to pounds, double it and add 10% (70 kg → 154 lb).",
        ],
      },
      {
        h: "Single-pair converters",
        body: [
          "For one-step pages with charts, use kg to lbs, lbs to kg, Grams to Ounces, Ounces to Grams, kg to Stone or Stone to kg. For cooking volumes (cups, tablespoons), use the Cooking Measurement Converter: volume and weight differ by ingredient.",
        ],
      },
    ],
    faq: [
      { q: "How many pounds are in a kilogram?", a: "2.20462 pounds." },
      { q: "How do I convert stones and pounds to kg?", a: "Multiply stones by 14, add the pounds, then multiply by 0.4536. 11 st 4 lb = 158 lb = 71.7 kg." },
      { q: "What's the difference between a troy ounce and an ounce?", a: "A troy ounce (31.10 g), used for gold and silver, is about 10% heavier than an ordinary ounce (28.35 g)." },
      { q: "Is weight the same as mass?", a: "Strictly, kilograms measure mass; weight is a force. In everyday use the two are treated the same, and this converter follows that." },
      { q: "What's the difference between a US ton and a tonne?", a: "A US ton is 2,000 lb (907 kg); a metric tonne is 1,000 kg (2,205 lb); a UK long ton is 2,240 lb." },
    ],
  },

  "percentile-calculator": {
    title: "Percentile Calculator: Value and Percentile Rank",
    description: "Find the value at any percentile of a data set (90th, 75th, median) and the percentile rank of any value. Method explained, matching Excel PERCENTILE.INC.",
    intro: [
      "Paste your numbers, choose a percentile, and get the value at that percentile. Optionally enter a value to see its percentile rank: what share of the data falls below it. For 4, 8, 15, 16, 23, 42, the 90th percentile is 32.5, the 50th is 15.5, and the value 16 has a percentile rank of 58.33%.",
      "Percentiles use linear interpolation between neighbouring values, the same as Excel's PERCENTILE.INC.",
    ],
    steps: ["Paste the numbers.", "Enter the percentile (0–100).", "Optionally enter a value to rank."],
    sections: [
      {
        h: "How it's calculated",
        body: [
          { code: "Sort the data. Position = (n − 1) × p/100 (counting from 0).\nIf the position falls between two values, interpolate.\n\n6 values, 90th percentile: position 4.5 → halfway between 23 and 42 = 32.5" },
          "Percentile rank of a value = (count below + half the count equal) ÷ n × 100. For 16: (3 + 0.5) ÷ 6 = 58.33%.",
        ],
      },
      {
        h: "Percentiles you'll meet",
        body: [
          {
            table: {
              columns: ["Percentile", "Also called", "Use"],
              rows: [
                ["25th", "Q1, lower quartile", "Bottom quarter cut-off"],
                ["50th", "Median", "The middle value"],
                ["75th", "Q3, upper quartile", "Top quarter cut-off"],
                ["90th / 95th / 99th", "p90, p95, p99", "Website response times, growth charts, test scores"],
              ],
            },
          },
          "For Q1, Q3 and the interquartile range at once, use the Quartile Calculator. For a value's position on a normal curve, the Z-Score Calculator.",
        ],
      },
    ],
    faq: [
      { q: "What does 90th percentile mean?", a: "90% of values are at or below it. Scoring in the 90th percentile means you did better than about 90% of people." },
      { q: "Is percentile the same as percentage?", a: "No. A percentage is a share of a total (80% correct); a percentile is a position relative to others." },
      { q: "Why does my textbook give a different percentile?", a: "Several methods exist. This uses linear interpolation (Excel PERCENTILE.INC); some books use nearest rank, which differs on small data sets." },
      { q: "How do I calculate percentiles in Excel?", a: "=PERCENTILE.INC(A1:A100, 0.9) for the value, and =PERCENTRANK.INC(A1:A100, x) for the rank." },
      { q: "Can I paste a column from a spreadsheet?", a: "Yes. Numbers can be separated by new lines, spaces or commas (don't use thousands separators)." },
    ],
  },

  "sum-calculator": {
    updated: "2026-12-29",
    title: "Sum Calculator Online: Add Up a List of Numbers",
    description: "Paste a list of numbers from anywhere (a spreadsheet, a receipt, a PDF) and get the total and the count instantly. Spaces, commas or new lines all work.",
    intro: [
      "Paste or type numbers separated by spaces, commas or new lines and get their total and how many there are. Decimals and negative numbers are fine, so you can add up expenses, scores, invoices, measurements or a column copied from a spreadsheet or PDF.",
      "If something in the list isn't a number, the calculator tells you which item so you can fix it.",
    ],
    steps: [
      "Choose List for separate numbers. For one amount per line, choose the column format that uses the same decimal mark as your data.",
      "Paste the entries without the heading, subtotal or final total. In a column, parentheses around an amount make it negative.",
      "Check Count and Sum. With up to 200 column entries, use the line numbers to compare each running total with your statement.",
    ],
    sections: [
      {
        h: "Reconcile a receipt before you split it",
        body: [
          "Three items cost 12.50, 8.75 and 3.25. The receipt also shows a 2.00 discount and a printed total of 22.50. Paste the three charges and the discount as a negative number. Leave out the printed total.",
          { table: { columns: ["Paste", "Count", "Sum", "What it tells you"], rows: [
            ["12.50 8.75 3.25", 3, "24.50", "Subtotal before the discount"],
            ["12.50 8.75 3.25 -2", 4, "22.50", "Matches the receipt"],
            ["12.50 8.75 3.25 -2 22.50", 5, "45.00", "The total was counted twice"],
          ] } },
          "The calculator lines up the decimal places before adding. For example, 1e20 plus 0.01 minus 1e20 leaves exactly 0.01. In List mode, 1e20 means a 1 followed by twenty zeros.",
        ],
      },
      {
        h: "Check the first row that disagrees",
        body: [
          {
            list: [
              "If the statement includes an opening balance, enter it as the first amount. Leave it out to find the net change alone.",
              "For an opening balance of 1,200.00, a payment of (35.50) and a deposit of 8.25, the running totals should be 1,200, 1,164.50 and 1,172.75.",
              "Column mode accepts a single currency symbol such as €, £, ₹, ¥ or $. Convert different currencies separately before adding them.",
              "For a column exported with decimal commas, pick Column · 1.234,56. Results always use a point for decimals.",
            ],
          },
        ],
      },
      {
        h: "More than a total",
        body: [
          "Use the Average Calculator to split a total evenly. The Statistics Calculator also gives you the median, range and standard deviation. For times such as 1:45 and 0:35, open the Time Duration Calculator.",
          { code: "Excel / Sheets: =SUM(A1:A100)\nPython: sum([4, 8, 15, 16, 23, 42])  → 108" },
        ],
      },
    ],
    faq: [
      { q: "How do I add up a column with refunds in parentheses?", a: "Choose a column format and keep the parentheses. With the decimal point format, 40.00 and (2.50) give 37.50. A minus sign inside the parentheses would mark the same refund twice, so the tool asks you to correct it." },
      { q: "Why does a line fail even though it looks numeric?", a: "Check for a copied header, two amounts on the same line or a thousands separator in the wrong place. In column mode the line number includes any blank lines above the entry." },
      { q: "What if I have more than 200 amounts?", a: "The count, sum and subtotals include the whole column. The running total table is limited to columns with 200 or fewer entries. Split a longer statement into small groups to check individual rows." },
      { q: "Is there a limit to how many numbers?", a: "Beyond 2 MiB of text the editor switches to a Run button. Large lists also use more memory, so check the count against the rows you pasted." },
      { q: "Is my data sent anywhere?", a: "No, the sum is calculated in your browser." },
    ],
  },

  "binary-to-hex": {
    title: "Binary to Hex Converter: Base 2 to 16",
    description: "Convert binary to hexadecimal instantly, exact for any length. The 4-bit grouping method, a nibble chart, and code examples. 11111111 = FF.",
    intro: [
      "Type a binary number and get its hexadecimal value: 11111111 is FF, 1010 is A and 100000000 is 100. Any length converts exactly, using BigInt. An optional 0b prefix and spaces or underscores between groups are accepted.",
      "The result is shown in lowercase (ff), which means the same as FF.",
    ],
    steps: ["Enter the binary number.", "Read the hexadecimal result.", "For other bases, use the Number Base Converter."],
    sections: [
      {
        h: "Group by four",
        body: [
          "Every hex digit is exactly four binary digits (a nibble), so convert by splitting from the right into groups of four and translating each group:",
          { code: "1101 0110 1111\n  D    6    F   →  0xD6F" },
          {
            table: {
              columns: ["Binary", "Hex", "Binary", "Hex"],
              rows: [
                ["0000", "0", "1000", "8"],
                ["0001", "1", "1001", "9"],
                ["0010", "2", "1010", "A"],
                ["0011", "3", "1011", "B"],
                ["0100", "4", "1100", "C"],
                ["0101", "5", "1101", "D"],
                ["0110", "6", "1110", "E"],
                ["0111", "7", "1111", "F"],
              ],
            },
          },
        ],
      },
      {
        h: "Related converters",
        body: [
          "Going the other way? Hex to Binary. For decimal, Binary to Decimal. For text written as binary bytes, Binary to Text.",
          { code: "Python: hex(0b11111111)  → '0xff'\nJavaScript: parseInt('11111111', 2).toString(16)  → 'ff'\nExcel: =BIN2HEX(\"11111111\")" },
        ],
      },
    ],
    faq: [
      { q: "What is 1010 in hex?", a: "A (decimal 10)." },
      { q: "Why do programmers use hex instead of binary?", a: "It's four times shorter and maps exactly onto bits: one hex digit per four bits, two per byte." },
      { q: "Do I need to pad with leading zeros?", a: "No. Groups are counted from the right; missing leading zeros don't change the value." },
      { q: "Is there a length limit?", a: "No practical limit; very long binary strings convert exactly." },
      { q: "Can I enter spaces between groups?", a: "Yes, spaces and underscores are ignored." },
    ],
  },

  "matrix-transpose": {
    title: "Matrix Transpose Calculator: Swap Rows, Columns",
    description: "Transpose any matrix online: rows become columns and columns become rows. Type one row per line. With properties of the transpose and Excel, NumPy equivalents.",
    intro: [
      "Type a matrix with one row per line and numbers separated by spaces or commas, and get its transpose: row 1 becomes column 1, row 2 becomes column 2, and so on. A 2 × 3 matrix becomes a 3 × 2 matrix.",
    ],
    steps: ["Enter the matrix, one row per line.", "Read the transposed matrix.", "Copy it."],
    sections: [
      {
        h: "Example",
        body: [
          { code: "1 2 3        1 4\n4 5 6   →    2 5\n             3 6" },
          {
            list: [
              "The transpose of the transpose is the original: (Aᵀ)ᵀ = A.",
              "(AB)ᵀ = BᵀAᵀ: the order reverses.",
              "A matrix equal to its transpose is symmetric.",
              "The determinant doesn't change: det(Aᵀ) = det(A).",
            ],
          },
        ],
      },
      {
        h: "Other matrix tools",
        body: [
          "Multiply, add and subtract with the Matrix Calculator; find the determinant with the Matrix Determinant Calculator and the inverse with the Matrix Inverse Calculator. To swap rows and columns of a CSV table instead, use the CSV Transposer.",
          { code: "Excel: =TRANSPOSE(A1:C2)\nNumPy: A.T\nMATLAB: A'" },
        ],
      },
    ],
    faq: [
      { q: "What does transposing a matrix mean?", a: "Flipping it over its main diagonal, so the entry in row i, column j moves to row j, column i." },
      { q: "Can I transpose a non-square matrix?", a: "Yes. An m × n matrix becomes n × m." },
      { q: "How do I transpose data in Excel?", a: "Copy the range, then Paste Special → Transpose, or use =TRANSPOSE(range)." },
      { q: "Can I use decimals and negatives?", a: "Yes." },
      { q: "Can I transpose a spreadsheet table?", a: "Use the CSV Transposer for tables with text and headers." },
    ],
  },
};
