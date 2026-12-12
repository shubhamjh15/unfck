import type { Guide } from "./types";

/** Batch 86 (CSV outputs are real). */
export const TOP_GUIDES_86: Record<string, Guide> = {
  "csv-empty-row-remover": {
    title: "Remove Empty Rows from CSV",
    description: "Delete blank rows from a CSV, including rows of only commas, so imports and counts don't break. Rows with any value are kept untouched. Private.",
    intro: [
      "Exports from spreadsheets and forms often contain blank rows: spacer lines, deleted records, or rows of nothing but commas (,,,,,). They break imports (“required field missing”), inflate row counts and confuse charts.",
      "Paste or open the CSV and every row whose cells are all blank is removed. Rows with even a single value stay exactly as they are. The stats show how many empty rows were removed and the final row and column counts.",
    ],
    steps: [
      "Paste the CSV or open the file.",
      "Check “Empty rows removed” in the stats.",
      "Download the cleaned CSV.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "id,name,email\n1,Ana,ana@x.com\n2,Ben,ben@x\n,,\n3,Cara,cara@x.com" },
          "The ,, row was removed: “Empty rows removed: 1”, leaving 3 rows plus the header. A row like 4,, (an ID but nothing else) is not empty, so it's kept.",
        ],
      },
      {
        h: "Related clean-up",
        body: [
          "To drop columns that have no values at all, use Remove Empty Columns from CSV. To trim spaces and invisible characters, use the CSV Cleaner. To remove repeated rows, use the CSV Duplicate Row Remover. To check how many rows you have, use the CSV Row Counter.",
          { code: "# Python (pandas)\ndf = pd.read_csv(\"data.csv\").dropna(how=\"all\")\n\n' Excel: select the data → Go To Special → Blanks shows empty cells;\n' filter a key column for (Blanks) and delete those rows" },
        ],
      },
    ],
    faq: [
      { q: "How do I remove blank rows from a CSV?", a: "Paste or open the CSV here and download the result. Rows where every cell is empty, including rows of only commas, are deleted, and everything else is kept." },
      { q: "Are rows with some empty cells removed?", a: "No. A row is removed only when all of its cells are blank. Rows with at least one value are kept unchanged." },
      { q: "Does it remove rows with only spaces?", a: "Yes. Cells containing only whitespace count as blank." },
      { q: "How do I delete empty rows in Excel?", a: "Filter a column that is always filled for (Blanks), select the visible rows and delete them. Or use Home → Find & Select → Go To Special → Blanks, but that also selects blank cells inside real rows." },
      { q: "Will it change my other data?", a: "No. Remaining rows are written back unchanged, with values containing commas quoted as before." },
      { q: "Is my data uploaded?", a: "No. Everything runs in your browser." },
    ],
  },

  "csv-empty-column-remover": {
    title: "Remove Empty Columns from CSV",
    description: "Delete CSV columns that contain no values in any row, even if they have a header. Tidy wide exports before sharing or importing. In your browser.",
    intro: [
      "Exports from CRMs, survey tools and databases often include dozens of columns that are completely empty: unused custom fields, legacy columns, placeholders. They make files hard to read and break importers that expect a fixed number of fields.",
      "Paste or open the CSV and every column with no value in any data row is removed, even if it has a header name. Columns with at least one value are kept, in their original order.",
    ],
    steps: [
      "Paste the CSV or open the file.",
      "Check “Empty columns removed” in the stats.",
      "Download the slimmer CSV.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "id,name,email,notes\n1,Ana,ana@x.com,\n2,Ben,ben@x,\n3,Cara,cara@x.com," },
          "The notes column had a header but no values, so it was removed: “Empty columns removed: 1”, leaving 3 columns. A column with even one value is kept.",
        ],
      },
      {
        h: "Related",
        body: [
          "To remove specific columns whether or not they're empty, use the CSV Column Remover. To keep only certain columns, use the CSV Column Extractor. To remove blank rows, use Remove Empty Rows from CSV. To see how full each column is first, the CSV Data Type Inspector shows filled and empty counts per column.",
          { code: "# Python (pandas)\npd.read_csv(\"data.csv\", dtype=str).dropna(axis=1, how=\"all\").to_csv(\"out.csv\", index=False)" },
        ],
      },
    ],
    faq: [
      { q: "How do I remove empty columns from a CSV?", a: "Paste or open the CSV here. Columns with no values in any row are removed, even if they have a header, and you can download the result." },
      { q: "Is a column with a header but no data considered empty?", a: "Yes. Only the data rows are checked. A header alone doesn't keep a column." },
      { q: "What if a column is mostly empty?", a: "It's kept. Only columns that are completely empty are removed. To drop a mostly-empty column, use the CSV Column Remover." },
      { q: "Do cells with only spaces count as empty?", a: "Yes. Whitespace-only cells count as blank." },
      { q: "How do I find empty columns before removing them?", a: "The CSV Data Type Inspector lists each column's filled and empty counts, so you can see which are empty or nearly empty." },
      { q: "Is my data uploaded?", a: "No. Processing happens in your browser." },
    ],
  },

  "csv-type-inspector": {
    title: "CSV Data Type Inspector: Profile Each Column",
    description: "Profile a CSV: each column's detected type (number, date, email, boolean, text or mixed), filled and empty counts and unique values. Spot bad data fast.",
    intro: [
      "Before importing a CSV into a database, BI tool or script, you need to know what's in it. Which columns are numbers? Are the dates consistent? Is the email column really all emails? How many blanks? Surprises here become failed imports and wrong reports later.",
      "Paste or open the CSV and get one row per column: its detected type, how many cells are filled and empty, how many unique values it has, and an example value. Columns with a mix of types are flagged with the breakdown, for example “mixed (decimal 1, integer 1, text 1)”.",
    ],
    steps: [
      "Paste the CSV or open the file.",
      "Read the profile table, one row per column.",
      "Investigate “mixed” types, unexpected empties and suspicious unique counts.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "id,name,email,joined,score,active,zip,notes\n1,Ana,ana@x.com,2026-01-15,9.5,true,01234,\n2,Ben,ben@x,2026-02-30,8,false,10001,\n3,Cara,cara@x.com,15/03/2026,n/a,yes,02134," },
          {
            table: {
              columns: ["Column", "Detected type", "Filled", "Empty", "Unique"],
              rows: [
                ["id", "integer", "3", "0", "3"],
                ["email", "mixed (email 2, text 1)", "3", "0", "3"],
                ["joined", "date", "3", "0", "3"],
                ["score", "mixed (decimal 1, integer 1, text 1)", "3", "0", "3"],
                ["active", "boolean", "3", "0", "3"],
                ["zip", "integer", "3", "0", "3"],
                ["notes", "empty", "0", "3", "1"],
              ],
            },
          },
          {
            list: [
              "**email** is mixed: ben@x has no domain ending, so it's not a valid email. Exactly the kind of row to fix.",
              "**score** is mixed because of “n/a”. Most databases would reject that in a number column.",
              "**joined** reads as dates, but 2026-02-30 doesn't exist and 15/03/2026 uses another format. Date detection checks the pattern, not calendar validity, so look at the values.",
              "**zip** looks like integers, but 01234 has a leading zero. Import it as text, or the zero disappears.",
              "**active** mixes true/false with yes, which still counts as boolean.",
            ],
          },
        ],
      },
      {
        h: "What to do next",
        body: [
          "Fix inconsistencies with the right tool: the CSV Cleaner for spaces and case, the Date Format Converter for mixed date formats, and the CSV Row Filter to find rows like “n/a”. Remove Empty Columns from CSV drops columns like notes. For an at-a-glance look at the data itself, open it in the CSV Viewer.",
        ],
      },
    ],
    faq: [
      { q: "How do I check data types in a CSV?", a: "Paste or open the CSV here. Each column's type is detected from its values (integer, decimal, date, email, boolean or text), with counts of filled, empty and unique values." },
      { q: "What does “mixed” mean?", a: "The column contains values of more than one type, such as numbers and text like “n/a”. The breakdown shows how many of each, so you can find and fix the odd ones out." },
      { q: "Why is my ZIP code detected as an integer?", a: "It contains only digits. Treat it as text when importing anyway, or leading zeros (01234) will be lost. The same goes for phone numbers and IDs." },
      { q: "Does it check whether dates are valid?", a: "It checks that values look like dates. Impossible dates such as 30 February can still pass, so review date columns before importing." },
      { q: "How do I profile a CSV in Python?", a: "pandas: df.dtypes for types, df.isna().sum() for blanks, df.nunique() for unique counts. Or use ydata-profiling for a full HTML report." },
      { q: "Is my data uploaded?", a: "No. The CSV is analysed in your browser." },
    ],
  },

  "csv-row-counter": {
    title: "CSV Row Counter: Count Rows, Columns & Cells",
    description: "Count the data rows, columns and cells in a CSV instantly, header excluded and blank lines skipped. Works on large files without opening Excel.",
    intro: [
      "How many records are in this export? Did the import get all of them? Is this file within the upload limit? Opening a large CSV in Excel just to see the row count is slow, and Excel stops at 1,048,576 rows anyway.",
      "Paste or open the CSV and get the number of data rows (header excluded), columns and cells. Quoted values containing line breaks are parsed correctly, so a multi-line address counts as one row, not three, unlike a simple line count.",
    ],
    steps: [
      "Paste the CSV or open the file.",
      "Read Data rows, Columns and Cells.",
    ],
    sections: [
      {
        h: "Why line counts can be wrong",
        body: [
          {
            list: [
              "**Header:** the first row is column names, so data rows = lines − 1. This tool subtracts it for you.",
              "**Line breaks inside quotes:** a value like \"12 Main St↵Apt 4\" spans two lines but is one row. wc -l counts it twice; this tool doesn't.",
              "**Blank lines** at the end or between rows are skipped.",
            ],
          },
          "Example (real output): a file with a header and 3 data rows across 8 columns reports Data rows 3, Columns 8, Cells 24.",
          { code: "# Command line (rough: counts lines, including the header)\nwc -l data.csv\n\n# Accurate (csvkit)\ncsvstat --count data.csv\n\n# Python\nlen(pd.read_csv(\"data.csv\"))" },
          "To split a very large file into smaller ones, use the CSV Splitter. To count lines in plain text, use the Line Counter.",
        ],
      },
    ],
    faq: [
      { q: "How do I count the rows in a CSV file?", a: "Paste or open it here. You get the number of data rows (excluding the header), columns and cells, counted with proper CSV parsing." },
      { q: "Is the header row counted?", a: "No. Data rows excludes the header. Add 1 if you need the total line count." },
      { q: "Why does my row count differ from wc -l?", a: "wc -l counts physical lines, so it includes the header and counts multi-line quoted values several times. This tool counts real CSV records." },
      { q: "Can it count rows in a file too big for Excel?", a: "Yes. There's no 1,048,576-row limit, though very large files are bounded by your browser's memory." },
      { q: "Are blank lines counted?", a: "No. Empty lines are skipped, so they don't inflate the count." },
      { q: "Is my file uploaded?", a: "No. Counting happens in your browser." },
    ],
  },

  "markdown-table-to-csv": {
    title: "Markdown Table to CSV Converter",
    description: "Convert a Markdown pipe table, from a README, docs page or AI chat, into CSV for Excel or Google Sheets. Separator rows skipped, commas quoted.",
    intro: [
      "AI assistants, GitHub READMEs, wikis and docs often give you data as Markdown tables: | Name | Price |. To sort, chart or calculate with it, you need it in a spreadsheet.",
      "Paste the Markdown table and get CSV. The |---|---| separator row (with any alignment colons) is skipped, outer pipes are removed, escaped pipes (\\|) inside cells are kept, and values containing commas are quoted so they stay in one cell.",
    ],
    steps: [
      "Paste the Markdown table.",
      "Copy the CSV, or download it.",
      "Open it in Excel or Google Sheets, or paste it straight in.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "| Name | Price |\n|:---|---:|\n| Tea, green | 3.50 |\n| Coffee | 2 |" },
          "becomes:",
          { code: "Name,Price\n\"Tea, green\",3.50\nCoffee,2" },
          "Alignment (:--- and ---:) is ignored, since CSV has no formatting. “Tea, green” is quoted so the comma doesn't split it into two columns.",
        ],
      },
      {
        h: "Related",
        body: [
          "To go the other way, use CSV to Markdown Table. For JSON instead of CSV, Table to JSON reads Markdown, HTML and CSV tables. For tables on web pages, use HTML Table to CSV. To build a Markdown table from scratch, use the Markdown Table Generator.",
          "Pasting into Google Sheets: after copying the CSV, paste into a cell, then use the clipboard icon → Split text to columns if it lands in one column.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert a Markdown table to CSV?", a: "Paste the table here and copy or download the CSV. The separator row is removed, pipes become commas, and values with commas are quoted." },
      { q: "How do I get a table from ChatGPT or Claude into Excel?", a: "Copy the table as Markdown (use the copy button), paste it here, download the CSV and open it in Excel. Or paste the CSV into Google Sheets and split it into columns." },
      { q: "Is column alignment kept?", a: "No. CSV can't store alignment, so the :--- markers are dropped. Re-apply alignment in your spreadsheet." },
      { q: "What about pipes inside cells?", a: "Escaped pipes (\\|) in the Markdown are kept as a literal | in the cell." },
      { q: "Can it convert several tables at once?", a: "Paste one table at a time for clean results. Text around the table is ignored where possible, but separate tables would merge." },
      { q: "Is my data uploaded?", a: "No. Conversion runs in your browser." },
    ],
  },

  "html-table-to-csv": {
    title: "HTML Table to CSV: Extract Tables from Web Pages",
    description: "Paste HTML and extract the first <table> as CSV: header and data cells, text only, commas quoted. Get web tables into Excel or Sheets without retyping.",
    intro: [
      "Prices, rankings, schedules, statistics: web pages are full of tables you want in a spreadsheet. Copy-pasting from the page often mangles columns or drags in formatting and links.",
      "Paste HTML that contains a <table> and get its rows as CSV. Both <th> and <td> cells are read, inner tags are removed so only the text remains, extra whitespace is collapsed, and values containing commas are quoted. The first table in the HTML is used.",
    ],
    steps: [
      "On the web page, right-click the table → Inspect, then right-click the <table> element → Copy → Copy outerHTML.",
      "Paste it here.",
      "Copy or download the CSV and open it in your spreadsheet.",
    ],
    sections: [
      {
        h: "What you get",
        body: [
          {
            list: [
              "One CSV row per <tr>, covering header (<th>) and body (<td>) cells alike.",
              "Cell text only: links, bold and icons are reduced to their text.",
              "Whitespace and line breaks inside cells collapsed to single spaces.",
              "Only the first <table> in the pasted HTML. Paste the specific table if the page has several.",
              "Merged cells (colspan and rowspan) aren't expanded, so rows with merged cells can have fewer columns. Check and adjust them in your spreadsheet.",
            ],
          },
        ],
      },
      {
        h: "Other ways to get web tables into a spreadsheet",
        body: [
          { code: "' Google Sheets: import a public page's table directly\n=IMPORTHTML(\"https://example.com/stats\", \"table\", 1)\n\n' Excel: Data → From Web → paste the URL → pick the table\n\n# Python (pandas)\npd.read_html(\"https://example.com/stats\")[0].to_csv(\"table.csv\", index=False)" },
          "Those fetch the live page, which works for public pages. Pasting HTML here also works for pages behind a login, intranet pages and saved files. For JSON instead of CSV, use Table to JSON. To turn CSV into an HTML table, use CSV to HTML Table.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert an HTML table to CSV?", a: "Copy the table's HTML (Inspect → Copy outerHTML), paste it here, and download the CSV. Each row becomes a CSV line, with the text of every cell." },
      { q: "How do I copy a table from a website into Excel?", a: "Extract it here as CSV, or use Excel's Data → From Web with the page URL. In Google Sheets, =IMPORTHTML(url, \"table\", 1) pulls in public tables directly." },
      { q: "What if the page has several tables?", a: "Only the first <table> in the pasted HTML is converted. Inspect and copy the specific table you want." },
      { q: "Are links kept?", a: "Only their text is kept; the URLs are dropped. For URLs, use the URL Extractor on the same HTML." },
      { q: "How are merged cells handled?", a: "colspan and rowspan aren't expanded, so those rows may have fewer cells. Fix them in your spreadsheet afterwards." },
      { q: "Is my HTML uploaded?", a: "No. It's parsed in your browser." },
    ],
  },
};
