import type { Guide } from "./types";

/** Batch 85 (CSV column and encoding tools; behaviour verified in the data processors). */
export const TOP_GUIDES_85: Record<string, Guide> = {
  "csv-column-extractor": {
    title: "CSV Column Extractor: Keep Only Some Columns",
    description: "Keep only the CSV columns you need, chosen by header name or number and in the order you list them. Quoted fields are parsed properly. Private, in your browser.",
    intro: [
      "Exports often come with 40 columns when you need three. Sharing or importing the whole file means extra clean-up, bigger files and sometimes leaking data you didn't mean to share.",
      "Paste or open the CSV and list the columns to keep, by header name (email, name) or number (1, 3), separated by commas. The output contains just those columns, in the order you listed them. Real CSV parsing means quoted values with commas or line breaks stay intact.",
    ],
    steps: [
      "Paste the CSV or open the file. The delimiter is detected automatically.",
      "Type the columns to keep, such as email, name or 2,5,1.",
      "Download the smaller CSV.",
    ],
    sections: [
      {
        h: "Examples",
        body: [
          { code: "id,name,email,phone,city\n1,\"Silva, Ana\",ana@x.com,555-0101,Lisbon" },
          {
            table: {
              columns: ["Columns", "Result header", "Row"],
              rows: [
                ["email, name", "email,name", "ana@x.com,\"Silva, Ana\""],
                ["1,5", "id,city", "1,Lisbon"],
              ],
            },
          },
          "Listing columns in a new order reorders them too. To delete a few columns and keep everything else, the CSV Column Remover is quicker. To only reorder, use the CSV Column Reorderer.",
        ],
      },
      {
        h: "Same thing elsewhere",
        body: [
          { code: "# csvkit\ncsvcut -c email,name data.csv\n\n# Python (pandas)\npd.read_csv(\"data.csv\")[[\"email\", \"name\"]].to_csv(\"out.csv\", index=False)\n\n' Excel 365\n=CHOOSECOLS(A1:E100, 3, 2)" },
          "For non-CSV delimited text, such as logs or pipe-separated lists, the Column Extractor pulls one field from each line.",
        ],
      },
    ],
    faq: [
      { q: "How do I extract specific columns from a CSV?", a: "Paste or open the CSV, type the column names or numbers to keep, and download. Only those columns remain, in the order you listed." },
      { q: "Can I select columns by name?", a: "Yes. Use the header names exactly as they appear (case-insensitive), or column numbers, where 1 is the first." },
      { q: "Does it handle commas inside quoted values?", a: "Yes. The CSV is parsed properly, so \"Silva, Ana\" stays one value." },
      { q: "Can I change the column order at the same time?", a: "Yes. Columns come out in the order you list them." },
      { q: "How do I do this in Excel?", a: "Delete the columns you don't need, or in Excel 365 use =CHOOSECOLS(range, 3, 2) to build a new table with just those columns." },
      { q: "Is my data uploaded?", a: "No. Everything runs in your browser." },
    ],
  },

  "csv-column-remover": {
    title: "CSV Column Remover: Delete Columns Online",
    description: "Delete columns from a CSV by header name or number, keeping everything else in order. Strip IDs, notes or personal data before sharing.",
    intro: [
      "Before sharing a CSV you often need to drop a few columns: internal IDs, notes, phone numbers, or anything personal. In a spreadsheet that's fine for one file, but tedious for repeated exports, and spreadsheets can mangle dates and leading zeros on the way.",
      "Paste or open the CSV, list the columns to remove (names or numbers, comma-separated), and download the result. All other columns stay in their original order, and values are untouched.",
    ],
    steps: [
      "Paste the CSV or open the file.",
      "Type the columns to remove, such as phone, notes or 4,7.",
      "Download the cleaned CSV.",
    ],
    sections: [
      {
        h: "Remove or keep?",
        body: [
          "If you're removing most of the columns, it's simpler to list the few you want with the CSV Column Extractor. To rearrange columns, use the CSV Column Reorderer. To drop columns that are entirely empty, use Remove Empty Columns from CSV.",
          "Removing columns doesn't remove duplicate rows that become identical as a result. Run the CSV Duplicate Row Remover afterwards if needed.",
          { code: "# csvkit\ncsvcut -C phone,notes data.csv      # capital -C excludes\n\n# Python (pandas)\npd.read_csv(\"data.csv\").drop(columns=[\"phone\", \"notes\"]).to_csv(\"out.csv\", index=False)" },
        ],
      },
      {
        h: "Privacy tip",
        body: [
          "Removing a column is the simplest way to share data safely. Check for personal data hiding in free-text columns (notes, comments) too, since those often contain names, emails or phone numbers. Processing here never uploads the file, so the original data stays with you.",
        ],
      },
    ],
    faq: [
      { q: "How do I delete a column from a CSV?", a: "Paste or open the CSV, type the column name or number in Columns to remove, and download. Every other column is kept in order." },
      { q: "Can I remove several columns at once?", a: "Yes. List them separated by commas: phone, notes, 7." },
      { q: "Does it change any values?", a: "No. Only the listed columns are removed. Other values, including leading zeros and dates, are kept exactly as they were." },
      { q: "How do I remove columns in Excel without breaking the data?", a: "Delete them in Excel, but beware that saving can reformat dates and numbers. Doing it here avoids that, because the CSV is never reinterpreted." },
      { q: "What if a column name doesn't exist?", a: "You get an error naming it, so a typo can't silently leave sensitive data in the file." },
      { q: "Is my data uploaded?", a: "No. The CSV is processed in your browser." },
    ],
  },

  "csv-column-reorderer": {
    title: "CSV Column Reorderer: Rearrange Columns",
    description: "Rearrange CSV columns into the order you list, by name or number. Unlisted columns follow at the end or are dropped. Match any importer's order.",
    intro: [
      "Importers often demand a fixed column order: first name, last name, email, then everything else. Your export has them scattered. Dragging columns around in a spreadsheet works, but it's fiddly and risks reformatting the data.",
      "List the columns in the order you want, by name or number. They move to the front in that order, and the remaining columns follow in their original order, or are dropped if you untick “Keep unlisted columns at the end”.",
    ],
    steps: [
      "Paste the CSV or open the file.",
      "Type the new order, such as email, first_name, last_name.",
      "Keep or untick “Keep unlisted columns at the end”.",
      "Download the reordered CSV.",
    ],
    sections: [
      {
        h: "Example",
        body: [
          { code: "id,last_name,first_name,email,city" },
          {
            table: {
              columns: ["New order", "Keep the rest", "Header result"],
              rows: [
                ["first_name, last_name, email", "On", "first_name,last_name,email,id,city"],
                ["first_name, last_name, email", "Off", "first_name,last_name,email"],
                ["5,1", "On", "city,id,last_name,first_name,email"],
              ],
            },
          },
          "With “keep the rest” off, this works like the CSV Column Extractor. To delete particular columns, use the CSV Column Remover. To swap rows and columns entirely, use the CSV Transposer.",
          { code: "# csvkit\ncsvcut -c first_name,last_name,email,id,city data.csv\n\n# pandas\ndf[[\"first_name\", \"last_name\", \"email\"] + [c for c in df if c not in (\"first_name\", \"last_name\", \"email\")]]" },
        ],
      },
    ],
    faq: [
      { q: "How do I change the column order in a CSV?", a: "Paste or open the CSV, type the columns in the order you want, and download. Listed columns come first, followed by the rest in their original order." },
      { q: "Can I move just one column to the front?", a: "Yes. Type only that column's name and keep “Keep unlisted columns at the end” on. Everything else stays in order after it." },
      { q: "Can I use column numbers?", a: "Yes. Numbers (1 = first) and header names both work, and you can mix them." },
      { q: "What happens to columns I don't list?", a: "By default they're kept, after your listed columns. Untick the option to drop them." },
      { q: "Does it change any data?", a: "No. Values move with their columns unchanged, quotes and all." },
      { q: "Is my data uploaded?", a: "No. Everything runs in your browser." },
    ],
  },

  "csv-transposer": {
    title: "CSV Transposer: Swap Rows and Columns",
    description: "Transpose a CSV so rows become columns and columns become rows, like Excel's Paste Special → Transpose. Ragged rows are padded. Preview the result as a table.",
    intro: [
      "Data sometimes arrives the wrong way round: dates across the top when you need them down the side, one record per column instead of per row, or a wide survey export you want to read vertically.",
      "Paste or open the CSV and get it transposed: the first row becomes the first column, the second row the second column, and so on. Rows of different lengths are padded with empty cells so nothing shifts. Preview the result as a table, then copy or download it.",
    ],
    steps: [
      "Paste the CSV or open the file.",
      "Check the transposed table in the preview.",
      "Copy or download the CSV.",
    ],
    sections: [
      {
        h: "Example",
        body: [
          { code: "metric,Jan,Feb,Mar\nvisits,120,150,170\nsignups,8,11,15" },
          "becomes:",
          { code: "metric,visits,signups\nJan,120,8\nFeb,150,11\nMar,170,15" },
          "Transposing twice gives back the original.",
        ],
      },
      {
        h: "Transposing elsewhere",
        body: [
          { code: "' Excel / Google Sheets\nCopy → Paste Special → Transpose\n=TRANSPOSE(A1:D3)\n\n# Python (pandas)\npd.read_csv(\"data.csv\", header=None).T.to_csv(\"out.csv\", header=False, index=False)" },
          "This is a straight swap, not a pivot table: values aren't summarised or grouped. For grouped summaries, use a spreadsheet pivot table. To view the CSV first, use the CSV Viewer. To pick out a few columns before transposing, use the CSV Column Extractor.",
        ],
      },
    ],
    faq: [
      { q: "How do I transpose a CSV?", a: "Paste or open it here and download the result: each row becomes a column and each column a row." },
      { q: "How do I transpose in Excel?", a: "Copy the range, right-click the destination, and choose Paste Special → Transpose. Or use =TRANSPOSE(range) in Excel 365 or Google Sheets." },
      { q: "What happens with rows of different lengths?", a: "Missing cells are filled with empty values, so every transposed row has the same length and nothing shifts." },
      { q: "Is transposing the same as pivoting?", a: "No. Transposing just swaps rows and columns. Pivoting groups and summarises values, which needs a pivot table." },
      { q: "Can I transpose a very wide file?", a: "Yes. A file with hundreds of columns becomes one with hundreds of rows, which is often easier to read." },
      { q: "Is my data uploaded?", a: "No. Everything runs in your browser." },
    ],
  },

  "csv-delimiter-converter": {
    title: "CSV Delimiter Converter: Comma ↔ Semicolon ↔ Tab",
    description: "Switch a CSV's delimiter between comma, semicolon, tab and pipe, with quoting handled. Fixes “everything in one column” when opening CSVs in Excel.",
    intro: [
      "“CSV” doesn't always mean commas. In countries that use a decimal comma (Germany, France, Italy, Spain, Brazil and others), Excel saves and expects semicolons. Some systems use tabs or pipes. Open a file with the wrong delimiter and everything lands in a single column.",
      "Paste or open the file. The input delimiter is detected (or choose it), you pick the output delimiter (comma, semicolon, tab or pipe), and download. Values containing the new delimiter are quoted, so nothing splits incorrectly.",
    ],
    steps: [
      "Paste the CSV or open the file.",
      "Check the input delimiter (Detect works for most files).",
      "Choose the output delimiter: Comma, Semicolon (the default), Tab or Pipe.",
      "Download the converted file.",
    ],
    sections: [
      {
        h: "Which delimiter does my software want?",
        body: [
          {
            table: {
              columns: ["Situation", "Use"],
              rows: [
                ["Excel in the US, UK, India, Australia", "Comma"],
                ["Excel in most of Europe and Latin America (decimal comma locale)", "Semicolon"],
                ["Pasting into spreadsheets, or databases' TSV import", "Tab"],
                ["Data with lots of commas and semicolons in text", "Pipe |"],
                ["APIs, Python, most web tools", "Comma"],
              ],
            },
          },
          "Excel decides from your system's list separator. On Windows: Settings → Time & language → Language & region → Regional format → Change formats, or Control Panel → Region → Additional settings → List separator. In Excel you can also use Data → From Text/CSV and pick the delimiter on import, which avoids the problem without converting.",
        ],
      },
      {
        h: "Related tools",
        body: [
          "To convert Excel's tab-separated clipboard data, use TSV to CSV. For trimming and consistent quoting as well, use the CSV Formatter. If characters look garbled (Ã© instead of é), that's an encoding issue: use the CSV Encoding Converter.",
        ],
      },
    ],
    faq: [
      { q: "How do I change a CSV from comma to semicolon?", a: "Paste or open the file, choose Semicolon as the output delimiter, and download. Values containing semicolons are quoted automatically." },
      { q: "Why does my CSV open in one column in Excel?", a: "Excel expects your region's list separator (often ; in Europe), but the file uses another (often ,). Convert the delimiter here, or import via Data → From Text/CSV and choose the delimiter." },
      { q: "How do I change Excel's default delimiter?", a: "Change Windows' list separator under the region settings (Additional settings → List separator), or on a Mac, adjust the number format separators. Excel then reads and saves CSV with that character." },
      { q: "Can I convert CSV to tab-separated?", a: "Yes. Choose Tab as the output delimiter. That's handy for pasting into spreadsheets, or for systems that import TSV." },
      { q: "Does it handle quoted values?", a: "Yes. The file is parsed properly, so quoted fields containing delimiters or line breaks are kept intact and re-quoted as needed for the new delimiter." },
      { q: "Is my data uploaded?", a: "No. Conversion happens in your browser." },
    ],
  },

  "csv-encoding-converter": {
    title: "CSV Encoding Converter: Fix Garbled Characters",
    description: "Fix CSVs with broken accents (Ã©, �) by decoding them in the right encoding, such as Windows-1252, Shift_JIS or GBK, and saving as UTF-8 with a BOM.",
    intro: [
      "Open a CSV and see “CafÃ©” instead of “Café”, or “M�ller” instead of “Müller”? The bytes are fine. The file was just read with the wrong character encoding. That's very common with exports from old systems, Excel on Windows, banks, and Japanese, Chinese or Russian software.",
      "Choose the file and tell the tool what encoding it is currently in (Windows-1252, ISO-8859-1/15, Windows-1250, Windows-1251, Shift_JIS, GBK, Big5, EUC-KR, UTF-16 or UTF-8). The tool decodes it with that encoding and saves a clean UTF-8 copy. Optionally, it adds a byte-order mark (BOM) so Excel recognises it as UTF-8.",
    ],
    steps: [
      "Choose the CSV, TSV or TXT file.",
      "Pick the file's current encoding. Check the preview; if the letters look right, that's the one.",
      "Keep “Add a BOM so Excel opens it as UTF-8” on if the file is for Excel.",
      "Download name-utf8.csv.",
    ],
    sections: [
      {
        h: "Which encoding is my file?",
        body: [
          {
            table: {
              columns: ["You see", "Likely cause", "Choose"],
              rows: [
                ["� or ? instead of é, ü, ñ", "A Western European file (old Excel or Windows export) read as UTF-8", "Windows-1252"],
                ["Ã© instead of é in Excel", "A UTF-8 file that Excel opened as Windows-1252", "UTF-8, with BOM on"],
                ["Garbled Polish, Czech, Hungarian", "Central European export", "Windows-1250"],
                ["Garbled Russian or Ukrainian", "Cyrillic export", "Windows-1251"],
                ["Garbled Japanese", "Shift_JIS export", "Shift_JIS"],
                ["Garbled Chinese", "Simplified: GBK; Traditional: Big5", "GBK or Big5"],
              ],
            },
          },
          "If unsure, try Windows-1252 first, then the regional option for your language. The preview shows the text immediately, so trial and error takes seconds.",
        ],
      },
      {
        h: "The Excel “Ã©” problem",
        body: [
          "Excel on Windows assumes CSV files are in the old Windows-1252 encoding unless the file starts with a UTF-8 byte-order mark. So a perfectly good UTF-8 CSV shows “CafÃ©”. The fix is to choose UTF-8 here with the BOM option on: the content stays the same, but Excel now reads it correctly. Alternatively, in Excel use Data → From Text/CSV and set File Origin to 65001: Unicode (UTF-8).",
          "To check exactly which bytes a string contains, use the UTF-8 Encoder or the Unicode Inspector. To change the delimiter as well, use the CSV Delimiter Converter.",
        ],
      },
    ],
    faq: [
      { q: "How do I fix weird characters in a CSV?", a: "Open the file here, pick its current encoding (Windows-1252 is the most common culprit), check that the preview reads correctly, and download it as UTF-8 with a BOM." },
      { q: "Why does Excel show Ã© instead of é?", a: "The CSV is UTF-8, but Excel opened it as Windows-1252. Choose UTF-8 here and keep the BOM option on. Excel then recognises the encoding. Or import via Data → From Text/CSV with UTF-8 selected." },
      { q: "What is a BOM?", a: "A byte-order mark: three invisible bytes (EF BB BF) at the start of a UTF-8 file that tell programs like Excel the file is UTF-8. Most other software ignores it, but a few strict parsers show it as a stray character, so turn it off for those." },
      { q: "How do I save a CSV as UTF-8 in Excel?", a: "File → Save As → choose “CSV UTF-8 (Comma delimited)” as the type. Plain “CSV” saves in the old regional encoding." },
      { q: "How do I know which encoding to choose?", a: "Try Windows-1252 for Western European text, or your language's regional encoding, and look at the preview. When accented or non-Latin letters display correctly, you've found it." },
      { q: "Is my file uploaded?", a: "No. Decoding and saving happen in your browser." },
    ],
  },
};
