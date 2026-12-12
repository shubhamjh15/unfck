import type { Guide } from "./types";

/** Batch 81 (URL cleaner outputs are real; other behaviour from the processors). */
export const TOP_GUIDES_81: Record<string, Guide> = {
  "odt-to-text": {
    title: "ODT to Text: Extract Text from .odt Files",
    description: "Extract the text from OpenDocument (.odt) files from LibreOffice, OpenOffice or Google Docs. Headings, paragraphs and tabs are kept. Download as .txt.",
    intro: [
      ".odt is the OpenDocument Text format: the default in LibreOffice Writer and Apache OpenOffice, and an export option in Google Docs and Word. If you don't have one of those programs, or just need the words for an email, a translation, a word count or an AI prompt, opening it is surprisingly awkward.",
      "Choose an .odt file and get its text, with headings, paragraphs, tabs, line breaks and repeated spaces kept in place. Copy it, or download it as a .txt file. The document never leaves your browser.",
    ],
    steps: [
      "Choose the .odt file.",
      "Read or copy the extracted text.",
      "Download it as a .txt file named after the document.",
    ],
    sections: [
      {
        h: "What's extracted",
        body: [
          "An .odt file is a ZIP package. The text lives in content.xml, which this tool reads directly. You get headings and paragraphs, each on its own line, plus tabs, manual line breaks and runs of spaces as the author typed them. Formatting (fonts, bold, colours), images and embedded objects aren't part of plain text, so they're left out. For the same job with other formats, use Word to Text for .docx and RTF to Text for .rtf.",
        ],
      },
      {
        h: "Converting .odt to Word or PDF",
        body: [
          {
            list: [
              "**To .docx:** open the file in LibreOffice Writer → File → Save As → Word 2007–365. Or upload it to Google Drive, open it with Docs, then File → Download → Microsoft Word.",
              "**To PDF:** LibreOffice → File → Export as PDF. On an iPhone, open the file in Google Docs and share as PDF, or use a Files-app viewer that can print to PDF.",
              "**Word itself** opens .odt files directly (File → Open), though complex layouts may shift a little.",
            ],
          },
          { code: "# Command line (LibreOffice installed)\nsoffice --headless --convert-to txt:Text document.odt\nsoffice --headless --convert-to docx document.odt\n\n# Linux: odt2txt\nodt2txt document.odt > document.txt" },
        ],
      },
    ],
    faq: [
      { q: "How do I convert ODT to TXT?", a: "Choose the .odt file here and download the .txt. In LibreOffice you can also use File → Save As → Text (.txt). On the command line: soffice --headless --convert-to txt document.odt." },
      { q: "What is an .odt file?", a: "An OpenDocument Text document, the open standard word-processing format used by LibreOffice Writer and OpenOffice, and supported by Word and Google Docs. It's a ZIP of XML files." },
      { q: "How do I open an .odt file without LibreOffice?", a: "Microsoft Word opens .odt directly. Google Docs does too (upload to Drive, then Open with Google Docs). For just the text, use this tool, with nothing to install." },
      { q: "How do I convert ODT to Word?", a: "Open it in LibreOffice or Google Docs and save or download it as .docx. Word can also open the .odt and Save As .docx." },
      { q: "Is formatting kept?", a: "No. The output is plain text, so paragraphs, headings and tabs survive as text structure, but fonts, styles, images and tables' borders don't." },
      { q: "Is my document uploaded?", a: "No. The .odt package is unzipped and read in your browser." },
    ],
  },

  "url-cleaner": {
    title: "Tracking Parameter Remover: Clean URLs",
    description: "Strip utm_, fbclid, gclid, igsh, si and 40+ other tracking parameters from links in bulk, while keeping the ones the page needs, like ?id=7.",
    intro: [
      "Links copied from emails, social apps and ads carry tracking baggage: ?utm_source=newsletter&utm_medium=email&fbclid=IwAR…. It makes links long and ugly, leaks where you found them, and can split analytics or duplicate pages in search.",
      "Paste one link or a hundred, one per line, and get clean versions as you type. Known tracking parameters from Google, Meta, Microsoft, TikTok, X, LinkedIn, Mailchimp, HubSpot, Instagram, Spotify, YouTube and more are removed. Parameters the page needs to work, like ?id=7 or a video's ?v=, are kept. Lines that aren't URLs pass through untouched.",
    ],
    steps: [
      "Paste the links, one per line.",
      "Optional: tick Also remove #fragments, or Remove ALL query parameters.",
      "Leave “Turn AMP URLs into normal ones” on to strip /amp and ?amp=1.",
      "Copy the clean links.",
    ],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          {
            table: {
              columns: ["Before", "After"],
              rows: [
                ["example.com/post?utm_source=x&utm_medium=email&fbclid=abc&id=7", "example.com/post?id=7"],
                ["youtube.com/watch?v=dQw4w9WgXcQ&si=AbC123&t=42", "youtube.com/watch?v=dQw4w9WgXcQ&t=42"],
                ["instagram.com/p/xyz/?igsh=abc123", "instagram.com/p/xyz/"],
                ["example.com/article?gclid=1#comments", "example.com/article#comments (fragment kept unless you tick the option)"],
                ["amazon.com/dp/B0X?ref=abc&tag=me-20&psc=1", "unchanged: ref and tag aren't on the tracking list"],
              ],
            },
          },
          "The YouTube share tracker (si=) went, but the video ID and the start time (t=42) stayed. The tool removes only parameters it knows are for tracking, so links keep working. Amazon's ref and affiliate tag are kept deliberately. If you want them gone, edit them out, or use Remove ALL (see below).",
        ],
      },
      {
        h: "Options and when to use them",
        body: [
          {
            list: [
              "**Remove ALL query parameters** strips everything after the ?. Great for Amazon or news links, but it breaks URLs that depend on parameters: youtube.com/watch loses ?v= and stops pointing at the video. Use it per link, not for a whole mixed list.",
              "**Also remove #fragments** drops #section anchors and #:~:text= highlight links.",
              "**AMP to normal:** removes a trailing /amp or /amp/ and ?amp=1. Google's AMP cache links (google.com/amp/s/…) aren't rewritten. Open them and copy the real address instead.",
            ],
          },
          "To read every parameter in a link first, use the Query String Parser. To split a URL into its parts, use the URL Parser. To build your own campaign links properly, use the UTM Link Builder.",
        ],
      },
      {
        h: "Why clean links?",
        body: [
          "Shorter links look trustworthy and fit in messages. Tracking IDs like fbclid and gclid can identify your click to the ad network, so removing them is better for privacy. For site owners, shared links without utm_ tags keep analytics accurate: a friend sharing your newsletter link would otherwise make their visit look like it came from the newsletter. Some browsers (Firefox, Brave, Safari in private mode) now strip a few of these automatically; this tool covers the long tail.",
        ],
      },
    ],
    faq: [
      { q: "How do I remove tracking parameters from a URL?", a: "Paste the link (or many, one per line) here. utm_*, fbclid, gclid, msclkid, igsh, si, mc_eid and 40+ other trackers are removed, and parameters the page needs are kept." },
      { q: "What is fbclid?", a: "Facebook Click Identifier: a code Meta adds to outbound links so advertisers can attribute your click. Removing it doesn't change the page you land on." },
      { q: "What are UTM parameters?", a: "utm_source, utm_medium, utm_campaign, utm_term and utm_content: tags marketers add so analytics tools know where a visit came from. They don't affect the page, so they're safe to remove when you share a link." },
      { q: "Will cleaning break the link?", a: "Not in the default mode: only known tracking parameters are removed. Remove ALL can break links that rely on parameters, such as YouTube's ?v=, so use that option selectively." },
      { q: "How do I remove the ?si= from YouTube and Spotify links?", a: "Paste the link here; si is on the tracking list, so it's removed while v= (YouTube) and the track or playlist path (Spotify) stay." },
      { q: "Can I clean many links at once?", a: "Yes. Paste a whole list, one URL per line. Each is cleaned in place, and lines that aren't URLs are left untouched." },
    ],
  },

  "seo-analyzer": {
    title: "On-Page SEO Checker: Audit a Page's HTML",
    description: "Paste a page's HTML to audit its title and description in Google's pixel widths, canonical, robots, H1 and headings, Open Graph, alt text and more.",
    intro: [
      "Before publishing, or when a page isn't ranking, the basics are worth checking: is the title cut off in Google, is there a meta description, is the page accidentally noindexed, is there exactly one H1, do images have alt text, will links look good when shared?",
      "Paste a page's HTML (View Source → Select all → Copy) and get an instant audit. Titles and descriptions are measured in pixels, the way Google's results truncate them (Arial 20px and 14px, about 580px and 920px wide), not just in characters. Nothing is fetched from the internet, so it works on staging pages, local builds and pages behind a login.",
    ],
    steps: [
      "Open the page in your browser and view its source (Ctrl+U, or Cmd+Option+U on a Mac).",
      "Select all, copy, and paste it here. Or open a saved .html file.",
      "Read the issues list and fix the items from the top down.",
    ],
    sections: [
      {
        h: "What it checks",
        body: [
          {
            table: {
              columns: ["Check", "Flagged when"],
              rows: [
                ["<title>", "Missing, very short, or wider than about 580px (Google truncates it)"],
                ["Meta description", "Missing, or wider than about 920px (about 155 characters)"],
                ["Canonical", "No <link rel=\"canonical\">"],
                ["Meta robots", "noindex present: the page won't be indexed"],
                ["H1", "None, or more than one"],
                ["Heading order", "Skipped levels (H2 → H4) and empty headings"],
                ["Images", "<img> without an alt attribute"],
                ["Mixed content", "Resources loaded over insecure http://"],
                ["Mobile", "No viewport meta tag"],
                ["Language", "<html> without a lang attribute"],
                ["Social", "Open Graph title or image missing"],
              ],
            },
          },
          "It also reads Twitter cards, hreflang and JSON-LD structured data, so you can see what's present.",
        ],
      },
      {
        h: "What it can't tell you",
        body: [
          "On-page HTML is only part of SEO. This tool doesn't measure rankings, backlinks, Core Web Vitals, crawlability or content quality. Those need Google Search Console, PageSpeed Insights and a crawler. It also only sees the HTML you paste. If your site builds the <head> with JavaScript after load, copy the rendered HTML from DevTools (Elements → right-click <html> → Copy outerHTML) instead of View Source.",
          "Fix what it finds with the right tool: the Meta Tag Generator for title, description and canonical; the Open Graph Tag Generator for share previews; the Heading Structure Checker for a full heading outline; the Schema Markup Generator (JSON-LD) for structured data; and the Hreflang Tag Generator for multilingual sites.",
        ],
      },
    ],
    faq: [
      { q: "How do I check the SEO of a web page?", a: "View the page source, copy all of it and paste it here. You'll get a list of on-page issues (title and description length in pixels, canonical, noindex, H1, heading order, alt text, Open Graph, viewport and lang) to fix." },
      { q: "How long should a title tag be?", a: "Short enough to fit in about 580 pixels, which is typically 50–60 characters, depending on the letters. Wide letters like W and M use more space, which is why this tool measures pixels rather than counting characters." },
      { q: "How long should a meta description be?", a: "About 920 pixels on desktop, roughly 150–160 characters. Google may still rewrite it, but a clear, complete description within that width is the most likely to be shown." },
      { q: "Can it check a page that isn't public yet?", a: "Yes. It analyses only the HTML you paste and fetches nothing, so it works on staging sites, local builds and logged-in pages." },
      { q: "Why does it say my page has no H1 when I can see one?", a: "The heading might be styled text rather than an <h1> tag, or added by JavaScript after the page loads. Copy the rendered HTML from DevTools to check the final page." },
      { q: "Is this a full SEO audit?", a: "It covers on-page HTML. For rankings, indexing, speed and links, combine it with Google Search Console, PageSpeed Insights and a site crawler." },
    ],
  },

  "webp-to-pdf": {
    title: "WEBP to PDF Converter (Combine Images)",
    description: "Convert WEBP images to PDF, one image per page, in the order you choose. Page size: same as the image, A4 or Letter, with margins. No quality loss. No upload.",
    intro: [
      "WEBP is the image format websites love: you get it when you save images from Chrome, download product photos, or grab screenshots from many apps. But forms, printers and email recipients often want a PDF.",
      "Drop one or more WEBP images, arrange their order, pick a page size and margin, and download a single PDF with one image per page. Images are stored inside the PDF as lossless PNG, so no further quality is lost, and nothing is uploaded.",
    ],
    steps: [
      "Drop your WEBP images.",
      "Drag them into the order you want.",
      "Choose Page size (Same as image, A4 or US Letter), Orientation (Match each image, Portrait or Landscape) and a margin in mm.",
      "Download the PDF.",
    ],
    sections: [
      {
        h: "Choosing the page settings",
        body: [
          {
            table: {
              columns: ["Setting", "Best for"],
              rows: [
                ["Same as image", "Screenshots, digital sharing: each page is exactly the image's size, with no white borders"],
                ["A4 or US Letter", "Printing and forms: each image is fitted onto a standard page"],
                ["Orientation: Match each image", "Mixed portrait and landscape images, each on a page facing the right way"],
                ["Margin 10–15 mm", "Printing, so printers don't clip the edges"],
              ],
            },
          },
          "Animated WEBP files are converted using their first frame.",
        ],
      },
      {
        h: "Other image to PDF tools",
        body: [
          "For mixed formats (JPG, PNG, HEIC and WEBP together) use Images to PDF. To join the result with other PDFs, use Merge PDF. To turn a PDF back into images, use PDF to JPG, or PDF to WEBP for small web images. If you only need a different image format, WebP to JPG and WebP to PNG convert directly.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert WEBP to PDF?", a: "Drop the WEBP files here, set the order and page size, and download the PDF. Each image gets its own page. Everything runs in your browser." },
      { q: "Can I combine multiple WEBP images into one PDF?", a: "Yes. Add as many as you like, drag them into order, and they're combined into a single PDF, one image per page." },
      { q: "Is there quality loss?", a: "No further loss: the images are embedded as lossless PNG inside the PDF, so they look exactly as they did as WEBP. The PDF can be larger than the WEBP files as a result." },
      { q: "How do I convert WEBP to PDF on a Mac?", a: "Open the WEBP in Preview, then File → Export as PDF (one image at a time). Or drop several here to get them all in one PDF." },
      { q: "Why is the PDF bigger than my WEBP files?", a: "WEBP uses very efficient compression, while the PDF stores the images losslessly. To shrink it, use a PDF compressor afterwards, or convert the images to JPG first." },
      { q: "Are my images uploaded?", a: "No. The PDF is built in your browser, so the images never leave your device." },
    ],
  },

  "interleave-pdf": {
    title: "Interleave PDFs: Fix Duplex Scans (Front + Back)",
    description: "Combine a PDF of front sides and a PDF of back sides into one correctly ordered document: A1, B1, A2, B2. Back pages scanned in reverse are fixed automatically.",
    intro: [
      "Your scanner only scans one side. So you scan all the fronts (pages 1, 3, 5…), flip the stack, and scan all the backs, which come out in reverse order (…6, 4, 2). Now you have two PDFs and need one document in the right order.",
      "Drop the two PDFs, fronts first, then backs. Pages are interleaved A1, B1, A2, B2… With “Second file is in reverse order” on (the default), the backs are reversed first, which is exactly what flipping the stack produces.",
    ],
    steps: [
      "Add the PDF of front sides first, then the PDF of back sides.",
      "Leave “Second file is in reverse order” on if you flipped the whole stack to scan the backs. Turn it off if the backs are already in order.",
      "Download interleaved.pdf and check that the first few pages alternate correctly.",
    ],
    sections: [
      {
        h: "How the order works",
        body: [
          { code: "Fronts PDF (A):  p1  p3  p5\nBacks PDF  (B):  p6  p4  p2     ← scanned after flipping the stack\nReverse B:       p2  p4  p6\nInterleave:      p1 p2 p3 p4 p5 p6   ✓" },
          "If the two files have different page counts (a blank back was skipped, say), the extra pages are added at the end. When single-sided sheets were skipped, the pairs shift, so check the result and fix stray pages with Reorder PDF Pages.",
        ],
      },
      {
        h: "Tips for scanning double-sided by hand",
        body: [
          {
            list: [
              "Scan every back, including blank ones, so each front has a partner. Remove blank pages afterwards.",
              "Flip the whole stack as one block (turn it over along the long edge) so the order reverses predictably.",
              "If some backs come out upside down, fix those pages with Rotate PDF.",
              "For two unrelated PDFs that just need joining end to end, use Merge PDF instead.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "How do I combine front and back scans into one PDF?", a: "Drop the fronts PDF first and the backs PDF second, and keep “Second file is in reverse order” on if you flipped the stack to scan the backs. You get one PDF in the order 1, 2, 3, 4…" },
      { q: "What does interleave mean for PDFs?", a: "Alternating pages from two documents: the first page of A, then the first page of B, then the second of A, and so on. It's also called collating or an alternate merge." },
      { q: "Why are my back pages in reverse order?", a: "When you flip a scanned stack over to scan the other side, the last sheet ends up on top, so the backs scan from last to first. The reverse option corrects exactly that." },
      { q: "What if the two PDFs have different numbers of pages?", a: "Pages are paired as far as possible and the remaining pages of the longer file are added at the end. Check the result and adjust with Reorder PDF Pages if needed." },
      { q: "Can I do this with PDFsam or Acrobat?", a: "Yes: PDFsam's Alternate Mix and Acrobat's Combine with page reordering do the same. This tool needs no install and runs in your browser." },
      { q: "Are my scans uploaded?", a: "No. The PDFs are combined in your browser, which matters for scanned contracts, IDs and records." },
    ],
  },

  "pdf-to-markdown": {
    title: "PDF to Markdown Converter (for Notes & AI)",
    description: "Convert a PDF's text to Markdown, with headings guessed from font sizes and bullet lists detected. Ready for Obsidian, GitHub, Notion or an AI prompt.",
    intro: [
      "Markdown is the friendliest format for working with text: notes apps (Obsidian, Notion, Logseq), docs sites, GitHub, and AI assistants like Claude and ChatGPT, which handle structured Markdown better than raw PDF text.",
      "Choose a PDF and get Markdown. Large text becomes # and ## headings, measured against the document's normal body size, and lines starting with bullet characters become - lists. Pages are separated with ---. Download the .md file or copy the text. The PDF stays in your browser.",
    ],
    steps: [
      "Choose the PDF.",
      "Read the Markdown and check the word and page counts.",
      "Copy it, or download the .md file.",
    ],
    sections: [
      {
        h: "How the conversion works",
        body: [
          {
            list: [
              "**Body size:** the most common font size in the document is treated as normal text.",
              "**# heading:** short paragraphs (under 120 characters) at 1.6× the body size or more.",
              "**## heading:** short paragraphs at 1.25× the body size or more.",
              "**Lists:** paragraphs starting with •, ●, ▪, ◦, - or – become - items.",
              "**Pages** are separated by a --- line.",
            ],
          },
          "Tables and multi-column layouts come out as plain paragraphs, because PDFs store positioned text, not table structure. Bold and italic aren't detected. Scanned PDFs (photos of pages) have no text layer, so you'll get a message instead of Markdown.",
        ],
      },
      {
        h: "Using the result",
        body: [
          {
            list: [
              "**AI assistants:** Markdown keeps headings, so the model sees the document's structure. Paste it into your prompt or attach the .md file.",
              "**Obsidian, Notion, Logseq:** drop the .md file into your vault or import it.",
              "**Clean-up:** promote or demote headings, remove repeated page headers and footers, and fix tables by hand. The Markdown Formatter tidies spacing.",
            ],
          },
          "For plain text without any Markdown, use PDF to Text. For a web page that keeps more of the layout, use PDF to HTML. To turn Markdown back into a document, use Markdown to Word or Markdown to PDF.",
        ],
      },
      {
        h: "Other converters",
        body: [
          { code: "# Microsoft MarkItDown (Python)\npip install 'markitdown[pdf]'\nmarkitdown file.pdf > file.md\n\n# Marker or Docling (heavier, better at tables and layout)\n# Pandoc can't read PDFs directly. Convert to text or DOCX first." },
          "Layout-aware tools like Marker and Docling use machine learning to rebuild tables and reading order. They're worth it for complex reports. For everyday documents, this browser tool is instant, and private.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert a PDF to Markdown?", a: "Choose the PDF here and download the .md file. Headings are detected from font sizes, bullets become lists, and pages are separated. Scanned PDFs need OCR first." },
      { q: "How do I convert a PDF to Markdown for Claude or ChatGPT?", a: "Convert it here, then paste the Markdown into the chat or attach the .md file. Headings and lists help the model follow the document's structure, and you can trim irrelevant pages before sending." },
      { q: "Does it keep tables?", a: "No. Tables become plain paragraphs, because PDFs don't store table structure. For table-heavy reports, try layout-aware tools like Marker or Docling, or fix the tables by hand." },
      { q: "Why is the output empty?", a: "The PDF is probably a scan, which is images of pages with no text layer. It needs OCR before any text can be extracted." },
      { q: "How do I convert PDF to Markdown in Python?", a: "Microsoft's MarkItDown (markitdown file.pdf) is the quickest. For better layout and tables, use Marker or Docling. pdfplumber gives you the raw text to build your own." },
      { q: "Is my PDF uploaded?", a: "No. Text is extracted in your browser with PDF.js, and nothing is sent anywhere." },
    ],
  },
};
