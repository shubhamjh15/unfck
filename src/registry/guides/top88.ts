import type { Guide } from "./types";

/** Batch 88 (spreadsheet tools; behaviour verified in the data processors). */
export const TOP_GUIDES_88: Record<string, Guide> = {
  "json-to-excel": {
    title: "JSON to Excel (.xlsx) Converter",
    description: "Convert a JSON array of objects into an Excel .xlsx workbook: keys become columns, nested objects are flattened, and numbers are typed. No upload.",
    intro: [
      "API responses, database exports and app data come as JSON, while managers, accountants and clients live in Excel. Turning an array of objects into a clean spreadsheet by hand isn't practical past a handful of records.",
      "Paste JSON or open a .json file and download an .xlsx. Each object becomes a row, and every key across all objects becomes a column, even keys that only some objects have. Nested objects are flattened into columns like address.city, numbers are stored as numbers, and leading-zero codes stay as text.",
    ],
    steps: [
      "Paste the JSON: an array of objects, or an object containing one (like an API response with a data array).",
      "Preview the table.",
      "Download the .xlsx workbook.",
    ],
    sections: [
      {
        h: "How JSON maps to columns",
        body: [
          {
            table: {
              columns: ["JSON", "In Excel"],
              rows: [
                ["[ {…}, {…} ]", "One row per object"],
                ["{ \"data\": [ … ], \"total\": 50 }", "The first array found (data) is used"],
                ["\"address\": { \"city\": \"Lisbon\" }", "A column named address.city"],
                ["Arrays of objects inside a record", "Columns per index (orders.0.id, orders.1.id)"],
                ["Arrays of plain values", "One cell, joined with “; ”"],
                ["Missing key in some records", "An empty cell"],
                ["null", "An empty cell"],
              ],
            },
          },
          "Columns appear in the order keys are first seen. To get a CSV instead, use JSON to CSV. To check the structure before converting, the JSON Table Viewer shows the same table on screen. For CSV data, use CSV to Excel.",
        ],
      },
      {
        h: "In code",
        body: [
          { code: "# Python (pandas)\nimport pandas as pd, json\npd.json_normalize(json.load(open(\"data.json\"))).to_excel(\"data.xlsx\", index=False)\n\n// JavaScript (SheetJS, which this tool uses)\nconst ws = XLSX.utils.json_to_sheet(rows);\nconst wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, \"Sheet1\");\nXLSX.writeFile(wb, \"data.xlsx\");" },
        ],
      },
    ],
    faq: [
      { q: "How do I convert JSON to Excel?", a: "Paste the JSON or open the file here and download the .xlsx. Each object becomes a row, keys become columns, and nested objects are flattened into dot-path columns." },
      { q: "What if my JSON is an object, not an array?", a: "If it contains an array (like { \"data\": [ … ] }), that array is used. A single object becomes one row." },
      { q: "How are nested objects handled?", a: "They're flattened: { \"address\": { \"city\": \"Lisbon\" } } becomes an address.city column. Arrays of plain values are joined into one cell." },
      { q: "How do I open JSON in Excel directly?", a: "Excel 365 can: Data → Get Data → From File → From JSON, then expand records in Power Query. Converting here is quicker for one-off files." },
      { q: "Are numbers stored as numbers?", a: "Yes. Numeric values become number cells you can sum and chart, while codes with leading zeros stay as text." },
      { q: "Is my data uploaded?", a: "No. The workbook is built in your browser." },
    ],
  },

  "excel-sheet-extractor": {
    title: "Excel Sheet Extractor: Every Sheet to CSV",
    description: "Save every sheet of an Excel workbook (.xlsx, .xls or .ods) as its own CSV file in one go, as UTF-8 with blank rows skipped. No Excel needed.",
    intro: [
      "Excel's Save As → CSV only saves the active sheet. For a workbook with twelve monthly sheets, that's twelve rounds of clicking, renaming and re-saving, and it needs Excel installed.",
      "Drop a workbook and get one CSV per sheet, named workbook-SheetName.csv. Each file is UTF-8 with a byte-order mark, so accents and non-Latin text open correctly in Excel, and blank rows are skipped.",
    ],
    steps: [
      "Drop the .xlsx, .xls or .ods file.",
      "Download the CSV files, one per sheet.",
    ],
    sections: [
      {
        h: "What's in each CSV",
        body: [
          {
            list: [
              "**Displayed values:** what the cells show, including formula results. The formulas themselves aren't included; list them with the Spreadsheet Formula Viewer.",
              "**Formatting is dropped:** CSV has no colours, fonts or merged cells. A merged cell's value appears in its top-left cell only.",
              "**Hidden sheets** are exported too.",
              "**File names:** characters not allowed in file names (\\ / : * ? \" < > |) in sheet names become underscores.",
            ],
          },
          "To convert one sheet with more control, use Excel to CSV. To stack all sheets into a single table, use Combine Excel Sheets into One. To merge several workbooks into one file, use the Excel Workbook Merger.",
        ],
      },
      {
        h: "In code",
        body: [
          { code: "# Python (pandas)\nfor name, df in pd.read_excel(\"book.xlsx\", sheet_name=None).items():\n    df.to_csv(f\"book-{name}.csv\", index=False)\n\n# LibreOffice (headless, all sheets, version 7.2+)\nsoffice --headless --convert-to 'csv:Text - txt - csv (StarCalc):44,34,UTF8,1,,0,false,true,false,false,false,-1' book.xlsx" },
        ],
      },
    ],
    faq: [
      { q: "How do I save all Excel sheets as separate CSV files?", a: "Drop the workbook here and you'll get one CSV per sheet. Excel itself saves only the active sheet as CSV, so it takes one Save As per sheet." },
      { q: "Are formulas exported?", a: "Their calculated values are, as last saved in the file. The formulas themselves aren't part of CSV. Use the Spreadsheet Formula Viewer to list them." },
      { q: "Will accents and special characters survive?", a: "Yes. Each CSV is UTF-8 with a BOM, so Excel and other programs read accented and non-Latin characters correctly." },
      { q: "Does it work with .xls and .ods files?", a: "Yes. Old Excel .xls, modern .xlsx and LibreOffice .ods are all read." },
      { q: "Are hidden sheets included?", a: "Yes. Every sheet in the workbook is exported, visible or hidden." },
      { q: "Is my workbook uploaded?", a: "No. It's read in your browser with SheetJS." },
    ],
  },

  "excel-sheet-merger": {
    title: "Excel Workbook Merger: Combine Workbooks",
    description: "Combine sheets from several Excel workbooks (.xlsx, .xls, .ods) into one .xlsx, each sheet kept separate and named after its file. Nothing uploaded.",
    intro: [
      "Monthly reports from different people, one workbook per region, exports from several systems: you want them all in a single file with one tab each, without opening every workbook and moving sheets by hand.",
      "Drop several workbooks and download merged.xlsx. Every sheet from every file becomes a tab, named after its source file and sheet (such as “sales-jan-Sheet1”), in the order the files were added.",
    ],
    steps: [
      "Drop two or more .xlsx, .xls or .ods files (or one, to re-save it as .xlsx).",
      "Download merged.xlsx.",
      "Check the tab names and order in Excel.",
    ],
    sections: [
      {
        h: "What's kept",
        body: [
          {
            table: {
              columns: ["Kept", "Not kept"],
              rows: [
                ["Cell values: numbers, text, dates as stored", "Formulas (their last calculated values are kept)"],
                ["Every sheet from every file", "Formatting, colours, column widths"],
                ["Sheet order: file by file", "Charts, images, pivot tables, macros"],
              ],
            },
          },
          "Tab names use the first 15 characters of the file name plus the sheet name, since Excel limits tab names to 31 characters. That keeps the source of each sheet obvious.",
        ],
      },
      {
        h: "Merge sheets or stack data?",
        body: [
          "This tool keeps each sheet as its own tab. If you want all the rows in one long table (12 monthly sheets with the same columns becoming one sheet), use Combine Excel Sheets into One. To split a workbook into CSVs instead, use the Excel Sheet Extractor.",
          "In Excel itself, Move or Copy Sheet (right-click a tab) does the same one sheet at a time, and Power Query (Data → Get Data → From Folder) can combine many files with the same layout.",
        ],
      },
    ],
    faq: [
      { q: "How do I merge multiple Excel files into one?", a: "Drop the workbooks here and download merged.xlsx. Each sheet from each file becomes its own tab, named after the source file." },
      { q: "Are formulas kept?", a: "No, their values are. Merged sheets contain the last calculated values. Keep the originals if you need the formulas." },
      { q: "Is formatting kept?", a: "No. Only cell data is copied. Colours, widths, charts and macros aren't carried over." },
      { q: "How do I combine all sheets into one sheet?", a: "Use Combine Excel Sheets into One, which stacks rows from every sheet into a single table, with one header." },
      { q: "Can I merge .xls and .ods files too?", a: "Yes. Old .xls, .xlsx and LibreOffice .ods can be mixed; the result is .xlsx." },
      { q: "Are my files uploaded?", a: "No. Merging happens in your browser." },
    ],
  },

  "spreadsheet-info": {
    title: "Spreadsheet Metadata Viewer: Sheets, Size, Author",
    description: "See inside an Excel or ODS workbook: each sheet's used range, size, formula count and merged cells, plus the author, created date and last editor.",
    intro: [
      "Before sharing, auditing or importing a workbook, it helps to know what's in it. How many sheets, including hidden ones? How big is each? Are there formulas, or just values? Merged cells that will break an import? And who created and last edited it? That metadata travels with the file.",
      "Drop an .xlsx, .xls or .ods file and get a table with one row per sheet (used range, rows, columns, formulas and merged cells), plus the workbook's author, created date and “modified by” name.",
    ],
    steps: [
      "Drop the spreadsheet.",
      "Read the per-sheet table and the author and date stats.",
    ],
    sections: [
      {
        h: "Why it's useful",
        body: [
          {
            list: [
              "**Before importing:** merged cells and stray data far outside the expected range (a used range of A1:XFD1048576) cause trouble. Spot them here.",
              "**Before sharing:** the author and “modified by” fields contain real names. Check whether you want them in a file going to a client. Clear them in Excel under File → Info → Check for Issues → Inspect Document.",
              "**Auditing:** the formula count tells you whether a sheet is calculated or just pasted values. List the formulas with the Spreadsheet Formula Viewer.",
              "**Hidden sheets** are listed too.",
            ],
          },
          "To export the sheets, use the Excel Sheet Extractor. To find repeated rows, use the Spreadsheet Duplicate Finder. For PDF metadata, use the PDF Metadata Viewer.",
        ],
      },
    ],
    faq: [
      { q: "How do I see an Excel file's metadata?", a: "Drop it here for the sheet list, sizes, formula and merged-cell counts, author, created date and last editor. In Excel, File → Info shows the properties." },
      { q: "How do I find hidden sheets?", a: "Every sheet, hidden or not, is listed here. In Excel, right-click any tab → Unhide shows hidden sheets (very hidden ones need the VBA editor)." },
      { q: "Why is the used range so large?", a: "Something was typed or formatted far from the data, which inflates the range and the file size. Delete the extra rows and columns in Excel and save again." },
      { q: "How do I remove the author name from an Excel file?", a: "In Excel: File → Info → Check for Issues → Inspect Document → Remove All under Document Properties and Personal Information." },
      { q: "Does it read .xls and .ods?", a: "Yes. .xlsx, legacy .xls and LibreOffice .ods are supported." },
      { q: "Is my file uploaded?", a: "No. It's read in your browser." },
    ],
  },

  "spreadsheet-formula-viewer": {
    updated: "2026-12-29",
    title: "Spreadsheet Formula Viewer: List Every Formula",
    description: "List every formula in an Excel or ODS workbook with its sheet, cell address and last calculated value. Audit models, find broken references and document logic.",
    intro: [
      "Inheriting someone else's spreadsheet model means figuring out what's calculated, and how. Clicking cell by cell, or toggling Show Formulas sheet by sheet, doesn't scale for a workbook with hundreds of formulas.",
      "The count covers the workbook. The preview lists up to 5,000 formulas with the sheet, cell address and saved value. A saved result can be stale if you edited inputs without recalculating.",
    ],
    steps: [
      "Drop the .xlsx, .xls or .ods file.",
      "Search the preview for a function or a reference such as Budget!C6. Check the total count to see whether every formula is visible.",
    ],
    sections: [
      {
        h: "What to look for",
        body: [
          {
            list: [
              "**Errors in cached values:** #REF!, #DIV/0!, #N/A and #VALUE! show broken references and bad inputs.",
              "**Hard-coded numbers inside formulas** (=B2*1.18) that should be in a labelled input cell.",
              "**External links:** formulas referencing [OtherBook.xlsx] break when the file is moved.",
              "**Inconsistent formulas** down a column: one row that differs from its neighbours is often a mistake.",
              "**Volatile functions** (NOW, TODAY, INDIRECT, OFFSET) that recalculate constantly and slow big models.",
            ],
          },
          "Cached values are whatever the file stored when it was last saved. They won't reflect changes made since unless the file was recalculated and saved again.",
        ],
      },
      {
        h: "In Excel itself",
        body: [
          "Press Ctrl+` (Formulas → Show Formulas) to see formulas in the grid. Formulas → Trace Precedents and Dependents draws arrows between cells, and Go To Special → Formulas selects them all. The Inquire add-in (Excel Pro Plus) produces a full workbook analysis. This viewer lists everything across all sheets at once, without Excel. To export the values to CSV, use the Excel Sheet Extractor. For sheet sizes and formula counts per sheet, see the Spreadsheet Metadata Viewer.",
        ],
      },
    ],
    faq: [
      { q: "How do I see all formulas in an Excel workbook?", a: "Drop it here for a list of every formula across all sheets, with cell addresses and cached values. In Excel, Ctrl+` shows formulas for the current sheet." },
      { q: "How do I find #REF! errors?", a: "Search this page for #REF! after loading the workbook. Cells whose cached value is an error are listed with their formulas, so you can see the broken reference." },
      { q: "What is the cached value?", a: "The result Excel stored when the file was last saved. This tool reads it instead of recalculating, so it matches what the author last saw." },
      { q: "Does it support .xls and .ods?", a: "Yes. .xlsx, legacy .xls and LibreOffice .ods formulas are listed." },
      { q: "Is there a limit?", a: "The table shows up to 5,000 formulas; the total count is always shown." },
      { q: "Is my workbook uploaded?", a: "No. It's read in your browser." },
    ],
  },

  "spreadsheet-duplicate-finder": {
    updated: "2026-12-29",
    title: "Spreadsheet Duplicate Finder (Excel & CSV)",
    description: "Find duplicate rows in an Excel, ODS or CSV file without changing it: groups of matching rows with their row numbers. Compare all or chosen columns.",
    intro: [
      "Two rows can refer to the same order but differ in the shipping address. Comparing every cell misses that pair. Start with the order ID, then inspect the lines on the original sheet.",
      "Choose one sheet per run. The preview shows up to 500 groups. The CSV row index includes every group without exporting the cell values.",
    ],
    steps: [
      "Choose an Excel, ODS, CSV or TSV file. For a workbook, enter the exact tab name or leave it blank for the first tab.",
      "If the first nonempty row contains data, switch off the heading option. For example, entries on rows 1 and 2 can then form a pair.",
      "Enter headings or column numbers separated by commas, such as Email, City or 2, 4. Leave the field empty to compare the whole row.",
      "Select Find duplicates. Review the original row numbers and download the CSV index if you need to work through a longer list.",
    ],
    sections: [
      {
        h: "Reading the results",
        body: [
          {
            list: [
              "**Duplicate groups:** how many sets of matching rows there are.",
              "**Rows involved:** the total number of rows in those groups.",
              "**Row numbers** keep the gaps in the original sheet. In a CSV, one quoted cell can span two lines in a text editor and still count as one spreadsheet row.",
              "**Matching** trims spaces from each end. By default Ana and ANA match. Turn on Match letter case to keep them separate. A gap inside a name still matters.",
            ],
          },
          "To remove the duplicates from a CSV, keeping the first of each, use the CSV Duplicate Row Remover. For a quick look at the whole file, use the CSV Viewer.",
        ],
      },
      {
        h: "Finding duplicates in Excel and Google Sheets",
        body: [
          { code: "' Excel: highlight duplicates\nHome → Conditional Formatting → Highlight Cells Rules → Duplicate Values\n\n' Flag duplicate rows by one column\n=COUNTIF($B$2:$B$1000, B2) > 1\n\n' Google Sheets: count by key\n=COUNTIF(B:B, B2)" },
          "Conditional formatting works on single columns. For whole-row duplicates, add a helper column joining the fields (=B2&\"|\"&C2) and check that, or use this tool.",
        ],
      },
    ],
    faq: [
      { q: "How do I find duplicates in Excel without deleting them?", a: "Drop the file here. Duplicate rows are grouped with their row numbers and nothing is changed. In Excel, Conditional Formatting → Duplicate Values highlights them in one column." },
      { q: "Can I find duplicates based on one column?", a: "Yes. Enter the column name or number, such as email. Rows with the same value there are grouped, even if other columns differ." },
      { q: "Why are two rows with missing emails left out?", a: "When you compare Email alone, a blank email gives you no identifying value. The default skips such rows. Turn off Skip rows when all selected fields are blank to group rows with missing keys. Completely empty rows are always ignored." },
      { q: "Which sheet is checked?", a: "The exact tab named in Workbook sheet, or the first tab if you leave it empty. The report names the tab it checked. To look for repeats between tabs, combine the rows into one sheet first." },
      { q: "Why are there three rows involved but only two repeats?", a: "For a group on rows 2, 7 and 9, all three rows share the same comparison value. If you keep the first, the other two are repeats. The report never chooses which row you should keep." },
      { q: "Is my file uploaded?", a: "No. It's analysed in your browser." },
    ],
  },
};
