import type { Guide } from "./types";

/** Batch 50 (robots.txt example is real output). */
export const TOP_GUIDES_50: Record<string, Guide> = {
  "tar-create": {
    title: "Create TAR Archive Online: Bundle Files to .tar",
    description: "Bundle files into a .tar archive (POSIX ustar, uncompressed) in your browser, keeping modification times. For Linux, servers and Docker. No upload.",
    intro: [
      "Drop several files and get a single .tar archive: the classic Unix format that bundles files together without compressing them. It writes standard POSIX ustar archives (long paths use the prefix field) and keeps each file's modification time, so any tar tool on Linux, macOS or Windows can extract it.",
      "Files are packed in your browser and never uploaded.",
    ],
    steps: ["Drop the files.", "Create the archive.", "Download the .tar."],
    sections: [
      {
        h: "TAR, TAR.GZ or ZIP?",
        body: [
          {
            table: {
              columns: ["Format", "Compressed", "Best for"],
              rows: [
                [".tar", "No", "Bundling for Unix tools, Docker build contexts, already-compressed files"],
                [".tar.gz", "Yes (gzip)", "Source code releases, backups, sending to Linux servers"],
                [".zip", "Yes", "Sharing with Windows and Mac users"],
              ],
            },
          },
          "Want it compressed? Use Create .tar.gz. To open an existing archive, Extract TAR / TAR.GZ; for ZIP, Create ZIP.",
          { code: "Extract on Linux/macOS: tar -xf archive.tar\nWindows 10+: tar -xf archive.tar (built-in)" },
        ],
      },
    ],
    faq: [
      { q: "Does TAR compress files?", a: "No, it only bundles them. Use .tar.gz for compression." },
      { q: "Can Windows open TAR files?", a: "Yes, Windows 10 and 11 include tar on the command line, and 7-Zip opens them." },
      { q: "Are file dates kept?", a: "Yes, modification times are stored." },
      { q: "Can I add folders?", a: "Drop the files you want; folder structure from the drop is used where the browser provides it." },
      { q: "Are my files uploaded?", a: "No." },
    ],
  },

  "docx-to-text": {
    title: "Word to Text: Extract Plain Text From DOCX",
    description: "Extract the plain text from a Word .docx file, with paragraphs and list items as lines and a word count. For pasting, word counts, translation and AI tools.",
    intro: [
      "Drop a .docx file and get all its text as plain text: paragraphs and list items become separate lines, formatting is stripped, and a word count is included. It's handy for pasting into forms, emails, translation tools or AI assistants without Word's hidden formatting coming along.",
      "The document is read by Mammoth in your browser, so it's never uploaded.",
    ],
    steps: ["Drop the .docx file.", "Copy the text or download the .txt."],
    sections: [
      {
        h: "What's kept",
        body: [
          {
            table: {
              columns: ["Kept", "Dropped"],
              rows: [
                ["All body text, headings, list items, table text", "Fonts, bold, colours, styles"],
                ["Paragraph breaks", "Images, charts, text boxes and layout"],
                ["", "Headers, footers and comments"],
              ],
            },
          },
          "To keep structure, use Word to Markdown or Word to HTML; for a PDF, Word to PDF. Count words, characters and reading time with the Word Counter.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert Word to plain text?", a: "Drop the .docx here and copy or download the text." },
      { q: "Can it read .doc files?", a: "No, only .docx. Save older .doc files as .docx in Word first." },
      { q: "Does it include tables?", a: "Table text is included, cell by cell." },
      { q: "Is there a word count?", a: "Yes, shown with the result." },
      { q: "Is my document uploaded?", a: "No." },
    ],
  },

  "webp-to-avif": {
    title: "WebP to AVIF Converter: Even Smaller Images",
    description: "Convert WebP images to AVIF for even smaller files at similar quality. Batch convert with a quality slider, download as ZIP. Runs in your browser, no upload.",
    intro: [
      "Drop WebP images and convert them to AVIF, which is usually smaller again at similar visual quality, often 20–30% below WebP. Set the quality (60 suits most photos), convert many at once and download a ZIP.",
      "Browsers without a native AVIF encoder use a WebAssembly encoder, which is slower for big images. Nothing is uploaded, and EXIF data is removed in the process.",
    ],
    steps: ["Drop your WebP files.", "Set the quality.", "Convert and download."],
    sections: [
      {
        h: "Should you switch to AVIF?",
        body: [
          "AVIF is supported by all current major browsers and gives the smallest files, especially for photos. For the widest compatibility on a site, serve AVIF with a WebP or JPG fallback using <picture>. Encoding AVIF is slower than WebP, which matters only when converting, not for visitors.",
          "Also useful: JPG to AVIF, AVIF to JPG to go back, the WebP Compressor to stay in WebP, and the Image Converter for any format.",
        ],
      },
    ],
    faq: [
      { q: "Is AVIF smaller than WebP?", a: "Usually, at similar quality, often by 20–30% for photos." },
      { q: "Does AVIF support transparency?", a: "Yes." },
      { q: "Why is conversion slow?", a: "AVIF encoding is computationally heavy, especially with the WebAssembly encoder." },
      { q: "Can I convert many files?", a: "Yes, and download them as a ZIP." },
      { q: "Are my images uploaded?", a: "No." },
    ],
  },

  "image-joiner": {
    title: "Join Images: Stack Photos Vertically or Side by Side",
    description: "Combine two or more images into one: stacked vertically or side by side, with matched widths or heights, an optional gap and background. PNG, JPG or WebP.",
    intro: [
      "Drop two or more images and join them into one picture, stacked top to bottom or placed side by side. Tick Match widths/heights to scale them to the same width (vertical) or height (side by side) so the edges line up, add a gap in pixels, choose the background colour and save as PNG, JPG or WebP.",
      "It's the fastest way to stitch screenshots into one long image, put before/after photos next to each other, or combine receipts into a single file. Nothing is uploaded.",
    ],
    steps: ["Drop the images in the order you want.", "Choose vertical or side by side, matching, gap and background.", "Join and download."],
    sections: [
      {
        h: "Join, collage or sprite?",
        body: [
          {
            table: {
              columns: ["Need", "Tool"],
              rows: [
                ["One long strip or a row", "Join Images (this tool)"],
                ["A grid of photos", "Collage Maker"],
                ["Thumbnails with file names", "Contact Sheet Generator"],
                ["Split one image into tiles", "Split Image into Grid"],
                ["A PDF from several images", "Images to PDF"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "How do I combine two pictures into one?", a: "Drop both, choose side by side or vertical, and download the joined image." },
      { q: "Will images be resized?", a: "Only if Match widths/heights is on, so edges line up. Otherwise they keep their sizes." },
      { q: "Can I add space between images?", a: "Yes, set a gap in pixels and a background colour." },
      { q: "Which format should I save as?", a: "PNG for screenshots and text, JPG or WebP for photos." },
      { q: "Are my images uploaded?", a: "No." },
    ],
  },

  "gb-to-gib": {
    title: "GB to GiB Converter: Why Your Drive Looks Smaller",
    description: "Convert gigabytes (GB, 1000³ bytes) to gibibytes (GiB, 1024³ bytes): 1 GB = 0.931 GiB. Why a 1 TB drive shows 931 GB in Windows, with a chart.",
    intro: [
      "Enter gigabytes and get gibibytes. Storage makers use decimal gigabytes (1 GB = 1,000,000,000 bytes); Windows, and much software, counts in binary gibibytes (1 GiB = 1,073,741,824 bytes) but labels them \"GB\". So 1 GB = 0.931 GiB, and a \"1 TB\" drive shows as 931 GB.",
      "Nothing is missing: it's the same number of bytes counted two ways.",
    ],
    steps: ["Enter the size in GB.", "Read the size in GiB."],
    sections: [
      {
        h: "GB to GiB chart",
        body: [
          {
            table: {
              columns: ["Advertised (GB)", "Shown by Windows (GiB)"],
              rows: [["64 GB", "59.60"], ["128 GB", "119.21"], ["256 GB", "238.42"], ["500 GB", "465.66"], ["1 TB (1,000 GB)", "931.32"], ["2 TB", "1,862.65"]],
            },
          },
          "macOS (since 10.6) and many Linux tools display decimal GB, so the same drive shows its full advertised size there. Convert any data unit with the Data Storage Converter, or MB to GB for decimal sizes.",
        ],
      },
    ],
    faq: [
      { q: "What's the difference between GB and GiB?", a: "GB = 1,000³ bytes (decimal); GiB = 1,024³ bytes (binary), about 7.4% bigger." },
      { q: "Why does my 1 TB drive show 931 GB?", a: "Windows divides by 1,024³ but labels the result GB. 1 TB = 931 GiB." },
      { q: "How many GiB is 256 GB?", a: "238.42 GiB." },
      { q: "Which does RAM use?", a: "RAM is sized in binary units: \"16 GB\" of RAM is really 16 GiB." },
      { q: "Is TB vs TiB the same issue?", a: "Yes: 1 TB = 0.909 TiB." },
    ],
  },

  "robots-txt-generator": {
    title: "Robots.txt Generator: Rules, Sitemap, AI Bots",
    description: "Build a robots.txt: disallow paths, add your sitemap, and optionally opt out of AI crawlers like GPTBot, ClaudeBot and Google-Extended. Ready to upload.",
    intro: [
      "List the paths crawlers shouldn't visit (like /admin or /cart), add your sitemap URL, and get a valid robots.txt to upload to your site's root. One tick adds rules that opt out of AI crawlers: GPTBot, ClaudeBot, CCBot, Google-Extended, PerplexityBot, Bytespider, Applebot-Extended and meta-externalagent. Another blocks everything (for staging sites).",
    ],
    steps: ["Enter paths to disallow, one per line.", "Add your sitemap URL.", "Choose whether to block AI crawlers, then download robots.txt and upload it to your site's root."],
    sections: [
      {
        h: "Example output",
        body: [
          { code: "User-agent: *\nDisallow: /admin\nDisallow: /cart\n\nUser-agent: GPTBot\nDisallow: /\n\nUser-agent: ClaudeBot\nDisallow: /\n\n…\n\nSitemap: https://example.com/sitemap.xml" },
        ],
      },
      {
        h: "Think before blocking AI bots",
        body: [
          {
            list: [
              "Training crawlers (GPTBot, ClaudeBot, CCBot, Google-Extended, Applebot-Extended) gather content for model training. Blocking them doesn't affect Google Search.",
              "PerplexityBot and similar crawlers power AI search answers; blocking them can remove your site from those answers and the traffic they send.",
              "robots.txt is a request, not enforcement; well-behaved bots follow it.",
              "Don't use robots.txt to hide private pages: it's public. Use authentication or noindex.",
            ],
          },
          "Test the finished file against real URLs with the robots.txt Tester, and create your sitemap with the Sitemap XML Generator.",
        ],
      },
    ],
    faq: [
      { q: "Where does robots.txt go?", a: "At the root of your domain: https://example.com/robots.txt." },
      { q: "Does disallowing a page remove it from Google?", a: "No, it stops crawling; the URL can still be indexed from links. Use a noindex tag on a crawlable page to remove it." },
      { q: "How do I block ChatGPT from my site?", a: "Disallow GPTBot (training) and, if you also want out of ChatGPT search, OAI-SearchBot. Tick the AI option and add OAI-SearchBot by hand if needed." },
      { q: "Should a staging site block everything?", a: "Yes, use Block everything, and also protect it with a password." },
      { q: "Is anything uploaded?", a: "No, the file is generated in your browser." },
    ],
  },
};
