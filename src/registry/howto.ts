/**
 * How-to answer pages (/how-to/<slug>), Orlume's question family adapted to UNFCK.
 * Every page: a 40-70 word answer first; one section per device with only steps taken from the
 * vendor's own help page (linked); the UNFCK way with the tool's real controls; honest limits;
 * FAQ from real searches. Queries come from Google Autocomplete (harvested 2026-12-12).
 * Checked by scripts/check-howto.mjs before every build.
 */
import type { Block } from "./guides";

export const HOWTO_UPDATED = "2026-12-13";

export interface HowToMethod {
  id: string;
  /** H2, phrased the way people search ("How to compress a PDF on Mac") */
  h: string;
  intro?: string;
  steps: string[];
  note?: string;
  /** the vendor page the steps come from */
  src?: { title: string; url: string };
}

export interface HowTo {
  slug: string;
  /** the main search phrase */
  query: string;
  h1: string;
  metaTitle: string;
  description: string;
  /** the UNFCK tool that does the job */
  tool: string;
  related: string[];
  /** 40-70 words, quotable */
  answer: string;
  takeaways: string[];
  methods: HowToMethod[];
  extra?: { h: string; body: Block[] }[];
  faq: { q: string; a: string }[];
  sources: { title: string; url: string; publisher: string }[];
  /** real searches this page answers (Autocomplete) */
  searched: string[];
}

const PREVIEW_REDUCE = { title: "Reduce the size of a PDF in Preview on Mac", url: "https://support.apple.com/guide/preview/reduce-the-size-of-a-pdf-prvw1509/mac" };
const PREVIEW_COMBINE = { title: "Combine PDFs in Preview on Mac", url: "https://support.apple.com/guide/preview/combine-pdfs-prvw43696/mac" };
const PREVIEW_PAGES = { title: "Add, delete or move PDF pages in Preview on Mac", url: "https://support.apple.com/guide/preview/add-delete-or-move-pdf-pages-prvw11793/mac" };
const PREVIEW_CONVERT = { title: "Convert graphics file types in Preview on Mac", url: "https://support.apple.com/guide/preview/convert-image-file-types-prvw1012/mac" };
const PREVIEW_RESIZE = { title: "Crop, resize or rotate an image in Preview on Mac", url: "https://support.apple.com/guide/preview/crop-resize-or-rotate-an-image-prvw2015/mac" };
const PREVIEW_SIGN = { title: "Fill out and sign PDF forms in Preview on Mac", url: "https://support.apple.com/guide/preview/fill-out-and-sign-pdf-forms-prvw35725/mac" };
const MAC_SAVE_PDF = { title: "Save a document as a PDF on Mac", url: "https://support.apple.com/guide/mac-help/mchlp1531/mac" };
const IPHONE_EXPORT = { title: "Export or compress PDFs and images in Preview on iPhone", url: "https://support.apple.com/guide/iphone/export-or-compress-pdfs-and-images-iph61c20afe1/ios" };
const IPHONE_SIGN = { title: "Fill out forms, sign documents and create signatures on iPhone", url: "https://support.apple.com/guide/iphone/fill-forms-sign-documents-create-signatures-iph1d3607e5c/ios" };
const APPLE_HEIF = { title: "Using HEIF or HEVC media on Apple devices", url: "https://support.apple.com/en-us/116944" };
const DRIVE_PDF = { title: "Convert PDF and photo files to text (Google Drive Help)", url: "https://support.google.com/drive/answer/176692?hl=en" };
const WORD_WEB_PDF = { title: "Export a Word document as PDF (Word for the web)", url: "https://support.microsoft.com/en-us/word/export-word-document-as-pdf" };
const AUDACITY_EXPORT = { title: "Saving and exporting projects (Audacity Support)", url: "https://support.audacityteam.org/basics/saving-and-exporting-projects" };
const AUDACITY_FFMPEG = { title: "Installing FFmpeg (Audacity Support)", url: "https://support.audacityteam.org/basics/installing-ffmpeg" };

const PREVIEW_ROTATE = { title: "Crop or rotate a PDF in Preview on Mac", url: "https://support.apple.com/guide/preview/crop-or-rotate-a-pdf-prvw11567/mac" };
const PREVIEW_PASSWORD = { title: "Password-protect a PDF in Preview on Mac", url: "https://support.apple.com/guide/preview/password-protect-a-pdf-prvw587dd90f/mac" };
const PREVIEW_BG = { title: "Remove a background or extract an image in Preview on Mac", url: "https://support.apple.com/guide/preview/remove-a-background-or-extract-an-image-prvw15636/mac" };
const IPHONE_LIFT = { title: "Lift a subject from the photo or video background on iPhone", url: "https://support.apple.com/guide/iphone/lift-a-subject-from-the-photo-background-iphfe4809658/ios" };
const IPHONE_CROP = { title: "Crop, rotate, flip or straighten photos and videos on iPhone", url: "https://support.apple.com/guide/iphone/crop-rotate-flip-straighten-photos-videos-iph0f3ebb1dd/ios" };
const IPHONE_TRIM = { title: "Trim video length, adjust speed and edit audio on iPhone", url: "https://support.apple.com/guide/iphone/trim-video-length-adjust-speed-and-edit-audio-iph1d1344a2d/ios" };
const QT_TRIM = { title: "Trim a movie or clip in QuickTime Player on Mac", url: "https://support.apple.com/guide/quicktime-player/trim-a-movie-or-clip-qtpf2115f6fd/mac" };
const QT_EXPORT = { title: "Export movies in QuickTime Player on Mac", url: "https://support.apple.com/guide/quicktime-player/export-movies-qtp20e395859/mac" };
const WIN_PHOTOS = { title: "Edit photos and videos in Windows (Photos app)", url: "https://support.microsoft.com/en-us/windows/apps/photos/edit-photos-and-videos-in-windows" };
const CLIPCHAMP_TRIM = { title: "How to trim videos, images or audio in Clipchamp", url: "https://support.microsoft.com/en-us/clipchamp/how-to-trim-videos-images-or-audio-assets" };
const CLIPCHAMP_EXPORT = { title: "Exporting and saving a video in Clipchamp", url: "https://support.microsoft.com/en-us/clipchamp/exporting-and-saving-a-video-in-clipchamp" };
const CLIPCHAMP_FORMAT = { title: "What format is my video exported in? (Clipchamp)", url: "https://support.microsoft.com/en-us/clipchamp/what-format-is-my-video-exported-in" };
const EXCEL_PDF = { title: "Import data from data sources (Power Query): File: PDF", url: "https://support.microsoft.com/en-us/excel/import-data-from-data-sources-power-query" };
const EXCEL_VERSIONS = { title: "Power Query data sources in Excel versions", url: "https://support.microsoft.com/en-us/excel/power-query-data-sources-in-excel-versions" };
const PREVIEW_EXPORT = { title: "Export PDFs and images in Preview on Mac", url: "https://support.apple.com/guide/preview/export-pdfs-and-images-prvw0e8da223/mac" };
const PREVIEW_ANNOTATE = { title: "Annotate a PDF in Preview on Mac", url: "https://support.apple.com/guide/preview/annotate-a-pdf-prvw11580/mac" };
const WORD_EDIT_PDF = { title: "Edit a PDF (Word)", url: "https://support.microsoft.com/en-us/word/training/edit-a-pdf" };
const WORD_COUNT = { title: "Show word count (Word)", url: "https://support.microsoft.com/en-us/word/training/show-word-count" };
const DOCS_COUNT = { title: "Count the words in a document (Google Docs)", url: "https://support.google.com/docs/answer/39003?hl=en" };
const CHROME_QR = { title: "Share tabs in Chrome: share tabs with a QR code", url: "https://support.google.com/chrome/answer/9979877?co=GENIE.Platform%3DDesktop&hl=en" };
const AUDACITY_EDIT = { title: "Editing audio (Audacity)", url: "https://support.audacityteam.org/basics/audacity-editing" };
const VSCODE_JSON = { title: "Editing JSON with Visual Studio Code", url: "https://code.visualstudio.com/docs/languages/json" };
const FIREFOX_JSON = { title: "JSON viewer (Firefox)", url: "https://firefox-source-docs.mozilla.org/devtools-user/json_viewer/" };
const EXCEL_CSV = { title: "Import or export text (.txt or .csv) files (Excel)", url: "https://support.microsoft.com/en-us/excel/get-started/import-or-export-text-txt-or-csv-files" };
const SHEETS_IMPORT = { title: "Import data sets & spreadsheets (Google Sheets)", url: "https://support.google.com/docs/answer/40608?hl=en" };
const src = (s: { title: string; url: string }, publisher: string) => ({ ...s, publisher });

