import type { Guide } from "./types";

/** Batch 82 (behaviour verified in the pdf and image processors). */
export const TOP_GUIDES_82: Record<string, Guide> = {
  "pdf-to-html": {
    title: "PDF to HTML: Turn a PDF into a Readable Web Page",
    description: "Convert a PDF's text into a clean, responsive HTML page: one section per page, real paragraphs, readable type. Good for publishing and accessibility.",
    intro: [
      "PDFs are awkward on the web: they're hard to read on phones, search engines index them poorly, and screen readers struggle with many of them. Sometimes you want the content as a plain web page you can publish, edit or restyle.",
      "Choose a PDF and get a self-contained HTML file: each PDF page becomes a <section>, its paragraphs become <p> elements, and simple readable styling (a serif body and a comfortable line length) is included. Copy the HTML or download the .html file.",
    ],
    steps: [
      "Choose the PDF.",
      "Preview or copy the HTML.",
      "Download the .html file, or paste the <section> blocks into your CMS or site.",
    ],
    sections: [
      {
        h: "What you get, and what you don't",
        body: [
          {
            table: {
              columns: ["Kept", "Not kept"],
              rows: [
                ["All text, in reading order", "Exact visual layout and positioning"],
                ["Paragraphs (lines joined back together)", "Images and charts"],
                ["Page boundaries, as <section aria-label=\"Page N\">", "Fonts, colours, columns"],
                ["Special characters, escaped safely", "Tables (they become paragraphs)"],
              ],
            },
          },
          "This is a content conversion, not a pixel-perfect replica. That's usually what you want for the web: text that reflows on phones, can be restyled, and is searchable. If the PDF is a scan, there's no text to extract; you'll need OCR first.",
        ],
      },
      {
        h: "Converting “without losing formatting”",
        body: [
          "If you need the HTML to look exactly like the PDF, with absolute positioning, embedded fonts and images, use a layout-preserving converter such as pdf2htmlEX, or Adobe Acrobat's export (File → Export a PDF → HTML Web Page). The output is heavy and hard to edit, but visually faithful. For most publishing, a clean text conversion like this one is better: lighter, accessible and easy to style.",
          { code: "# Python: text with simple structure\nimport fitz  # PyMuPDF\nhtml = \"\".join(page.get_text(\"html\") for page in fitz.open(\"file.pdf\"))\n\n# Command line (Poppler)\npdftohtml -s -noframes file.pdf out.html" },
          "For Markdown with detected headings, use PDF to Markdown. For plain text, use PDF to Text. To embed the original PDF in a page instead, use <iframe src=\"file.pdf\"> or <object data=\"file.pdf\" type=\"application/pdf\">.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert a PDF to HTML?", a: "Choose the PDF here and download the .html file. Text and paragraphs are converted into a clean, responsive page, with each PDF page in its own section." },
      { q: "Will the HTML look exactly like the PDF?", a: "No. This tool converts content, not layout, so fonts, images, columns and exact positions aren't reproduced. For a visual replica, use pdf2htmlEX or Acrobat's HTML export." },
      { q: "How do I convert PDF to HTML in Python?", a: "PyMuPDF's page.get_text(\"html\") produces positioned HTML, and pdfminer.six or pdfplumber give text you can wrap in your own tags. Poppler's pdftohtml works from the command line." },
      { q: "How do I add a PDF to an HTML page?", a: "To show the PDF itself, embed it: <iframe src=\"doc.pdf\" width=\"100%\" height=\"800\"></iframe>, or simply link to it. To publish the content as a real web page, convert it here." },
      { q: "Why is the output empty?", a: "The PDF is probably a scan, which contains images of pages and no text layer. It needs OCR before text can be extracted." },
      { q: "Is my PDF uploaded?", a: "No. Text is extracted in your browser with PDF.js." },
    ],
  },

  "pdf-info": {
    title: "PDF Document Info: Pages, Size, Version, Fields",
    description: "See a PDF's page count, first-page size (and whether it's A4 or Letter), PDF version, number of form fields, title and file size, for one PDF or a whole batch.",
    intro: [
      "Before you send, print, upload or process a PDF, a few facts matter. How many pages is it? What paper size? Which PDF version (some portals reject newer ones)? Is it a fillable form? What title shows in browser tabs and search results?",
      "Drop one or more PDFs and get a row per file: pages, first-page size in mm with the paper name, PDF version, number of form fields, document title and file size. It's handy for checking a batch before submitting it anywhere.",
    ],
    steps: [
      "Drop one or more PDFs.",
      "Read the table: one row per file.",
      "Follow up with the specific tool you need (see below).",
    ],
    sections: [
      {
        h: "What each column tells you",
        body: [
          {
            table: {
              columns: ["Column", "Why it matters"],
              rows: [
                ["Pages", "Printing cost, upload limits, page-count requirements"],
                ["First page size", "A4 vs Letter, landscape, or an odd scanned size. Only the first page is shown here"],
                ["PDF version", "From the file header (%PDF-1.7 and so on). Some old systems and PDF/A workflows care"],
                ["Form fields", "More than 0 means fillable fields exist"],
                ["Title", "The document title metadata: shown in browser tabs and search results instead of the file name"],
                ["Size", "Email and upload limits"],
              ],
            },
          },
          "For every page's size, use the PDF Page Size Checker. For author, creator app and dates, use the PDF Metadata Viewer, and change them with Edit PDF Metadata. To list the form fields themselves, use the PDF Form Field Viewer. For just the page count of many files, use the PDF Page Counter.",
        ],
      },
      {
        h: "Checking document properties in Acrobat and browsers",
        body: [
          "In Adobe Acrobat or Reader, File → Properties (Ctrl+D) shows the description, page size, version and fonts for one file at a time. On a Mac, Preview's Tools → Show Inspector does similar. Browsers' built-in viewers show little of this. To remove or hide document properties before sharing, clear the metadata with Edit PDF Metadata.",
        ],
      },
    ],
    faq: [
      { q: "How do I check a PDF's document properties?", a: "Drop it here for pages, page size, PDF version, form fields, title and file size. In Adobe Reader, press Ctrl+D (File → Properties) for one file at a time." },
      { q: "How do I find out which PDF version a file is?", a: "It's in the first bytes of the file (%PDF-1.4, %PDF-1.7, %PDF-2.0), shown here in the PDF version column. Acrobat shows it under File → Properties." },
      { q: "How can I tell if a PDF has fillable fields?", a: "Look at the Form fields column. Any number above 0 means it has fillable fields. List them with the PDF Form Field Viewer." },
      { q: "How do I change a PDF's title or author?", a: "Use Edit PDF Metadata to set or clear the title, author, subject and keywords. Acrobat has the same under File → Properties → Description." },
      { q: "Can I check many PDFs at once?", a: "Yes. Drop a batch and you get one row per file, which is useful before uploading a set of documents somewhere with strict rules." },
      { q: "Are my PDFs uploaded?", a: "No. They're read in your browser." },
    ],
  },

  "pdf-form-field-viewer": {
    title: "PDF Form Field Viewer: List Every Fillable Field",
    description: "List every fillable field in a PDF form, with its exact name, type (text, checkbox, dropdown, radio), current value, and whether it's read-only or required.",
    intro: [
      "Developers filling PDF forms automatically need the exact internal field names (“applicant_dob”, not “Date of birth”). Reviewers want to see what's been filled in, or whether a form is fillable at all. And sometimes fields exist but are hidden or invisible on the page.",
      "Choose a PDF form and get a table of every AcroForm field: its full name, its type (text, checkbox, radio group, dropdown, option list, button or signature), its current value, and whether it's read-only or required.",
    ],
    steps: [
      "Choose the PDF form.",
      "Read the table of fields, types, values and flags.",
      "Copy the field names into your filling script or mapping sheet.",
    ],
    sections: [
      {
        h: "Reading the table",
        body: [
          {
            table: {
              columns: ["Column", "Meaning"],
              rows: [
                ["Name", "The field's fully qualified name, the key automation tools use. Dotted names (person.address.city) reflect nested field groups"],
                ["Type", "TextField, CheckBox, RadioGroup, Dropdown, OptionList, Button or Signature"],
                ["Value", "The current text; ☑ checked / ☐ unchecked for checkboxes; the selected options for lists"],
                ["Read-only", "Users can't edit it"],
                ["Required", "The form expects it to be filled before submitting"],
              ],
            },
          },
          "To check many PDFs for forms at once, PDF Document Info counts the fields in each file. If the table is empty, the PDF has no interactive fields. It may be a flattened form, or a scan with boxes printed on the page. Those can only be filled by adding text on top.",
        ],
      },
      {
        h: "Filling forms automatically with the field names",
        body: [
          { code: "// JavaScript (pdf-lib)\nconst form = pdfDoc.getForm();\nform.getTextField(\"applicant_name\").setText(\"Ana Silva\");\nform.getCheckBox(\"agree\").check();\n\n# Python (pypdf)\nwriter.update_page_form_field_values(writer.pages[0], {\"applicant_name\": \"Ana Silva\"})" },
          "Making a hidden field visible needs a PDF editor: in Acrobat, Prepare Form → right-click the field → Properties → General → Form field: Visible. Once a form is filled, Flatten PDF Form turns the fields into fixed page content so values can't be changed and look the same everywhere.",
        ],
      },
    ],
    faq: [
      { q: "How do I see the field names in a PDF form?", a: "Choose the PDF here; every fillable field is listed with its exact internal name and type. In Acrobat, Prepare Form shows the names when you select fields." },
      { q: "How do I know if a PDF is fillable?", a: "If this tool lists any fields, it's fillable. An empty list means there are no interactive fields: the boxes are just printed graphics." },
      { q: "How do I make a fillable field visible in a PDF?", a: "Open it in a form editor such as Acrobat's Prepare Form, open the field's Properties, and set Form field to Visible on the General tab. This viewer lists hidden fields too, so you can find their names." },
      { q: "What field types are there?", a: "Text fields, checkboxes, radio groups, dropdowns, option lists, buttons and signature fields. The table shows each field's type and current value." },
      { q: "Can I fill the form here?", a: "This tool reads fields only. Fill forms in your PDF viewer, which most support, or with pdf-lib or pypdf using the names listed here. Then use Flatten PDF Form to lock the values in." },
      { q: "Is my form uploaded?", a: "No. It's read in your browser, so personal data in filled forms stays on your device." },
    ],
  },

  "txt-to-pdf": {
    title: "Text to PDF: Convert TXT to a Clean PDF",
    description: "Turn plain text or a .txt file into a paginated PDF with your choice of font (Sans, Serif or Mono), font size, margins, and A4, Letter, Legal, A5 or A3 pages.",
    intro: [
      "Notes, logs, code, transcripts, poems, emails saved as .txt: plain text is easy to write but awkward to send, print or submit where a PDF is required.",
      "Paste text or open a .txt file, pick the page size, font (Sans/Helvetica, Serif/Times or Mono/Courier), font size and margins, and download a properly paginated PDF. Long lines wrap and pages break automatically.",
    ],
    steps: [
      "Paste the text, or open a .txt file.",
      "Choose Page size (A4, US Letter, Legal, A5, A3), Font, Font size (11 by default) and Margin (20 mm by default).",
      "Create the PDF and download it.",
    ],
    sections: [
      {
        h: "Picking settings",
        body: [
          {
            table: {
              columns: ["Use", "Suggested settings"],
              rows: [
                ["Letters, notes, essays", "Serif, 11–12 pt, 20–25 mm margins"],
                ["Code, logs, ASCII tables", "Mono, 9–10 pt, so columns line up"],
                ["Large-print handouts", "Sans, 14–16 pt"],
                ["Booklets and small prints", "A5, 10 pt, 15 mm margins"],
              ],
            },
          },
          "The built-in PDF fonts cover Latin alphabets: English, Western and Central European languages. For Greek, Cyrillic, Arabic, Chinese, Japanese, emoji or other scripts, use Markdown to PDF, which renders any characters your browser can display.",
        ],
      },
      {
        h: "Other ways to make a PDF from text",
        body: [
          {
            list: [
              "**Windows:** open the file in Notepad → File → Print → Microsoft Print to PDF.",
              "**Mac:** open it in TextEdit → File → Export as PDF.",
              "**iPhone/Android:** in Files or a notes app, Share → Print → pinch out on the preview (iPhone) or choose Save as PDF (Android).",
            ],
          },
          "For formatted documents with headings, lists and tables, write Markdown and use Markdown to PDF. For a Word document, use Word to PDF. For a web page or HTML, use HTML to PDF.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert a TXT file to PDF?", a: "Open the .txt file (or paste the text) here, choose page size, font and margins, and download the PDF. On Windows you can also print from Notepad to “Microsoft Print to PDF”." },
      { q: "How do I convert text to PDF on iPhone?", a: "Paste the text into this page in Safari and download the PDF. Or, from Notes, use Share → Print, pinch out on the preview to open it as a PDF, and save it." },
      { q: "Can I use a monospace font for code?", a: "Yes. Choose Mono (Courier). Every character has the same width, so code indentation and text tables line up." },
      { q: "Why are some characters missing?", a: "The standard PDF fonts only cover Latin-based alphabets. For other scripts or emoji, use Markdown to PDF, which uses your browser's fonts." },
      { q: "Does long text break into pages automatically?", a: "Yes. Lines wrap at the margins and new pages are added as needed, using the page size and margins you choose." },
      { q: "Is my text uploaded?", a: "No. The PDF is generated in your browser." },
    ],
  },

  "png-to-bmp": {
    title: "PNG to BMP Converter (24-bit, Batch)",
    description: "Convert PNG images to 24-bit BMP in your browser, in batches. Transparent areas become white, since BMP has no alpha. With a file size guide.",
    intro: [
      "BMP is the old, uncompressed Windows bitmap format. It's still required by some embedded devices, e-ink readers, LED signs, label printers, microcontroller displays, game mods and legacy Windows programs that can't read PNG.",
      "Drop one or more PNGs and get standard 24-bit BMP files: the most widely supported BMP variant. Transparent areas are filled with white, because 24-bit BMP has no transparency. Nothing is uploaded, and several files can be downloaded together as a ZIP.",
    ],
    steps: [
      "Drop one or more PNG files.",
      "Convert them.",
      "Download each .bmp, or all of them as a ZIP.",
    ],
    sections: [
      {
        h: "What the BMP files are like",
        body: [
          {
            list: [
              "**24-bit colour** (8 bits each for blue, green and red), uncompressed, with the standard 40-byte BITMAPINFOHEADER. Practically everything that reads BMP reads this.",
              "**No transparency:** transparent and semi-transparent pixels are blended onto white. If your device needs a different background, put one in first with Change Image Background Color.",
              "**Resolution tag:** 72 DPI (2835 pixels per metre).",
              "**Metadata** such as EXIF is not carried over.",
            ],
          },
          "It doesn't produce 1-bit, 8-bit (256-colour), 16-bit or 32-bit BMPs. If a device needs those, convert with GIMP (Export As → .bmp, with advanced options) or ImageMagick, for example magick in.png -type Palette BMP3:out.bmp for 8-bit.",
        ],
      },
      {
        h: "How big will the BMP be?",
        body: [
          "BMP is uncompressed, so the size depends only on the dimensions: width × 3 bytes, rounded up to a multiple of 4, times the height, plus a 54-byte header.",
          {
            table: {
              columns: ["Dimensions", "BMP size"],
              rows: [
                ["128 × 128", "≈ 49 KB"],
                ["800 × 600", "≈ 1.4 MB"],
                ["1920 × 1080", "≈ 6.2 MB"],
                ["4000 × 3000", "≈ 36 MB"],
              ],
            },
          },
          "To hit a size limit (some forms ask for a BMP under 100 KB), you have to reduce the dimensions, because there's no quality setting: about 180 × 180 pixels fits in 100 KB. Resize first with the Image Resizer. To go back to a compressed format, use BMP to PNG or BMP to JPG. For other formats, use the Image Converter.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert PNG to BMP?", a: "Drop the PNGs here, convert, and download the 24-bit BMP files. In Windows Paint you can also open the PNG and use File → Save as → BMP picture." },
      { q: "Does BMP support transparency?", a: "Not the 24-bit BMP made here. Transparent areas are filled with white. 32-bit BMPs can hold alpha, but few programs honour it. Use PNG if you need transparency." },
      { q: "How do I convert PNG to a 24-bit BMP?", a: "This tool always outputs 24-bit BMP, which is the common format most devices and programs expect." },
      { q: "How do I convert PNG to an 8-bit or 256-colour BMP?", a: "Use GIMP (Image → Mode → Indexed, then export as BMP) or ImageMagick (magick in.png -type Palette BMP3:out.bmp). This tool only makes 24-bit BMP." },
      { q: "Why is the BMP so much bigger than the PNG?", a: "BMP stores every pixel uncompressed, about 3 bytes per pixel, while PNG compresses losslessly. A 1920×1080 image is about 6.2 MB as BMP." },
      { q: "How do I convert PNG to BMP on a Mac?", a: "Open the PNG in Preview → File → Export, hold Option while clicking the Format menu, and choose Microsoft BMP. Or drop the files here." },
    ],
  },

  "jpg-to-bmp": {
    title: "JPG to BMP Converter (24-bit, Batch)",
    description: "Convert JPG photos to 24-bit BMP in your browser, in batches. See how big the BMP will be, and how to meet “BMP under 100 KB” limits by resizing.",
    intro: [
      "Some systems only accept BMP: older Windows software, embedded displays, e-ink readers, embroidery and cutting machines, label printers, and a few official forms and exam portals. JPG is everywhere else.",
      "Drop one or more JPGs and get standard 24-bit BMP files, the most compatible kind. Several files download together as a ZIP. Conversion happens in your browser, so photos aren't uploaded.",
    ],
    steps: [
      "Drop one or more JPG or JPEG files.",
      "Convert them.",
      "Download the .bmp files, or the ZIP for a batch.",
    ],
    sections: [
      {
        h: "Quality and size",
        body: [
          "Converting to BMP doesn't add any quality loss: the decoded JPG pixels are stored exactly, uncompressed. It can't remove existing JPEG artefacts either; the BMP looks exactly like the JPG. The catch is size. BMP stores every pixel at 3 bytes, so files grow a lot:",
          {
            table: {
              columns: ["Photo", "Typical JPG", "BMP"],
              rows: [
                ["600 × 800", "≈ 80–150 KB", "≈ 1.4 MB"],
                ["1920 × 1080", "≈ 300–800 KB", "≈ 6.2 MB"],
                ["4032 × 3024 (12 MP phone)", "≈ 2–4 MB", "≈ 36.6 MB"],
              ],
            },
          },
        ],
      },
      {
        h: "Meeting “BMP under 100 KB” (or 128 KB, 200 KB)",
        body: [
          "There's no compression setting in a standard BMP, so the only way to shrink it is fewer pixels. File size ≈ width × height × 3 bytes:",
          {
            table: {
              columns: ["Limit", "Largest square image", "Example portrait size"],
              rows: [
                ["100 KB", "≈ 180 × 180", "150 × 220"],
                ["128 KB", "≈ 205 × 205", "170 × 250"],
                ["200 KB", "≈ 260 × 260", "220 × 300"],
              ],
            },
          },
          "Resize the photo to the required dimensions first with the Image Resizer, then convert here. If the form specifies exact pixel dimensions, use those. To convert back, use BMP to JPG. For other formats, use the Image Converter.",
        ],
      },
      {
        h: "On Windows, Mac and in code",
        body: [
          { code: "Windows: open in Paint → File → Save as → BMP picture\nMac: Preview → File → Export → Option-click Format → Microsoft BMP\n\n# ImageMagick\nmagick photo.jpg -resize 180x180 photo.bmp\n\n# Python (Pillow)\nfrom PIL import Image\nImage.open(\"photo.jpg\").convert(\"RGB\").save(\"photo.bmp\")" },
        ],
      },
    ],
    faq: [
      { q: "How do I convert JPG to BMP?", a: "Drop the JPGs here, convert and download the BMP files. In Windows Paint, open the JPG and use File → Save as → BMP picture." },
      { q: "How do I convert JPG to BMP under 100 KB?", a: "Resize the image first. A 24-bit BMP needs about 3 bytes per pixel, so 100 KB allows roughly 180 × 180 pixels, or for example 150 × 220. Resize with the Image Resizer, then convert here." },
      { q: "Does converting JPG to BMP lose quality?", a: "No more than the JPG already lost. BMP stores the decoded pixels exactly, so the image looks identical, just in a much larger file." },
      { q: "What is a 24-bit BMP?", a: "A bitmap with 8 bits each for red, green and blue per pixel (16.7 million colours), uncompressed. It's the standard BMP that almost every program and device can read, and what this tool produces." },
      { q: "How do I convert JPG to BMP on Windows 10?", a: "Open the JPG in Paint and use File → Save as → BMP picture, or drop it here for batch conversion without opening each file." },
      { q: "Are my photos uploaded?", a: "No. Conversion happens in your browser, and EXIF data such as GPS location isn't copied into the BMP." },
    ],
  },
};
