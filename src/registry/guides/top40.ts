import type { Guide } from "./types";

/** Batch 40 (robots.txt example is real output). */
export const TOP_GUIDES_40: Record<string, Guide> = {
  "html-minifier": {
    title: "HTML Minifier: Compress HTML Online",
    description: "Minify HTML by removing comments and collapsing whitespace, while leaving pre, textarea, script and style contents intact. Paste, copy, done. Runs locally.",
    intro: [
      "Paste HTML and get a compact version: comments are removed (conditional comments kept), runs of whitespace collapse to a single space, and spaces between tags are dropped. Content inside <pre> and <textarea> is left exactly as it is, and <script> and <style> blocks are only trimmed, so layout-sensitive text and code aren't broken.",
      "Use it for email templates, embedded widgets, static pages and HTML stored in databases or JSON. Nothing is uploaded.",
    ],
    steps: ["Paste the HTML or open a file.", "Copy or download the minified HTML."],
    sections: [
      {
        h: "What it does and doesn't touch",
        body: [
          {
            table: {
              columns: ["Changed", "Left alone"],
              rows: [
                ["<!-- comments -->", "<!--[if …]> conditional comments"],
                ["Indentation and line breaks", "Text inside <pre> and <textarea>"],
                ["Spaces between tags", "Inline script and style code (only trimmed)"],
                ["Space before >", "Attribute values"],
              ],
            },
          },
          "Removing all space between tags can occasionally join inline elements (two links side by side may lose the gap between them); check the result in a browser. For CSS and JavaScript inside the page, run them through the CSS Minifier and JavaScript Minifier first. To make HTML readable again, use the HTML Formatter.",
        ],
      },
    ],
    faq: [
      { q: "Does minifying HTML improve speed?", a: "Slightly: smaller files download faster, though gzip or Brotli compression on the server gives most of the saving." },
      { q: "Will it break my page?", a: "It protects pre, textarea, script and style contents. Rarely, removed spaces between inline elements change spacing; check the result." },
      { q: "Does it minify inline CSS and JS?", a: "It trims them but doesn't compress their code. Use the dedicated minifiers for that." },
      { q: "Can I reverse it?", a: "Use the HTML Formatter to re-indent; removed comments can't be restored." },
      { q: "Is my HTML uploaded?", a: "No." },
    ],
  },

  "pdf-organizer": {
    title: "PDF Organizer: Rearrange, Rotate, Delete Pages",
    description: "Organize PDF pages visually: drag to reorder, rotate, delete, duplicate, insert blanks, merge files, split and extract. Thumbnails of every page, no upload.",
    intro: [
      "Drop one or more PDFs (and images, which become pages) and every page appears as a thumbnail. Drag pages to reorder them; select several with Shift or Ctrl to move, rotate, duplicate or delete them together; insert blank pages; reverse the order; then save one clean PDF.",
      "You can also extract the selected pages, split the document into a ZIP of PDFs every N pages, or export pages as JPG or PNG images. Text, links and quality are preserved because pages are copied, not re-rendered, and everything happens in your browser.",
    ],
    steps: [
      "Drop PDFs or images, or open them with Ctrl + O. Add more files at any time.",
      "Drag thumbnails to reorder; select pages to rotate, duplicate or delete them.",
      "Save as one PDF, or extract, split or export images.",
    ],
    sections: [
      {
        h: "Everything in one place",
        body: [
          {
            table: {
              columns: ["Task", "How"],
              rows: [
                ["Merge PDFs", "Drop several files; reorder; save"],
                ["Reorder pages", "Drag thumbnails"],
                ["Rotate sideways scans", "Select pages → rotate"],
                ["Remove pages", "Select → delete"],
                ["Add a blank page (e.g. for duplex printing)", "Insert blank"],
                ["Pull out some pages", "Select → extract"],
                ["Split into chunks", "Split every N pages → ZIP"],
                ["Pages as images", "Export JPG or PNG"],
              ],
            },
          },
          "Single jobs have dedicated tools too: Merge PDF, Split PDF, Rotate PDF, Delete PDF Pages and Reorder PDF Pages. To edit page content (add text, sign, redact), use the PDF Editor.",
        ],
      },
      {
        h: "Limits",
        body: [
          "Password-protected PDFs must be unlocked first with Unlock PDF. Form fields and bookmarks from the source files aren't carried over when pages are rearranged. If the saved file is large, run it through Compress PDF.",
        ],
      },
    ],
    faq: [
      { q: "How do I rearrange pages in a PDF for free?", a: "Drop the PDF here and drag the page thumbnails into the order you want, then save." },
      { q: "Can I combine pages from several PDFs?", a: "Yes. Drop all the files; their pages appear together and can be mixed in any order." },
      { q: "Does it reduce quality?", a: "No, pages are copied as they are." },
      { q: "Is it an alternative to iLovePDF's Organize PDF?", a: "Yes, with the same core features, and your files stay on your device." },
      { q: "Is my PDF uploaded?", a: "No." },
    ],
  },

  "3gp-to-mp4": {
    title: "3GP to MP4 Converter: Play Old Phone Videos",
    description: "Convert 3GP videos from old phones to MP4 (H.264 + AAC) that play anywhere. Choose quality and resolution. Free, in your browser, no upload, no watermark.",
    intro: [
      "Drop .3gp videos (the format older mobile phones recorded in) and get MP4 files with H.264 video and AAC audio that play on any modern phone, computer, TV or editor. Choose the quality and an optional maximum resolution.",
      "The conversion runs with FFmpeg compiled to WebAssembly in your browser; the engine downloads once (about 31 MB) and is cached. Your videos, often precious old family clips, are never uploaded.",
    ],
    steps: ["Drop your 3GP files.", "Pick a quality (High suits small old videos).", "Convert and download the MP4s."],
    sections: [
      {
        h: "Getting the best from old videos",
        body: [
          {
            list: [
              "Old 3GP clips are often 176×144 or 320×240; converting won't add detail, but makes them playable everywhere.",
              "Choose High quality and Keep original resolution, since the files are small anyway.",
              "Audio in 3GP is often AMR, which many players can't decode; converting to AAC fixes silent playback.",
              "Back up the converted MP4s along with the originals.",
            ],
          },
          "Other formats: the Video Converter. To make a clip smaller for sharing, the Video Compressor; to turn a moment into a GIF, Video to GIF.",
        ],
      },
    ],
    faq: [
      { q: "Why won't my 3GP video play?", a: "Modern players often lack the old codecs (especially AMR audio). Converting to MP4 fixes it." },
      { q: "Will the quality improve?", a: "No, but it won't get worse at High quality, and it'll play everywhere." },
      { q: "Can I convert many 3GP files at once?", a: "Yes, drop them together." },
      { q: "Does it work on a phone?", a: "Yes, in a modern mobile browser; very long videos are slower." },
      { q: "Are my videos uploaded?", a: "No." },
    ],
  },

  "robots-txt-validator": {
    title: "robots.txt Tester: Check Googlebot and GPTBot",
    description: "Test robots.txt rules: see whether Googlebot, Bingbot, GPTBot and other bots can crawl each URL and which rule decides. Flags syntax errors. Nothing is fetched.",
    intro: [
      "Paste your robots.txt and a list of URLs or paths, and see for each one whether Googlebot, Bingbot, GPTBot and other crawlers are allowed or blocked, with the exact rule (and line) that decides. Syntax problems, unsupported directives and relative sitemap URLs are flagged too.",
      "Rules are evaluated the way Google does it: the most specific User-agent group applies, the longest matching rule wins, Allow beats Disallow on a tie, and * and $ wildcards work. It only analyses what you paste; nothing is fetched or sent.",
    ],
    steps: ["Paste the robots.txt contents.", "Paste the URLs or paths to test, one per line.", "Read Allowed or Blocked for each crawler, with the deciding rule."],
    sections: [
      {
        h: "Example",
        body: [
          { code: "User-agent: *\nDisallow: /admin/\nAllow: /admin/public\n\nUser-agent: GPTBot\nDisallow: /" },
          {
            table: {
              columns: ["Path", "Googlebot", "GPTBot", "Deciding rule"],
              rows: [
                ["/admin/settings", "Blocked", "Blocked", "Disallow: /admin/ (line 2); GPTBot: Disallow: / (line 6)"],
                ["/admin/public/page", "Allowed", "Blocked", "Allow: /admin/public (line 3) beats the shorter Disallow"],
                ["/blog/post", "Allowed", "Blocked", "No matching rule for Googlebot"],
              ],
            },
          },
          "Because GPTBot has its own group, it ignores the * rules completely: a crawler follows only the most specific group that names it.",
        ],
      },
      {
        h: "robots.txt and AI search",
        body: [
          {
            list: [
              "GPTBot (OpenAI training), ClaudeBot, Google-Extended (Gemini training) and others can be allowed or blocked separately.",
              "Search and answer crawlers such as OAI-SearchBot and PerplexityBot are separate from training crawlers; blocking them can keep you out of AI answers.",
              "robots.txt controls crawling, not indexing: a blocked URL can still appear in results if linked. Use noindex for that, on a page that's crawlable.",
            ],
          },
          "Write a new file with the Robots.txt Generator and check your sitemap with the Sitemap Validator.",
        ],
      },
    ],
    faq: [
      { q: "How do I test robots.txt?", a: "Paste it and the URLs here, and see which crawlers can fetch each one and why." },
      { q: "Does Allow override Disallow?", a: "The longest matching rule wins; on a tie in length, Allow wins." },
      { q: "Is robots.txt case-sensitive?", a: "Paths are case-sensitive (/Admin and /admin differ); directive names aren't." },
      { q: "Does it fetch my live robots.txt?", a: "No, paste its contents (open yoursite.com/robots.txt)." },
      { q: "Should I block AI crawlers?", a: "It's a trade-off: blocking training crawlers protects content; blocking AI search crawlers can remove you from AI answers and their referral traffic." },
    ],
  },

  "repair-pdf": {
    title: "Repair PDF: Fix a Damaged or Corrupted PDF",
    description: "Repair a damaged PDF that won't open: rebuilds the broken structure (cross-reference table, offsets) and saves a clean copy. Free, private, no upload.",
    intro: [
      "Drop a PDF that won't open, shows errors or opens blank in some viewers, and the tool rebuilds its structure: it reads every object it can, ignores broken ones, and writes a fresh, valid file with all recoverable pages. You see how many pages were recovered.",
      "It fixes structural damage such as a broken cross-reference table or wrong offsets, common after interrupted downloads or bad edits. Pages whose content is truly missing or cut off can't be restored. Your file stays on your device.",
    ],
    steps: ["Drop the damaged PDF.", "Wait while the structure is rebuilt.", "Download the repaired copy and open it."],
    sections: [
      {
        h: "If repair doesn't work",
        body: [
          {
            list: [
              "Download the file again: an incomplete download is the most common cause, and no tool can recover the missing part.",
              "Open it in a different viewer (a browser, Adobe Reader, macOS Preview); they tolerate different problems.",
              "If it opens anywhere, print it to a new PDF or save a copy from that viewer.",
              "Encrypted files: if you know the password, remove it with Unlock PDF first.",
            ],
          },
          "Once repaired, shrink it with Compress PDF or combine it with others in Merge PDF.",
        ],
      },
    ],
    faq: [
      { q: "Why won't my PDF open?", a: "Usually an incomplete download or transfer, a crash during saving, or a damaged storage device." },
      { q: "Can every PDF be repaired?", a: "No. Structural damage can often be fixed; missing or truncated page content can't be recovered." },
      { q: "Will repairing change my document?", a: "It keeps all recoverable pages as they were; damaged objects that can't be read are dropped." },
      { q: "Does it remove passwords?", a: "No. Use Unlock PDF if you know the password." },
      { q: "Is my file uploaded?", a: "No." },
    ],
  },

  "bmp-to-png": {
    title: "BMP to PNG Converter: Smaller Lossless Images",
    description: "Convert BMP bitmap images to PNG: lossless, much smaller and supported everywhere. Batch convert and download a ZIP. Free, in your browser, no upload.",
    intro: [
      "Drop one or more .bmp files and get PNG images: the same pixels, lossless, usually far smaller because PNG compresses and BMP generally doesn't. PNG opens on every device, website and editor, while BMP is mostly a Windows legacy format.",
      "Convert many files at once and download them together as a ZIP. Nothing is uploaded.",
    ],
    steps: ["Drop your BMP files.", "Convert.", "Download each PNG or all of them as a ZIP."],
    sections: [
      {
        h: "BMP vs PNG",
        body: [
          {
            table: {
              columns: ["", "BMP", "PNG"],
              rows: [
                ["Compression", "Usually none", "Lossless"],
                ["Typical size (1920×1080 screenshot)", "about 6 MB", "often 0.3–2 MB"],
                ["Transparency", "Rarely supported", "Yes"],
                ["Web support", "Poor", "Universal"],
              ],
            },
          },
          "For photos where a smaller file matters more than perfect pixels, convert to JPG or WebP with the Image Converter instead. To shrink PNGs further, the PNG Compressor.",
        ],
      },
    ],
    faq: [
      { q: "Does converting BMP to PNG lose quality?", a: "No, PNG is lossless." },
      { q: "Why is the PNG so much smaller?", a: "BMP usually stores every pixel uncompressed; PNG compresses without losing anything." },
      { q: "Can I convert many files?", a: "Yes, and download them as a ZIP." },
      { q: "Can I convert PNG back to BMP?", a: "Yes, with PNG to BMP." },
      { q: "Are my images uploaded?", a: "No." },
    ],
  },
};
