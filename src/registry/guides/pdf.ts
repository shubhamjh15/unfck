import type { Guide } from "./types";

export const PDF_GUIDES: Record<string, Guide> = {
  "merge-pdf": {
    title: "Merge PDF: Combine PDFs Into One, Free",
    description: "Combine PDF files into one document in the order you choose. No sign-up, no watermark, no file limit, and your files never leave your device.",
    intro: [
      "Add two or more PDFs, drag them into the order you want, and download a single merged file. Every page is copied as it is: text stays selectable, links keep working and images aren't recompressed, so the merged PDF looks exactly like the originals and is usually about their combined size.",
      "Most online mergers upload your documents to a server first. This one doesn't. The merging runs inside this browser tab using pdf-lib, so a contract, payslip or medical record is never sent anywhere. That also means no queue, no daily limit and no sign-up wall at the end.",
    ],
    steps: [
      "Drop your PDFs onto the box, or press Choose files. You can add more at any time.",
      "Drag the files into the order you want, or use the arrows. The first file's pages come first. Each file shows its first page and page count, so you can check you have the right ones.",
      "Press Merge PDF and download merged.pdf.",
    ],
    sections: [
      {
        h: "Other ways to merge PDFs",
        body: [
          {
            table: {
              columns: ["Where", "How", "Cost"],
              rows: [
                ["Mac (Preview)", "Open the first PDF, show thumbnails (View → Thumbnails), drag the other PDFs into the sidebar, then File → Export as PDF.", "Free, built in"],
                ["Windows", "Windows has no built-in way to merge PDFs. Use a browser tool like this one, or a desktop app.", "-"],
                ["iPhone / iPad", "In the Files app, select the PDFs, tap ⋯ → Create PDF. The order follows the selection.", "Free, built in"],
                ["Adobe Acrobat", "Tools → Combine Files. The desktop feature is part of the paid Acrobat plans.", "Paid"],
                ["This page", "Any device with a modern browser, including Windows, Chromebook and Android.", "Free"],
              ],
            },
          },
        ],
      },
      {
        h: "What carries over, and what doesn't",
        body: [
          {
            list: [
              "Kept: text, fonts, images, vector graphics, page sizes, page rotation and clickable links inside pages.",
              "Kept: mixed page sizes. An A4 file merged with a US Letter file keeps both sizes; nothing is resized.",
              "Not kept: bookmarks (the outline panel). Each source file's outline is dropped, because outlines from different files can't be combined cleanly.",
              "Not possible: password-protected PDFs. Unlock them first with Unlock PDF, then merge.",
            ],
          },
          "If the merged file is too big to email, run it through Compress PDF afterwards. Merging never makes the pages themselves bigger.",
        ],
      },
    ],
    faq: [
      { q: "Is there a limit on how many PDFs I can merge?", a: "No set limit on files, pages or size. Hundreds of pages merge in a few seconds. The practical ceiling is your device's memory, so a phone may struggle with several hundred megabytes at once." },
      { q: "Does merging reduce quality?", a: "No. Pages are copied, not re-rendered, so text stays sharp and selectable and images are byte-for-byte the same." },
      { q: "How do I merge PDFs without Adobe Acrobat?", a: "Use this page on any device, or Preview on a Mac. Neither needs an Adobe account or subscription." },
      { q: "Is this a safe alternative to iLovePDF or Smallpdf?", a: "For privacy, yes: those services upload your files to their servers, while this page merges them on your device. iLovePDF and Smallpdf do offer more features, such as cloud storage and team accounts." },
      { q: "Can I merge only some pages from each PDF?", a: "Merge the files first, then remove what you don't need with Delete PDF Pages or keep a range with Extract PDF Pages. For a visual drag-and-drop page layout, use the PDF Organizer." },
    ],
  },

  "compress-pdf": {
    title: "Compress PDF: Reduce PDF File Size, Free",
    description: "Shrink a PDF for email or an upload limit. Choose lossless (text stays selectable) or strong image compression for scans. Free, no upload.",
    intro: [
      "Drop a PDF and pick how hard to compress it. You see the real before and after sizes, and the tool never hands back a file bigger than the one you gave it: if compressing would make it larger, you get the smaller version, or your original unchanged.",
      "Your PDF is compressed inside this browser tab, not on a server. That matters for the documents people usually need to shrink, like ID scans, bank statements and signed contracts going into an upload form.",
    ],
    steps: [
      "Drop your PDF onto the box.",
      "Choose a compression level. Strong is the right choice for scans and photo-heavy PDFs. Lossless is for text documents where text must stay selectable.",
      "Press Compress PDF and check the Saved figure. If it's still too big, try Extreme; if it's blurrier than you'd like, try Balanced.",
    ],
    sections: [
      {
        h: "Which compression level to choose",
        body: [
          {
            table: {
              columns: ["Level", "What it does", "Best for"],
              rows: [
                ["Lossless", "Repacks the file's internal structure. Nothing is re-rendered.", "Text documents, forms, anything that must stay searchable"],
                ["Balanced", "Re-renders each page as a JPEG at 150 DPI.", "Scans you'll print or zoom into"],
                ["Strong (default)", "Re-renders each page as a JPEG at about 110 DPI.", "Scans and photo PDFs for email or upload portals"],
                ["Extreme", "Re-renders each page as a JPEG at 72 DPI.", "Hitting a hard limit, such as 100 KB or 200 KB"],
              ],
            },
          },
          "Balanced, Strong and Extreme turn every page into an image. That's what makes scans much smaller, but text can no longer be selected, searched or copied. A typed document is often already small, so for those the tool falls back to lossless repacking automatically and tells you.",
        ],
      },
      {
        h: "Getting a PDF under 100 KB, 200 KB, 500 KB or 1 MB",
        body: [
          "Size limits on job portals, government forms and university applications are usually per file. File size grows with the number of pages and with how much detail each page has, so a 1-page scan is easy to bring under 200 KB, while a 30-page scan may never get there at a readable quality.",
          {
            list: [
              "Start with Strong. If the result is under the limit, you're done.",
              "Still too big? Try Extreme. Most single-page scans land well under 200 KB at 72 DPI, but small print may get hard to read, so zoom in and check before submitting.",
              "Still too big? Remove pages you don't need with Delete PDF Pages, or split the document with Split PDF and upload it in parts if the form allows.",
              "A scan in colour that doesn't need colour (a black-and-white letter) gets much smaller after PDF to Black and White.",
            ],
          },
        ],
      },
      {
        h: "Compressing on Mac, iPhone and in Acrobat",
        body: [
          {
            list: [
              "Mac: open the PDF in Preview, choose File → Export, set Quartz Filter to Reduce File Size. It's aggressive and can make pages blurry; this page gives you more control.",
              "iPhone and iPad: there's no built-in compressor in iOS. Open this page in Safari, tap the drop box and choose the PDF from Files.",
              "Adobe Acrobat: the Reduce File Size and Optimize PDF features need a paid Acrobat plan. Adobe's free online compressor uploads your file to Adobe.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Why did my PDF barely get smaller?", a: "It was probably already compact, which is common for typed documents exported from Word or Google Docs. Their text takes very little space. Big savings come from PDFs full of scans or photos." },
      { q: "Will compressing reduce the quality?", a: "Lossless mode doesn't change quality at all. The image modes do, because each page becomes a JPEG: Balanced is close to the original on screen, Strong is fine for reading, and Extreme is the smallest but can blur small text." },
      { q: "Can I keep text selectable and still compress a lot?", a: "Not in a browser-only tool today. Desktop software can recompress only the images inside a PDF and leave text alone; doing that reliably without uploading your file isn't possible yet. Lossless mode keeps text but saves less." },
      { q: "Is it safe to compress confidential PDFs here?", a: "Yes. The file is processed in your browser and never uploaded. You can check by opening your browser's network panel while compressing: no file is sent." },
      { q: "How do I compress a PDF to exactly 200 KB?", a: "There's no exact-size setting, because PDF size can't be targeted precisely without trial and error. Try Strong, then Extreme, and check the After size each time. For a single page, Extreme almost always gets under 200 KB." },
    ],
  },

  "split-pdf": {
    title: "Split PDF: Separate Pages Into Files, Free",
    description: "Split a PDF into single pages, every N pages, or custom ranges like 1-3; 4-end. No sign-up, no size limit, and nothing is uploaded.",
    intro: [
      "Split one PDF into several: every page as its own file, a new file every N pages, or exactly the ranges you type. Pages are copied without being re-rendered, so text stays selectable and the split files look exactly like the original.",
      "The split happens in your browser, so there's no upload limit to hit. Big scans and long reports work too; the practical limit is your device's memory.",
    ],
    steps: [
      "Drop your PDF onto the box.",
      "Choose how to split: every page into its own PDF, every N pages, or custom ranges.",
      "For custom ranges, type one range per output file, separated by semicolons: 1-3; 4-6; 7-end.",
      "Press Split PDF. Download each file, or all of them at once as a ZIP.",
    ],
    sections: [
      {
        h: "Writing page ranges",
        body: [
          {
            table: {
              columns: ["You type", "You get"],
              rows: [
                ["1-3; 4-end", "Two PDFs: pages 1–3, and page 4 to the last page"],
                ["1; 2; 3", "Three single-page PDFs"],
                ["1-2, 5; 6-end", "Two PDFs: pages 1, 2 and 5, then 6 to the end"],
                ["last", "The last page on its own"],
              ],
            },
          },
          "Semicolons separate output files; commas join pages within one file. “odd” and “even” work too. To pull out just one range rather than splitting the whole document, Extract PDF Pages is quicker.",
        ],
      },
      {
        h: "Splitting on Mac and in Acrobat",
        body: [
          {
            list: [
              "Mac: in Preview, show thumbnails and drag a page out of the sidebar onto the desktop. Each dragged page becomes its own PDF. It works for a few pages but gets slow for ranges.",
              "Adobe Acrobat: Organize Pages → Split, by number of pages, file size or top-level bookmarks. It's part of the paid plans.",
              "Windows: there's no built-in splitter. Printing a page range with Microsoft Print to PDF works for one range at a time, but it re-renders the pages.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Is there a file size or page limit?", a: "No. The file isn't uploaded, so there's no server limit. Very large PDFs, hundreds of megabytes, depend on your device's memory." },
      { q: "Does splitting reduce quality?", a: "No. Pages are copied into new files exactly as they are, including fonts, images and links." },
      { q: "How do I split a PDF into individual pages?", a: "Choose “Every page into its own PDF”. A 20-page file gives you 20 PDFs, which you can download together as a ZIP." },
      { q: "Can I split a password-protected PDF?", a: "Unlock it first with Unlock PDF (you need the password), then split it." },
      { q: "Why is each split file almost as big as the original?", a: "Fonts and shared images are stored once in the original but need to be included in every split file. Compress PDF can shrink the parts afterwards." },
    ],
  },

  "pdf-to-jpg": {
    title: "PDF to JPG: Convert PDF Pages to Images",
    description: "Turn PDF pages into JPG images at 72, 150 or 300 DPI. Pick pages, set quality, download as a ZIP. Free, high quality, and nothing is uploaded.",
    intro: [
      "Convert every page of a PDF, or only the pages you pick, into JPG images. Pages are rendered with PDF.js, the engine behind Firefox's PDF viewer, so the images look exactly like the PDF on screen. Choose the resolution and JPEG quality, then download one image or all of them as a ZIP.",
      "Conversion happens in this tab. The PDF isn't uploaded, which also means there's no daily limit and no waiting in a queue.",
    ],
    steps: [
      "Drop your PDF onto the box.",
      "Choose a resolution: 72 DPI for screens and chats, 150 DPI for a sharp image, 300 DPI for print.",
      "Optionally type which pages to convert, such as 1-3, 5 or odd. Leave it at “all” for every page.",
      "Press Convert, then download the images, or all of them as a ZIP.",
    ],
    sections: [
      {
        h: "Which resolution to pick",
        body: [
          {
            table: {
              columns: ["DPI", "A4 page becomes", "Use it for"],
              rows: [
                ["72", "About 595 × 842 px", "Previews, chats, quick shares"],
                ["150 (default)", "About 1240 × 1754 px", "Slides, documents, social posts"],
                ["300", "About 2480 × 3508 px", "Printing, zooming into fine detail"],
              ],
            },
          },
          "Higher DPI means sharper images and bigger files. JPG suits pages with photos. For pages that are mostly text, diagrams or screenshots, PDF to PNG keeps edges crisper.",
        ],
      },
      {
        h: "Other ways to convert",
        body: [
          {
            list: [
              "Mac: open the PDF in Preview, select a page, then File → Export and choose JPEG. Preview exports one page at a time.",
              "Windows: there's no built-in PDF-to-image converter. Snipping Tool screenshots work for a quick grab, at screen resolution.",
              "iPhone: open the PDF and take screenshots, or use this page in Safari to get every page at full resolution.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "How do I get high-quality JPGs from a PDF?", a: "Choose 300 DPI and keep quality at 90% or above. For text-heavy pages, PNG avoids the soft halos JPEG compression adds around letters." },
      { q: "Can I convert just one page?", a: "Yes. Type the page number in the Pages box, for example 4, or a list such as 1, 4, 9." },
      { q: "Is there a page or file size limit?", a: "No fixed limit. Long documents at 300 DPI take longer and use more memory, so convert them in ranges on a phone." },
      { q: "Can I convert a password-protected PDF?", a: "Unlock it first with Unlock PDF, then convert it." },
      { q: "Does it work offline?", a: "Once the page has loaded, conversion doesn't need a connection, because nothing is uploaded." },
    ],
  },

  "jpg-to-pdf": {
    title: "JPG to PDF: Combine Photos Into One PDF",
    description: "Turn JPG photos into one PDF, one image per page, with no quality loss. Choose page size, orientation and margins. Free, no sign-up, no upload.",
    intro: [
      "Add your JPG images, put them in order and download one PDF with one image per page. The JPEG data is embedded unchanged, so there's no recompression and no quality loss: zoom in on the PDF and you see the original photo.",
      "Everything happens on your device, which matters when the photos are of a passport, an ID card or a signed form. Nothing is uploaded and there's no limit on the number of images.",
    ],
    steps: [
      "Drop your JPG images onto the box, or choose them. You can add more at any time.",
      "Drag them into order. Each one becomes a page in that order.",
      "Pick a page size: Same as image (no white border), A4 or US Letter. Set orientation and margin if you chose a paper size.",
      "Press Convert and download the PDF.",
    ],
    sections: [
      {
        h: "Page size: which to choose",
        body: [
          {
            table: {
              columns: ["Setting", "Result", "Best for"],
              rows: [
                ["Same as image", "Each page is exactly the size of its photo", "Viewing on screen, portfolios"],
                ["A4", "Photo centred on an A4 page", "Printing and forms outside North America"],
                ["US Letter", "Photo centred on a Letter page", "Printing and forms in the US and Canada"],
              ],
            },
          },
          "With a paper size, Match each image turns landscape photos into landscape pages automatically. Add a margin of about 10 mm if the PDF will be printed, so nothing gets cut at the edges.",
        ],
      },
      {
        h: "Other ways to make a PDF from photos",
        body: [
          {
            list: [
              "iPhone: select the photos in the Files app, tap ⋯ → Create PDF. From the Photos app, use Share → Print, spread two fingers on the preview, then Share → Save to Files.",
              "Android: in Google Drive, tap + → Scan to capture pages as a PDF, or open an image and use Print → Save as PDF.",
              "Windows: select the images in File Explorer, right-click → Print, and choose Microsoft Print to PDF.",
              "Mac: open the images together in Preview, then File → Print → PDF → Save as PDF.",
            ],
          },
          "Phone photos of documents are often several megabytes each. If the PDF is too big for an upload form, run it through Compress PDF.",
        ],
      },
    ],
    faq: [
      { q: "Does converting JPG to PDF reduce quality?", a: "No. The JPEG files are placed into the PDF as they are, without being re-encoded." },
      { q: "How many images can I combine?", a: "There's no set limit. Dozens of phone photos work fine; the ceiling is your device's memory." },
      { q: "Can I mix JPG, PNG and HEIC photos?", a: "Use Images to PDF for mixed formats, including iPhone HEIC photos. This tool is set up for JPG and JPEG." },
      { q: "Why is my PDF so large?", a: "It's roughly the size of all the photos combined, because nothing is recompressed. Shrink the photos first with Image Compressor, or compress the finished PDF." },
      { q: "Is this free without sign-up or watermark?", a: "Yes. There's no account, no watermark and no daily limit." },
    ],
  },
};
