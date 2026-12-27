import type { Guide } from "./types";

/** Exercises use public/samples/v1/order.pdf. Keep the figures in sync with the export tests. */
export const OFFICE_GUIDES: Record<string, Guide> = {
  "pdf-to-excel": {
    intro: [
      "PDF places letters and figures at positions on a page. An Excel sheet needs a row and a column for each value. The converter looks for words and numbers that line up across several rows, then places them in cells. A wrapped description or a subtotal that spans columns can throw that alignment off.",
      "Try selecting a number in the PDF first. If you can copy it as digits, it is a good candidate for extraction. A photograph of a statement needs text recognition (OCR) before you can calculate with it.",
    ],
    steps: [
      "Choose a PDF or select Try a sample file to load a four-page print order.",
      "Start with Tables only. Leave Put every page in one sheet off for the exercise below.",
      "Select Convert to XLSX. Check the number of tables and the first rows in the preview.",
      "Download the workbook. Compare the first code, last amount and sum with the source before using the figures.",
    ],
    sections: [
      {
        h: "Check a refund and a code with leading zeros",
        body: [
          "The sample has four pages but only one table. With the default settings, the workbook contains one sheet called Page 1. Its five rows include the header. The amount is already the total for each line, so multiplying by Units would count the quantity twice.",
          { table: { columns: ["Check in the sample workbook", "Expected result", "What it tells you"], rows: [
            ["A2", "0012", "The poster code keeps both leading zeros."],
            ["=ISTEXT(A2)", "TRUE", "The code is an identifier, even though it contains only digits."],
            ["D5", "−5", "The print credit reduces the bill."],
            ["=COUNT(D2:D5)", "4", "Each amount is numeric and can be included in a sum."],
            ["=SUM(D2:D5)", "85", "48 + 27 + 15 − 5. A total of 90 misses the credit and 95 adds it."],
          ] } },
          "Enter the formulas in empty cells outside the table. These references apply to the default export. A combined sheet adds page labels above the rows, so select the amount range again if you change modes.",
        ],
      },
      {
        h: "When a row is missing or a column slides sideways",
        body: [
          { list: [
            "If a line runs onto the next printed page, compare the last two rows of one page with the first two of the next. Look for an amount paired with the wrong description.",
            "If a page is absent, switch to All text, line by line. Tables only skips pages without a detected table when another page has one. If the whole file has no recognizable table, the converter tries the text layout automatically.",
            "If you see a heading in the middle of a combined sheet, keep the page label until you reconcile the amounts. Then remove page labels and repeated headers from a copy before sorting.",
            "For a report made mostly of paragraphs, try PDF to Word. To check the underlying text without any cells, open PDF to Text.",
          ] },
        ],
      },
    ],
    faq: [
      { q: "Will totals recalculate if I change a cell?", a: "A number printed in a PDF carries no spreadsheet formula. The export keeps the value. Add your own formula in a separate cell and compare it with the printed total before editing." },
      { q: "Why are there fewer sheets than PDF pages?", a: "Tables only can skip cover sheets, images and pages of notes. Check the page numbers in the sheet names. Use the all-text mode to include selectable text outside tables." },
      { q: "What should I check before sorting transactions?", a: "Save an untouched copy. Check the first and last transaction on every page, the signs of credits, and any dates or codes. Sort the whole rectangular table so amounts stay with their descriptions." },
    ],
  },
  "pdf-to-word": {
    intro: [
      "Choose the conversion mode by deciding what you have to change. For a correction to one sentence, use Editable text. For a signed layout you only need to show in a report, use Exact look. Each page in that mode is a picture inside the DOCX.",
      "A PDF can position each word independently. In editable mode the converter uses spacing and alignment to rebuild paragraphs and tables. A line can wrap differently when Word substitutes a font or changes a page margin.",
    ],
    steps: [
      "Choose your PDF or select Try a sample file to use the four-page print order.",
      "For the first run, choose Editable text. Leave Keep images and Start each PDF page on a new page switched on.",
      "Select Convert to DOCX. Download the result and open it in your word processor.",
      "Use the checks below to compare editable text with an image of the same page. Save the file under a new name before you make changes.",
    ],
    sections: [
      {
        h: "Try three edits on the sample order",
        body: [
          "The sample contains a table, a colour proof and a delivery instruction. The editable export should show one table and one image in the result panel. These three checks reveal more than comparing the page counts.",
          { table: { columns: ["Find in the DOCX", "Try this", "Check the result"], rows: [
            ["Posters", "Click the cell immediately to its left.", "You can place the cursor inside 0012. The last amount still reads −5."],
            ["Colour proof", "Select the landscape graphic.", "Only the graphic is selected. The sentence underneath stays separate."],
            ["Delivery notes", "Replace Tuesday with Thursday.", "The new sentence still names studio A. The text above and below remains editable."],
          ] } },
          "Run the same order in Exact look mode. Selecting the word Tuesday now selects the page image. Increasing the image resolution can improve fine print, but it will not turn that image into editable letters.",
        ],
      },
      {
        h: "Keep a layout or recover the text",
        body: [
          { list: [
            "For a form or poster, start with Exact look at 150 DPI. Try 220 DPI if small lettering is hard to read. A larger image also needs more memory and storage.",
            "For a report that will be rewritten, switch off the page break option if you want the text to flow. Check the reading order wherever the design has columns or sidebars.",
            "For a page that looks like a scan, try copying a sentence with PDF to Text. If the page has no readable text layer, run OCR on the original before converting again.",
            "For an order you want to total, use PDF to Excel and check the amount column. If only a few pages matter, use Extract PDF Pages to make a smaller test file.",
          ] },
        ],
      },
    ],
    faq: [
      { q: "Why did the number of pages change in Word?", a: "Editable paragraphs flow to fit the font, margins and paper size in Word. Starting each PDF page on a new page preserves a break between sections, but one long section can still spill onto another page." },
      { q: "What happened to a repeated page number or running header?", a: "The editable converter tries to leave repeated headers and footers out of the main text. Compare the first and last pages, then add a Word header or page number if you need it on every sheet." },
      { q: "Can I convert a single chapter?", a: "Save just the chapter with Extract PDF Pages, including the page where its last paragraph ends. Convert that smaller PDF to make it easier to check column order, footnotes and illustrations." },
    ],
  },
};
