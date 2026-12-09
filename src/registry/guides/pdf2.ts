import type { Block, Guide } from "./types";

const LOCAL = "Your PDF is processed inside this browser tab with pdf-lib. It isn't uploaded, so it's safe for contracts, IDs and bank statements.";
const RANGES: { h: string; body: Block[] } = {
  h: "Choosing pages",
  body: [
    "Page fields accept the same simple syntax everywhere on this site:",
    {
      table: {
        columns: ["Type", "Means"],
        rows: [
          ["`all`", "Every page"],
          ["`1-3, 5`", "Pages 1, 2, 3 and 5"],
          ["`8-end`", "Page 8 to the last page"],
          ["`odd` / `even`", "Every odd or even page"],
        ],
      },
    },
  ],
};

export const PDF_GUIDES_2: Record<string, Guide> = {
  "rotate-pdf": {
    title: "Rotate PDF: Fix Sideways Pages, Save Permanently",
    description: "Rotate all or selected PDF pages by 90°, 180° or 270° and save it, without quality loss. Several files at once, page ranges, and no upload.",
    intro: [
      "Drop one or more PDFs, pick the rotation and which pages, and download the fixed files. Rotation is saved in each page's settings, so it's instant and lossless: text stays selectable and nothing is re-compressed.",
      "Viewers like Chrome or Acrobat Reader can rotate a page on screen, but that isn't saved. This tool changes the file itself, so it opens the right way up everywhere. " + LOCAL,
    ],
    steps: ["Drop the PDF (or several).", "Choose 90° clockwise, 180° or 90° anticlockwise.", "Pick the pages, or leave \"all\".", "Download."],
    sections: [
      { h: RANGES.h, body: [...RANGES.body, "Rotation adds to whatever rotation a page already has, so rotating a page twice by 90° turns it 180°."] },
      {
        h: "Common fixes",
        body: [
          {
            table: {
              columns: ["Problem", "Setting"],
              rows: [
                ["A scanned page came out sideways", "90° clockwise or anticlockwise, that page only"],
                ["Every second page is upside down (duplex scan)", "180°, pages `even`"],
                ["A landscape table inside a portrait report", "90°, just those pages"],
              ],
            },
          },
          "If pages are in the wrong order rather than the wrong orientation, use Reorder PDF Pages. For fronts and backs scanned separately, Interleave PDFs puts them together.",
        ],
      },
    ],
    faq: [
      { q: "Does rotating reduce quality?", a: "No. Only the page's rotation setting changes; the content is untouched." },
      { q: "Can I rotate just one page?", a: "Yes, type its number in Pages." },
      { q: "Can I see the pages while rotating?", a: "The PDF Organizer shows thumbnails and lets you rotate, delete and reorder visually." },
    ],
  },

  "extract-pdf-pages": {
    title: "Extract PDF Pages: Save Selected Pages as a PDF",
    description: "Pull chosen pages out of a PDF into a new file, by range, list, odd or even. Keeps text and quality exactly; nothing is uploaded.",
    intro: [
      "Pick the pages you want and get a new PDF with only those, in their original order. Text, fonts, links and images are copied exactly, with no re-rendering, so the result looks identical and stays searchable.",
      LOCAL,
    ],
    steps: ["Drop the PDF.", "Type the pages to keep, for example `1-3, 7`.", "Download the new PDF."],
    sections: [
      RANGES,
      {
        h: "Extract, split or delete?",
        body: [
          {
            table: {
              columns: ["Goal", "Tool"],
              rows: [
                ["Keep a few pages in one new file", "Extract PDF Pages (this one)"],
                ["Break a PDF into many files", "Split PDF"],
                ["Keep everything except a few pages", "Delete PDF Pages"],
                ["Change the order as well", "Reorder PDF Pages"],
              ],
            },
          },
          "Typical uses: sending just the signed page of a contract, pulling one chapter from a textbook, or extracting a single payslip from a yearly bundle.",
        ],
      },
    ],
    faq: [
      { q: "Will the pages keep their original order?", a: "Yes, extracted pages stay in document order." },
      { q: "Can I extract pages from a password-protected PDF?", a: "Remove the password first with Unlock PDF (you need to know it)." },
      { q: "Are links and bookmarks kept?", a: "Links on the pages are kept. Document-level bookmarks aren't copied." },
    ],
  },

  "delete-pdf-pages": {
    title: "Delete PDF Pages: Remove Pages From a PDF",
    description: "Remove unwanted pages from a PDF by number or range, including odd or even pages, and keep everything else exactly as it was. Free, no upload.",
    intro: [
      "Type the pages to remove and download the PDF without them. The remaining pages are copied untouched, so text stays selectable and the quality doesn't change.",
      LOCAL,
    ],
    steps: ["Drop the PDF.", "Type the pages to delete, for example `1, 4-6`.", "Download."],
    sections: [
      RANGES,
      {
        h: "Good to know",
        body: [
          {
            list: [
              "Blank pages from a scanner: check their numbers in a viewer, then delete them in one go (`3, 8, 12`).",
              "Deleting `even` removes every back side of a duplex scan where the backs are blank.",
              "Deleting pages removes them from the file completely. It's not like hiding content with a box, so the removed pages can't be recovered from the new file.",
            ],
          },
          "To pick pages visually from thumbnails instead, use the PDF Organizer. To keep only a few pages, Extract PDF Pages is quicker.",
        ],
      },
    ],
    faq: [
      { q: "Can I delete the first page?", a: "Yes, type `1`." },
      { q: "Does it shrink the file?", a: "Usually yes, unless the deleted pages shared images with the remaining ones. For more savings, use Compress PDF afterwards." },
      { q: "Can I undo it?", a: "Your original file isn't changed; you download a new copy." },
    ],
  },

  "add-watermark-to-pdf": {
    title: "Add Watermark to PDF: CONFIDENTIAL, DRAFT, Any Text",
    description: "Stamp diagonal text like CONFIDENTIAL, DRAFT or your name on PDF pages, with opacity, angle, colour and size. Several files at once, no upload.",
    intro: [
      "Type the watermark text, set opacity, angle, colour and size, choose pages, and download. Text is drawn across the middle of each page at the angle you set; size 0 picks a size that fits the page automatically.",
      LOCAL,
    ],
    steps: ["Drop one or more PDFs.", "Type the watermark text.", "Adjust opacity (20–30% is usually right), angle and colour.", "Download."],
    sections: [
      {
        h: "Watermarks that work",
        body: [
          {
            table: {
              columns: ["Purpose", "Text", "Settings"],
              rows: [
                ["Mark a draft", "DRAFT", "Grey, 20%, 45°"],
                ["Restrict sharing", "CONFIDENTIAL", "Red, 25%, 45°"],
                ["Protect an ID copy", "For KYC at XYZ Bank only, 10 Dec 2026", "Grey, 30%, small size, 30°"],
                ["Brand a proposal", "Your company name", "Brand colour, 10–15%"],
              ],
            },
          },
          "The ID-copy row is the most useful habit: a copy of your Aadhaar, PAN or passport stamped with who it's for and the date is much harder to misuse elsewhere.",
        ],
      },
      {
        h: "Limits to know",
        body: [
          {
            list: [
              "Text uses a standard PDF font, which supports Latin letters only. Hindi, other Indian scripts and emoji can't be used yet.",
              "A watermark is a layer on top of the page. Someone with a PDF editor can remove it, so it deters casual misuse rather than preventing it. For real protection, use Password Protect PDF too.",
              "For a stamp in a specific spot (like \"Approved\" in a corner), Add Text to PDF places text by position.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Can I watermark only some pages?", a: "Yes, set Pages, for example `1` or `2-end`." },
      { q: "Can I use an image or logo as a watermark?", a: "Not in this tool. The PDF Editor lets you place an image on pages." },
      { q: "Will text under the watermark stay selectable?", a: "Yes, the original content isn't changed." },
    ],
  },

  "add-page-numbers-to-pdf": {
    title: "Add Page Numbers to PDF: 1, Page 1, 1 of 10",
    description: "Number PDF pages in any corner with formats like 1, Page 1, 1 of 10 or - 1 -. Skip cover pages and choose the starting number. Free, no upload.",
    intro: [
      "Choose the position and format, optionally skip the first few pages, and download a numbered PDF. Numbers are added on top of each page in a clean sans-serif font; the original content isn't touched.",
      LOCAL,
    ],
    steps: ["Drop the PDF.", "Choose position and format.", "Set where numbering starts and how many pages to skip.", "Download."],
    sections: [
      {
        h: "Formats and positions",
        body: [
          {
            table: {
              columns: ["Format", "Looks like", "Typical use"],
              rows: [
                ["1", "7", "Books, reports"],
                ["Page 1", "Page 7", "Forms, letters"],
                ["1 of 10", "7 of 24", "Contracts, so missing pages are obvious"],
                ["- 1 -", "- 7 -", "Traditional documents"],
              ],
            },
          },
          "Positions: top or bottom, left, centre or right. Bottom centre suits reading documents; bottom right suits documents you flip through.",
        ],
      },
      {
        h: "Skipping a cover page",
        body: [
          "Set \"skip\" to the number of pages to leave unnumbered and \"start at\" to the first number you want. With skip 1 and start 1, the cover has no number and page 2 shows \"1\". The \"of 10\" total counts only the numbered pages.",
          "If your file is a merge of several documents, number it after merging with Merge PDF, so numbering runs straight through.",
        ],
      },
    ],
    faq: [
      { q: "Can I start numbering at 5?", a: "Yes, set \"Start at\" to 5." },
      { q: "Will numbers cover my footer?", a: "They sit about 12 mm from the edge. If your document has a footer there, choose a top position." },
      { q: "Can I add other text like a name in the footer?", a: "Use Add Text to PDF for custom text at any position." },
    ],
  },

  "protect-pdf": {
    title: "Password Protect PDF: Encrypt With AES, No Upload",
    description: "Add a password to a PDF so it can't be opened without it. AES encryption in your browser, print and copy permissions, and how to pick a strong password.",
    intro: [
      "Enter a password and download an encrypted copy of your PDF. Anyone opening it, in Acrobat, Chrome, Preview or a phone, has to type the password first. Encryption uses AES and happens entirely in this tab, so the password and the file never leave your device.",
      "Choose whether printing and copying text are allowed. Keep the password somewhere safe: if you lose it, nobody (including us) can recover the document.",
    ],
    steps: ["Drop the PDF.", "Type a strong password.", "Choose whether to allow printing and copying.", "Download the protected PDF."],
    sections: [
      {
        h: "How strong is it really?",
        body: [
          "AES itself isn't the weak point; the password is. Attackers guess passwords offline at high speed against a stolen PDF.",
          {
            table: {
              columns: ["Password", "Verdict"],
              rows: [
                ["Your date of birth (e.g. 01011995)", "Weak: banks use this pattern, so it's guessed first"],
                ["Short word plus digits (sunny123)", "Weak"],
                ["4 random words (crane-pillow-mint-oven)", "Strong and easy to say over the phone"],
                ["16 random characters", "Strong, hard to share"],
              ],
            },
          },
          "Make one with the Password Generator, and share the password over a different channel from the file: the PDF by email, the password by phone or chat.",
        ],
      },
      {
        h: "About print and copy permissions",
        body: [
          "Permissions (no printing, no copying) are honoured by mainstream viewers, but they are rules the viewer chooses to follow, not encryption. Some tools ignore them. Rely on the open password for confidentiality, and treat permissions as a polite request.",
        ],
      },
    ],
    faq: [
      { q: "Can I remove the password later?", a: "Yes, with Unlock PDF, as long as you know the password." },
      { q: "Is my password sent anywhere?", a: "No. Encryption happens in this browser tab." },
      { q: "Can I protect several PDFs at once?", a: "One at a time. To protect a set, merge them first with Merge PDF." },
    ],
  },

  "unlock-pdf": {
    title: "Unlock PDF: Remove a Password You Know",
    description: "Remove the open password from a PDF you're allowed to open, like bank statements and e-statements, and save an unlocked copy. It can't crack passwords.",
    intro: [
      "Enter the PDF's current password and download a copy that opens without one. It's handy for bank and credit-card statements, salary slips and e-tickets that arrive password-protected, so you can store, merge or print them without typing the password every time.",
      "This tool opens the file with the password you provide. It can't guess, crack or bypass passwords, and it's only for documents you're entitled to open. " + LOCAL,
    ],
    steps: ["Drop the protected PDF.", "Type the password you were given.", "Download the unlocked copy."],
    sections: [
      {
        h: "Common statement passwords in India",
        body: [
          "Banks and services usually tell you the format in the email. Common patterns:",
          {
            list: [
              "First four letters of your name in capitals + date of birth (DDMM), for example RAHU0512.",
              "Date of birth as DDMMYYYY.",
              "PAN number in capitals, or customer ID.",
            ],
          },
          "Check the email that came with the statement; the exact rule differs between banks.",
        ],
      },
      {
        h: "What the unlocked copy keeps",
        body: [
          "Pages, text, images and links are copied as they are, so the content looks identical. Document-level extras such as bookmarks and the original metadata aren't carried over. After unlocking, Merge PDF can combine a year of statements into one file.",
        ],
      },
    ],
    faq: [
      { q: "I forgot the password. Can this recover it?", a: "No. It needs the correct password. Ask the sender to reissue the document." },
      { q: "Is the password sent anywhere?", a: "No, it's used only inside this browser tab." },
      { q: "Can I add a different password?", a: "Yes, run the unlocked copy through Password Protect PDF." },
    ],
  },

  "crop-pdf": {
    title: "Crop PDF: Trim Page Margins in Millimetres",
    description: "Trim white margins from PDF pages by millimetres on each side, on all or selected pages. Lossless, keeps text selectable. Why cropping isn't redaction.",
    intro: [
      "Set how much to trim from the top, right, bottom and left in millimetres, choose pages and download. The page's visible and printable area shrinks; text and graphics inside stay vector and selectable.",
      LOCAL,
    ],
    steps: ["Drop the PDF.", "Enter the margins to trim in mm.", "Choose pages (all by default).", "Download and check the result in a viewer."],
    sections: [
      {
        h: "Useful crops",
        body: [
          {
            table: {
              columns: ["Goal", "Try"],
              rows: [
                ["Bigger text when reading on a phone", "10–15 mm on every side"],
                ["Remove a scanner's black border", "3–5 mm"],
                ["Cut off a printed header or footer area", "Top or bottom only, about 15–25 mm"],
              ],
            },
          },
          "1 inch is 25.4 mm, and A4 is 210 × 297 mm. Check your page size first with the PDF Page Size Checker.",
        ],
      },
      {
        h: "Cropping is not redaction",
        body: [
          "Cropped-away content is hidden, not deleted. It's still inside the file, and anyone with a PDF editor can restore the full page. Never use cropping to hide account numbers, names or signatures. To remove pages entirely, use Delete PDF Pages.",
        ],
      },
    ],
    faq: [
      { q: "Does cropping reduce file size?", a: "No, since the hidden content stays in the file." },
      { q: "Can I crop to an exact paper size?", a: "To fit pages onto A4 or Letter instead, use Change PDF Page Size." },
      { q: "Can I crop only one page?", a: "Yes, type its number in Pages." },
    ],
  },

  "pdf-to-text": {
    title: "PDF to Text: Extract Text From a PDF",
    description: "Extract all the text from a PDF as plain text, with lines joined back into paragraphs. Works on digital PDFs; explains why scanned PDFs come out empty.",
    intro: [
      "Drop a PDF and get its text, ready to copy or download as a .txt file. With \"Join lines into paragraphs\" on, the hard line breaks PDFs put at the end of every visual line are joined back into flowing paragraphs, so the text pastes cleanly into Word, email or an AI tool.",
      LOCAL,
    ],
    steps: ["Drop the PDF.", "Keep \"Join lines into paragraphs\" on for prose; turn it off for tables or lists.", "Copy or download the text."],
    sections: [
      {
        h: "Why some PDFs give no text",
        body: [
          "A PDF made from Word, a website or an app contains real text. A PDF made by scanning or photographing paper contains only pictures of text, with no characters to extract. Telling them apart: if you can't select a word with your mouse in a PDF viewer, it's a scan.",
          "Scanned PDFs need OCR (optical character recognition), which this site doesn't offer yet.",
        ],
      },
      {
        h: "Other formats",
        body: [
          {
            table: {
              columns: ["You want", "Tool"],
              rows: [
                ["Headings preserved for notes or docs", "PDF to Markdown"],
                ["A simple web page", "PDF to HTML"],
                ["Only certain pages", "Extract PDF Pages first"],
                ["What changed between two versions", "Compare Two PDFs"],
              ],
            },
          },
          "Multi-column layouts (newspapers, papers) can mix columns together, because PDFs store text positions rather than reading order.",
        ],
      },
    ],
    faq: [
      { q: "Why are there odd line breaks?", a: "Turn on \"Join lines into paragraphs\", or clean up afterwards with Remove Line Breaks." },
      { q: "Is the formatting kept?", a: "No, plain text has no fonts, colours or layout. Use PDF to Markdown to keep headings." },
      { q: "Can it read password-protected PDFs?", a: "Unlock it first with Unlock PDF, using the password you have." },
    ],
  },

  "extract-images-from-pdf": {
    title: "Extract Images From PDF: Original Quality",
    description: "Save the photos and pictures embedded in a PDF at their original quality: JPEGs byte-for-byte, others as PNG. Download all as a ZIP, no upload.",
    intro: [
      "Drop a PDF to pull out every embedded image. JPEG images are saved exactly as they're stored in the file, byte-for-byte, with no re-compression. Other image types are decoded and saved as lossless PNG.",
      "This saves the images themselves, not screenshots of pages. If you want each whole page as a picture, use PDF to JPG or PDF to PNG instead. " + LOCAL,
    ],
    steps: ["Drop the PDF.", "Wait while each page's images are read.", "Download single images or all of them as a ZIP."],
    sections: [
      {
        h: "What to expect",
        body: [
          {
            list: [
              "Images may be smaller than they look on the page, because the PDF can display them stretched.",
              "Logos repeated on every page are stored once in most PDFs, so you'll usually get them once.",
              "Vector graphics (charts, diagrams drawn as shapes) aren't images, so they aren't extracted. Use PDF to PNG at 300 DPI to capture them.",
              "Some formats (JPEG 2000, saved as .jp2; 1-bit masks; unusual colour spaces) can't be decoded in a browser and are reported as skipped.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Is image quality reduced?", a: "No. JPEGs are copied exactly; other images are saved as lossless PNG." },
      { q: "Why is an image missing?", a: "It may be vector graphics, a skipped format, or part of the page background. Render the page with PDF to PNG instead." },
      { q: "Can I turn the images back into a PDF?", a: "Yes, with Images to PDF." },
    ],
  },

  "images-to-pdf": {
    title: "Images to PDF: JPG, PNG, HEIC, WebP to One PDF",
    description: "Combine photos of any format, including iPhone HEIC, into one PDF, one image per page. A4, Letter or image-sized pages, margins and orientation. No upload.",
    intro: [
      "Drop photos or scans in any common format (JPG, PNG, WebP, GIF, SVG and iPhone HEIC) and get a single PDF with one image per page, in the order you arrange. Use it for document scans, receipts for expense claims, assignment photos or a quick photo booklet.",
      LOCAL,
    ],
    steps: ["Drop the images.", "Drag them into the right order.", "Choose page size, orientation and margin.", "Download the PDF."],
    sections: [
      {
        h: "Which page size to choose",
        body: [
          {
            table: {
              columns: ["Situation", "Page size", "Orientation"],
              rows: [
                ["Document photos to print or submit", "A4 (or Letter in the US)", "Match each image"],
                ["Mixed portrait and landscape photos", "A4", "Match each image"],
                ["Screenshots or designs, no white borders", "Same as image", "(automatic)"],
              ],
            },
          },
          "A 10 mm margin (the default) keeps content away from printer edges. Use 0 for edge-to-edge.",
        ],
      },
      {
        h: "Keeping the PDF small",
        body: [
          "Phone photos are often 3–5 MB each, so ten of them make a big PDF. If a portal has an upload limit, compress the photos first with Compress Image to Exact Size, or run the finished PDF through Compress PDF.",
        ],
      },
    ],
    faq: [
      { q: "Can I convert iPhone HEIC photos?", a: "Yes, HEIC is supported directly. For individual JPGs, use HEIC to JPG." },
      { q: "Will images lose quality?", a: "JPEG and PNG data is embedded unchanged. Other formats are converted to PNG without loss." },
      { q: "How do I add pages to an existing PDF?", a: "Make a PDF of the images here, then combine both with Merge PDF." },
    ],
  },

  "pdf-to-png": {
    title: "PDF to PNG: Convert Pages to Sharp Images",
    description: "Turn PDF pages into lossless PNG images at 72, 150 or 300 DPI. Pick pages, download a ZIP. PNG vs JPG for text, diagrams and slides.",
    intro: [
      "Choose a resolution and the pages, and each page becomes a PNG image. Pages are rendered with Mozilla's PDF.js, the engine inside Firefox, so the images match what a PDF viewer shows. With more than one page, download them all as a ZIP.",
      LOCAL,
    ],
    steps: ["Drop the PDF.", "Choose the resolution.", "Choose pages (all by default).", "Download the images or the ZIP."],
    sections: [
      {
        h: "Resolution guide",
        body: [
          {
            table: {
              columns: ["DPI", "A4 page becomes", "Use for"],
              rows: [
                ["72", "595 × 842 px", "Quick previews, thumbnails"],
                ["150", "1240 × 1754 px", "Slides, websites, sharing on chat"],
                ["300", "2480 × 3508 px", "Printing, zooming into small text"],
              ],
            },
          },
        ],
      },
      {
        h: "PNG or JPG?",
        body: [
          "PNG is lossless, so text, diagrams and screenshots stay razor sharp, but files are larger. JPG is smaller and fine for photo-heavy pages. For a document that's mostly text, PNG at 150 DPI usually looks best; for a brochure full of photos, PDF to JPG saves space.",
        ],
      },
    ],
    faq: [
      { q: "Is the text still selectable in the PNG?", a: "No, images contain pixels, not text. Use PDF to Text to get the words." },
      { q: "Can I convert just one page?", a: "Yes, type its number in Pages." },
      { q: "How do I turn the PNGs back into a PDF?", a: "Use PNG to PDF or Images to PDF." },
    ],
  },

  "pdf-page-counter": {
    title: "PDF Page Counter: Count Pages in Many PDFs",
    description: "Count the pages in one or many PDFs at once, with a per-file table and a grand total. For printing quotes, submissions and billing.",
    intro: [
      "Drop one PDF or a whole batch to see how many pages each has and the total across all of them. It's quick for print-shop quotes, translation estimates, legal bundles and checking a submission meets a page limit.",
      LOCAL,
    ],
    steps: ["Drop one or more PDFs.", "Read the total and the per-file table."],
    sections: [
      {
        h: "Practical uses",
        body: [
          {
            list: [
              "Printing: total pages × copies tells you sheets needed (halve it for double-sided).",
              "Submissions with page limits: check before uploading.",
              "Billing per page for scanning or translation work.",
            ],
          },
          "For page sizes (A4 vs Letter) use the PDF Page Size Checker; for version, title and form fields use PDF Document Info.",
        ],
      },
    ],
    faq: [
      { q: "Does it open password-protected PDFs?", a: "Unlock them first with Unlock PDF if you know the password." },
      { q: "Is there a limit on files?", a: "No fixed limit; very large batches just take longer, since everything runs on your device." },
      { q: "Can I combine them after counting?", a: "Yes, with Merge PDF." },
    ],
  },

  "edit-pdf-metadata": {
    title: "Edit PDF Metadata: Change Title, Author, Wipe It",
    description: "Change or remove a PDF's title, author, subject, keywords and creator, or clear everything before sharing. Why metadata leaks names and how to check it.",
    intro: [
      "Set a new title, author, subject, keywords or creator, or tick \"Clear existing metadata first\" to wipe the old values. The page content isn't touched.",
      LOCAL,
    ],
    steps: ["Drop the PDF.", "Fill in the fields you want to change.", "Tick \"Clear existing metadata first\" to remove old values.", "Download."],
    sections: [
      {
        h: "Why metadata matters",
        body: [
          {
            list: [
              "Privacy: PDFs often carry the author's full name or computer username and the app that made them, which you may not want to share with a client or employer.",
              "Professionalism: the title appears in browser tabs and search results instead of something like \"Microsoft Word - final_v7.docx\".",
              "Search: a clear title and subject help PDFs hosted on your site show up properly in Google.",
            ],
          },
          "See what a file contains before and after with the PDF Metadata Viewer.",
        ],
      },
      {
        h: "What it doesn't remove",
        body: [
          "This edits the standard document properties. Text inside the pages, comments, form field values and hidden layers aren't changed. To remove form interactivity, use Flatten PDF Form; to drop pages, use Delete PDF Pages.",
        ],
      },
    ],
    faq: [
      { q: "Can I remove the author name?", a: "Yes, tick \"Clear existing metadata first\" and leave Author empty." },
      { q: "Does editing metadata change the content?", a: "No, only the document properties change." },
      { q: "Where does the title show?", a: "In PDF viewer title bars, browser tabs and often in search results." },
    ],
  },

  "pdf-to-grayscale": {
    title: "PDF to Grayscale: Black & White for Cheap Printing",
    description: "Convert a colour PDF to grayscale at 150, 200 or 300 DPI for cheaper printing and submissions that require it. Trade-offs explained.",
    intro: [
      "Choose a resolution and download a grayscale copy of your PDF. Each page is rendered with PDF.js and converted to shades of grey, which saves colour ink and satisfies forms or portals that ask for black-and-white documents.",
      "Because pages are re-rendered as images, text in the result can no longer be selected or searched. Keep the original if you need that. " + LOCAL,
    ],
    steps: ["Drop the PDF.", "Choose the resolution (150 DPI for screen, 300 for print).", "Download the grayscale PDF."],
    sections: [
      {
        h: "Grayscale or pure black and white?",
        body: [
          {
            table: {
              columns: ["", "Grayscale (this tool)", "Black & White"],
              rows: [
                ["Photos and shading", "Kept as shades of grey", "Turned into solid black or white"],
                ["Faint scans and stamps", "Preserved", "May disappear or turn into blocks"],
                ["File size", "Medium", "Smallest"],
                ["Best for", "Mixed documents, photos", "Text-only scans and forms"],
              ],
            },
          },
          "For crisp, small text-only documents, try PDF to Black & White.",
        ],
      },
      {
        h: "Printing tip",
        body: [
          "Most printers already have a \"print in grayscale\" option in the print dialog, which saves ink without changing the file. Convert the file itself when someone else will print it, or when a portal requires a grayscale upload.",
        ],
      },
    ],
    faq: [
      { q: "Why can't I select text anymore?", a: "Pages become images during conversion. Keep the original for searching and copying." },
      { q: "Will the file get bigger?", a: "It can, at 300 DPI. Use 150 DPI for screen, or run Compress PDF afterwards." },
      { q: "Can I convert only some pages?", a: "Extract them first with Extract PDF Pages, then convert." },
    ],
  },
};
