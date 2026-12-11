import type { Guide } from "./types";

/** Batch 46 (examples are real outputs). */
export const TOP_GUIDES_46: Record<string, Guide> = {
  "user-agent-parser": {
    title: "User Agent Parser: What Is My User Agent?",
    description: "Parse any user-agent string into browser, version, engine, operating system, device and CPU, or see your own browser's user agent. Runs locally, nothing sent.",
    intro: [
      "Paste a user-agent string from a log, analytics or a bug report and see what it says: the browser and version, rendering engine, operating system, device (vendor, model, type) and CPU architecture. Leave the box empty to see and parse your own browser's user agent.",
      "An iPhone UA such as \"Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) … Version/18.1 Mobile/15E148 Safari/604.1\" reads as Mobile Safari 18.1, WebKit, iOS 18.1, Apple iPhone (mobile). Parsing uses ua-parser-js in your browser.",
    ],
    steps: ["Paste a user-agent string, or leave the box empty for your own.", "Read the browser, engine, OS, device and CPU."],
    sections: [
      {
        h: "Why user agents look so strange",
        body: [
          "Almost every browser starts with \"Mozilla/5.0\" and mentions other browsers (\"like Gecko\", \"Safari\") for historical compatibility, so sites that sniffed for specific browsers kept working. Chrome on Windows, for example, also claims AppleWebKit and Safari.",
          "Modern browsers are reducing the detail in user agents (Chrome freezes the OS version, for example) in favour of User-Agent Client Hints, so exact versions may be approximate.",
        ],
      },
      {
        h: "Uses",
        body: [
          {
            list: [
              "Reading server logs and analytics to see which browsers visit.",
              "Reproducing a user's bug with the same browser and OS.",
              "Spotting bots and crawlers (Googlebot, GPTBot) in access logs; check their rules with the robots.txt Tester.",
              "Checking your own setup for support teams, along with Screen Resolution & Display Info.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "What is my user agent?", a: "Open this tool with the box empty: your browser's user-agent string is shown and parsed." },
      { q: "Can a user agent be faked?", a: "Yes, easily. Don't rely on it for security." },
      { q: "Why does Chrome say Safari in its user agent?", a: "For compatibility with old sites that only checked for WebKit/Safari." },
      { q: "Can it detect bots?", a: "Known bots that identify themselves are recognised by name; disguised bots can't be detected from the UA alone." },
      { q: "Is my user agent sent anywhere?", a: "No, it's parsed in your browser." },
    ],
  },

  "flv-to-mp4": {
    title: "FLV to MP4 Converter: Convert Old Flash Video",
    description: "Convert FLV (Flash Video) files to MP4 with H.264 and AAC so they play on modern phones, computers and editors. Quality options, no upload, no watermark.",
    intro: [
      "Drop .flv files (Flash Video, common on old websites, screen recorders and archives from the 2000s) and get MP4 files with H.264 video and AAC audio that play everywhere. Flash Player is long discontinued, and most modern players and editors can't open FLV.",
      "Choose a quality and an optional maximum resolution. The conversion runs with FFmpeg in your browser; your videos aren't uploaded.",
    ],
    steps: ["Drop your FLV files.", "Pick a quality and resolution.", "Convert and download the MP4s."],
    sections: [
      {
        h: "Tips",
        body: [
          {
            list: [
              "Old FLVs are often low resolution; keep the original resolution and choose High quality.",
              "Convert archives now: support for FLV keeps shrinking.",
              "For audio only, Video to MP3 extracts the soundtrack from FLV too.",
            ],
          },
          "For other formats use the Video Converter; to shrink the MP4, the Video Compressor; to make a GIF, Video to GIF.",
        ],
      },
    ],
    faq: [
      { q: "How do I play an FLV file?", a: "Convert it to MP4 here, or use VLC, which still plays FLV." },
      { q: "Does it lose quality?", a: "Re-encoding loses a little; at High or Balanced quality it isn't noticeable." },
      { q: "Can I convert several FLVs at once?", a: "Yes." },
      { q: "Why is conversion slow?", a: "The in-browser engine is single-threaded: roughly real time for HD." },
      { q: "Are my videos uploaded?", a: "No." },
    ],
  },

  "hex-to-hsl": {
    title: "HEX to HSL Converter: Hue, Saturation, Lightness",
    description: "Convert HEX colours to HSL in modern CSS syntax: #0b6e4f is hsl(161.2 81.8% 23.7%). Accepts any CSS colour. Why HSL is handy for themes and shades.",
    intro: [
      "Paste a hex colour and get it as HSL, in modern CSS syntax: #7cffc4 is hsl(153 100% 74.3%), #ff0000 is hsl(0 100% 50%), and #808080 is hsl(0 0% 50.2%). Any other CSS colour format works as input.",
      "HSL describes colour the way people think about it: hue (the colour itself, 0–360°), saturation (how vivid) and lightness (how light or dark).",
    ],
    steps: ["Paste the hex code (or any CSS colour).", "Copy the HSL value."],
    sections: [
      {
        h: "Why designers use HSL",
        body: [
          {
            list: [
              "Make lighter or darker shades by changing only the lightness.",
              "Make muted versions by lowering saturation.",
              "Build CSS variables like --brand-h: 161 and derive a whole palette from one hue.",
            ],
          },
          "HSL lightness isn't perceptual: yellow at 50% looks far brighter than blue at 50%. For even-looking palettes, OKLCH (available in the Color Converter and used by the Color Palette Generator) is better.",
        ],
      },
      {
        h: "Related",
        body: [
          "HEX to RGB and RGB to HEX for other formats, HSL to HEX to go back, and the Color Contrast Checker to test text on your colours.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert hex to HSL?", a: "Paste the hex here and copy the hsl() value." },
      { q: "Why are there no commas?", a: "Modern CSS uses space-separated syntax: hsl(153 100% 74.3%). Browsers also accept the older comma form." },
      { q: "What does hue 0 mean?", a: "Red. 120 is green and 240 is blue around the colour wheel." },
      { q: "Is HSL the same as HSV/HSB?", a: "No. They share hue but define the other two values differently; Photoshop's colour picker uses HSB." },
      { q: "Can I use HSL in CSS?", a: "Yes, in every browser." },
    ],
  },

  "box-shadow-generator": {
    title: "CSS Box Shadow Generator: Smooth Layered Shadows",
    description: "Generate smooth, realistic CSS box-shadows from offset, blur, spread, colour and opacity, layered for softness. Inset option. Copy ready-to-use CSS.",
    intro: [
      "Set the offset, blur, spread, colour, opacity and how many layers to stack, and copy the box-shadow CSS. Instead of one flat shadow, it stacks several with doubling offsets and blur and spreads the opacity across them, the technique behind the soft, natural shadows in modern interfaces.",
      "Three layers with an 8 px offset and 24 px blur give: box-shadow: 0px 2px 6px -1px rgba(0,0,0,0.144), 0px 4px 12px -2px rgba(0,0,0,0.144), 0px 8px 24px -4px rgba(0,0,0,0.144).",
    ],
    steps: ["Set offset, blur, spread, colour and opacity.", "Choose the number of layers (and inset if needed).", "Copy the CSS."],
    sections: [
      {
        h: "Shadow recipes",
        body: [
          {
            table: {
              columns: ["Use", "Y offset", "Blur", "Opacity", "Layers"],
              rows: [
                ["Subtle card", "2–4 px", "8–12 px", "10–15%", "2"],
                ["Raised card / dropdown", "8 px", "24 px", "20–25%", "3"],
                ["Modal / dialog", "16–24 px", "48–64 px", "25–35%", "4"],
                ["Pressed / inset field", "2 px", "6 px", "15%", "1 + Inset"],
              ],
            },
          },
          "Tint the shadow with a dark version of the background colour instead of pure black for a more natural look on coloured surfaces.",
        ],
      },
      {
        h: "Related",
        body: [
          "Frosted-glass panels: the Glassmorphism Generator. Backgrounds: the CSS Gradient Generator. Pick tints with the Color Mixer.",
        ],
      },
    ],
    faq: [
      { q: "How do I add a shadow in CSS?", a: "box-shadow: x-offset y-offset blur spread colour. Generate a layered one here and paste it." },
      { q: "Why layered shadows?", a: "Real shadows are soft and fade gradually; stacking several gives that falloff, while one shadow looks flat." },
      { q: "What does spread do?", a: "Grows (positive) or shrinks (negative) the shadow; a small negative spread keeps it tucked under the element." },
      { q: "Do layered shadows hurt performance?", a: "Not noticeably for a few elements; avoid animating them on large lists." },
      { q: "What's the difference from drop-shadow()?", a: "box-shadow follows the box; filter: drop-shadow() follows the shape of transparent images." },
    ],
  },

  "hex-viewer": {
    title: "Hex Viewer Online: Hexdump Any File",
    description: "View any file as a hexdump: offset, hex bytes and ASCII columns from any position, 8–32 bytes per row. Huge files are fine: only your slice is read.",
    intro: [
      "Drop any file (an image, executable, document, database or unknown blob) and see its bytes as a classic hexdump: offset, hex bytes and the printable ASCII characters. Start at any byte offset and show up to 65,536 bytes, with your choice of bytes per row.",
      "Only the requested slice of the file is read, so multi-gigabyte files open instantly, and nothing is uploaded.",
    ],
    steps: ["Drop the file.", "Set the start offset and number of bytes.", "Read or copy the hexdump."],
    sections: [
      {
        h: "What to look for",
        body: [
          {
            table: {
              columns: ["First bytes (hex)", "ASCII", "File type"],
              rows: [
                ["89 50 4E 47", ".PNG", "PNG image"],
                ["FF D8 FF", "", "JPEG image"],
                ["25 50 44 46", "%PDF", "PDF"],
                ["50 4B 03 04", "PK..", "ZIP (also DOCX, XLSX, APK)"],
                ["4D 5A", "MZ", "Windows executable"],
                ["7F 45 4C 46", ".ELF", "Linux executable"],
              ],
            },
          },
          "These \"magic numbers\" identify a file's real type regardless of its extension; the File Type Identifier checks them for you. To compare two files byte by byte, use Binary File Compare; for text as hex, Text to Hex.",
        ],
      },
    ],
    faq: [
      { q: "How do I view a file in hex?", a: "Drop it here; the hexdump shows offsets, bytes and ASCII." },
      { q: "Can it open very large files?", a: "Yes, it reads only the part you ask for." },
      { q: "Can I edit bytes?", a: "No, it's a viewer." },
      { q: "Why are some characters dots?", a: "Bytes that aren't printable ASCII are shown as dots in the text column." },
      { q: "Is my file uploaded?", a: "No." },
    ],
  },

  "keyword-density-calculator": {
    title: "Keyword Density Checker: Word and Phrase Frequency",
    description: "Check keyword density in your content: the top 50 words or 2–3 word phrases with counts and percentages, stop words filtered, plus a target keyword check.",
    intro: [
      "Paste an article, page or product description and see its 50 most used words, or two- and three-word phrases, with how often each appears and its share of the text. Common stop words (the, and, of…) can be ignored, and you can enter a target keyword to see its exact density.",
      "It analyses only what you paste; nothing is fetched or sent.",
    ],
    steps: ["Paste your copy.", "Choose single words or 2–3 word phrases, and whether to ignore stop words.", "Optionally enter a target keyword, and review the table."],
    sections: [
      {
        h: "What density to aim for",
        body: [
          "There's no magic percentage; search engines look for topic coverage and natural writing, not a number. As a sanity check, a main keyword appearing around 0.5–2% of the time reads naturally; much higher usually reads as keyword stuffing and can hurt.",
          {
            list: [
              "Use the main term in the title, the first paragraph and a heading.",
              "Cover related terms and questions people ask, not just the one keyword.",
              "Check the phrase view: repeated 2–3 word phrases show what the page is really about.",
            ],
          },
        ],
      },
      {
        h: "Related",
        body: [
          "Count words and reading time with the Word Counter, check titles, headings and meta tags with the On-Page SEO Checker, and see the frequency of every word with the Word Frequency Counter.",
        ],
      },
    ],
    faq: [
      { q: "How is keyword density calculated?", a: "Occurrences of the keyword ÷ total words × 100." },
      { q: "What is a good keyword density?", a: "Roughly 0.5–2% for a main term reads naturally. Focus on helpful, complete content rather than a target number." },
      { q: "Does keyword density still matter for SEO?", a: "Much less than it used to. Relevance, coverage and quality matter far more; density is mainly a check against overuse." },
      { q: "What are stop words?", a: "Very common words (the, and, of, to) that carry little meaning; filtering them shows the real topics." },
      { q: "Can it check a live URL?", a: "No, paste the page's text." },
    ],
  },
};
