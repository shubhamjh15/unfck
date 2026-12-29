import type { Guide } from "./types";

/** Batch 36 (minifier and timestamp examples are real outputs). */
export const TOP_GUIDES_36: Record<string, Guide> = {
  "js-minifier": {
    title: "JavaScript Minifier: Compress JS With Terser",
    description: "Minify JavaScript with Terser: remove whitespace and comments, compress code and shorten variable names. Keep license comments. Shows the saving. Runs locally.",
    intro: [
      "Paste JavaScript (or open a .js or .mjs file) and get a minified version from Terser, the minifier behind most modern build tools. Whitespace and comments go, code is compressed, and local variable names are shortened, with the percentage saved shown. Keep /*! license */ comments if your licence requires it.",
      "Syntax errors are reported with their line and column instead of producing broken output. Your code is processed in your browser.",
    ],
    steps: ["Paste the JavaScript.", "Choose compress, shorten names and keep licence comments.", "Copy or download the minified code."],
    sections: [
      {
        h: "Example",
        body: [
          { code: "function add(first, second) {\n  // add two numbers\n  return first + second;\n}\nconsole.log(add(2, 3));\n\n→ function add(d,n){return d+n}console.log(add(2,3));" },
          "Top-level names like add are kept, because other scripts may call them; parameter and local names are shortened safely.",
        ],
      },
      {
        h: "Good to know",
        body: [
          {
            list: [
              "Minify for production, but keep the original for editing and version control.",
              "Servers also gzip or Brotli-compress files; minification and compression together give the smallest downloads.",
              "Use a source map in real build pipelines so errors point back to your original code.",
              "To read minified code, expand it with the JavaScript Formatter; check syntax first with the JavaScript Syntax Checker.",
            ],
          },
          "For other files: CSS Minifier, HTML Minifier and JSON Minifier.",
        ],
      },
    ],
    faq: [
      { q: "Is minified JavaScript safe to use?", a: "Yes. Terser only makes transformations that keep behaviour the same." },
      { q: "Does it support modern JavaScript?", a: "Yes, ES2015+ syntax including modules, classes, async/await and optional chaining." },
      { q: "Can it minify TypeScript or JSX?", a: "No. Compile TypeScript or JSX to JavaScript first." },
      { q: "Is minifying the same as obfuscating?", a: "No. Minified code is shorter but can be formatted back and read; it's not protection." },
      { q: "Is my code uploaded?", a: "No." },
    ],
  },

  "m4v-to-mp4": {
    title: "M4V to MP4 Converter: Play iTunes Videos Anywhere",
    description: "Convert M4V videos to standard MP4 (H.264 + AAC) that play on Windows, Android, TVs and editors. Quality and resolution options. Free, no upload, no watermark.",
    intro: [
      "Drop an .m4v file and get an .mp4 with H.264 video and AAC audio that plays on practically everything: Windows, Android, smart TVs, web players and video editors. Choose the quality and optionally lower the resolution to shrink the file.",
      "M4V is Apple's variant of MP4. Unprotected M4V files (from iPhone exports, HandBrake or screen recordings) convert fine; videos bought from the iTunes Store with FairPlay copy protection can't be converted. The conversion runs with FFmpeg in your browser and your video isn't uploaded.",
    ],
    steps: ["Drop your M4V files.", "Pick a quality and max resolution.", "Convert and download the MP4."],
    sections: [
      {
        h: "M4V vs MP4",
        body: [
          "The two formats are nearly identical containers; M4V adds Apple-specific features like optional DRM and chapter markers. Many unprotected M4V files will even play if you simply rename them to .mp4. Converting re-encodes to the most compatible settings, which is the reliable fix when renaming doesn't work.",
          "Other Apple formats: MOV to MP4. For any other conversion, the Video Converter; to shrink the result, the Video Compressor.",
        ],
      },
    ],
    faq: [
      { q: "Can I just rename .m4v to .mp4?", a: "Often yes for unprotected files. If the player still refuses, convert here." },
      { q: "Why won't my iTunes movie convert?", a: "Purchased iTunes videos are protected with FairPlay DRM, which this tool doesn't (and legally can't) remove." },
      { q: "Does it reduce quality?", a: "Re-encoding loses a little. Balanced or High quality looks the same as the original." },
      { q: "How long does it take?", a: "Roughly real time for HD on a typical laptop, since the in-browser engine is single-threaded." },
      { q: "Is my video uploaded?", a: "No." },
    ],
  },

  "date-to-timestamp": {
    updated: "2026-12-29",
    title: "Date to Unix Timestamp: Epoch Seconds and ms",
    description: "Convert a date and time in any time zone to a Unix timestamp in seconds and milliseconds, with daylight saving handled. Code examples for JS, Python and SQL.",
    intro: [
      "Enter a date and time and choose its time zone, and get the Unix timestamp (seconds since 1 January 1970 UTC) and the same in milliseconds. 11 December 2026 at 12:00 UTC is 1796990400. The wall-clock time is interpreted in the zone you pick, including daylight saving, so the result is the exact instant.",
      "To go the other way, from a timestamp to a readable date, use the Unix Timestamp Converter.",
    ],
    steps: [
      "Enter the local date and time, including seconds if they matter.",
      "Enter an IANA zone such as America/New_York or Asia/Kolkata. The initial zone is UTC.",
      "If that clock reading occurs twice, choose Earlier or Later to match the offset in the original record.",
      "Compare UTC and Offset used, then copy Unix seconds or Unix milliseconds.",
    ],
    sections: [
      {
        h: "Landmark timestamps",
        body: [
          {
            table: {
              columns: ["Moment (UTC)", "Unix seconds"],
              rows: [
                ["1970-01-01 00:00:00", "0"],
                ["2000-01-01 00:00:00", "946684800"],
                ["2026-12-11 12:00:00", "1796990400"],
                ["2038-01-19 03:14:07", "2147483647 (32-bit limit)"],
              ],
            },
          },
          "Systems that store time in a signed 32-bit integer overflow after 2038-01-19 03:14:07 UTC: the \"Year 2038 problem\".",
        ],
      },
      {
        h: "In code",
        body: [
          {
            table: {
              columns: ["Where", "Date to timestamp"],
              rows: [
                ["JavaScript", "Math.floor(Date.parse('2026-12-11T12:00:00Z') / 1000)"],
                ["Python", "int(datetime(2026,12,11,12,tzinfo=timezone.utc).timestamp())"],
                ["PostgreSQL", "EXTRACT(EPOCH FROM TIMESTAMPTZ '2026-12-11 12:00+00')"],
                ["MySQL", "UNIX_TIMESTAMP('2026-12-11 12:00:00')  (uses the session time zone)"],
                ["Bash", "date -d '2026-12-11 12:00 UTC' +%s"],
              ],
            },
          },
          "To convert a time between zones without timestamps, use the Time Zone Converter.",
        ],
      },
    ],
    faq: [
      { q: "What is a Unix timestamp?", a: "The number of seconds since 00:00:00 UTC on 1 January 1970, ignoring leap seconds. It's the same everywhere, regardless of time zone." },
      { q: "Should I use seconds or milliseconds?", a: "Use the unit specified by the receiving field. JavaScript new Date(number) expects milliseconds. For 1 January 2025 at midnight UTC that is 1735689600000. A field in seconds needs 1735689600." },
      { q: "Why is my local time missing?", a: "Some clock changes skip over a whole interval. New York advanced from 01:59 to 03:00 on 10 March 2024. There is no timestamp for 02:30 in that zone on that date. Check the event record before picking another time." },
      { q: "Why are there two timestamps for 1:30 am?", a: "When New York turned the clock back on 3 November 2024, 01:30 occurred at 05:30 UTC and again at 06:30 UTC. An offset of UTC−04:00 identifies the first. UTC−05:00 identifies the second." },
      { q: "Can it handle dates before 1970?", a: "Yes, they give negative timestamps." },
    ],
  },

  "docx-to-markdown": {
    title: "Word to Markdown Converter: DOCX to .md",
    description: "Convert Word .docx files to clean GitHub-flavoured Markdown: headings, lists, bold, links, tables as pipe tables, and images. Runs in your browser, no upload.",
    intro: [
      "Drop a .docx file and get GitHub-flavoured Markdown: headings become #, lists become - and 1., bold and italic become ** and _, links stay links, and tables become pipe tables. It's the fast way to move documents into a README, a docs site, a wiki, Obsidian, Notion or a static site generator.",
      "Word is read by Mammoth, which keeps structure rather than exact layout, then converted to Markdown, all in your browser.",
    ],
    steps: ["Drop your .docx file.", "Check the Markdown.", "Copy it or download the .md file."],
    sections: [
      {
        h: "Getting clean Markdown",
        body: [
          {
            list: [
              "Use Word's Heading 1/2/3 styles, not big bold text, so they become # headings.",
              "Use Word's list buttons rather than typed bullets.",
              "Simple tables convert best; merged cells can't be represented in Markdown.",
              "Text boxes, footnote layout and exact fonts aren't carried over.",
            ],
          },
          "Tidy the result with the Markdown Formatter. Going the other way, Markdown to Word makes a .docx. For HTML instead, Word to HTML.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert Word to Markdown?", a: "Drop the .docx here and copy or download the Markdown." },
      { q: "Are tables supported?", a: "Yes, as GitHub-style pipe tables." },
      { q: "What about images?", a: "Images in the document are included, embedded in the output; for repositories you may prefer to save them as separate files and link them." },
      { q: "Can I convert .doc files?", a: "Save them as .docx in Word first." },
      { q: "Is my document uploaded?", a: "No." },
    ],
  },

  "markdown-to-html": {
    title: "Markdown to HTML Converter: GitHub Flavoured",
    description: "Convert Markdown to HTML with GitHub-flavoured tables, task lists and code blocks, as a fragment or a complete styled page. Sanitised output and live preview.",
    intro: [
      "Paste Markdown (or open a .md file) and get HTML: either a fragment to drop into a CMS or template, or a complete, styled HTML page with a title and an optional serif font. It supports GitHub-flavoured Markdown: tables, task lists, strikethrough and fenced code blocks.",
      "The output is sanitised, so the generated HTML is safe to publish, and the preview shows exactly what you'll get.",
    ],
    steps: ["Paste Markdown or open a file.", "Choose a fragment or a complete page (with title and font).", "Copy the HTML or download the file."],
    sections: [
      {
        h: "Example",
        body: [
          { code: "# Title\n\nSome **bold** text and a [link](https://example.com).\n\n- one\n- two\n\n→\n<h1>Title</h1>\n<p>Some <strong>bold</strong> text and a <a href=\"https://example.com\">link</a>.</p>\n<ul>\n<li>one</li>\n<li>two</li>\n</ul>" },
        ],
      },
      {
        h: "Related",
        body: [
          "Make a document instead: Markdown to PDF or Markdown to Word. Go the other way with HTML to Markdown. Tidy the HTML output with the HTML Formatter.",
        ],
      },
    ],
    faq: [
      { q: "Which Markdown flavour is used?", a: "GitHub-flavoured Markdown via the marked library: tables, task lists, strikethrough and fenced code." },
      { q: "Can I get a complete web page?", a: "Yes, tick Complete HTML page with styles and set a title." },
      { q: "Is raw HTML inside my Markdown kept?", a: "Safe HTML is kept; scripts and dangerous attributes are removed by the sanitiser." },
      { q: "Does it add syntax highlighting to code?", a: "Code blocks are output as <pre><code> with the language class, ready for a highlighter on your site." },
      { q: "Is my text uploaded?", a: "No." },
    ],
  },

  "image-brightness": {
    title: "Brightness Adjuster: Brighten or Darken Images",
    description: "Brighten a dark photo or darken an overexposed one: set the amount from −100 to +100 and batch process JPG, PNG, WebP and HEIC. In your browser, no upload.",
    intro: [
      "Drop one or more images and brighten or darken them by an amount from −100 to +100 (+20 by default). Positive values lighten, negative values darken. Every image you drop gets the same adjustment, so a whole set from one shoot can be fixed at once.",
      "Save in the original format or another. Images are processed on your device and never uploaded.",
    ],
    steps: ["Drop your images.", "Set the amount (positive brightens, negative darkens).", "Apply and download."],
    sections: [
      {
        h: "Brightness, exposure or levels?",
        body: [
          "This tool adds the same amount to every pixel, which lifts or lowers the whole image evenly. Pushed too far, highlights clip to white and the image can look flat. For more natural results with control over shadows and highlights, use the Photo Editor's exposure, highlights and shadows sliders.",
          {
            table: {
              columns: ["Problem", "Try"],
              rows: [
                ["Slightly dark photo", "+15 to +30 here"],
                ["Flat, washed-out photo", "Contrast Adjuster"],
                ["Dull colours", "Saturation Adjuster"],
                ["Colour cast", "Hue Shifter or the Photo Editor's temperature"],
                ["Dark faces, bright sky", "Photo Editor: shadows up, highlights down"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "How do I brighten a dark photo?", a: "Drop it here and set a positive amount like +25." },
      { q: "Can I darken an image?", a: "Yes, use a negative amount." },
      { q: "Can I edit many photos at once?", a: "Yes, all dropped images get the same adjustment." },
      { q: "Does it lose quality?", a: "Very bright or dark settings clip detail. PNG output avoids extra compression." },
      { q: "Are my images uploaded?", a: "No." },
    ],
  },
};
