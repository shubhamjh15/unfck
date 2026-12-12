/**
 * How-to answer pages (/how-to/<slug>), Orlume's question family adapted to UNFCK.
 * Every page: a 40-70 word answer first; one section per device with only steps taken from the
 * vendor's own help page (linked); the UNFCK way with the tool's real controls; honest limits;
 * FAQ from real searches. Queries come from Google Autocomplete (harvested 2026-12-12).
 * Checked by scripts/check-howto.mjs before every build.
 */
import type { Block } from "./guides";

export const HOWTO_UPDATED = "2026-12-12";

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
];

export const HOWTO_MAP = Object.fromEntries(HOWTOS.map((h) => [h.slug, h])) as Record<string, HowTo>;
/** the how-to that belongs to a tool, if any (linked from the tool page) */
export const howToForTool = (toolId: string) => HOWTOS.filter((h) => h.tool === toolId || h.related.includes(toolId));
