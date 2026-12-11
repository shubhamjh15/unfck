import type { Guide } from "./types";

/** Batch 60 (slug and table examples are real outputs). */
export const TOP_GUIDES_60: Record<string, Guide> = {
  "file-compare": {
    title: "Compare Two Files Byte by Byte (Binary)",
    description: "Check whether two files are identical. Get both SHA-256 hashes, the count of differing bytes and the offset of the first difference. Runs in your browser.",
    intro: [
      "Two files have the same name and the same size, and you need to know whether they are really the same. Maybe it's a download you fetched twice, a backup next to its original, or two firmware builds. A text diff is no use for images, archives or executables. A binary comparison is: it reads both files byte by byte and tells you whether every byte matches.",
      "Drop two files in. The tool hashes both with SHA-256, walks through them in 4 MB chunks, and reports whether they are identical, how many bytes differ and where the first difference is, as a decimal offset and in hex. Neither file is uploaded; all of it happens in your browser.",
    ],
    steps: [
      "Drop or choose the two files to compare. If you add more than two, only the first two are compared.",
      "The first line says “The files are identical.” or where they first differ, for example “first at byte 1,024 (0x400)”.",
      "The stats show each file's size, the number of differing bytes, any length difference, the first differing offset and both SHA-256 hashes.",
      "Open both files in the Hex Viewer and jump to the reported offset to see what changed.",
    ],
    sections: [
      {
        h: "What the result tells you",
        body: [
          {
            table: {
              columns: ["Field", "Meaning"],
              rows: [
                ["Identical", "Yes only if the two SHA-256 hashes match, which means every byte matches and the lengths are equal"],
                ["Size of each file", "In bytes, so a one-byte difference in length is visible"],
                ["Differing bytes", "How many positions hold a different byte, counted over the length the two files share. If the lengths differ, the extra length is shown as well"],
                ["First difference", "The offset (counting from 0) of the first byte that doesn't match. If the shorter file is a prefix of the longer one, this is the end of the shorter file"],
                ["SHA-256 of each file", "The full 64-character hash, to paste into a checksum list or compare with a published value"],
              ],
            },
          },
          "Differing bytes are counted position by position. That makes the count most useful when the files have the same layout, such as two copies of a disk image or two saves of a game. If one file has an extra byte inserted near the start, every later byte shifts by one and nearly all of them count as different, even though only one byte was really added. The first-difference offset is still accurate in that case, and it is usually the number you want.",
        ],
      },
      {
        h: "Good uses for a binary compare",
        body: [
          {
            list: [
              "**Verifying a copy.** Compare a file on a USB stick or NAS with the original before you delete the original.",
              "**Checking a re-download.** If a big download fails to open, compare it with a second download. A difference means one of them is corrupt.",
              "**Spotting silent changes.** Find out whether an editor or sync tool rewrote a file you only opened, such as a PDF, an image or a spreadsheet.",
              "**Comparing build outputs.** See whether two builds of the same source produced byte-identical binaries (a reproducible build).",
              "**Finding where corruption starts.** The first-difference offset tells you how much of a damaged file is still good.",
            ],
          },
        ],
      },
      {
        h: "Compare with a hash instead",
        body: [
          "If you only have one file and a published checksum, you don't need a second file. Use the Checksum Verifier, or make a hash with the File Hash Generator and compare it by eye. If you want to keep a record, the SHA-256 File Checksum tool gives you a hash to save. The File Comparator (Hash) works like this tool but reports only the hashes, without the byte offsets.",
          "To find out what kind of file you have (a JPEG renamed to .png, say), use the File Type Identifier. It reads the file's signature bytes instead of trusting the extension.",
        ],
      },
      {
        h: "Limits",
        body: [
          "Each file is read into memory once for the SHA-256 hash, so the practical limit is your device's free memory. Files of a few hundred MB are fine on most computers; multi-GB disk images may be too big for a phone. The tool tells you where the files differ, but it doesn't show the difference. For that, open both in a hex viewer, or use a text diff if the files are text.",
        ],
      },
    ],
    faq: [
      { q: "How do I check if two files are exactly the same?", a: "Drop both files into this tool. It compares their SHA-256 hashes and every byte. If it says “The files are identical.”, every byte matches and the lengths are equal. If not, it tells you the offset of the first byte that differs." },
      { q: "Can two different files have the same SHA-256 hash?", a: "In theory yes, but no one has ever found two different files with the same SHA-256 hash, and it isn't feasible with today's computers. In practice, matching SHA-256 hashes mean identical files. The tool also compares the bytes directly, so the result doesn't rest on the hash alone." },
      { q: "Why does it say almost every byte is different?", a: "Most likely one file has bytes inserted or removed near the start, so everything after that point is shifted. Differences are counted position by position, so a shift makes nearly every later byte count as different. The first-difference offset still shows exactly where the files start to differ." },
      { q: "Is this the same as fc /b or cmp?", a: "It answers the same question. The Windows command fc /b and the Unix command cmp both compare two files byte by byte and report where they differ. This tool does that in the browser, adds both SHA-256 hashes, and needs no command line." },
      { q: "Are my files uploaded?", a: "No. Both files are read and hashed in your browser using the built-in Web Crypto API. Nothing is sent to a server, so it is safe for private documents and unreleased builds." },
      { q: "Can I compare two folders?", a: "Not directly. This tool compares two files. To check a folder, zip both versions and compare the ZIPs; but ZIPs record file dates, so they can differ even when the contents match. Comparing the files that matter one pair at a time is more reliable." },
    ],
  },

  "pptx-to-text": {
    title: "PowerPoint to Text: Extract Slide Text",
    description: "Pull every slide's text and speaker notes out of a .pptx file, slide by slide, as plain text you can copy or download. No upload, nothing installed.",
    intro: [
      "Sometimes you want the words from a presentation, not the slides: to turn a talk into a blog post, paste the content into a document, feed it to a translator or search tool, or just read it on a device without PowerPoint. Copying text box by text box is slow and drops the speaker notes.",
      "This tool opens a .pptx file in your browser, reads each slide in order, and lists every text paragraph, followed by that slide's speaker notes. You get one plain-text file with a heading for each slide. The presentation is never uploaded.",
    ],
    steps: [
      "Drop a .pptx file. Older .ppt files from PowerPoint 2003 and earlier aren't supported; open them in PowerPoint or LibreOffice and save as .pptx first.",
      "Each slide starts with a line like “--- Slide 3 ---”, followed by its paragraphs, one per line.",
      "If a slide has speaker notes, they follow the slide text on a line that starts with [Notes].",
      "Copy the text or download it as a .txt file named after the presentation. The stats show the number of slides.",
    ],
    sections: [
      {
        h: "What the output looks like",
        body: [
          { code: "--- Slide 1 ---\nQuarterly Review\nQ3 2026\n\n[Notes] Welcome everyone. Thank the finance team.\n\n--- Slide 2 ---\nRevenue up 12%\nNew customers: 340\nChurn down to 2.1%" },
          "Every paragraph is on its own line: titles, bullet points, text in shapes and text in table cells. Bullet symbols and formatting are dropped, so you get clean text to reuse. The page number PowerPoint places at the end of a notes page is removed from the notes.",
        ],
      },
      {
        h: "What is and isn't extracted",
        body: [
          {
            table: {
              columns: ["Content", "Extracted?"],
              rows: [
                ["Titles, text boxes, bullet points", "Yes"],
                ["Text inside shapes and grouped shapes", "Yes"],
                ["Table cells", "Yes, one cell per line"],
                ["Speaker notes", "Yes, after each slide's text"],
                ["Hidden slides", "Yes, they are listed like any other slide"],
                ["Chart labels and data", "No: chart data is stored in a separate part of the file"],
                ["SmartArt text", "No: SmartArt is stored separately"],
                ["Text inside pictures or screenshots", "No: that needs OCR, which reads text from images"],
                ["Slide master and layout placeholders", "No, only text on the slides themselves"],
              ],
            },
          },
          "Slides are listed in the order of their slide files. PowerPoint keeps those in deck order when it saves, so the order normally matches what you see. Files made by other apps can occasionally store slides in a different order.",
        ],
      },
      {
        h: "Turning a deck into a document",
        body: [
          {
            list: [
              "Extract the text here, then paste it into your editor. The slide headings make it easy to see where each section starts.",
              "Speaker notes often hold the real content of a talk. Merge them into the body text to turn a deck into an article.",
              "To count words for a script or a translation quote, paste the result into the Word Counter.",
              "For other office files, use Word to Text for .docx and PDF to Text for PDFs, including decks exported as PDF.",
            ],
          },
        ],
      },
      {
        h: "Privacy",
        body: [
          "A .pptx file is a ZIP archive of XML files. The tool unzips it in your browser and reads the slide XML directly. Board decks, pitch decks and client work stay on your device; nothing is sent to a server.",
        ],
      },
    ],
    faq: [
      { q: "How do I extract all the text from a PowerPoint?", a: "Drop the .pptx file into this tool. It lists every slide's text in order under headings like “--- Slide 1 ---”, with speaker notes after each slide, and lets you copy it or download it as a .txt file. In PowerPoint itself, the Outline view shows only text in title and body placeholders, not text boxes or notes." },
      { q: "Can I export PowerPoint speaker notes only?", a: "The tool extracts notes along with the slide text, each on a line starting with [Notes]. To keep just the notes, download the text and delete the other lines, or search for “[Notes]”. In PowerPoint you can also print Notes Pages to PDF." },
      { q: "Does it work with .ppt files?", a: "No. Only the modern .pptx format (PowerPoint 2007 and later) is supported. Open an old .ppt file in PowerPoint, Keynote, Google Slides or LibreOffice Impress and save it as .pptx, then extract it here." },
      { q: "Why is some text missing?", a: "Text in charts and SmartArt is stored outside the slide itself, so it isn't extracted. Neither is text that is part of a picture, such as a screenshot. Everything typed into text boxes, shapes, tables, placeholders and speaker notes is extracted." },
      { q: "Can I convert Google Slides or Keynote?", a: "Yes, after exporting. In Google Slides choose File → Download → Microsoft PowerPoint (.pptx). In Keynote choose File → Export To → PowerPoint. Then drop the .pptx file here." },
      { q: "Is my presentation uploaded?", a: "No. The .pptx file is unzipped and read in your browser. Nothing is sent to a server, so confidential decks stay private." },
    ],
  },

  "slug-generator": {
    title: "URL Slug Generator: Turn Titles into Slugs",
    description: "Turn titles into clean, SEO-friendly URL slugs. Accents are transliterated, & becomes “and”, and punctuation is dropped. Works on many titles at once, live.",
    intro: [
      "A slug is the readable part of a URL that names the page: in example.com/blog/creme-brulee-tips, the slug is creme-brulee-tips. Good slugs are short, lowercase, and contain only letters, numbers and hyphens, so they never need escaping and read well in search results and shared links.",
      "Type or paste titles, one per line, and each becomes a slug as you type. Accents are transliterated (é → e, ß → ss), & turns into “and”, apostrophes vanish, and any run of punctuation or spaces becomes a single hyphen. You can pick underscores instead, keep capitals, and cap the length at a word boundary.",
    ],
    steps: [
      "One title per line. Each line becomes one slug, so you can do a whole list of posts or products at once.",
      "Hyphen (-) is the usual choice for URLs. Underscore (_) suits file names and some IDs.",
      "Lowercase is on by default. Set Max length to cut long slugs at the last whole word before the limit; 0 means no limit.",
      "Copy the output. It lines up with your input, one slug per line.",
    ],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          {
            table: {
              columns: ["Title", "Slug (hyphen)", "Max length 20"],
              rows: [
                ["10 Tips & Tricks for Crème Brûlée!", "10-tips-and-tricks-for-creme-brulee", "10-tips-and-tricks"],
                ["Straße nach Łódź", "strasse-nach-lodz", "strasse-nach-lodz"],
                ["Don't Panic: A Beginner's Guide (2026)", "dont-panic-a-beginners-guide-2026", "dont-panic-a"],
                ["“  Hello   World  ” (extra spaces)", "hello-world", "hello-world"],
              ],
            },
          },
          "With the underscore separator the first title becomes 10_tips_and_tricks_for_creme_brulee. With Lowercase off, “Ünïcödé — Résumé Tips” becomes Unicode-Resume-Tips.",
        ],
      },
      {
        h: "What the generator does, step by step",
        body: [
          {
            list: [
              "Splits accented letters into a base letter plus accent, then drops the accent: é → e, ñ → n, ü → u.",
              "Spells out letters that have no base form: ß → ss, æ → ae, ø → o, ł → l.",
              "Replaces & with “and”, so “Salt & Pepper” becomes salt-and-pepper, not salt-pepper.",
              "Removes apostrophes without a gap, so “don't” becomes dont, not don-t.",
              "Turns every other run of characters that aren't letters or digits into one separator, then trims separators from both ends.",
              "Lowercases the result (optional) and, if you set a maximum, cuts it back to the last whole word that fits.",
            ],
            ordered: true,
          },
        ],
      },
      {
        h: "Slug best practices for SEO",
        body: [
          {
            list: [
              "**Keep it short and descriptive.** Three to six words that say what the page is about. Google shows the URL in results, and people read it.",
              "**Use hyphens, not underscores.** Google's guidance is to use hyphens to separate words in URLs. Underscores can make words run together.",
              "**Lowercase only.** URLs can be case-sensitive, so /My-Page and /my-page may be two different pages. Lowercase avoids duplicates.",
              "**Drop filler words if the slug gets long.** “how-to-make-sourdough-bread” is fine; trimming “the”, “a” and “of” helps only when a slug runs on.",
              "**Leave out dates and numbers that will go stale.** /best-laptops-2026 needs a new URL next year; /best-laptops can be updated in place.",
              "**Don't change slugs on live pages without a redirect.** A new slug is a new URL. Set up a 301 redirect from the old one so links and rankings carry over.",
            ],
          },
          "To change capitalisation for headings rather than URLs, use the Case Converter or the Title Case Converter. To strip utm_ tags and other tracking from links you share, use the Tracking Parameter Remover.",
        ],
      },
      {
        h: "Non-Latin titles",
        body: [
          "The generator keeps only the letters A–Z and digits. That covers English and most European languages, because accents are converted. Text in other scripts, such as Cyrillic, Greek, Arabic, Chinese or Japanese, is removed entirely, and a title written only in those scripts gives an empty slug. For those sites, write the slug by hand in Latin letters, or use the native script in the URL; modern browsers display it correctly.",
        ],
      },
    ],
    faq: [
      { q: "What is a URL slug?", a: "The slug is the part of a URL that identifies one page in words, usually after the last slash. In example.com/blog/how-to-bake-bread, the slug is how-to-bake-bread. It should be short, lowercase and use hyphens between words." },
      { q: "Should slugs use hyphens or underscores?", a: "Hyphens. Google recommends hyphens to separate words in URLs, and most content systems use them by default. Underscores are fine for file names or database IDs. The tool supports both." },
      { q: "How long should a URL slug be?", a: "There is no hard limit, but shorter is better: roughly 3–6 words, or under about 60 characters. Use the Max length option to cut long titles. It cuts at a word boundary, so you never end up with half a word." },
      { q: "How do I remove accents from a slug?", a: "The tool does it automatically. é, è and ê become e, ü becomes u, ñ becomes n, ç becomes c, and letters with no plain form are spelled out: ß → ss, æ → ae, ø → o, ł → l. “Crème Brûlée” becomes creme-brulee." },
      { q: "What happens to & and apostrophes?", a: "& becomes the word “and” (“Tips & Tricks” → tips-and-tricks). Apostrophes are removed without leaving a gap, so “Beginner's” becomes beginners rather than beginner-s." },
      { q: "Can I make slugs for many titles at once?", a: "Yes. Paste one title per line. Each line gets its own slug, in the same order, so you can paste the result straight back into a spreadsheet column." },
      { q: "Why is my slug empty?", a: "The title has no Latin letters or digits. Text in scripts such as Cyrillic, Chinese or Arabic is removed, and so are emoji and symbols. Add a Latin-letter version of the title, or write the slug by hand." },
    ],
  },

  "image-contact-sheet": {
    title: "Contact Sheet Generator: Photo Thumbnail Grid",
    description: "Make a printable contact sheet: a grid of photo thumbnails with each file name and pixel size. Choose the number of columns. Free and private, in-browser.",
    intro: [
      "A contact sheet is the photographer's index page: every shot from a roll or a folder as a small thumbnail, laid out in a grid so you can compare, pick and mark them. It is still the fastest way to send a client a proof sheet, catalogue a folder of scans, or print a reference page for a shoot.",
      "Drop in your images and choose the number of columns. Each photo is fitted into a 300 × 300 px cell without cropping, with its file name and pixel size printed underneath, on a white page. You download a single JPEG. Nothing is uploaded.",
    ],
    steps: [
      "Drop JPG, PNG, WebP, HEIC, AVIF, GIF, TIFF, BMP or SVG files. They are placed in the order you add them, left to right and top to bottom.",
      "4 columns is the default. Use fewer for bigger-looking thumbnails on paper, more to fit a large shoot on one page.",
      "Each image is scaled to fit its cell, keeping its shape, with a caption like “IMG_0412.jpg · 6000×4000”.",
      "Save contact-sheet.jpg to print, attach to an email or drop into a PDF.",
    ],
    sections: [
      {
        h: "Sheet size and layout",
        body: [
          "Every cell is 300 × 300 px with a 28 px caption strip and 16 px gaps. The width depends only on the number of columns, and the height on the number of rows:",
          {
            table: {
              columns: ["Columns", "Sheet width", "Example: 20 photos"],
              rows: [
                ["3", "964 px", "7 rows, 2,424 px tall"],
                ["4", "1,280 px", "5 rows, 1,736 px tall"],
                ["5", "1,596 px", "4 rows, 1,392 px tall"],
                ["6", "1,912 px", "4 rows, 1,392 px tall"],
              ],
            },
          },
          "Portrait and landscape images are both fitted into the square cell whole, so nothing is cropped and you can see the full frame. The caption shows the first 32 characters of the file name and the original pixel size, which helps a client say exactly which shot they want.",
        ],
      },
      {
        h: "Printing a contact sheet",
        body: [
          "The print size depends on the resolution you print at. A 4-column sheet is 1,280 px wide: at 150 dpi that is about 8.5 inches, or 21.7 cm, which fills the width of a Letter or A4 page; at 300 dpi it is about 4.3 inches. For proof sheets, 150 dpi is usually enough to judge composition and expression. To judge sharpness, look at the full-size file.",
          {
            list: [
              "For a multi-page proof set, make one sheet per 20–30 photos, then combine the sheets with Images to PDF.",
              "Number your files before you start, for example 001.jpg, 002.jpg, so clients can refer to shots by number.",
              "For a decorative layout with photos of different sizes rather than an even index grid, use the Collage Maker.",
            ],
          },
        ],
      },
      {
        h: "Contact sheet or collage?",
        body: [
          {
            table: {
              columns: ["", "Contact Sheet Generator", "Collage Maker"],
              rows: [
                ["Purpose", "Index, proofing, cataloguing", "Display, social posts"],
                ["Captions", "File name and size under each photo", "None"],
                ["Cropping", "Never: the whole frame is shown", "Fills each tile"],
                ["Layout", "Even grid, set by columns", "Layout templates"],
              ],
            },
          },
          "To cut one big image into tiles, the reverse job, use Split Image into Grid.",
        ],
      },
      {
        h: "Privacy and limits",
        body: [
          "All decoding and drawing happens in your browser, including HEIC from iPhones. Client photos never leave your device. Browsers limit how large a single image can be, so keep each sheet to about a hundred photos and make several sheets for a larger shoot. It is quicker anyway, and easier to print.",
        ],
      },
    ],
    faq: [
      { q: "What is a contact sheet in photography?", a: "A page of small thumbnails of every photo from a shoot, originally made by laying film negatives directly on photo paper. Photographers use contact sheets to review a shoot, choose the best frames and send proofs to clients." },
      { q: "How do I make a contact sheet of my photos?", a: "Drop the photos into this tool, set the number of columns and download the JPEG. Each photo appears as a thumbnail, without cropping, with its file name and pixel size underneath. It works with JPG, PNG, HEIC, WebP, TIFF and more." },
      { q: "Can I add file names to thumbnails?", a: "Yes, it is automatic. Every thumbnail has a caption with the file name (up to 32 characters) and the image's original width × height in pixels." },
      { q: "How many photos fit on one sheet?", a: "As many as you add; the sheet grows taller with each row. For printing, 20–30 photos per sheet at 4–5 columns keeps the thumbnails a useful size. For very large shoots, make several sheets, since browsers limit how big one image can be." },
      { q: "Does Photoshop or Lightroom still make contact sheets?", a: "Lightroom Classic can make contact sheets in its Print module, and Photoshop has Contact Sheet II under File → Automate. This tool does the basic job without either app: drop photos in, get a captioned grid." },
      { q: "Are my photos uploaded?", a: "No. Every image is decoded and drawn on a canvas in your browser, and the sheet is saved straight from there. Nothing is sent to a server." },
    ],
  },

  "csv-to-html-table": {
    title: "CSV to HTML Table Converter (Clean Markup)",
    description: "Turn CSV into clean HTML table markup with a thead and tbody. Characters like < and & are escaped, and the delimiter is detected for you. Copy or save as .html.",
    intro: [
      "You have a spreadsheet and need it on a web page: a price list, a schedule, a comparison. Writing <tr> and <td> tags by hand is tedious and easy to break, and pasting from Excel into a CMS often brings a mess of inline styles with it.",
      "Paste CSV (or load a .csv, .tsv or .txt file) and get plain, valid HTML: a <table> with a <thead> for the header row and a <tbody> for the rest. Every cell is escaped, so a < or & in your data can't break the page. There are no inline styles or classes, so your site's own CSS decides how it looks.",
    ],
    steps: [
      "Export from Excel or Google Sheets as CSV, then paste it or open the file. Quoted fields with commas or line breaks inside them are handled.",
      "Detect works for most files. Choose Comma, Semicolon, Tab or Pipe if the columns come out wrong; European Excel exports often use semicolons.",
      "With “First row is the header” on, the first row becomes <th> cells in a <thead>. Turn it off if your data has no header row.",
      "Copy the markup into your page or CMS, or download it as an .html file.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          "This CSV, with HTML-like text in a cell:",
          { code: "name,note\nAna,<b>A & B</b>" },
          "becomes:",
          { code: "<table>\n  <thead>\n    <tr><th>name</th><th>note</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Ana</td><td>&lt;b&gt;A &amp; B&lt;/b&gt;</td></tr>\n  </tbody>\n</table>" },
          "The <b> tag in the data is shown as text instead of turning the cell bold. That escaping is what makes the markup safe to paste anywhere, even when the CSV comes from a form or an export you didn't write.",
        ],
      },
      {
        h: "Styling the table",
        body: [
          "The output has no styles of its own, so it picks up your site's table styles. If your site has none, this small block of CSS gives a clean, readable table:",
          { code: "table { border-collapse: collapse; width: 100%; }\nth, td { border: 1px solid #ddd; padding: 8px 12px; text-align: left; }\nthead th { background: #f5f5f5; }\ntbody tr:nth-child(even) { background: #fafafa; }" },
          "For a wide table on phones, wrap it in <div style=\"overflow-x:auto\"> so it scrolls sideways instead of breaking the layout.",
        ],
      },
      {
        h: "Where to paste it",
        body: [
          {
            list: [
              "**WordPress:** add a Custom HTML block and paste the markup.",
              "**Shopify, Squarespace, Wix:** use the HTML, Code or Embed block, or the source-code view of the rich-text editor.",
              "**Email newsletters:** most editors have an HTML block. Email clients ignore many CSS rules, so keep the styling simple.",
              "**Static sites and docs:** paste it straight into the HTML. For a Markdown site, CSV to Markdown Table may suit you better.",
            ],
          },
        ],
      },
      {
        h: "Related conversions",
        body: [
          "To go the other way, pulling a table off a web page into a spreadsheet, use HTML Table to CSV. To build a small table from scratch without a spreadsheet, use the HTML Table Generator. To turn the same data into JSON for an app, use CSV to JSON.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert a CSV file to an HTML table?", a: "Paste the CSV or open the file in this tool. It outputs a <table> with the first row as <th> header cells inside <thead>, and every other row as <td> cells inside <tbody>, with special characters escaped. Copy it into your page or download it as .html." },
      { q: "How do I put an Excel table on a website?", a: "In Excel choose File → Save As → CSV, or in Google Sheets File → Download → CSV. Open the CSV here to get clean HTML table markup, then paste it into your site's HTML or Custom HTML block. This avoids the inline styles that copying straight from Excel brings along." },
      { q: "Does it add CSS or classes?", a: "No. The output is bare, semantic markup: table, thead, tbody, tr, th and td. That keeps it small and lets your site's stylesheet control the look. A short CSS snippet for a basic bordered table is included above." },
      { q: "What if my CSV uses semicolons?", a: "The delimiter is detected automatically, so semicolon, tab and pipe files usually work as they are. If the columns come out wrong, choose the delimiter yourself in the Input delimiter option." },
      { q: "Are special characters escaped?", a: "Yes. &, < and > in cells are turned into &amp;, &lt; and &gt;, so text that looks like HTML shows as text and can't break the page or inject markup. Accented letters and other Unicode characters are kept as they are." },
      { q: "Is my data uploaded?", a: "No. The CSV is parsed and converted in your browser. Nothing is sent to a server." },
    ],
  },

  "sms-qr-code-generator": {
    title: "SMS QR Code Generator: Pre-Filled Text Message",
    description: "Make a QR code that opens a text message with the number and message already filled in. Download a PNG or SVG with your own colours. Free, no sign-up.",
    intro: [
      "An SMS QR code opens the phone's messaging app with a number and a message already typed in. The person scanning only has to press send. Businesses use them for “text JOIN to subscribe” signs, appointment reminders, feedback, contests, and support lines on packaging.",
      "Enter the phone number and the message, and the code updates as you type. Choose the error-correction level, colours, size and quiet zone, then download a PNG for print or social media, or an SVG that scales to any size. The code is made in your browser and never expires.",
    ],
    steps: [
      "Use the full international format, such as +1 555 0100 or +44 7700 900123. Spaces, dashes and brackets are removed; digits and a leading + are kept.",
      "The text that will be pre-filled, such as “JOIN” or “I'd like to book a table for 2”. Keep it short: longer messages make a denser code.",
      "Pick colours with strong contrast (a dark code on a light background), the error-correction level and the PNG size.",
      "Save the PNG or SVG, then scan it with your own phone before printing to make sure the right number and message appear.",
    ],
    sections: [
      {
        h: "What's inside the code",
        body: [
          "The QR code holds the text SMSTO:number:message. For example, the number +1 555 0100 with the message “Hi!” is encoded as:",
          { code: "SMSTO:+15550100:Hi!" },
          "The camera apps on iPhone and Android recognise this format. They show a prompt to text that number, and tapping it opens the messaging app with the message filled in. The message is never sent automatically: the person scanning always presses send.",
        ],
      },
      {
        h: "Settings that matter for print",
        body: [
          {
            table: {
              columns: ["Setting", "Recommendation"],
              rows: [
                ["Error correction", "M (the default) for most uses. Q or H if the code will be printed small, on a rough surface, or with a logo placed over it"],
                ["Quiet zone", "The default is 2 modules. Use 4, the margin the QR standard specifies, if the code sits close to other graphics"],
                ["PNG size", "1024 px suits flyers and screens. Use the SVG for large signs, banners and professional print"],
                ["Colours", "A dark code on a light background. Some phone cameras won't read a light code on a dark background"],
                ["Printed size", "At least 2 × 2 cm (about 0.8 in) for scanning up close; bigger for posters seen from a distance"],
              ],
            },
          },
        ],
      },
      {
        h: "Ideas that work",
        body: [
          {
            list: [
              "**Opt-in keywords:** “Text JOIN to 55512” on a shop counter or table card. Make sure the opt-in follows your country's SMS marketing rules.",
              "**Booking and enquiries:** prefill “Hi, I'd like to book…” on a salon window or a tradesperson's van.",
              "**Feedback:** “Text us how we did” on receipts and takeaway bags.",
              "**Event check-in or voting:** a different message for each option, such as “VOTE A” and “VOTE B”, each in its own code.",
              "**Support on packaging:** prefill the product name so the support team knows what the customer bought.",
            ],
          },
        ],
      },
      {
        h: "Other QR codes",
        body: [
          "To start a phone call instead of a text, use the Phone QR Code Generator. To open a website, use the URL QR Code Generator; to join a network, the Wi-Fi QR Code Generator; to start an email, the Email QR Code Generator. The QR Code Generator handles any other text. To check what an existing code contains before you trust it, use the QR Code Reader.",
        ],
      },
    ],
    faq: [
      { q: "How do I make a QR code that sends a text message?", a: "Enter the phone number in international format and the message in this tool, then download the PNG or SVG. When someone scans it, their phone opens the messaging app with the number and message filled in, ready to send." },
      { q: "Does scanning the code send the SMS automatically?", a: "No. Phones never send a text just because a code was scanned. The code opens the messaging app with everything filled in, and the person presses send. They can also edit the message first." },
      { q: "Do SMS QR codes work on iPhone?", a: "Yes. The iPhone Camera app recognises SMSTO codes and shows a prompt to send a message. Tapping it opens Messages with the number and text filled in. Android camera apps and Google Lens do the same." },
      { q: "Does the QR code expire?", a: "No. The number and message are stored in the code itself, not behind a link on someone's server. It works for as long as the number does, and there's no account or subscription involved." },
      { q: "Can I change the message after printing?", a: "No. The message is part of the code, so changing it means making and printing a new code. If you expect changes, keep the message generic, such as “INFO”, and handle the reply on your side." },
      { q: "How long can the message be?", a: "Technically hundreds of characters, but every extra character makes the code denser and harder to scan. A standard SMS is 160 characters. Keeping the prefilled text to a short keyword or one sentence gives a code that scans reliably." },
      { q: "Should I include the country code?", a: "Yes. Use the + and the country code, such as +1 for the US and Canada or +44 for the UK. Then the code works for visitors with foreign phones and for people roaming abroad." },
    ],
  },
};