export const HOWTOS: HowTo[] = [
  {
    slug: "how-to-compress-a-pdf",
    query: "how to compress a pdf",
    h1: "How to compress a PDF (free, on any device)",
    metaTitle: "How to Compress a PDF: Free, on Mac, iPhone & Windows",
    description: "Compress a PDF for free in your browser, or with Preview on Mac and iPhone. Which level to pick, how to get under a size limit, and what quality you keep.",
    tool: "compress-pdf",
    related: ["merge-pdf", "split-pdf", "pdf-to-jpg"],
    answer:
      "Open a free PDF compressor such as UNFCK's Compress PDF, drop the file in, pick a level (Strong suits scans and photo-heavy PDFs, Lossless keeps text selectable) and download the smaller copy. It runs in your browser, so the PDF is never uploaded. On a Mac, Preview's File > Export with the Reduce File Size filter also works.",
    takeaways: [
      "Scanned and photo-heavy PDFs shrink the most; PDFs that are mostly typed text are already small.",
      "Image-based compression (Strong, Extreme) re-renders pages as JPEG, so text stops being selectable; Lossless keeps it.",
      "Preview on Mac and iPhone can compress a PDF without any extra app.",
      "Always check the result before sending: smaller files can look softer.",
    ],
    methods: [
      {
        id: "any",
        h: "How to compress a PDF online for free (any device)",
        intro: "This works the same on Windows, Mac, Linux, iPhone and Android, in any modern browser. Nothing is installed and the file stays on your device.",
        steps: [
          "Open Compress PDF on UNFCK and drop your PDF onto the box (or tap Choose a file).",
          "Choose a compression level. Strong is the right choice for scans and photo-heavy PDFs. Lossless is for text documents where text must stay selectable.",
          "Press Compress PDF and check the before and after sizes.",
          "If it's still too big, try Extreme; if it's blurrier than you'd like, try Balanced. Then download.",
        ],
      },
      {
        id: "mac",
        h: "How to compress a PDF on Mac (Preview)",
        steps: ["Open the PDF in Preview.", "Choose File > Export.", "Click the Quartz Filter pop-up menu and choose Reduce File Size.", "Click Save."],
        note: "Apple notes that the compressed PDF may be lower quality. Export also offers Optimize images for screen and Save images as JPEG.",
        src: PREVIEW_REDUCE,
      },
      {
        id: "iphone",
        h: "How to compress a PDF on iPhone (Preview)",
        steps: ["Open the PDF in the Preview app.", "Tap the Actions Menu button next to the file name, then tap Export.", "Choose PDF and turn on Optimize Images for Screen or Save Images as JPEG.", "Tap Done, choose where to save, then tap Save."],
        src: IPHONE_EXPORT,
      },
    ],
    extra: [
      {
        h: "How to get a PDF under 1 MB, 500 KB or 100 KB",
        body: [
          "PDF size can't be targeted exactly the way an image size can, because it depends on how much of the file is pictures. Start with Strong and read the After size. If it's above your limit, run Extreme. For a single scanned page, Extreme almost always lands under 200 KB.",
          "If a multi-page document still won't fit, split it into parts with Split PDF and send them separately, or remove pages you don't need.",
        ],
      },
      {
        h: "Which compression level to choose",
        body: [
          "Lossless repacks the file's internal structure and never touches the pages, so text stays sharp and selectable; it saves the least. Balanced and Strong turn each page into a JPEG image at different resolutions, which is where scans shrink the most. Extreme gives the smallest file and can blur small print.",
        ],
      },
    ],
    faq: [
      { q: "How do I compress a PDF for email?", a: "Email services limit attachment size, and each sets its own limit. Compress the PDF with Strong; if your email still rejects it, try Extreme or split it into two files with Split PDF." },
      { q: "Can I compress a PDF on Windows without software?", a: "Yes. Use a browser-based compressor like UNFCK's Compress PDF: it runs in Edge, Chrome or Firefox on Windows with nothing to install, and the file isn't uploaded." },
      { q: "Does compressing a PDF reduce quality?", a: "Lossless doesn't change quality at all. The image-based levels do, because every page becomes a JPEG: Balanced looks close to the original on screen, Extreme can soften small text." },
      { q: "Why did my PDF barely get smaller?", a: "It was probably already compact, which is common for documents exported from Word or Google Docs. The big savings come from PDFs full of scans or photos." },
      { q: "Is it safe to compress a confidential PDF online?", a: "With UNFCK the PDF is processed in your browser and never uploaded, so there is no server copy. Many other online compressors upload the file and delete it later." },
    ],
    sources: [src(PREVIEW_REDUCE, "Apple"), src(IPHONE_EXPORT, "Apple")],
    searched: ["how to compress pdf", "how to compress pdf file size", "how to compress pdf on mac", "how to compress pdf on iphone", "how to compress pdf to smaller size", "how to compress pdf for free", "how do i compress pdf files for email", "how do i shrink pdf file size", "how to reduce pdf size", "how to reduce pdf size on windows"],
  },
  {
    slug: "how-to-convert-heic-to-jpg",
    query: "how to convert heic to jpg",
    h1: "How to convert HEIC to JPG (Windows, Mac, iPhone)",
    metaTitle: "How to Convert HEIC to JPG on Windows, Mac & iPhone",
    description: "Convert iPhone HEIC photos to JPG for free on Windows, Mac, iPhone or Android, and stop your iPhone saving HEIC at all. Steps from Apple's own guides.",
    tool: "heic-to-jpg",
    related: ["heic-to-png", "image-compressor", "image-converter"],
    answer:
      "Drop the HEIC photos into a free converter such as UNFCK's HEIC to JPG, set the quality (90 looks identical) and download the JPGs. It works in any browser on Windows, Mac or Android and the photos aren't uploaded. On a Mac, Preview's File > Export can save a HEIC as JPEG, and an iPhone can be set to shoot JPEG instead.",
    takeaways: [
      "HEIC is the iPhone's space-saving photo format; JPG opens everywhere.",
      "On a Mac, Preview converts HEIC to JPEG with File > Export.",
      "To stop getting HEIC at all, set the iPhone camera to Most Compatible.",
      "A browser converter handles Windows and Android, where HEIC support varies.",
    ],
    methods: [
      {
        id: "any",
        h: "How to convert HEIC to JPG on Windows, Android or any browser",
        intro: "The quickest route on a PC or an Android phone, with nothing to install. The photos are converted on your device.",
        steps: [
          "Open HEIC to JPG on UNFCK and drop your .heic or .heif photos onto the box. AirDrop or copy them from your iPhone first if they're not on this device.",
          "Set the JPG quality. 90 is visually identical to the original.",
          "Press Convert and download the JPGs, or all of them as a ZIP.",
        ],
      },
      {
        id: "mac",
        h: "How to convert HEIC to JPG on Mac (Preview)",
        steps: ["Open the HEIC photo in Preview.", "Choose File > Export.", "Click the Format pop-up menu and choose JPEG. Use the quality slider if you want a smaller file.", "Click Save."],
        src: PREVIEW_CONVERT,
      },
      {
        id: "iphone",
        h: "How to make your iPhone take JPG instead of HEIC",
        steps: ["Open Settings, tap Camera, then tap Formats.", "Tap Most Compatible."],
        note: "Apple says all new photos and videos then use JPEG or H.264. Photos you already took stay HEIC; convert those with one of the methods above. When you import from an iPhone to a PC over USB, Apple notes the media might be converted to JPEG automatically; to keep the originals instead, open Settings > Apps > Photos and tap Keep Originals.",
        src: APPLE_HEIF,
      },
    ],
    extra: [
      {
        h: "HEIC vs JPG: what changes when you convert",
        body: [
          "HEIC stores a photo in less space than a JPEG at similar quality, which is why iPhones use it. JPG is older and less efficient, but every app, website and printer accepts it. Converting at quality 90 keeps the photo visually identical; the JPG file will usually be larger than the HEIC.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert HEIC to JPG on Windows 10 or 11?", a: "Use a browser converter such as UNFCK's HEIC to JPG: drop the photos in Edge or Chrome, convert and download. The conversion runs in the browser, so it doesn't depend on what your copy of Windows can open." },
      { q: "How do I convert HEIC to JPG on iPhone?", a: "Set Settings > Camera > Formats to Most Compatible so new photos are JPEG. For photos already taken, open UNFCK's HEIC to JPG in Safari, choose the photos and download the JPGs." },
      { q: "Can I convert many HEIC files to JPG at once?", a: "Yes. Drop all of them into HEIC to JPG together and download the JPGs as one ZIP." },
      { q: "Does converting HEIC to JPG lose quality?", a: "Very little at quality 90 or above, which looks identical in practice. Every JPEG save is lossy, so keep the HEIC originals if you might edit later." },
      { q: "Why won't my HEIC photo open?", a: "Not every app, website or PC supports HEIC. JPG opens everywhere, so converting removes the problem for good." },
    ],
    sources: [src(APPLE_HEIF, "Apple"), src(PREVIEW_CONVERT, "Apple")],
    searched: ["how to convert heic to jpg", "how to convert heic to jpg on mac", "how to convert heic to jpg on windows", "how to convert heic to jpg on iphone", "how to convert heic to jpg on android", "how to convert heic to jpg on windows 11", "how to convert heic to jpg on windows 10", "how to convert heic to jpg for free", "can i convert heic to jpg on iphone"],
  },
  {
    slug: "how-to-merge-pdf-files",
    query: "how to merge pdf files",
    h1: "How to merge PDF files into one (free)",
    metaTitle: "How to Merge PDF Files Into One: Free, on Mac & Windows",
    description: "Combine several PDFs into one file for free, in the order you choose: in your browser on any device or with Preview on a Mac. Plus how to merge some pages.",
    tool: "merge-pdf",
    related: ["split-pdf", "compress-pdf", "jpg-to-pdf"],
    answer:
      "Drop all the PDFs into a free merger such as UNFCK's Merge PDF, drag them into the order you want and press Merge PDF to download one combined file. It works in any browser and the files are never uploaded. On a Mac, Preview can also combine PDFs by dragging page thumbnails from one document into another.",
    takeaways: [
      "The first file's pages come first; reorder before merging.",
      "Preview on Mac merges by dragging thumbnails between open PDFs.",
      "To merge only some pages, split or extract them first.",
      "Merging doesn't change page quality.",
    ],
    methods: [
      {
        id: "any",
        h: "How to merge PDFs online for free (Windows, Mac, phone)",
        steps: [
          "Open Merge PDF on UNFCK and drop your PDFs onto the box, or press Choose files. You can add more at any time.",
          "Drag the files into the order you want, or use the arrows. Each file shows its first page and page count so you can check you have the right ones.",
          "Press Merge PDF and download merged.pdf.",
        ],
      },
      {
        id: "mac",
        h: "How to merge PDFs on Mac (Preview)",
        steps: ["Open the PDFs in Preview.", "In each one, choose View > Thumbnails to show page thumbnails in the sidebar.", "Drag thumbnails from one PDF's sidebar into the other's (Command-click to select several).", "To add a whole file, drag its icon from the Finder into the sidebar of an open PDF."],
        note: "Apple suggests choosing File > Duplicate first if you want to keep the original files unchanged.",
        src: PREVIEW_COMBINE,
      },
    ],
    extra: [
      {
        h: "How to merge only certain pages",
        body: ["Take the pages you need out of each file first with Split PDF (custom ranges such as 1-3; 7-end), then merge the pieces in the order you want. On a Mac you can do it in one go by dragging only the thumbnails you need."],
      },
      {
        h: "Before you merge: a quick checklist",
        body: [
          { list: ["Put the files in reading order first; renaming them 01, 02, 03 makes the order obvious.", "Remove any passwords you know with Unlock PDF; protected files can't be combined.", "Check page sizes: mixing A4 and US Letter works, but the pages keep their own sizes.", "If the merged file is too big to email, run it through Compress PDF afterwards."] },
        ],
      },
      {
        h: "How to merge PDFs on iPhone or Android",
        body: ["Open Merge PDF on UNFCK in Safari or Chrome, tap Choose files and pick the PDFs from Files or your downloads. Reorder them with the arrows, merge and save the result back to Files. Nothing is installed and the files stay on the phone."],
      },
    ],
    faq: [
      { q: "How do I combine PDF files on Windows for free?", a: "Open a browser merger such as UNFCK's Merge PDF in Edge or Chrome, drop the files, order them and download. Nothing to install." },
      { q: "Is there a limit to how many PDFs I can merge?", a: "UNFCK has no file count or size cap; the only limit is your device's memory. Very large scans merge more slowly on a phone." },
      { q: "Will merging reduce the quality?", a: "No. Pages are copied as they are; text stays selectable and images keep their resolution." },
      { q: "Can I merge password-protected PDFs?", a: "Remove the password first (you need to know it), for example with Unlock PDF, then merge." },
    ],
    sources: [src(PREVIEW_COMBINE, "Apple"), src(PREVIEW_PAGES, "Apple")],
    searched: ["how to merge pdf files", "how to merge pdf", "how to combine pdf files", "how to combine pdf files into one", "how to merge pdf on mac", "how to merge pdf files for free", "how do i combine pdf files"],
  },
  {
    slug: "how-to-convert-pdf-to-word",
    query: "how to convert pdf to word",
    h1: "How to convert PDF to Word (editable, free)",
    metaTitle: "How to Convert PDF to Word for Free (Editable DOCX)",
    description: "Turn a PDF into an editable Word document for free in your browser, or with Google Docs. What converts well, what doesn't, and how to keep the layout exact.",
    tool: "pdf-to-word",
    related: ["pdf-to-excel", "docx-to-pdf", "compress-pdf"],
    answer:
      "Drop the PDF into a free converter such as UNFCK's PDF to Word, keep Convert to on Editable text and download the .docx: headings, lists, tables, images and links are rebuilt as real Word elements. It runs in your browser, so the PDF isn't uploaded. Google Docs can also open a PDF as a document, but it often loses tables and columns.",
    takeaways: [
      "Editable text rebuilds headings, lists, tables and images as real Word content.",
      "Exact look places each page as a picture when the layout must not move.",
      "Scanned PDFs need OCR, which this converter doesn't do.",
      "Google Docs' conversion keeps text and basic styles but usually not tables or columns.",
    ],
    methods: [
      {
        id: "any",
        h: "How to convert PDF to Word online for free",
        steps: [
          "Open PDF to Word on UNFCK and drop your PDF onto the box, or choose it.",
          "Leave Convert to on Editable text for a document you can change. Choose Exact look (pages as pictures) if the layout must look identical and you won't edit it.",
          "Press the button. Progress shows while your device does the work.",
          "Download the .docx and open it in Word, Google Docs, Pages or LibreOffice.",
        ],
      },
      {
        id: "gdocs",
        h: "How to convert PDF to Word with Google Docs",
        steps: ["Upload the PDF to Google Drive.", "Right-click it and choose Open with > Google Docs.", "Check the result, then choose File > Download > Microsoft Word (.docx) if you need a Word file."],
        note: "Google says bold, italics, font size, font type and line breaks are likely to be kept, while lists, tables, columns, footnotes and endnotes are not likely to be detected.",
        src: DRIVE_PDF,
      },
    ],
    extra: [
      {
        h: "What converts well, and what doesn't",
        body: [
          "PDFs made from Word, Google Docs or a web page convert cleanly because they contain real text. Scanned PDFs are pictures of pages: without OCR there is no text to extract, so use Exact look to keep them as page pictures, or run OCR software first.",
          "Complex magazine-style layouts, text along curves and form fields may need tidying after conversion. Always skim the result before you send it on.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert a PDF to Word without losing formatting?", a: "Use Editable text for text documents; it rebuilds headings, tables and lists. If the look must be pixel-identical, use Exact look, which places each page as a picture." },
      { q: "Can I convert a scanned PDF to Word?", a: "Not into editable text without OCR. UNFCK's converter doesn't do OCR; Exact look keeps the scan as page pictures in a Word file." },
      { q: "Is there a free PDF to Word converter with no sign-up?", a: "Yes. UNFCK's PDF to Word is free with no account and no daily limit, and the file isn't uploaded." },
      { q: "How do I convert PDF to Word on Mac?", a: "Use a browser converter like UNFCK's PDF to Word in Safari or Chrome, then open the .docx in Word or Pages." },
    ],
    sources: [src(DRIVE_PDF, "Google")],
    searched: ["how to convert pdf to word", "how do i convert pdf to word", "how do i convert pdf to word document", "how to pdf to word converter online free", "how to pdf to word on mac", "can i convert pdf to word"],
  },
  {
    slug: "how-to-convert-word-to-pdf",
    query: "how to convert word to pdf",
    h1: "How to convert Word to PDF (free)",
    metaTitle: "How to Convert Word to PDF: Free, Word Online & Mac",
    description: "Save a Word document as a PDF for free: with Word for the web's Export, with Print to PDF on a Mac, or with a browser converter when you don't have Word at all.",
    tool: "docx-to-pdf",
    related: ["pdf-to-word", "compress-pdf", "merge-pdf"],
    answer:
      "If you have Word, export the document as PDF (in Word for the web: File > Export > Download as PDF). On a Mac, any app can save a PDF from File > Print > PDF > Save as PDF. Without Word, drop the .docx into a free converter such as UNFCK's Word to PDF and download the PDF; the file isn't uploaded.",
    takeaways: [
      "Word's own export keeps selectable text and links, so use it when you have Word.",
      "On a Mac, the Print dialog's PDF button saves any document as a PDF.",
      "UNFCK's converter works without Word, but its PDF pages are images (text isn't selectable).",
      "Check the PDF before sending, especially complex layouts.",
    ],
    methods: [
      {
        id: "word",
        h: "How to save a Word document as PDF in Word for the web",
        steps: ["At the top of the screen, select File.", "Select Export.", "Choose Download as PDF (or Download as PDF with comments).", "In the confirmation dialog, select Download."],
        src: WORD_WEB_PDF,
      },
      {
        id: "mac",
        h: "How to save a document as PDF on Mac",
        steps: ["Open the document and choose File > Print.", "Click the PDF button (or the arrow next to it), then choose Save as PDF.", "Enter a name and location. Click Security Options if you want to add a password."],
        src: MAC_SAVE_PDF,
      },
      {
        id: "any",
        h: "How to convert Word to PDF without Word",
        steps: ["Open Word to PDF on UNFCK and drop your .docx file onto the box.", "Choose A4 or US Letter and the margins.", "Press Convert and download the PDF. Check it before sending, especially if the document has a complex layout."],
        note: "Honest limit: the PDF pages are high-resolution images of the laid-out document, so the text can't be selected or searched. When that matters, export from Word, Google Docs or LibreOffice instead.",
      },
    ],
    extra: [
      {
        h: "Which method keeps the text selectable",
        body: [
          { table: { columns: ["Method", "Text selectable in the PDF", "Needs"], rows: [["Word: File > Export > PDF", "Yes", "Word (desktop or web)"], ["Mac: File > Print > Save as PDF", "Yes, from apps that print text", "A Mac"], ["Google Docs: File > Download > PDF", "Yes", "A Google account"], ["UNFCK Word to PDF", "No (pages are images)", "Only a browser"]] } },
          "Selectable text matters when someone needs to copy from the PDF, search it, or when it will be read by a screen reader or an applicant-tracking system. For a quick printable copy, the image-based PDF is fine.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert Word to PDF for free?", a: "Word's own export is free if you have Word. Without it, UNFCK's Word to PDF converts a .docx in your browser for free." },
      { q: "How do I convert Word to PDF on Mac?", a: "Open the document, choose File > Print, then PDF > Save as PDF. Pages and Word for Mac both use this." },
      { q: "Will the PDF look exactly like my Word file?", a: "Close to it. Fonts that aren't installed can be substituted, so check headers, tables and page breaks in the PDF." },
      { q: "Can I convert several Word files to PDF?", a: "Convert them one at a time, then join the PDFs with Merge PDF if you need a single file." },
    ],
    sources: [src(WORD_WEB_PDF, "Microsoft"), src(MAC_SAVE_PDF, "Apple")],
    searched: ["how to convert word to pdf", "how to save word as pdf", "how to convert word to pdf on mac", "how to convert word to pdf for free", "how to convert docx to pdf"],
  },
  {
    slug: "how-to-sign-a-pdf",
    query: "how to sign a pdf",
    h1: "How to sign a PDF (free, no printing)",
    metaTitle: "How to Sign a PDF for Free: Mac, iPhone & Any Browser",
    description: "Add your signature to a PDF without printing it: in Preview on a Mac, with Markup on iPhone, or in a free browser editor on any device. Fill in form fields too.",
    tool: "pdf-editor",
    related: ["signature-maker", "pdf-organizer", "merge-pdf"],
    answer:
      "Open the PDF in a free editor such as UNFCK's PDF Editor, choose Signature (S), draw, type or upload your signature, click to place it, then press Save PDF. The file stays in your browser. On a Mac, Preview's Sign button does the same; on iPhone, open the PDF and use Add > Add Signature.",
    takeaways: [
      "You can sign a PDF without printing or scanning it.",
      "Preview on Mac and Markup on iPhone have signing built in.",
      "A drawn signature is not a certified digital signature; some contracts need a signing service.",
      "Fill form fields before signing, then save a new copy.",
    ],
    methods: [
      {
        id: "any",
        h: "How to sign a PDF online for free (any device)",
        steps: [
          "Open the PDF Editor on UNFCK and drop your PDF onto the page.",
          "Pick Signature (S) in the top bar and draw, type or upload your signature.",
          "Click on the page to place it, then drag the handles to move and resize it.",
          "Fill any form fields in the panel on the right, then press Save PDF.",
        ],
      },
      {
        id: "mac",
        h: "How to sign a PDF on Mac (Preview)",
        steps: ["Open the PDF in Preview and click the Show Markup Toolbar button if it isn't showing.", "Click the Sign button and create a signature with the trackpad, the camera or your iPhone or iPad.", "Click the signature to add it, then drag it into place and resize it with the handles."],
        src: PREVIEW_SIGN,
      },
      {
        id: "iphone",
        h: "How to sign a PDF on iPhone",
        steps: ["Open the PDF. If asked, open it in the Files app and tap Save.", "Tap the Add button, then Add Signature.", "Sign with your finger, tap Done, then drag the signature into place.", "Tap the Menu button and choose Export, Print or Share when you're finished."],
        src: IPHONE_SIGN,
      },
    ],
    extra: [
      {
        h: "Drawn, typed or uploaded: which signature to use",
        body: [
          "A drawn signature (mouse, trackpad or finger) looks most like your handwriting. A typed signature in a script font is quickest and perfectly readable. An uploaded signature, a photo of you signing on paper, looks the most authentic once the paper background is removed.",
          "To make a reusable signature image, the Signature Maker turns any of the three into a trimmed PNG with a transparent background, ready to place on any PDF or document.",
        ],
      },
    ],
    faq: [
      { q: "Is a drawn signature on a PDF legally binding?", a: "In many countries an electronic signature you add yourself is accepted for everyday agreements, but rules vary and some documents need a certified digital signature. Check what the other party or your local law requires." },
      { q: "How do I sign a PDF on Windows?", a: "Open a browser editor such as UNFCK's PDF Editor in Edge or Chrome, add your signature and save. Nothing to install." },
      { q: "Can I reuse my signature?", a: "Yes. In UNFCK's PDF Editor, turn on Remember on this device to keep it in this browser only. Preview and iPhone also save signatures." },
      { q: "How do I fill and sign a PDF form?", a: "Type into the form fields first (the editor lists them in the panel), then add your signature and save a new copy." },
    ],
    sources: [src(PREVIEW_SIGN, "Apple"), src(IPHONE_SIGN, "Apple")],
    searched: ["how to sign a pdf", "how to sign a pdf on mac", "how to sign a pdf on iphone", "how to sign a pdf for free", "how to sign a pdf on windows", "how to electronically sign a pdf"],
  },
  {
    slug: "how-to-reduce-image-size",
    query: "how to reduce image size",
    h1: "How to reduce image size (KB and pixels)",
    metaTitle: "How to Reduce Image Size in KB or Pixels, Free",
    description: "Make a photo smaller in KB for uploads and email, or in pixels for the web: in your browser, in Preview on Mac or on iPhone. Including how to hit 100 KB.",
    tool: "image-compressor",
    related: ["compress-image-to-size", "image-resizer", "heic-to-jpg"],
    answer:
      "To cut file size, drop the photo into a free compressor such as UNFCK's Image Compressor and lower the quality; to hit an exact limit like 100 KB, use Compress Image to Exact Size. To change dimensions, resize it by pixels or percentage. On a Mac, Preview's Tools > Adjust Size resizes, and File > Export with a lower JPEG quality shrinks the file.",
    takeaways: [
      "File size (KB) and dimensions (pixels) are different: fewer pixels also means fewer KB.",
      "For forms that demand under 100 KB or 50 KB, a target-size tool finds the best quality that fits.",
      "WebP and AVIF are much smaller than JPG at the same quality.",
      "Preview on Mac and iPhone can resize and compress without another app.",
    ],
    methods: [
      {
        id: "any",
        h: "How to reduce image size online for free",
        steps: [
          "Open the Image Compressor on UNFCK and drop one or more photos.",
          "Pick Save as (same format, WebP, JPG, AVIF or PNG) and lower the quality slider; 75 is a good start.",
          "Press Compress and compare the before and after sizes and the preview, then download.",
          "Need a hard limit such as 100 KB? Use Compress Image to Exact Size and type the target in KB.",
        ],
      },
      {
        id: "pixels",
        h: "How to reduce image dimensions (pixels)",
        steps: ["Open the Image Resizer on UNFCK and drop your images.", "Choose Resize by: Width / height, Percentage or Longest side.", "Type the new size with Keep aspect ratio on, choose the output format and quality, then press Resize and download."],
      },
      {
        id: "mac",
        h: "How to reduce image size on Mac (Preview)",
        steps: ["Open the image in Preview and choose Tools > Adjust Size (or the Adjust Size button in the Markup toolbar).", "Enter a new width and height, or choose percent, and keep Scale proportionally selected.", "To shrink the file further, choose File > Export, pick JPEG and drag the quality slider down."],
        src: PREVIEW_RESIZE,
      },
      {
        id: "iphone",
        h: "How to reduce image size on iPhone (Preview)",
        steps: ["Open the image in the Preview app.", "Tap the Actions Menu button next to the file name, then tap Export.", "Choose HEIC or JPEG and drag the Size slider to the left.", "Tap Done, choose where to save, then tap Save."],
        src: IPHONE_EXPORT,
      },
    ],
    faq: [
      { q: "How do I reduce an image to 100 KB?", a: "Use Compress Image to Exact Size: set the target to 100 KB and it finds the highest quality that fits. If quality alone isn't enough, it also reduces the dimensions." },
      { q: "How do I reduce photo size for email?", a: "Resize the photo to a smaller longest side in the Image Resizer, then compress at quality 75. Phone photos shrink to a fraction of their size with no visible loss on screen." },
      { q: "Does reducing image size lower quality?", a: "Compression removes detail you rarely see at quality 70 to 80. Very low quality or tiny dimensions will look soft, so check the preview." },
      { q: "What's the smallest image format?", a: "AVIF, then WebP, are usually much smaller than JPG at the same visual quality. Use JPG when the site or form only accepts JPG." },
    ],
    sources: [src(PREVIEW_RESIZE, "Apple"), src(IPHONE_EXPORT, "Apple"), src(PREVIEW_CONVERT, "Apple")],
    searched: ["how to reduce image size", "how do i reduce image size", "how do i reduce image file size", "how do i reduce image size on iphone", "how to compress image file size", "how to compress image on mac", "how do i compress photos to send in an email"],
  },
  {
    slug: "how-to-split-a-pdf",
    query: "how to split a pdf",
    h1: "How to split a PDF or extract pages (free)",
    metaTitle: "How to Split a PDF or Extract Pages, Free",
    description: "Split a PDF into separate files, every N pages, or custom page ranges for free in your browser, or pull pages out with Preview on a Mac.",
    tool: "split-pdf",
    related: ["merge-pdf", "pdf-organizer", "compress-pdf"],
    answer:
      "Drop the PDF into a free splitter such as UNFCK's Split PDF, choose every page, every N pages or custom ranges (like 1-3; 4-6; 7-end), then download each part or all of them as a ZIP. Nothing is uploaded. On a Mac you can also drag page thumbnails from Preview's sidebar to the desktop to make a new PDF.",
    takeaways: [
      "Custom ranges make one file per range, separated by semicolons.",
      "Every N pages is the quick way to cut a long scan into chapters.",
      "Preview on Mac extracts pages by dragging thumbnails out.",
      "Splitting never changes page quality.",
    ],
    methods: [
      {
        id: "any",
        h: "How to split a PDF online for free",
        steps: [
          "Open Split PDF on UNFCK and drop your PDF onto the box.",
          "Choose how to split: every page into its own PDF, every N pages, or custom ranges.",
          "For custom ranges, type one range per output file, separated by semicolons: 1-3; 4-6; 7-end.",
          "Press Split PDF and download each file, or all of them at once as a ZIP.",
        ],
      },
      {
        id: "mac",
        h: "How to extract pages from a PDF on Mac (Preview)",
        steps: ["Open the PDF in Preview and choose View > Thumbnails.", "Select the pages you want (Command-click for several).", "Drag them from the sidebar to the desktop to create a new PDF with just those pages."],
        src: PREVIEW_PAGES,
      },
    ],
    extra: [
      {
        h: "Page range examples",
        body: [
          { table: { columns: ["You want", "Type in custom ranges", "You get"], rows: [["Page 5 only", "5", "1 PDF, 1 page"], ["The first 3 pages and the rest", "1-3; 4-end", "2 PDFs"], ["Three chapters", "1-12; 13-30; 31-end", "3 PDFs"], ["Pages 2 and 7 as separate files", "2; 7", "2 PDFs"]] } },
          "Ranges are inclusive and \"end\" means the last page, so you don't need to know the page count. To cut a long scan into equal parts, choose every N pages instead.",
        ],
      },
      {
        h: "How to split a PDF on iPhone or Android",
        body: ["Open Split PDF on UNFCK in Safari or Chrome, choose the PDF from Files or your downloads, set the ranges and save the parts back to Files. Nothing is installed and the PDF isn't uploaded."],
      },
    ],
    faq: [
      { q: "How do I extract one page from a PDF?", a: "In Split PDF choose custom ranges and type the page number, for example 5. You get a one-page PDF." },
      { q: "How do I split a PDF into two files?", a: "Use custom ranges such as 1-10; 11-end to get two files." },
      { q: "Can I delete pages instead?", a: "Yes. Use the PDF Organizer to remove pages visually, or split out the ranges you want to keep." },
      { q: "Is there a page limit?", a: "No set limit; very large PDFs just take longer on a phone." },
      { q: "Can I split a PDF by file size?", a: "Not directly: Split PDF splits by pages. To get parts under a size limit, split into ranges, check each part's size, and compress any that are still too big with Compress PDF." },
    ],
    sources: [src(PREVIEW_PAGES, "Apple")],
    searched: ["how to split a pdf", "how to split pdf pages", "how to extract pages from pdf", "how to split a pdf on mac", "how to split a pdf into multiple files"],
  },
  {
    slug: "how-to-convert-jpg-to-pdf",
    query: "how to convert jpg to pdf",
    h1: "How to convert JPG to PDF (one or many images)",
    metaTitle: "How to Convert JPG to PDF: Free, Mac, iPhone & Windows",
    description: "Turn one photo or many into a single PDF for free in your browser, or with Preview on a Mac and iPhone. Set page size, order and margins.",
    tool: "jpg-to-pdf",
    related: ["images-to-pdf", "merge-pdf", "compress-pdf"],
    answer:
      "Drop the JPGs into a free converter such as UNFCK's JPG to PDF, drag them into order (each image becomes a page), pick a page size such as A4 or Same as image, and download one PDF. It runs in your browser. On a Mac, open the image in Preview and choose File > Export with PDF as the format; on iPhone, Preview's Export offers PDF too.",
    takeaways: [
      "Each image becomes one page, in the order you set.",
      "Same as image avoids white borders; A4 or Letter suits printing.",
      "Preview exports any image as PDF on Mac and iPhone.",
      "Mixed formats (PNG, HEIC, WebP) work with Images to PDF.",
    ],
    methods: [
      {
        id: "any",
        h: "How to convert JPG to PDF online for free",
        steps: [
          "Open JPG to PDF on UNFCK and drop your JPG images onto the box, or choose them.",
          "Drag them into order. Each one becomes a page in that order.",
          "Pick a page size: Same as image (no white border), A4 or US Letter. Set orientation and margin if you chose a paper size.",
          "Press Convert and download the PDF.",
        ],
      },
      {
        id: "mac",
        h: "How to convert JPG to PDF on Mac (Preview)",
        steps: ["Open the image in Preview.", "Choose File > Export.", "Click the Format pop-up menu and choose PDF, then click Save."],
        note: "Preview exports one image per PDF this way. To put several images in one PDF, use a converter that takes several files, such as JPG to PDF above.",
        src: PREVIEW_CONVERT,
      },
      {
        id: "iphone",
        h: "How to convert a photo to PDF on iPhone (Preview)",
        steps: ["Open the image in the Preview app.", "Tap the Actions Menu button next to the file name, then tap Export.", "Choose PDF, tap Done, choose where to save, then tap Save."],
        src: IPHONE_EXPORT,
      },
    ],
    extra: [
      {
        h: "Which page size to choose",
        body: [
          { table: { columns: ["Page size", "What it does", "Best for"], rows: [["Same as image", "Each page matches its photo, no white border", "Sharing photos or screenshots on screen"], ["A4", "Standard paper, image fitted with a margin", "Printing outside North America, forms"], ["US Letter", "Standard US paper, image fitted with a margin", "Printing in the US and Canada"]] } },
          "Orientation can follow each image or be fixed to portrait or landscape. For scanned documents photographed on a phone, A4 or Letter with a small margin prints most like the original.",
        ],
      },
    ],
    faq: [
      { q: "How do I combine several JPGs into one PDF?", a: "Drop them all into JPG to PDF together, set the order, and convert. You get one PDF with a page per image." },
      { q: "How do I convert JPG to PDF on Windows?", a: "Use a browser converter such as UNFCK's JPG to PDF in Edge or Chrome; nothing to install." },
      { q: "Will the PDF be blurry?", a: "No. Images are placed at their original resolution. If the PDF is too large, compress it afterwards with Compress PDF." },
      { q: "Can I convert PNG or HEIC to PDF too?", a: "Yes. Images to PDF takes JPG, PNG, WebP, HEIC and GIF in one go." },
    ],
    sources: [src(PREVIEW_CONVERT, "Apple"), src(IPHONE_EXPORT, "Apple"), src(MAC_SAVE_PDF, "Apple")],
    searched: ["how to convert jpg to pdf", "how to convert image to pdf", "how to convert jpg to pdf on mac", "how to convert jpg to pdf on iphone", "how to combine jpg into one pdf"],
  },
  {
    slug: "how-to-convert-mp4-to-mp3",
    query: "how to convert mp4 to mp3",
    h1: "How to convert MP4 to MP3 (extract the audio)",
    metaTitle: "How to Convert MP4 to MP3 for Free (Extract Audio)",
    description: "Pull the audio out of an MP4 video as an MP3 for free in your browser, with the bitrate you need for speech or music, or with Audacity on your computer.",
    tool: "mp4-to-mp3",
    related: ["video-to-mp3", "extract-audio-from-video", "mp3-cutter"],
    answer:
      "Drop the MP4 into a free converter such as UNFCK's MP4 to MP3, pick a quality (96–128 kbps for speech, 192–256 kbps for music; mono halves the size for a single voice) and download the MP3. It runs in your browser, so the video isn't uploaded. Desktop editors such as Audacity can also export MP3 once FFmpeg is installed.",
    takeaways: [
      "MP3 bitrate decides size and quality: 128 kbps for talks, 192–256 kbps for music.",
      "Mono halves the file size for one-voice recordings.",
      "Long videos take longer in a browser on a phone than on a laptop.",
      "Trim the result with an MP3 cutter to keep only the part you need.",
    ],
    methods: [
      {
        id: "any",
        h: "How to convert MP4 to MP3 online for free",
        steps: [
          "Open MP4 to MP3 on UNFCK and drop one or more .mp4 files.",
          "Pick the quality: 96–128 kbps for speech, 192–256 kbps for music.",
          "Choose mono for single-voice recordings to halve the size.",
          "Convert and download the MP3s.",
        ],
      },
      {
        id: "audacity",
        h: "How to convert MP4 to MP3 with Audacity",
        steps: ["Install the FFmpeg library for Audacity; Audacity's guide explains that it's required to import and export many formats.", "Import the file with File > Import (or drag it in).", "Choose File > Export Audio and pick MP3."],
        note: "Audacity's guide covers FFmpeg and MP3 export; whether a given MP4 imports depends on the FFmpeg build.",
        src: AUDACITY_FFMPEG,
      },
    ],
    extra: [
      {
        h: "MP3 bitrate and file size",
        body: [
          { table: { columns: ["Bitrate", "Good for", "Size per minute"], rows: [["96 kbps", "Voice notes, lectures", "0.72 MB"], ["128 kbps", "Podcasts, talks", "0.96 MB"], ["192 kbps", "Music, everyday listening", "1.44 MB"], ["256 kbps", "Music you care about", "1.92 MB"]] } },
          "Sizes are exact for a constant bitrate (kilobits per second × 60 ÷ 8). Mono halves them for a single voice. A higher bitrate than the original audio adds size without adding quality.",
        ],
      },
      {
        h: "MP4 to MP3 on a phone",
        body: ["Open MP4 to MP3 on UNFCK in Safari or Chrome, pick the video from Photos or Files, choose the quality and save the MP3. Long videos take longer on a phone than on a laptop because the work happens on the device."],
      },
    ],
    faq: [
      { q: "How do I convert MP4 to MP3 on Windows?", a: "Open UNFCK's MP4 to MP3 in Edge or Chrome, drop the video and download the MP3. No software to install." },
      { q: "How do I convert MP4 to MP3 on iPhone?", a: "Open MP4 to MP3 in Safari, choose the video from Photos or Files, convert and save the MP3 to Files." },
      { q: "What bitrate should I choose?", a: "128 kbps is plenty for speech and podcasts; 192 to 256 kbps keeps music close to the original." },
      { q: "Can I convert only part of the video?", a: "Convert the whole file, then cut the section you want with the MP3 Cutter." },
      { q: "Can I get the audio without MP3 compression?", a: "Yes. Extract Audio from Video can save WAV, which keeps the decoded sound uncompressed at a much larger size. It also accepts MOV and WebM videos." },
    ],
    sources: [src(AUDACITY_FFMPEG, "Audacity"), src(AUDACITY_EXPORT, "Audacity")],
    searched: ["how to convert mp4 to mp3", "how do i convert mp4 to mp3", "how to convert mp4 to mp3 on windows", "how to convert mp4 to mp3 on iphone", "how to convert mp4 to mp3 free", "can i convert mp4 to mp3"],
  },
  {
    slug: "how-to-compress-an-image-to-100kb",
    query: "how to compress image to 100kb",
    h1: "How to compress an image to 100 KB (or 50 KB, 20 KB)",
    metaTitle: "How to Compress an Image to 100 KB, 50 KB or 20 KB",
    description: "Get a photo or signature scan under 100 KB, 50 KB or 20 KB for an online form, free in your browser, with the best quality that fits. Mac and iPhone too.",
    tool: "compress-image-to-size",
    related: ["image-compressor", "image-resizer", "image-cropper"],
    answer:
      "Open a target-size compressor such as UNFCK's Compress Image to Exact Size, type the limit in KB (for example 100 or 50), choose JPG, drop the photo and download. It finds the highest quality that fits and only shrinks the dimensions if quality alone isn't enough. On a Mac or iPhone, Preview's export quality slider also works, but you have to check the size yourself.",
    takeaways: [
      "A target-size tool picks the quality for you; a quality slider makes you guess and re-check.",
      "JPG is accepted by almost every form; WebP looks better at the same size but many forms reject it.",
      "Crop away empty background first: fewer pixels leave more quality for what matters.",
      "Always check the final size on the file before uploading.",
    ],
    methods: [
      {
        id: "any",
        h: "How to compress an image to an exact size online",
        steps: [
          "Open Compress Image to Exact Size on UNFCK and type your target size in KB, for example 50.",
          "Choose JPG (accepted everywhere) or WebP (better quality at the same size, but not all forms accept it).",
          "Drop your photo or signature scan. Several files are fine; each gets the same target.",
          "Download the result and check the size shown on the file before uploading.",
        ],
      },
      {
        id: "mac",
        h: "How to reduce an image's KB on Mac (Preview)",
        steps: ["Open the image in Preview and choose File > Export.", "Choose JPEG from the Format pop-up menu and drag the quality slider to the left.", "Click Save, then check the file's size in Finder; repeat with a lower setting if it's still too big."],
        src: PREVIEW_CONVERT,
      },
      {
        id: "iphone",
        h: "How to reduce an image's KB on iPhone (Preview)",
        steps: ["Open the image in the Preview app, tap the Actions Menu button next to the file name, then tap Export.", "Choose JPEG and drag the Size slider to the left.", "Tap Done, choose where to save, then tap Save."],
        src: IPHONE_EXPORT,
      },
    ],
    extra: [
      {
        h: "Getting the best quality at a small size",
        body: [
          {
            list: [
              "Crop first. A passport-style photo cropped to the face keeps far more detail at 50 KB than a full-length shot.",
              "Use JPG for photos and scanned signatures; PNG is usually far larger for photos.",
              "If the form also sets pixel dimensions, resize to those first with the Image Resizer, then compress to the size limit.",
              "Scan signatures on plain white paper in good light: a clean background compresses much smaller.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "How do I compress a photo to 50 KB or 20 KB?", a: "Type 50 or 20 as the target in Compress Image to Exact Size. For very small targets it also reduces the dimensions, because quality alone can't get a large photo that small." },
      { q: "Can I compress an image to 100 KB without losing quality?", a: "Some quality is always traded for size, but at 100 KB a typical form photo looks fine. Cropping to the subject first keeps the most detail." },
      { q: "How do I compress an image to 100 KB on iPhone?", a: "Open UNFCK's Compress Image to Exact Size in Safari, type 100, pick the photo and save the result to Files or Photos." },
      { q: "Why is my compressed image still over the limit?", a: "Some forms count 1 KB as 1,000 bytes and others as 1,024. Set the target a little below the limit, for example 95 for a 100 KB form." },
    ],
    sources: [src(PREVIEW_CONVERT, "Apple"), src(IPHONE_EXPORT, "Apple")],
    searched: ["how to compress image to 100kb", "how to compress image to 50kb", "how to compress image to 20kb", "how to reduce image size to 100kb", "how to compress photo to 100kb on iphone", "reduce image to 100kb"],
  },
  {
    slug: "how-to-make-an-image-background-transparent",
    query: "how to make background transparent",
    h1: "How to make an image background transparent",
    metaTitle: "How to Make an Image Background Transparent, Free",
    description: "Remove a white or solid background to get a transparent PNG for free, or cut a person or object out of a photo with tools built into Mac, iPhone and Windows.",
    tool: "make-background-transparent",
    related: ["signature-maker", "png-compressor", "image-cropper"],
    answer:
      "For a logo, signature or product shot on a white or plain background, drop it into UNFCK's Make Background Transparent and download a transparent PNG; it keeps white areas inside the subject and smooths the edges. For a photo of a person or a busy scene, use your device's built-in cut-out: Preview on Mac, touch and hold on iPhone, or Photos on Windows.",
    takeaways: [
      "Solid backgrounds (logos, signatures, product shots) suit a colour-based remover.",
      "Busy photos need subject detection, which Mac, iPhone and Windows now include.",
      "Save as PNG: JPG can't store transparency.",
      "Smooth edges stop a white halo when the image goes on a dark page.",
    ],
    methods: [
      {
        id: "any",
        h: "How to remove a white or solid background (any device)",
        steps: [
          "Open Make Background Transparent on UNFCK and drop the image.",
          "Leave the background colour on auto, or type it in.",
          "Raise the Tolerance if bits of background remain; keep Smooth edges on to avoid a white halo.",
          "Download the transparent PNG.",
        ],
        note: "It removes the background connected to the image's edges, so white eyes, text or highlights inside the subject stay. It works by colour, so it isn't meant for people or busy scenes.",
      },
      {
        id: "mac",
        h: "How to remove a background on Mac (Preview)",
        steps: ["Open the image in Preview.", "Click the Remove Background button in the toolbar.", "If asked to convert the file to PNG, click Convert (or Cancel, then File > Duplicate to keep the original first)."],
        src: PREVIEW_BG,
      },
      {
        id: "iphone",
        h: "How to cut out a subject on iPhone",
        steps: ["Open the photo full screen.", "Touch and hold the subject until an outline appears around it.", "Tap Copy (or Share) and paste the cut-out into a message, note or another app."],
        src: IPHONE_LIFT,
      },
      {
        id: "windows",
        h: "How to remove a background on Windows (Photos app)",
        steps: ["Open the photo in the Photos editor.", "Select Enhance, then Background; the background is detected automatically.", "Refine it with the Background brush tool if needed, then choose Remove.", "Save the photo as PNG to keep the transparency."],
        src: WIN_PHOTOS,
      },
    ],
    extra: [
      {
        h: "Which method to use",
        body: [
          {
            table: {
              columns: ["Your image", "Best method", "Why"],
              rows: [
                ["Logo or icon on white", "UNFCK Make Background Transparent", "Exact colour removal, crisp edges"],
                ["Signature on paper", "Signature Maker or Make Background Transparent", "Removes the paper, keeps the ink"],
                ["Person, pet or object in a photo", "Mac Preview, iPhone or Windows Photos", "Needs subject detection"],
                ["Product on a plain studio background", "UNFCK Make Background Transparent", "Fast and consistent across many images"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "How do I make a logo background transparent?", a: "Drop the logo into Make Background Transparent; the background colour is detected from the edges and removed, and you download a PNG." },
      { q: "Why does my transparent image have a white background again?", a: "It was saved as JPG, which can't store transparency. Keep it as PNG (or WebP)." },
      { q: "Can I remove the background from a photo of a person?", a: "Use your device's built-in cut-out: Preview on Mac, touch and hold on iPhone, or Photos' Background tool on Windows. UNFCK's tool works by colour, so it suits plain backgrounds." },
      { q: "How do I get rid of the white edge around a cut-out?", a: "Keep Smooth edges on: it softens edge pixels and lifts the old background colour out of them, so there is no halo on dark pages." },
    ],
    sources: [src(PREVIEW_BG, "Apple"), src(IPHONE_LIFT, "Apple"), src(WIN_PHOTOS, "Microsoft")],
    searched: ["how to make background transparent", "how to make image background transparent", "how to remove white background from image", "how to make logo background transparent", "how to remove background from image on mac", "how to remove background from image on iphone"],
  },
  {
    slug: "how-to-convert-mov-to-mp4",
    query: "how to convert mov to mp4",
    h1: "How to convert MOV to MP4 (free, any device)",
    metaTitle: "How to Convert MOV to MP4 for Free, on Mac & Windows",
    description: "Convert iPhone and Mac MOV videos to MP4 for free in your browser. Why QuickTime can't export MP4, and how to keep quality and file size under control.",
    tool: "mov-to-mp4",
    related: ["video-compressor", "video-trimmer", "mp4-to-mp3"],
    answer:
      "Drop the .mov file into a free converter such as UNFCK's MOV to MP4, keep the quality on Balanced, optionally cap the resolution (1080p is plenty for sharing) and download the MP4. It runs in your browser, so the video isn't uploaded. QuickTime Player on a Mac can't do this: Apple says it doesn't export MP4 and always saves .mov.",
    takeaways: [
      "MOV and MP4 are containers; the video inside is often the same kind (H.264 or HEVC).",
      "QuickTime Player exports .mov only, so a Mac needs another app or a browser tool for MP4.",
      "Balanced quality suits most videos; cap the resolution to shrink the file.",
      "Long 4K videos take a while in a browser, especially on a phone.",
    ],
    methods: [
      {
        id: "any",
        h: "How to convert MOV to MP4 online (Mac, Windows, phone)",
        steps: ["Open MOV to MP4 on UNFCK and drop the .mov file.", "Choose the quality: Balanced suits most videos.", "Optionally set a maximum resolution, such as 1080p for sharing.", "Wait for the conversion, then download the MP4."],
      },
      {
        id: "mac",
        h: "What QuickTime Player can do on Mac",
        steps: ["Open the movie and choose File > Export As, then pick 1080p, 720p or 480p.", "For 1080p, choose Greater Compatibility (H.264) in the Format menu for the widest playback.", "Name it and click Save."],
        note: "Apple's guide is explicit: QuickTime Player doesn't export movies as MP4, and the result is a QuickTime movie (.mov). If a site or app insists on .mp4, use a converter.",
        src: QT_EXPORT,
      },
    ],
    extra: [
      {
        h: "MOV vs MP4: why convert",
        body: ["iPhones and Macs record MOV files. Most players open them, but some websites, older TVs, editors and messaging apps only accept MP4. Converting changes the container and, where needed, re-encodes the video, so it plays everywhere. If the file is too large afterwards, run it through the Video Compressor or lower the maximum resolution."],
      },
      {
        h: "The settings, explained",
        body: [
          {
            table: {
              columns: ["Setting", "Choices", "When to change it"],
              rows: [
                ["Quality", "High (bigger file), Balanced, Small, Smallest", "Balanced for most videos; High for footage you will edit again"],
                ["Max resolution", "Keep original, 4K, 1080p, 720p, 480p, 360p", "1080p or 720p to share; keep the original to archive"],
              ],
            },
          },
          "The output is H.264 video with AAC audio, which plays on practically every phone, TV and editor. You can drop several MOV files at once. The first video tool you use downloads the conversion engine (about 31 MB) and your browser caches it, so later conversions start faster.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert MOV to MP4 on Mac?", a: "QuickTime can't export MP4, so open UNFCK's MOV to MP4 in Safari or Chrome, drop the file and download the MP4." },
      { q: "How do I convert MOV to MP4 on Windows?", a: "Open MOV to MP4 in Edge or Chrome, drop the video and download. Nothing to install." },
      { q: "Does converting MOV to MP4 lose quality?", a: "Re-encoding at the Balanced setting looks the same to most people. Keeping the original resolution preserves the most detail." },
      { q: "Can I just rename .mov to .mp4?", a: "Sometimes it plays, because both containers can hold the same video, but it isn't a real conversion and many apps reject it. Convert properly to be safe." },
    ],
    sources: [src(QT_EXPORT, "Apple")],
    searched: ["how to convert mov to mp4", "how to convert mov to mp4 on mac", "how to convert mov to mp4 on windows", "how to convert mov to mp4 free", "how to convert iphone video to mp4"],
  },
  {
    slug: "how-to-trim-a-video",
    query: "how to trim a video",
    h1: "How to trim a video (iPhone, Mac, Windows, online)",
    metaTitle: "How to Trim a Video on iPhone, Mac, Windows or Online",
    description: "Cut the start or end off a video for free: in Photos on iPhone, QuickTime on Mac, Clipchamp on Windows, or in your browser with an exact start and end time.",
    tool: "video-trimmer",
    related: ["video-compressor", "mov-to-mp4", "mp4-to-mp3"],
    answer:
      "On iPhone, open the video, tap Edit and drag the ends of the frame viewer. On a Mac, use QuickTime's Edit > Trim; on Windows, drag a clip's handles in Clipchamp. To cut at exact times on any device, drop the video into UNFCK's Video Trimmer, type the start and end (m:ss), pick Fast or Precise and download the clip.",
    takeaways: [
      "Every major device has a built-in trim; a browser trimmer adds exact times.",
      "Fast cuts without re-encoding but snaps to the nearest keyframe; Precise cuts on the exact frame.",
      "On iPhone, Save Video as New Clip keeps the original.",
      "Trimming before compressing saves the most space.",
    ],
    methods: [
      {
        id: "any",
        h: "How to trim a video online at exact times",
        steps: ["Open the Video Trimmer on UNFCK and drop the video.", "Enter the start time and, optionally, the end time (m:ss). Leave the end empty to keep everything after the start.", "Pick Fast or Precise.", "Download the clip."],
      },
      {
        id: "iphone",
        h: "How to trim a video on iPhone",
        steps: ["Open the video in Photos and tap Edit.", "Drag either end of the frame viewer below the video to set the start and stop, then tap Done.", "Choose Save Video to keep only the trimmed version, or Save Video as New Clip to keep both."],
        note: "Apple notes that a video saved as a new clip can't be reverted to the original.",
        src: IPHONE_TRIM,
      },
      {
        id: "mac",
        h: "How to trim a video on Mac (QuickTime Player)",
        steps: ["Open the movie in QuickTime Player and choose Edit > Trim.", "Drag the yellow handles in the trimming bar; anything outside them is removed.", "Click Trim."],
        src: QT_TRIM,
      },
      {
        id: "windows",
        h: "How to trim a video on Windows (Clipchamp)",
        steps: ["Add the video to the Clipchamp editor and click the clip on the timeline.", "Drag the handle at either end of the clip inward to shorten it.", "Export the video when you're done."],
        src: CLIPCHAMP_TRIM,
      },
    ],
    extra: [
      {
        h: "Fast or Precise: which cut to choose",
        body: ["Fast copies the video without re-encoding, so it's quick and keeps the original quality, but the cut lands on the nearest keyframe and can be a second or two off. Precise re-encodes, so it cuts on the exact frame you typed and takes longer. Use Fast for quick shares and Precise when the timing must be exact."],
      },
    ],
    faq: [
      { q: "How do I cut the middle out of a video?", a: "Trim the part before and the part after into two clips, then join them in a video editor. Clipchamp on Windows can also split a clip and delete the middle." },
      { q: "Does trimming reduce video quality?", a: "Fast doesn't re-encode, so quality is unchanged. Precise re-encodes, which looks the same at normal settings." },
      { q: "How do I trim a video without an app?", a: "Use a browser trimmer such as UNFCK's Video Trimmer, which works in Safari, Chrome or Edge with nothing to install." },
      { q: "How do I make a video file smaller after trimming?", a: "Run the clip through the Video Compressor and lower the resolution; going from 1080p to 720p is the biggest single saving." },
    ],
    sources: [src(IPHONE_TRIM, "Apple"), src(QT_TRIM, "Apple"), src(CLIPCHAMP_TRIM, "Microsoft")],
    searched: ["how to trim a video", "how to trim a video on iphone", "how to trim a video on mac", "how to trim a video on windows", "how to cut a video", "how to trim video online free"],
  },
  {
    slug: "how-to-password-protect-a-pdf",
    query: "how to password protect a pdf",
    h1: "How to password-protect a PDF (free)",
    metaTitle: "How to Password Protect a PDF for Free, on Mac & Online",
    description: "Lock a PDF with a password so only the right people can open it: free in your browser with AES encryption, or with Preview's permissions on a Mac.",
    tool: "protect-pdf",
    related: ["unlock-pdf", "compress-pdf", "merge-pdf"],
    answer:
      "Drop the PDF into a free tool such as UNFCK's Protect PDF, type a strong password, choose whether to allow printing and copying, and download the protected copy. It encrypts with AES in your browser, so neither the file nor the password is uploaded. On a Mac, Preview's File > Export > Permissions can require a password to open the document.",
    takeaways: [
      "An open password stops anyone without it from reading the PDF.",
      "Permissions (printing, copying) are a separate, weaker layer.",
      "Use a long, unique password and send it by a different channel than the file.",
      "Keep an unprotected original somewhere safe; a forgotten password can't be recovered.",
    ],
    methods: [
      {
        id: "any",
        h: "How to password-protect a PDF online for free",
        steps: ["Open Protect PDF on UNFCK and drop the PDF.", "Type a strong password.", "Choose whether to allow printing and copying text.", "Download the protected PDF."],
      },
      {
        id: "mac",
        h: "How to password-protect a PDF on Mac (Preview)",
        steps: ["Open the PDF in Preview and choose File > Export (give it a new name to keep the original unprotected).", "Click Permissions, select Require Password To Open Document, then enter and retype a password.", "Optionally set what's allowed and enter an Owner Password.", "Click Apply, then Save."],
        src: PREVIEW_PASSWORD,
      },
    ],
    extra: [
      {
        h: "Open password vs permissions",
        body: [
          "An open password encrypts the document: without it, the PDF can't be read. Permissions only ask PDF apps to block printing, copying or editing, and some apps ignore them, so treat permissions as a courtesy and the open password as the real protection.",
          "Send the password separately from the PDF, for example by text message if you email the file, so one intercepted message isn't enough to open it.",
        ],
      },
      {
        h: "Choosing a password that holds up",
        body: [
          {
            list: [
              "Use a passphrase of several unrelated words rather than a short word with a number on the end.",
              "Don't reuse a password from your email or bank: a PDF gets forwarded, and the password often travels with it.",
              "Store it in a password manager. Nobody, including UNFCK, can recover a forgotten PDF password.",
              "For a document you send to several people, agree the password once by phone or in person.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "How do I remove a password from a PDF?", a: "If you know the password, open Unlock PDF, type it and download an unlocked copy. Without the password, a properly encrypted PDF can't be opened." },
      { q: "Is the password sent anywhere?", a: "Not with UNFCK: encryption runs in your browser tab and the password isn't stored." },
      { q: "How do I password-protect a PDF without Adobe Acrobat?", a: "Use Preview on a Mac, or a free browser tool such as UNFCK's Protect PDF on any device." },
      { q: "Can I protect a PDF so it can't be printed?", a: "Turn off Allow printing. The open password is what really protects the content; print restrictions depend on the reader app." },
      { q: "Will a password-protected PDF open on iPhone and Windows?", a: "Yes. Standard PDF encryption is supported by the common readers, including Preview, Edge, Chrome and Acrobat; each asks for the password before showing the pages." },
    ],
    sources: [src(PREVIEW_PASSWORD, "Apple"), src(MAC_SAVE_PDF, "Apple")],
    searched: ["how to password protect a pdf", "how to password protect a pdf for free", "how to password protect a pdf on mac", "how to lock a pdf", "how to encrypt a pdf"],
  },
  {
    slug: "how-to-convert-pdf-to-excel",
    query: "how to convert pdf to excel",
    h1: "How to convert PDF to Excel (tables that add up)",
    metaTitle: "How to Convert PDF to Excel for Free (Tables to XLSX)",
    description: "Pull tables out of a PDF into Excel with numbers you can sum: free in your browser, or with Excel's Get Data from PDF in Microsoft 365 on Windows.",
    tool: "pdf-to-excel",
    related: ["pdf-to-word", "csv-to-excel", "compress-pdf"],
    answer:
      "Drop the PDF into a free converter such as UNFCK's PDF to Excel and download the .xlsx: it finds tables by how the text lines up, and numbers like 1,234.50 or (120) become real numbers you can sum. It runs in your browser. With Microsoft 365 on Windows, Excel can also import a PDF's tables via Data > Get Data > From File > From PDF.",
    takeaways: [
      "Tables drawn as real text convert well; scanned tables need OCR first.",
      "Codes with leading zeros stay as text so 0042 doesn't become 42.",
      "Excel's own From PDF import is in Microsoft 365 for Windows, not Excel for Mac.",
      "Check totals after converting, especially for tables split across pages.",
    ],
    methods: [
      {
        id: "any",
        h: "How to convert PDF to Excel online for free",
        steps: [
          "Open PDF to Excel on UNFCK and drop your PDF, or choose it.",
          "Set Extract to tables, or to all text if the PDF has no clear tables. Turn on Put every page in one sheet if you want one combined sheet.",
          "Press the button and wait while your device does the work.",
          "Download the .xlsx and open it in Excel, Google Sheets or Numbers.",
        ],
      },
      {
        id: "excel",
        h: "How to import a PDF into Excel (Microsoft 365, Windows)",
        steps: ["In Excel, select Data > Get Data > From File > From PDF.", "Select your PDF and click Open; the Navigator shows the tables it found.", "Select the tables, then Load (or Transform Data to clean them up first)."],
        note: "Microsoft lists the PDF connector for Microsoft 365 on Windows. It isn't listed for Office 2016 or 2019, or for Excel for Mac, Android or iOS.",
        src: EXCEL_PDF,
      },
    ],
    extra: [
      {
        h: "What converts well",
        body: ["Bank statements, invoices and reports exported from software contain real text, so their tables come out cleanly. Scanned paper is a picture of a table: with no text to read, it needs OCR before any converter can extract cells. Tables that run over several pages land on separate sheets unless you turn on Put every page in one sheet."],
      },
    ],
    faq: [
      { q: "How do I convert a bank statement PDF to Excel?", a: "Drop it into PDF to Excel; transaction tables are found by their columns and amounts become numbers. Check that the opening and closing balances add up." },
      { q: "Can I convert PDF to Excel on Mac?", a: "Excel for Mac doesn't list a PDF import, so use a browser converter such as UNFCK's PDF to Excel in Safari or Chrome." },
      { q: "Why are some values stored as text?", a: "UNFCK converts amounts like 1,234.50, $99 and (120) to real numbers, but keeps codes with leading zeros as text on purpose so they aren't changed." },
      { q: "Can I convert a scanned PDF to Excel?", a: "Not without OCR, which this converter doesn't do; it needs real text in the PDF to find the cells." },
    ],
    sources: [src(EXCEL_PDF, "Microsoft"), src(EXCEL_VERSIONS, "Microsoft")],
    searched: ["how to convert pdf to excel", "how to convert pdf to excel for free", "how to convert pdf to excel without software", "how to convert bank statement pdf to excel", "how to convert pdf to excel on mac"],
  },
  {
    slug: "how-to-rotate-a-pdf",
    query: "how to rotate a pdf",
    h1: "How to rotate a PDF and save it",
    metaTitle: "How to Rotate a PDF and Save It, Free (All or Some Pages)",
    description: "Turn sideways or upside-down PDF pages the right way up and save the change for good: in your browser on any device, or in Preview on a Mac.",
    tool: "rotate-pdf",
    related: ["pdf-organizer", "merge-pdf", "split-pdf"],
    answer:
      "Drop the PDF into a free tool such as UNFCK's Rotate PDF, choose 90° clockwise, 180° or 90° anticlockwise, pick the pages (or leave all), and download the fixed file; the rotation is saved in the PDF, so it opens the right way everywhere. On a Mac, Preview rotates pages with its Rotate Left tool.",
    takeaways: [
      "Rotating in a viewer often only changes your view; saving a rotated copy fixes it for everyone.",
      "You can rotate just the pages that are wrong.",
      "Rotation never changes quality.",
      "For drag-and-drop page fixes, the PDF Organizer rotates pages visually.",
    ],
    methods: [
      {
        id: "any",
        h: "How to rotate a PDF online and save it",
        steps: ["Open Rotate PDF on UNFCK and drop the PDF (or several).", "Choose 90° clockwise, 180° or 90° anticlockwise.", "Pick the pages, or leave all.", "Download the rotated PDF."],
      },
      {
        id: "mac",
        h: "How to rotate PDF pages on Mac (Preview)",
        steps: ["Open the PDF in Preview.", "To rotate one page, click the Rotate Left tool; hold Option and click Rotate Right to turn it the other way.", "For several pages, choose View > Thumbnails, select the pages, then click the Rotate tool.", "Save the file."],
        src: PREVIEW_ROTATE,
      },
    ],
    extra: [
      {
        h: "Fixing a scan with mixed pages",
        body: ["Scanners often turn a few pages sideways. Rotate only those pages, or open the PDF Organizer to see every page as a thumbnail, rotate the wrong ones with a click, and save. If pages are also in the wrong order, reorder them in the same place."],
      },
      {
        h: "Choosing which pages to rotate",
        body: [
          "The Pages box in Rotate PDF takes page numbers and ranges, separated by commas:",
          {
            table: {
              columns: ["Type", "Rotates"],
              rows: [
                ["all", "Every page (the default)"],
                ["3", "Page 3 only"],
                ["1-3, 5", "Pages 1, 2, 3 and 5"],
                ["8-end", "Page 8 to the last page"],
                ["odd", "Pages 1, 3, 5 and so on"],
                ["even", "Pages 2, 4, 6 and so on"],
              ],
            },
          },
          "Odd and even help with double-sided scans where every back page came out upside down: rotate the even pages by 180°.",
        ],
      },
    ],
    faq: [
      { q: "How do I rotate one page in a PDF?", a: "Choose just that page in Rotate PDF, or rotate its thumbnail in the PDF Organizer, then download." },
      { q: "Why does my PDF open sideways again?", a: "Your viewer only rotated the view. Save a rotated copy with a tool that writes the rotation into the file." },
      { q: "Can I rotate a PDF on Windows without Acrobat?", a: "Yes, with a browser tool such as UNFCK's Rotate PDF in Edge or Chrome." },
      { q: "Does rotating a PDF reduce its quality?", a: "No. The page content isn't re-rendered; only its orientation changes." },
      { q: "How do I fix a PDF that is upside down?", a: "Choose 180° in Rotate PDF. For a scan where only some pages are upside down, type those page numbers, or even, in the Pages box." },
      { q: "Can I rotate several PDFs at once?", a: "Yes. Drop them together into Rotate PDF; the same angle and pages apply to each file." },
    ],
    sources: [src(PREVIEW_ROTATE, "Apple")],
    searched: ["how to rotate a pdf", "how to rotate a pdf and save it", "how to rotate pdf pages", "how to rotate a pdf on mac", "how to rotate one page in a pdf"],
  },
  {
    slug: "how-to-crop-an-image",
    query: "how to crop an image",
    h1: "How to crop an image (iPhone, Windows, online)",
    metaTitle: "How to Crop an Image on iPhone, Windows or Online, Free",
    description: "Crop a photo to an exact size or ratio for free: in Photos on iPhone and Windows, or in your browser with a ratio like 1:1 or 16:9, exact pixels or auto-trim.",
    tool: "image-cropper",
    related: ["image-resizer", "compress-image-to-size", "profile-picture-cropper"],
    answer:
      "On iPhone, open the photo, tap Edit, tap Crop and drag the corners. On Windows, open it in Photos, choose Edit, then Crop. To crop to an exact ratio or pixel size on any device, drop it into UNFCK's Image Cropper, choose a ratio (such as 1:1 or 16:9), exact pixels or auto-trim, and download.",
    takeaways: [
      "Crop to a ratio when a site needs a shape (square, 16:9); crop to pixels when it needs exact dimensions.",
      "Auto-trim removes empty borders around a screenshot or scan.",
      "Cropping before compressing keeps the most quality at small sizes.",
      "Phone edits can be reverted; downloaded crops are new files.",
    ],
    methods: [
      {
        id: "any",
        h: "How to crop an image online to a ratio or exact size",
        steps: ["Open the Image Cropper on UNFCK and drop the images.", "Choose Crop by: ratio, exact pixels or auto-trim.", "Set the ratio (and which part to keep) or the coordinates.", "Download the cropped images."],
      },
      {
        id: "iphone",
        h: "How to crop a photo on iPhone",
        steps: ["Open the photo in Photos, tap Edit, then tap the Crop button.", "Drag the corners of the crop rectangle, or use the Aspect Ratio button for presets such as Square.", "Tap Done."],
        note: "To undo later, open the photo, tap Edit, then Revert.",
        src: IPHONE_CROP,
      },
      {
        id: "windows",
        h: "How to crop a photo on Windows (Photos app)",
        steps: ["Open the photo and select Edit, then Crop.", "Drag the corners or edges of the frame to choose what to keep, or pick an aspect ratio first.", "Save the edited photo."],
        src: WIN_PHOTOS,
      },
    ],
    extra: [
      {
        h: "Common crop ratios",
        body: [
          {
            table: {
              columns: ["Ratio", "Shape", "Typical use"],
              rows: [
                ["1:1", "Square", "Profile pictures, product grids"],
                ["4:3", "Classic photo", "Prints, presentations"],
                ["3:2", "Camera frame", "Photos from many cameras"],
                ["16:9", "Widescreen", "Video thumbnails, slides, banners"],
              ],
            },
          },
        ],
      },
      {
        h: "Ratio, pixels or auto-trim",
        body: [
          {
            list: [
              "Aspect ratio cuts the largest area of that shape. Keep chooses which part stays: centre, top, bottom, left or right. Use top for portraits so heads aren't cut off.",
              "Exact pixels crops a box you define with X and Y (the top-left corner) plus width and height, for when a form gives precise dimensions.",
              "Auto-trim borders removes plain margins around a screenshot, scan or logo. Raise the trim tolerance if a faint border remains.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "How do I crop a picture into a circle?", a: "Crop it to 1:1 (square) first; most profile uploads then display it as a circle. The Profile Picture Cropper can save a round version directly." },
      { q: "How do I crop an image to an exact size like 600 × 400?", a: "In the Image Cropper choose exact pixels, or crop to the 3:2 ratio and then set 600 × 400 in the Image Resizer." },
      { q: "How do I crop many images the same way?", a: "Drop them into the Image Cropper together; the same ratio or coordinates apply to each." },
      { q: "Does cropping lower quality?", a: "No. Cropping removes pixels outside the frame but leaves the rest untouched." },
    ],
    sources: [src(IPHONE_CROP, "Apple"), src(WIN_PHOTOS, "Microsoft")],
    searched: ["how to crop an image", "how to crop a picture", "how to crop an image on iphone", "how to crop an image on windows", "how to crop a photo online", "how to crop image to square"],
  },
  {
    slug: "how-to-convert-png-to-jpg",
    query: "how to convert png to jpg",
    h1: "How to convert PNG to JPG (free)",
    metaTitle: "How to Convert PNG to JPG for Free, on Mac & Online",
    description: "Turn PNG images into smaller JPGs for free in your browser, several at once, or with Preview on a Mac. What happens to transparency and which quality to pick.",
    tool: "png-to-jpg",
    related: ["jpg-to-png", "image-converter", "image-compressor"],
    answer:
      "Drop the PNG files into a free converter such as UNFCK's PNG to JPG, set the quality (85–90 for photos, 95 for images with text) and download the JPGs or one ZIP. It runs in your browser and handles many files at once. On a Mac, open the PNG in Preview, choose File > Export and pick JPEG. JPG has no transparency, so clear areas turn white.",
    takeaways: [
      "JPG files are much smaller than PNG for photos.",
      "Transparent areas become white, because JPG can't store transparency.",
      "Keep PNG for logos, screenshots with sharp text, and anything needing transparency.",
      "Quality 85–90 suits photos; 95 keeps text crisp.",
    ],
    methods: [
      {
        id: "any",
        h: "How to convert PNG to JPG online (several at once)",
        steps: ["Open PNG to JPG on UNFCK and drop one or more PNG files.", "Set the quality: 85–90% for photos, 95% for images with text.", "Download the JPGs, or all of them as a ZIP."],
      },
      {
        id: "mac",
        h: "How to convert PNG to JPG on Mac (Preview)",
        steps: ["Open the PNG in Preview and choose File > Export.", "Click the Format pop-up menu and choose JPEG; set the quality slider.", "Click Save."],
        src: PREVIEW_CONVERT,
      },
    ],
    extra: [
      {
        h: "PNG or JPG: which to keep",
        body: ["PNG is lossless and keeps transparency, which makes it right for logos, icons and screenshots of text. JPG is lossy but far smaller for photos, which is why websites, email and forms prefer it. Converting a photo from PNG to JPG at quality 90 usually cuts the size dramatically with no visible change; converting a logo can blur its sharp edges, so keep those as PNG."],
      },
      {
        h: "Which images to convert",
        body: [
          {
            table: {
              columns: ["Image", "Convert to JPG?", "Reason"],
              rows: [
                ["Photo saved as PNG", "Yes", "Much smaller with no visible change"],
                ["Screenshot of a photo or video", "Yes", "Mostly photographic content"],
                ["Screenshot of text or code", "Usually no", "JPG can soften sharp text"],
                ["Logo, icon or graphic with transparency", "No", "Transparency turns white"],
                ["Image an upload form insists is JPG", "Yes", "Use quality 90 or higher"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "Why did my transparent background turn white?", a: "JPG has no transparency, so transparent areas are filled with white. Keep the image as PNG or WebP if you need transparency." },
      { q: "How do I convert many PNGs to JPG at once?", a: "Drop them all into PNG to JPG together and download the JPGs as one ZIP." },
      { q: "Does converting PNG to JPG reduce quality?", a: "Slightly, because JPG is lossy; at quality 85 to 95 the difference is hard to see on photos." },
      { q: "How do I convert PNG to JPG on Windows?", a: "Use a browser converter such as UNFCK's PNG to JPG in Edge or Chrome; nothing to install." },
      { q: "Are my images uploaded?", a: "No. UNFCK converts the files on your device, in the browser tab, so the images never leave your computer or phone." },
    ],
    sources: [src(PREVIEW_CONVERT, "Apple")],
    searched: ["how to convert png to jpg", "how to convert png to jpg on mac", "how to convert png to jpg on windows", "how to change png to jpg", "how to convert png to jpg without losing quality"],
  },
  {
    slug: "how-to-compress-a-video",
    query: "how to compress a video",
    h1: "How to compress a video (smaller file, same look)",
    metaTitle: "How to Compress a Video for Free: Online, Mac & Windows",
    description: "Make a video smaller for email, upload or chat, free: by quality or to an exact size in your browser, or export at a lower resolution on Mac and Windows.",
    tool: "video-compressor",
    related: ["video-trimmer", "mov-to-mp4", "mp4-to-mp3"],
    answer:
      "Drop the video into a free compressor such as UNFCK's Video Compressor, choose Quality or a target size in MB, optionally lower the maximum resolution (1080p to 720p is the biggest single saving), press Compress and download the MP4. It runs in your browser. On a Mac, QuickTime can export at 720p or 480p; on Windows, Clipchamp exports at 480p, 720p or 1080p.",
    takeaways: [
      "Resolution is the biggest lever: 720p is a fraction of the size of 1080p or 4K.",
      "A target size in MB is easiest when an app has a hard upload limit.",
      "Trim first: fewer seconds is the cheapest saving of all.",
      "Long videos take time in a browser; a laptop is faster than a phone.",
    ],
    methods: [
      {
        id: "any",
        h: "How to compress a video online for free",
        steps: [
          "Open the Video Compressor on UNFCK and drop your video. MP4, MOV, MKV, WebM and AVI work.",
          "Choose Quality, or choose Target file size and type the limit in MB.",
          "Optionally lower Max resolution; going from 1080p to 720p is the single biggest saving.",
          "Press Compress, wait for the progress bar, and download the MP4.",
        ],
      },
      {
        id: "mac",
        h: "How to make a video smaller on Mac (QuickTime Player)",
        steps: ["Open the movie and choose File > Export As.", "Choose 720p or 480p (480p is H.264 up to 640 × 480).", "Name it and click Save."],
        note: "QuickTime saves a .mov file, not MP4.",
        src: QT_EXPORT,
      },
      {
        id: "windows",
        h: "How to make a video smaller on Windows (Clipchamp)",
        steps: ["Open the video in the Clipchamp editor and click Export at the top right.", "Choose 480p or 720p (both free); 1080p is also free, while 4K needs a subscription.", "The MP4 saves to your Downloads folder."],
        src: CLIPCHAMP_EXPORT,
      },
    ],
    extra: [
      {
        h: "Which setting to change first",
        body: [
          {
            list: [
              "Cut what you don't need with the Video Trimmer.",
              "Lower the resolution to 720p for phones and chat, 1080p for presentations.",
              "Then lower the quality, or set a target size in MB.",
              "Keep the audio: at a normal bitrate it's a small part of the file.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "How do I compress a video for email?", a: "Trim it, set Max resolution to 720p and use a target size below your email provider's attachment limit. Very long videos are better shared as a link." },
      { q: "How do I compress a video without losing quality?", a: "Some detail is always traded for size, but at 720p and a moderate quality setting most people see no difference on a phone." },
      { q: "Can I compress a video on iPhone?", a: "Yes. Open the Video Compressor in Safari, pick the video, set 720p or a target size, and save the MP4." },
      { q: "Why is my compressed video bigger than the original?", a: "The original was already efficiently compressed. Lower the resolution or set a target size smaller than the original." },
    ],
    sources: [src(QT_EXPORT, "Apple"), src(CLIPCHAMP_EXPORT, "Microsoft"), src(CLIPCHAMP_FORMAT, "Microsoft")],
    searched: ["how to compress a video", "how to compress a video for email", "how to compress a video on mac", "how to compress a video on iphone", "how to reduce video file size", "how to compress video without losing quality"],
  },
  {
    slug: "how-to-convert-pdf-to-jpg",
    query: "how to convert pdf to jpg",
    h1: "How to convert a PDF to JPG (every page, sharp)",
    metaTitle: "How to Convert PDF to JPG: Every Page, High Quality, Free",
    description: "Turn PDF pages into JPG images for free in your browser: every page or just the ones you pick, at screen or print resolution. Mac Preview steps too.",
    tool: "pdf-to-jpg",
    related: ["pdf-to-png", "extract-images-from-pdf", "images-to-pdf"],
    answer:
      "Drop the PDF into a free converter such as UNFCK's PDF to JPG, pick a resolution (150 DPI is sharp on screens, 300 DPI suits print), choose the pages or leave all, and download the JPGs, or one ZIP for several pages. It runs in your browser, so the PDF isn't uploaded. On a Mac, Preview's File > Export can also save a PDF as JPEG.",
    takeaways: [
      "DPI sets the sharpness: 72 for small previews, 150 for screens, 300 for print.",
      "Pick pages with ranges like 1-3, 5 or odd, so you only convert what you need.",
      "Use PNG instead of JPG for pages that are mostly text or line art.",
      "To pull out the original photos inside a PDF, extract them instead of rendering pages.",
    ],
    methods: [
      {
        id: "any",
        h: "How to convert PDF to JPG online (any device)",
        steps: [
          "Open PDF to JPG on UNFCK and drop the PDF.",
          "Choose the resolution: 72 DPI (screen, small), 150 DPI (sharp) or 300 DPI (print).",
          "Type the pages to convert, such as 1-3, 5 or 8-end, or leave all.",
          "Set the quality (90% is a good default) and download the JPGs, or all pages as a ZIP.",
        ],
      },
      {
        id: "mac",
        h: "How to save a PDF as JPG on Mac (Preview)",
        steps: ["Open the PDF in Preview and choose File > Export.", "Choose JPEG from the Format pop-up menu and set the quality.", "Name the file and click Save."],
        note: "Apple's guide doesn't say how Preview handles a PDF with many pages, so check the result. UNFCK converts every page, or the pages you pick, in one go.",
        src: PREVIEW_EXPORT,
      },
    ],
    extra: [
      {
        h: "Which resolution to choose",
        body: [
          {
            table: {
              columns: ["Resolution", "Best for", "File size"],
              rows: [
                ["72 DPI", "Thumbnails, quick previews, chat", "Smallest"],
                ["150 DPI", "Slides, websites, reading on screen", "Medium"],
                ["300 DPI", "Printing, zooming into small text", "Largest"],
              ],
            },
          },
          "Rendering a page turns its text into pixels, so the JPG can't be searched or edited. If the page is mostly text or a diagram, PNG keeps the edges crisper; if you want the photos that were placed inside the PDF at their original quality, use Extract Images from PDF instead.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert a PDF to JPG on iPhone?", a: "Open UNFCK's PDF to JPG in Safari, choose the PDF from Files, and save the JPGs to Files or Photos." },
      { q: "How do I convert only one page of a PDF to JPG?", a: "Type that page number in the Pages box, for example 3, before converting." },
      { q: "How do I get high-quality JPGs from a PDF?", a: "Choose 300 DPI and a quality of 90% or more. The files are larger, but small text stays sharp when you zoom in." },
      { q: "Can I convert a password-protected PDF to JPG?", a: "Unlock it first with Unlock PDF (you need the password), then convert the unlocked copy." },
    ],
    sources: [src(PREVIEW_EXPORT, "Apple")],
    searched: ["how to convert pdf to jpg", "how to pdf to jpg high quality", "how to pdf to jpg on iphone", "how to pdf to jpg mac", "how do i save pdf to jpg", "how to pdf to jpg windows"],
  },
  {
    slug: "how-to-resize-an-image",
    query: "how to resize an image",
    h1: "How to resize an image (exact pixels, percent or longest side)",
    metaTitle: "How to Resize an Image to Exact Pixels, Free (Bulk Too)",
    description: "Resize a photo to exact pixel dimensions, a percentage or a maximum side for free in your browser, one image or many. Plus the Adjust Size steps in Mac Preview.",
    tool: "image-resizer",
    related: ["image-cropper", "compress-image-to-size", "social-media-image-resizer"],
    answer:
      "Drop the images into a free resizer such as UNFCK's Image Resizer, choose to resize by width and height, percentage or longest side, keep the aspect ratio on, and download. Several images at once is fine. On a Mac, open the image in Preview, click Adjust Size in the Markup toolbar and type the new width and height.",
    takeaways: [
      "Set one side and keep the aspect ratio to avoid a squashed picture.",
      "When both width and height are fixed, choose fit inside, fill and crop, or pad.",
      "Longest side is the quickest way to make a mixed batch fit a limit, such as 1600 px.",
      "Enlarging adds no detail; it only makes the pixels bigger.",
    ],
    methods: [
      {
        id: "any",
        h: "How to resize an image online (one or many)",
        steps: [
          "Open the Image Resizer on UNFCK and drop one or more images.",
          "Choose Resize by: width / height, percentage or longest side.",
          "Enter the size. With both width and height set, pick fit inside, fill and crop, or fit and pad.",
          "Choose the format (or keep the original) and download.",
        ],
      },
      {
        id: "mac",
        h: "How to resize an image on Mac (Preview)",
        steps: [
          "Open the image in Preview and click the Show Markup Toolbar button if it isn't showing.",
          "Click the Adjust Size button.",
          "Enter a new width and height, or choose a size from the Fit into pop-up menu. Keep Scale proportionally selected.",
          "Click OK, then save.",
        ],
        src: PREVIEW_RESIZE,
      },
    ],
    extra: [
      {
        h: "When both sizes are fixed",
        body: [
          {
            table: {
              columns: ["Option", "What happens", "Use it for"],
              rows: [
                ["Fit inside", "The whole image fits within the box; one side may be smaller", "Uploads with a maximum size"],
                ["Fill and crop", "The box is filled completely; edges are trimmed", "Thumbnails and avatars of exact size"],
                ["Fit and pad", "The whole image fits, and the gap is filled with a colour", "Product images that must all match"],
              ],
            },
          },
          "Resizing changes the dimensions; compressing changes the file size. If a form gives both a pixel size and a KB limit, resize first, then use Compress Image to Exact Size.",
        ],
      },
    ],
    faq: [
      { q: "How do I resize an image without losing quality?", a: "Make it smaller rather than larger, keep the aspect ratio, and save as PNG or as JPG at a high quality. Shrinking discards pixels you don't need; enlarging can't add detail." },
      { q: "How do I resize many images at once?", a: "Drop them all into the Image Resizer; the same size applies to each, and you can download them together as a ZIP." },
      { q: "How do I resize an image on iPhone?", a: "Open the Image Resizer in Safari, choose the photo, set the size and save the result to Photos or Files." },
      { q: "What size should a photo be for a website?", a: "Around 1600 to 2000 pixels on the longest side covers most full-width layouts; 800 to 1200 is enough for images inside text." },
    ],
    sources: [src(PREVIEW_RESIZE, "Apple")],
    searched: ["how to resize image", "how to resize image on mac", "how to resize image on iphone", "how to resize a picture dimensions", "how to resize a jpeg", "how do i resize images"],
  },
  {
    slug: "how-to-convert-jpg-to-png",
    query: "how to convert jpg to png",
    h1: "How to convert JPG to PNG (free)",
    metaTitle: "How to Convert JPG to PNG for Free, on Mac & Online",
    description: "Convert JPG images to PNG for free in your browser, several at once, or with Preview on a Mac. What PNG can and can't do, including transparent backgrounds.",
    tool: "jpg-to-png",
    related: ["png-to-jpg", "make-background-transparent", "image-converter"],
    answer:
      "Drop the JPG files into a free converter such as UNFCK's JPG to PNG and download the PNGs, or all of them as a ZIP. It runs in your browser. On a Mac, open the JPG in Preview, choose File > Export and pick PNG. Converting doesn't add transparency: to remove the background too, use Make Background Transparent.",
    takeaways: [
      "PNG is lossless, so nothing more is lost once the image is PNG.",
      "Converting can't restore detail the JPG already lost.",
      "A JPG has no transparency; the PNG keeps its background until you remove it.",
      "PNG files of photos are much larger than the JPG.",
    ],
    methods: [
      {
        id: "any",
        h: "How to convert JPG to PNG online (several at once)",
        steps: ["Open JPG to PNG on UNFCK and drop one or more JPG files.", "Wait a moment while your device converts them.", "Download each PNG, or all of them as a ZIP."],
      },
      {
        id: "mac",
        h: "How to convert JPG to PNG on Mac (Preview)",
        steps: ["Open the JPG in Preview and choose File > Export.", "Click the Format pop-up menu and choose PNG.", "Type a new name or choose a location, then click Save."],
        note: "Apple's tip: to convert several files, open them in one Preview window, select them in the sidebar, then export.",
        src: PREVIEW_CONVERT,
      },
    ],
    extra: [
      {
        h: "When PNG is the right choice",
        body: [
          {
            list: [
              "You will edit the image again: PNG doesn't lose quality each time it's saved.",
              "A site or app asks for PNG, often for logos and icons.",
              "You need a transparent background: convert, then remove the background with Make Background Transparent.",
              "Not for sharing photos: the PNG is usually several times larger than the JPG with no visible gain.",
            ],
          },
        ],
      },
      {
        h: "JPG and PNG side by side",
        body: [
          {
            table: {
              columns: ["", "JPG", "PNG"],
              rows: [
                ["Compression", "Lossy: smaller, loses a little each save", "Lossless: every pixel kept"],
                ["Transparency", "No", "Yes"],
                ["Best for", "Photos", "Logos, icons, screenshots, graphics with text"],
                ["Size of a typical photo", "Smaller", "Larger"],
                ["Accepted by forms and sites", "Almost everywhere", "Almost everywhere"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "Does converting JPG to PNG improve quality?", a: "No. It stops further loss, but compression artefacts already in the JPG stay." },
      { q: "How do I convert JPG to PNG with a transparent background?", a: "Convert with JPG to PNG, or go straight to Make Background Transparent, which removes a plain background and saves a PNG." },
      { q: "Why is my PNG bigger than the JPG?", a: "PNG stores every pixel without lossy compression, so photos get larger. That's expected." },
      { q: "How do I convert JPG to PNG on iPhone or Windows?", a: "Open JPG to PNG in Safari, Edge or Chrome, choose the photos and download the PNGs." },
      { q: "Can I convert PNG back to JPG?", a: "Yes, with PNG to JPG. Transparent areas turn white, because JPG can't store transparency." },
      { q: "Are my photos uploaded?", a: "No. UNFCK converts them on your device, inside the browser tab, so the files never leave your phone or computer." },
    ],
    sources: [src(PREVIEW_CONVERT, "Apple")],
    searched: ["how to convert jpg to png", "how to convert jpg to png on mac", "how to convert jpg to png on iphone", "how to convert jpg to png on windows", "how to convert jpg to png with transparent background", "can i convert jpg to png without losing quality"],
  },
  {
    slug: "how-to-cut-an-mp3",
    query: "how to cut mp3",
    h1: "How to cut an MP3 (song, recording or ringtone)",
    metaTitle: "How to Cut an MP3 File for Free: Songs, Clips & Ringtones",
    description: "Cut part of an MP3 by start and end time for free in your browser, with fades so it doesn't start or stop abruptly. Or select and delete in Audacity.",
    tool: "mp3-cutter",
    related: ["audio-editor", "audio-fade", "audio-joiner"],
    answer:
      "Drop the MP3 into a free cutter such as UNFCK's MP3 Cutter, type the start and end times you want to keep (for example 0:45 and 1:15), add a short fade in and fade out, and download. It runs in your browser. To cut by eye on a waveform, use the Audio Editor, or select the part in Audacity and delete it.",
    takeaways: [
      "Type times as m:ss; leave the end empty to keep everything after the start.",
      "A fade of 0.5 to 2 seconds avoids a sudden start or stop.",
      "For ringtones, keep the clip short and start on the hook.",
      "Cut by eye on a waveform when you don't know the exact times.",
    ],
    methods: [
      {
        id: "any",
        h: "How to cut an MP3 online by time",
        steps: ["Open the MP3 Cutter on UNFCK and drop the audio file.", "Enter the start time and the end time (m:ss). Leave the end empty to keep everything after the start.", "Add a fade in and fade out in seconds, if you like.", "Download the cut file."],
      },
      {
        id: "audacity",
        h: "How to cut an MP3 in Audacity (Windows, Mac, Linux)",
        steps: ["Open the MP3 in Audacity.", "Click and drag across the waveform to select the part you don't want.", "Press Delete or Backspace to remove it.", "Choose File > Export Audio to save the result."],
        src: AUDACITY_EDIT,
      },
    ],
    extra: [
      {
        h: "Making a ringtone",
        body: [
          {
            list: [
              "Find the moment you want with the Audio Editor's waveform, then note the start time.",
              "Cut a short clip, under 30 seconds, starting on the hook.",
              "Add a 1-second fade out so the loop doesn't click.",
              "On Android, copy the MP3 to your phone and choose it in Sound settings. iPhone ringtones use the .m4r format and are added through Apple's own apps, so an MP3 alone won't appear as a ringtone.",
            ],
          },
        ],
      },
      {
        h: "Output settings",
        body: [
          "Save as MP3 for a small file that plays everywhere, or WAV (lossless) if you will edit the clip again. MP3 quality runs from 96 kbps (voice) to 320 kbps (best); 192 kbps is the recommended default for music. Mono halves the data for speech and voice notes. The MP3 Cutter also opens WAV, M4A, AAC, OGG, FLAC and Opus files, and the audio track of MP4 and MOV videos.",
        ],
      },
    ],
    faq: [
      { q: "How do I cut an MP3 on iPhone or Android?", a: "Open the MP3 Cutter in Safari or Chrome, pick the file, type the times and save the result to Files." },
      { q: "Does cutting an MP3 lower its quality?", a: "UNFCK re-encodes the clip, which sounds the same at normal bitrates. Choose a higher bitrate if you plan to edit it again." },
      { q: "How do I remove the middle of a song?", a: "Use the Audio Editor or Audacity: select the middle part on the waveform and delete it." },
      { q: "How do I join two MP3 clips?", a: "Use the Audio Joiner: drop the clips, put them in order and download one file." },
    ],
    sources: [src(AUDACITY_EDIT, "Audacity"), src(AUDACITY_EXPORT, "Audacity")],
    searched: ["how to cut mp3", "how to cut mp3 files", "how to cut mp3 on iphone", "how to cut mp3 on mac", "how to cut mp3 file on windows", "how do i trim an mp3 file"],
  },
  {
    slug: "how-to-make-a-qr-code",
    query: "how to make a qr code",
    h1: "How to make a QR code for a link (free, never expires)",
    metaTitle: "How to Make a QR Code for Free That Never Expires",
    description: "Make a QR code for a website, Google Form, PDF link or Wi-Fi for free, with no sign-up, no tracking and no expiry. PNG or SVG. Chrome's built-in way too.",
    tool: "qr-code-generator",
    related: ["url-qr-code-generator", "wifi-qr-code-generator", "qr-code-reader"],
    answer:
      "Open a free generator such as UNFCK's QR Code Generator, paste the link or text, and download the code as PNG or SVG. It's a static QR code: the link is stored in the image itself, so it never expires and nobody can track scans or put it behind a subscription. In Chrome on a computer, More > Cast, save, and share > Create QR code makes one for the page you're on.",
    takeaways: [
      "Static codes hold the data in the image and work forever.",
      "\"Dynamic\" codes from some services redirect through their server, and stop working if the service or subscription ends.",
      "Use SVG for print: it stays sharp at any size.",
      "Always test the printed code with a phone before printing a batch.",
    ],
    methods: [
      {
        id: "any",
        h: "How to make a QR code online for free",
        steps: [
          "Open the QR Code Generator on UNFCK and paste the link or text into Content.",
          "Optionally change the colour and background; keep strong contrast, dark on light.",
          "Raise error correction to High if you'll put a logo over it or print on rough material.",
          "Download PNG for screens or SVG for print, then scan it with your phone to test.",
        ],
      },
      {
        id: "chrome",
        h: "How to make a QR code for a web page in Chrome",
        steps: ["Open Chrome on your computer and go to the page you want to share.", "Select More, then Cast, save, and share, then Create QR code.", "Download the QR code, or scan it with another device's camera."],
        note: "Chrome makes a code for the page you're viewing only. For text, Wi-Fi, email or a link you don't want to open first, use a generator.",
        src: CHROME_QR,
      },
    ],
    extra: [
      {
        h: "QR codes for common uses",
        body: [
          {
            table: {
              columns: ["You want people to", "Make a code for", "Tool"],
              rows: [
                ["Open a website or Google Form", "The link", "QR Code Generator or URL QR Code"],
                ["Open a PDF menu or flyer", "The share link to the PDF (from Drive or your site)", "URL QR Code"],
                ["Join your Wi-Fi", "Network name, password and security type", "Wi-Fi QR Code"],
                ["Save your contact details", "A vCard", "vCard QR Code"],
              ],
            },
          },
          "Print the code at least 2 cm across and leave a white border, the quiet zone, around it. A shorter link makes a simpler, easier-to-scan code.",
        ],
      },
    ],
    faq: [
      { q: "Do free QR codes expire?", a: "Static codes like UNFCK's never expire, because the link is inside the image. Codes that expire are dynamic codes that route through a company's server." },
      { q: "How do I make a QR code for a Google Form?", a: "Copy the form's share link, paste it into the QR Code Generator and download the code." },
      { q: "How do I make a QR code for a PDF?", a: "Upload the PDF somewhere with a shareable link, such as Google Drive or your website, then make a QR code for that link. A QR code can't hold a whole PDF." },
      { q: "Can I change where a QR code points after printing?", a: "Not with a static code. Point it at a page you control, then change that page's content whenever you need to." },
    ],
    sources: [src(CHROME_QR, "Google")],
    searched: ["how to make a qr code", "how to make a qr code for a link", "how to make a qr code for free", "how to make a qr code for a google form", "how to make a qr code for a website", "how to make a qr code for a pdf"],
  },
  {
    slug: "how-to-count-words",
    query: "how to count words",
    h1: "How to count words (Word, Google Docs or any text)",
    metaTitle: "How to Count Words in Word, Google Docs or Any Text",
    description: "See the word count in Microsoft Word and Google Docs, including for a selection, or paste any text into a free counter for words, characters and reading time.",
    tool: "word-counter",
    related: ["character-counter", "reading-time-calculator", "sentence-counter"],
    answer:
      "In Microsoft Word, the word count is in the status bar at the bottom; click it for characters, lines and paragraphs. In Google Docs, choose Tools > Word count. For text anywhere else (an email, a form, a PDF you copied from), paste it into a free counter such as UNFCK's Word Counter, which also shows characters, sentences, paragraphs and reading time.",
    takeaways: [
      "Select text first in Word or Google Docs to count just that part.",
      "Google Docs' count leaves out headers, footers and footnotes.",
      "Word for the web gives an approximate count that skips text boxes, headers and footers.",
      "Counters can differ slightly on hyphens, numbers and URLs.",
    ],
    methods: [
      {
        id: "any",
        h: "How to count words in any text",
        steps: ["Open the Word Counter on UNFCK.", "Paste or type your text.", "Read the words, characters, sentences, paragraphs and reading time as you type."],
      },
      {
        id: "word",
        h: "How to see the word count in Microsoft Word",
        steps: ["Look at the status bar at the bottom of the window for the word count.", "Select text to see the count for the selection and the whole document.", "Click the word count for characters, lines and paragraphs."],
        src: WORD_COUNT,
      },
      {
        id: "docs",
        h: "How to see the word count in Google Docs",
        steps: ["Open the document and choose Tools > Word count.", "To keep a live count on screen, tick Display word count while typing, then click OK.", "On a phone or tablet, tap More, then Word count."],
        src: DOCS_COUNT,
      },
    ],
    extra: [
      {
        h: "Why word counts differ",
        body: [
          "Each app decides what a word is. Hyphenated words, numbers, URLs and abbreviations are counted differently, and some apps skip headers, footers, footnotes or text boxes. If a teacher or editor sets a limit, use the count from the tool they use, and leave a small margin.",
          "UNFCK finds words with the browser's Unicode word segmenter, so contractions, hyphenated words and scripts such as Hindi or Japanese are split the way a reader would split them. Reading time assumes 238 words per minute, the average silent reading speed for adult English readers.",
        ],
      },
    ],
    faq: [
      { q: "How do I count words in a PDF?", a: "Copy the text from the PDF and paste it into the Word Counter. A scanned PDF has no text to copy, so it needs OCR first." },
      { q: "How do I count words in Excel?", a: "Excel has no word count button. Copy the cells into the Word Counter for a quick total." },
      { q: "How many pages is 1,000 words?", a: "About 2 pages single-spaced or 4 double-spaced in a 12-point font, depending on margins and font." },
      { q: "How do I count characters instead of words?", a: "The Word Counter shows characters too, with and without spaces. The Character Counter adds per-platform limits." },
      { q: "Does the word count include the title and references?", a: "In Word and Google Docs, yes, unless you select only the body first. Check what your teacher or editor wants included." },
    ],
    sources: [src(WORD_COUNT, "Microsoft"), src(DOCS_COUNT, "Google")],
    searched: ["how to count words in google docs", "how to count words in word", "how to count words in a word document", "how to count words in a pdf", "how do i count words in an essay", "how to count words in excel"],
  },
  {
    slug: "how-to-edit-a-pdf",
    query: "how to edit a pdf",
    h1: "How to edit a PDF for free (add text, sign, white out)",
    metaTitle: "How to Edit a PDF for Free: Add Text, Sign, White Out",
    description: "Add text, sign, fill forms, highlight, white out or redact a PDF for free in your browser. Plus Preview on Mac and Word for changing the text itself.",
    tool: "pdf-editor",
    related: ["pdf-organizer", "protect-pdf", "merge-pdf"],
    answer:
      "Open the PDF in a free editor such as UNFCK's PDF Editor, then add text, sign, fill form fields, highlight, white out or permanently redact, and save. It runs in your browser. To change the existing words themselves, open the PDF in Word, which converts it to an editable document; on a Mac, Preview adds text and markup on top.",
    takeaways: [
      "Most free PDF editors add things on top; they don't retype existing text.",
      "To change a word, white it out and type the new text over it.",
      "Redaction removes content for good; whiteout only covers it.",
      "Word can make the text editable but may change the layout.",
    ],
    methods: [
      {
        id: "any",
        h: "How to edit a PDF online for free",
        steps: [
          "Open the PDF Editor on UNFCK and drop the PDF.",
          "Pick a tool in the top bar: T for text, S for signature, H for highlight, W for whiteout, B for redact. Press ? to see every tool.",
          "Click or drag on the page. Select anything to move or resize it; double-click text to edit it.",
          "Fill any form fields in the panel, then Save PDF.",
        ],
        note: "Existing text can't be retyped in place: cover it with Whiteout and add new text on top.",
      },
      {
        id: "mac",
        h: "How to add text to a PDF on Mac (Preview)",
        steps: ["Open the PDF in Preview and show the Markup toolbar if it's hidden.", "Click the Text tool, type, and drag the text box into place.", "Use Text Style to change the font, size and colour, then save."],
        note: "Apple notes that Preview can't edit the PDF's own text; its markup tools add on top. To make annotations permanent, choose File > Print, then Save as PDF.",
        src: PREVIEW_ANNOTATE,
      },
      {
        id: "word",
        h: "How to edit the text of a PDF in Word",
        steps: ["In Word, choose File > Open and open the PDF.", "Word makes a copy and converts it to an editable document; the original PDF isn't changed.", "Edit the text, then save as a Word document or a PDF."],
        note: "Microsoft says lines and pages may break in different places, and pages that are mostly charts or graphics can come through as images.",
        src: WORD_EDIT_PDF,
      },
    ],
    extra: [
      {
        h: "Whiteout or redact",
        body: [
          "Whiteout draws a white box over content. The text underneath is still in the file and can be copied out, so use it for fixing typos, not hiding information. Redact removes it: pages with redactions are flattened when you save, so the hidden text is gone from the file. Use redaction for account numbers, addresses and anything confidential.",
        ],
      },
    ],
    faq: [
      { q: "How do I edit a PDF on iPhone?", a: "Open the PDF Editor in Safari, choose the PDF from Files, make your changes and save it back to Files." },
      { q: "Can I edit a PDF in Google Docs?", a: "Google Drive can open a PDF as a Google Doc, but layout is often lost. To keep the layout, edit on top with a PDF editor." },
      { q: "How do I delete text from a PDF?", a: "Cover it with Whiteout, or use Redact to remove it from the file for good." },
      { q: "How do I edit a scanned PDF?", a: "A scan is a picture of the page, so you can add text, signatures and whiteout on top, but there are no words to retype." },
    ],
    sources: [src(PREVIEW_ANNOTATE, "Apple"), src(WORD_EDIT_PDF, "Microsoft")],
    searched: ["how to edit pdf", "how to edit pdf for free", "how to edit pdf on mac", "how to edit pdf on iphone", "how to edit pdf in word", "how do i edit pdf files"],
  },
  {
    slug: "how-to-format-json",
    query: "how to format json",
    h1: "How to format JSON (and find the error when it won't)",
    metaTitle: "How to Format JSON: Online, in VS Code or in Firefox",
    description: "Pretty-print JSON with 2 spaces, 4 spaces or tabs and see the exact line of any error, free in your browser. Plus VS Code's Format Document and Firefox.",
    tool: "json-formatter",
    related: ["json-validator", "json-minifier", "json-to-csv"],
    answer:
      "Paste the JSON into a formatter such as UNFCK's JSON Formatter, pick 2 spaces, 4 spaces or tabs, and copy or download the result; if it isn't valid, you get the exact line and column of the problem. In VS Code, use Format Document (Shift+Alt+F on Windows). Firefox formats JSON files and API responses on its own.",
    takeaways: [
      "Formatting only changes whitespace; the data stays the same.",
      "If formatting fails, the JSON is invalid; the error position tells you where.",
      "Common culprits: a trailing comma, single quotes, comments or a missing comma.",
      "Minify again before sending if size matters.",
    ],
    methods: [
      {
        id: "any",
        h: "How to format JSON online",
        steps: ["Open the JSON Formatter on UNFCK and paste or drop the JSON.", "Choose the indent: 2 spaces, 4 spaces or tabs. Tick Sort keys A–Z if you want keys in order.", "Copy or download the formatted JSON, or fix the error at the line and column shown."],
      },
      {
        id: "vscode",
        h: "How to format JSON in VS Code",
        steps: ["Open the .json file in VS Code.", "Press Shift+Alt+F on Windows, Shift+Option+F on Mac or Ctrl+Shift+I on Linux.", "Or right-click in the file and choose Format Document."],
        src: VSCODE_JSON,
      },
      {
        id: "firefox",
        h: "How to view formatted JSON in Firefox",
        steps: ["Open the .json file or an API URL that returns JSON in Firefox.", "The JSON viewer shows it parsed, highlighted and collapsible, with a filter box.", "Switch to Raw Data and choose Pretty Print to see formatted text."],
        src: FIREFOX_JSON,
      },
    ],
    extra: [
      {
        h: "Why JSON won't format: the usual errors",
        body: [
          {
            table: {
              columns: ["Error", "Invalid", "Valid"],
              rows: [
                ["Trailing comma", "{\"a\": 1,}", "{\"a\": 1}"],
                ["Single quotes", "{'a': 1}", "{\"a\": 1}"],
                ["Unquoted key", "{a: 1}", "{\"a\": 1}"],
                ["Comment", "{\"a\": 1 // note}", "Remove the comment"],
              ],
            },
          },
        ],
      },
      {
        h: "2 spaces, 4 spaces or tabs?",
        body: ["All three are valid and parse to the same data. Two spaces is the most common choice for JSON in web projects and keeps deep nesting readable; four spaces matches many Python and Java codebases; tabs let each reader set their own width. Pick whatever your project already uses, so diffs show only real changes. Sort keys A–Z helps when you compare two versions of a file, because the same keys line up."],
      },
    ],
    faq: [
      { q: "How do I format JSON in Notepad++?", a: "Notepad++ needs a plugin for this. Without installing anything, paste the JSON into the JSON Formatter and copy the result back." },
      { q: "Is it safe to paste API responses with keys or tokens?", a: "UNFCK formats the JSON in your browser tab; nothing is sent to a server. Still, treat secrets carefully and rotate any you've shared by mistake." },
      { q: "What's the difference between formatting and validating?", a: "Validating checks that the JSON parses; formatting also re-indents it. The formatter validates as it formats." },
      { q: "How do I make JSON one line again?", a: "Use the JSON Minifier, which removes all the whitespace." },
      { q: "Does sorting keys change my data?", a: "No. Key order has no meaning in a JSON object, so sorted output holds the same data. Array order is never changed." },
    ],
    sources: [src(VSCODE_JSON, "Microsoft"), src(FIREFOX_JSON, "Mozilla")],
    searched: ["how to format json", "how to format json in vscode", "how to format json file", "how to format json in notepad++", "how can i format json", "how to format json in visual studio"],
  },
  {
    slug: "how-to-convert-csv-to-excel",
    query: "how to convert csv to excel",
    h1: "How to convert CSV to Excel (with columns, keeping leading zeros)",
    metaTitle: "How to Convert CSV to Excel with Columns, Free",
    description: "Turn a CSV into a real .xlsx with proper columns and numbers, free in your browser, without losing leading zeros. Plus Excel's From Text/CSV and Google Sheets.",
    tool: "csv-to-excel",
    related: ["excel-to-csv", "csv-viewer", "json-to-csv"],
    answer:
      "Drop the CSV into a free converter such as UNFCK's CSV to Excel, leave the delimiter on Detect, and download a real .xlsx with numbers stored as numbers. In Excel, use Data > From Text/CSV so you can check each column before loading. In Google Sheets, use File > Import. If codes like 00123 lose their zeros, import that column as text.",
    takeaways: [
      "Double-clicking a CSV opens it, but Excel guesses each column's type.",
      "Data > From Text/CSV lets you see and fix the columns before loading.",
      "Semicolon-separated files (common in Europe) need the right delimiter.",
      "Keep codes, phone numbers and IDs as text so their zeros survive.",
    ],
    methods: [
      {
        id: "any",
        h: "How to convert CSV to Excel online",
        steps: ["Open CSV to Excel on UNFCK and drop the .csv file.", "Leave Input delimiter on Detect, or pick comma, semicolon, tab or pipe.", "Keep Store numbers as numbers on so you can sum columns.", "Download the .xlsx."],
      },
      {
        id: "excel",
        h: "How to import a CSV in Excel (Data > From Text/CSV)",
        steps: ["Click the cell where the data should go.", "On the Data tab, in the Get & Transform Data group, click From Text/CSV.", "Double-click the file and click Import, then choose Load, or Transform Data to set column types first.", "Save the workbook as .xlsx."],
        note: "Microsoft notes that Excel applies its default data formats to each column, so a column of numbers with leading zeros may need converting to text.",
        src: EXCEL_CSV,
      },
      {
        id: "sheets",
        h: "How to import a CSV in Google Sheets",
        steps: ["Open a spreadsheet and click File > Import.", "Upload the .csv and choose an import option, such as Create new spreadsheet.", "Under Separator character choose Detect automatically, Tab, Comma or Custom, then click Import.", "To get Excel, choose File > Download > Microsoft Excel (.xlsx)."],
        src: SHEETS_IMPORT,
      },
    ],
    extra: [
      {
        h: "Problems and fixes",
        body: [
          {
            table: {
              columns: ["Problem", "Cause", "Fix"],
              rows: [
                ["Everything in column A", "Wrong delimiter (often semicolons)", "Pick the delimiter, or use Detect"],
                ["00123 became 123", "Column read as a number", "Import that column as text"],
                ["Long IDs show as 1.23E+15", "Number too long for Excel's display", "Import as text"],
                ["Strange characters like Ã©", "File encoding misread", "Choose UTF-8 when importing"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "How do I convert CSV to Excel without opening Excel?", a: "Use CSV to Excel in your browser: drop the file and download the .xlsx." },
      { q: "How do I convert CSV to Excel on Mac?", a: "Use the browser converter, or open the CSV in Numbers or Excel for Mac and export as .xlsx." },
      { q: "Is there a row limit?", a: "Excel sheets hold up to 1,048,576 rows and 16,384 columns. Bigger files need splitting first." },
      { q: "Is my CSV uploaded?", a: "No. UNFCK builds the .xlsx in your browser tab, so customer lists and financial data stay on your device." },
      { q: "How do I turn Excel back into CSV?", a: "Use Excel to CSV, or File > Save As in Excel and choose CSV." },
    ],
    sources: [src(EXCEL_CSV, "Microsoft"), src(SHEETS_IMPORT, "Google")],
    searched: ["how to convert csv to excel", "how to convert csv to excel with columns", "how to convert csv to excel on mac", "how do i convert csv to excel without losing leading zeros", "how to convert csv to excel without opening file", "how do i convert csv to xlsx in excel"],
  },
  {
    slug: "how-to-flip-an-image",
    query: "how to flip an image",
    h1: "How to flip an image (mirror it horizontally or vertically)",
    metaTitle: "How to Flip an Image on iPhone, Mac, Windows or Online",
    description: "Mirror a photo or selfie horizontally or vertically for free: in Photos on iPhone and Windows, in Preview on Mac, or online for many images at once.",
    tool: "image-flipper",
    related: ["image-rotator", "image-cropper", "image-resizer"],
    answer:
      "On iPhone, open the photo, tap Edit, tap Crop, then tap the Flip button. On a Mac, open it in Preview and choose Tools > Flip Horizontal or Flip Vertical. On Windows, use the flip control under Crop in Photos. To flip many images at once on any device, drop them into UNFCK's Flip Image, choose the direction and download.",
    takeaways: [
      "Horizontal flip mirrors left and right, the usual fix for a selfie.",
      "Vertical flip turns the image upside down as a mirror, not a rotation.",
      "Flipped text reads backwards; that's expected.",
      "Use Rotate instead if the picture is just sideways.",
    ],
    methods: [
      {
        id: "any",
        h: "How to flip an image online (one or many)",
        steps: ["Open Flip Image on UNFCK and drop the images.", "Choose Horizontally (mirror), Vertically or Both.", "Pick the format or keep the original, and download."],
      },
      {
        id: "iphone",
        h: "How to flip a photo on iPhone",
        steps: ["Open the photo in Photos and tap Edit.", "Tap Crop, then tap the Flip button to mirror it horizontally.", "Tap Done."],
        src: IPHONE_CROP,
      },
      {
        id: "mac",
        h: "How to flip an image on Mac (Preview)",
        steps: ["Open the image in Preview.", "Choose Tools > Flip Horizontal or Tools > Flip Vertical.", "Save the image."],
        src: PREVIEW_RESIZE,
      },
      {
        id: "windows",
        h: "How to flip a photo on Windows (Photos app)",
        steps: ["Open the photo in Photos and select Edit, then Crop.", "Use the flip control to change the orientation.", "Save the photo."],
        src: WIN_PHOTOS,
      },
    ],
    extra: [
      {
        h: "Flip or rotate?",
        body: [
          "Flipping makes a mirror image: a face looking left now looks right, and text reads backwards. Rotating turns the whole picture without mirroring it, which is what you want for a photo taken sideways. A vertical flip and a 180° rotation look similar on symmetrical pictures but differ on anything with text or faces.",
        ],
      },
      {
        h: "Common reasons to flip an image",
        body: [
          {
            list: [
              "Un-mirror a selfie so text on clothing or signs reads correctly.",
              "Make a subject face into the page in a layout or thumbnail.",
              "Create a symmetrical or reflected design from one half.",
              "Fix a scan or photo of a transparency that was placed backwards.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Why are my selfies mirrored?", a: "Front cameras often show a mirrored preview. Flip the photo horizontally to see it as others do." },
      { q: "How do I flip an image vertically on iPhone?", a: "The Photos Flip button mirrors horizontally. Rotate twice for upside down, or use Flip Image in Safari and choose Vertically." },
      { q: "Does flipping reduce image quality?", a: "Saving as PNG keeps every pixel. Saving as JPG re-compresses, which is invisible at normal quality." },
      { q: "Can I flip many images at once?", a: "Yes. Drop them all into Flip Image together; the same direction applies to each, and you can download them as one ZIP." },
      { q: "How do I flip an image in Google Docs or Word?", a: "Flip the image first with Flip Image, then insert the flipped file into your document." },
    ],
    sources: [src(IPHONE_CROP, "Apple"), src(PREVIEW_RESIZE, "Apple"), src(WIN_PHOTOS, "Microsoft")],
    searched: ["how to flip image", "how to flip image on iphone", "how do i flip images", "how do i flip image on iphone", "how to flip image in word", "how to flip image in google docs"],
  },
];

export const HOWTO_MAP = Object.fromEntries(HOWTOS.map((h) => [h.slug, h])) as Record<string, HowTo>;
/** the how-to that belongs to a tool, if any (linked from the tool page) */
export const howToForTool = (toolId: string) => HOWTOS.filter((h) => h.tool === toolId || h.related.includes(toolId));
