import type { Guide } from "./types";

/** Batch 30 (colour-name examples are real outputs). */
export const TOP_GUIDES_30: Record<string, Guide> = {
  "refresh-rate-test": {
    title: "Refresh Rate Test: What Hz Is My Monitor?",
    description: "Check your monitor's real refresh rate (60, 120, 144, 165, 240 Hz) in the browser, with a frame-time graph for stutter and a motion test for smoothness.",
    intro: [
      "Keep this tab focused for a few seconds and see the refresh rate your display is actually running at, snapped to the nearest standard rate (60, 75, 120, 144, 165, 240 Hz…). A frame-time graph shows stutter: red bars are slow or dropped frames. A motion strip compares a smoothly moving block with a stepped one so you can judge blur and judder by eye.",
      "It measures how often your browser draws frames, which follows the display's refresh rate. That makes it a quick check that your new 144 Hz monitor isn't stuck at 60.",
    ],
    steps: ["Open the test and keep the tab focused.", "Read the measured rate; check the graph for red bars.", "Follow the moving block to judge motion clarity."],
    sections: [
      {
        h: "Stuck at 60 Hz? Check these",
        body: [
          {
            list: [
              "Windows: Settings → System → Display → Advanced display → Choose a refresh rate.",
              "Mac: System Settings → Displays → Refresh rate (ProMotion displays show 120 Hz as \"ProMotion\").",
              "Cable: HDMI 1.4 and older DisplayPort or adapters can cap high resolutions at 60 Hz. Use DisplayPort or HDMI 2.0/2.1.",
              "Laptops on battery and phones in low-power mode often drop to 60 Hz.",
              "Variable refresh (G-Sync / FreeSync) can make the browser rate lower when nothing is moving.",
            ],
            ordered: true,
          },
        ],
      },
      {
        h: "What the numbers mean",
        body: [
          {
            table: {
              columns: ["Rate", "Frame time", "Feels like"],
              rows: [
                ["60 Hz", "16.7 ms", "Standard office and TV"],
                ["120 Hz", "8.3 ms", "Clearly smoother scrolling and motion"],
                ["144 Hz", "6.9 ms", "Common gaming monitor"],
                ["240 Hz", "4.2 ms", "Competitive gaming"],
              ],
            },
          },
          "While you're testing your screen, run the Dead Pixel Test and check the resolution and scaling with Screen Resolution & Display Info. Faster refresh also helps your Reaction Time Test score.",
        ],
      },
    ],
    faq: [
      { q: "How do I check my monitor's refresh rate?", a: "Open this test for a few seconds, or check your display settings. This page shows what the browser is actually getting." },
      { q: "Why does it say 60 Hz on my 144 Hz monitor?", a: "The display is set to 60 Hz, the cable can't carry more, or power saving is on. See the checklist above." },
      { q: "Is the result accurate?", a: "It's accurate to the standard rate in most cases. Background tabs, heavy load and variable refresh can lower the measurement." },
      { q: "Does it work on phones?", a: "Yes. Phones with 90 or 120 Hz screens show their current rate, which may drop in battery saver." },
      { q: "What causes red bars in the graph?", a: "Frames that took longer than expected: background work, a busy GPU, or a tab that lost focus." },
    ],
  },

  "wmv-to-mp4": {
    title: "WMV to MP4 Converter: Free, No Upload",
    description: "Convert WMV videos to MP4 (H.264 + AAC) that play on any phone, Mac, TV or editor. Choose quality and resolution. Runs in your browser, no watermark.",
    intro: [
      "Drop a .wmv file and get an MP4 with H.264 video and AAC audio, the combination that plays on practically every phone, Mac, smart TV, website and video editor. Windows Media Video files often won't open on Macs, iPhones or in editors like iMovie and Premiere, which is what this fixes.",
      "Choose a quality level and optionally lower the resolution to shrink the file. The conversion runs with FFmpeg compiled to WebAssembly in your browser; the engine (about 31 MB) downloads once and is cached, and your video is never uploaded.",
    ],
    steps: ["Drop your WMV files.", "Pick a quality (Balanced suits most videos) and a max resolution.", "Convert and download the MP4."],
    sections: [
      {
        h: "Quality settings",
        body: [
          {
            table: {
              columns: ["Setting", "Use for"],
              rows: [
                ["High (bigger file)", "Archiving, editing later"],
                ["Balanced", "Most videos; looks like the original"],
                ["Small", "Sharing and email"],
                ["Smallest", "Previews where size matters most"],
              ],
            },
          },
          "Lowering the resolution to 720p cuts file size a lot for old WMVs, which are often 480p anyway: \"Keep original\" never upscales.",
        ],
      },
      {
        h: "How long will it take?",
        body: [
          "The in-browser engine is single-threaded, so expect roughly real time or a bit slower for HD video: a 10-minute clip takes around 10 minutes on a typical laptop. Very large files (over about 2 GB) may exceed browser memory; trim them first with the Video Trimmer. For other formats use the Video Converter, and to shrink an MP4 further, the Video Compressor.",
        ],
      },
    ],
    faq: [
      { q: "Why won't my WMV play on a Mac or iPhone?", a: "Apple devices don't include Windows Media codecs. Converting to MP4 makes it play everywhere." },
      { q: "Does converting reduce quality?", a: "WMV has to be re-encoded, which loses a little. At Balanced or High the difference isn't visible." },
      { q: "Is there a size limit?", a: "No server limit. Files over about 2 GB can exceed what a browser tab can hold." },
      { q: "Can I convert several WMVs at once?", a: "Yes, drop them together; they're converted one after another." },
      { q: "Is my video uploaded?", a: "No. FFmpeg runs in your browser." },
    ],
  },

  "color-name-finder": {
    title: "Color Name Finder: Name Any Hex or RGB Color",
    description: "Find the closest named CSS colour for any hex, RGB or HSL value, matched in the perceptual OKLab space, with how close it is. #ff5733 is closest to tomato.",
    intro: [
      "Paste a colour (hex, rgb(), hsl() or any CSS colour) and get the closest of the 148 named CSS colours, how close the match is (ΔE in OKLab) and the named colour's own hex code. #ff5733 is closest to tomato (#ff6347), #7cffc4 to aquamarine, and rgb(128, 0, 32) to maroon.",
      "Matching happens in OKLab, a perceptual colour space, so \"closest\" means closest to the eye rather than closest in raw RGB numbers.",
    ],
    steps: ["Paste a colour value.", "Read the nearest CSS name, the match distance and its hex.", "Use the name in CSS or to describe the colour."],
    sections: [
      {
        h: "Reading the match",
        body: [
          {
            table: {
              columns: ["ΔE (OKLab)", "Meaning"],
              rows: [["Exact", "Your colour is a named CSS colour"], ["Under about 2", "Barely distinguishable"], ["2–5", "Close; noticeable side by side"], ["Over 5", "Only the nearest of the 148 names, not a real match"]],
            },
          },
          "Examples from this tool: #7cffc4 → aquamarine (ΔE 2.2), #ff5733 → tomato (2.2), rgb(128, 0, 32) → maroon (2.9), #1da1f2 → cornflowerblue (5.0, a loose match).",
        ],
      },
      {
        h: "Related colour tools",
        body: [
          "Convert the colour to every format with the Color Converter, pull named-ready colours out of a photo with the Color Palette Extractor, or check how it looks to people with colour vision deficiency in the Color Blindness Simulator.",
        ],
      },
    ],
    faq: [
      { q: "What is the name of this colour?", a: "Paste its hex or RGB value here to get the nearest standard CSS name." },
      { q: "How many named colours are there in CSS?", a: "148, including rebeccapurple and the grey/gray spelling pairs." },
      { q: "Why isn't my colour's name exact?", a: "Most colours fall between named ones. The ΔE value tells you how far off the nearest name is." },
      { q: "Can I use the name in my CSS?", a: "Yes, any of these names works as a colour value, but it'll be the named colour, not your exact shade." },
      { q: "What is OKLab?", a: "A colour space designed so equal distances look equally different to people, which makes nearest-colour matching more natural." },
    ],
  },

  "docx-to-html": {
    title: "Word to HTML Converter: Clean HTML From DOCX",
    description: "Convert Word .docx files to clean, semantic HTML with no Word junk: headings, lists, tables, links and embedded images. Live preview, runs in your browser.",
    intro: [
      "Drop a .docx file and get clean, semantic HTML: real <h1>–<h6> headings, lists, tables, bold and italic, links and images (embedded), without the inline styles and mso- clutter Word's own \"Save as Web Page\" produces. You see a live preview and can download a standalone HTML file with simple styling.",
      "The document is read by Mammoth inside your browser, so it's never uploaded. It keeps structure rather than exact page layout, which is what you want for a website, CMS, email or knowledge base.",
    ],
    steps: ["Drop your .docx file.", "Check the preview.", "Copy the HTML or download the file."],
    sections: [
      {
        h: "Getting the best HTML",
        body: [
          {
            list: [
              "Use Word's built-in heading styles (Heading 1, Heading 2…) rather than big bold text: they become real HTML headings.",
              "Use Word's list buttons rather than typed dashes or numbers.",
              "Text boxes, columns, headers/footers and exact fonts and spacing aren't carried over; that's intentional for clean HTML.",
              "Old .doc files need saving as .docx first (File → Save As in Word).",
            ],
          },
        ],
      },
      {
        h: "Other outputs",
        body: [
          "For a README or docs site, Word to Markdown gives Markdown instead. Tidy the HTML with the HTML Formatter, or turn HTML into Markdown later with HTML to Markdown. For a PDF of the document, use Word to PDF.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert a Word document to HTML?", a: "Drop the .docx here and copy or download the HTML. Headings, lists, tables, links and images are kept." },
      { q: "Will it look exactly like Word?", a: "It keeps the structure and basic formatting, not the exact layout, fonts and spacing." },
      { q: "Are images included?", a: "Yes, embedded in the HTML as data, so the file is self-contained." },
      { q: "Can I paste the HTML into WordPress?", a: "Yes, into the Code editor or a Custom HTML block. Large embedded images are better uploaded to the media library and linked." },
      { q: "Is my document uploaded?", a: "No, it's converted in your browser." },
    ],
  },

  "download-time-calculator": {
    title: "Download Time Calculator: How Long Will It Take?",
    description: "Work out how long a file takes to download or upload at your internet speed, from KB to TB and Kbps to Gbps, plus a realistic estimate at 80% efficiency.",
    intro: [
      "Enter the file size and your connection speed, and see how long the download takes, plus a more realistic estimate at 80% of the advertised speed. A 50 GB game at 100 Mbps takes 1 h 6 min 40 s in theory and about 1 h 23 min in practice.",
      "Sizes can be KB, MB, GB, TB (decimal) or KiB, MiB, GiB (binary); speeds Kbps, Mbps, Gbps or MB/s. It works for upload times too.",
    ],
    steps: ["Enter the file size and its unit.", "Enter your speed and its unit (usually Mbps).", "Read the time and the real-world estimate."],
    sections: [
      {
        h: "Bits vs bytes",
        body: [
          "Internet speeds are sold in megabits per second (Mbps); file sizes are in megabytes (MB). One byte is 8 bits, so 100 Mbps moves at most 12.5 MB per second.",
          { code: "time (s) = size in bytes × 8 ÷ speed in bits per second\n50 GB × 8 = 400,000 Mb  ÷ 100 Mbps = 4,000 s = 1 h 6 min 40 s" },
        ],
      },
      {
        h: "Download times at common speeds",
        body: [
          {
            table: {
              columns: ["File", "25 Mbps", "100 Mbps", "500 Mbps", "1 Gbps"],
              rows: [
                ["5 MB song", "1.6 s", "0.4 s", "0.1 s", "0.04 s"],
                ["1 GB movie (SD)", "5 min 20 s", "1 min 20 s", "16 s", "8 s"],
                ["5 GB HD movie", "26 min 40 s", "6 min 40 s", "1 min 20 s", "40 s"],
                ["50 GB game", "4 h 27 min", "1 h 7 min", "13 min 20 s", "6 min 40 s"],
                ["150 GB game", "13 h 20 min", "3 h 20 min", "40 min", "20 min"],
              ],
            },
          },
          "Theoretical times; Wi-Fi, server limits and network load usually make real downloads slower. Convert speed units with Megabits to Megabytes, or sizes with the Data Storage Converter. Running a website? The Website Bandwidth Calculator estimates monthly traffic.",
        ],
      },
    ],
    faq: [
      { q: "How long does 1 GB take to download?", a: "80 seconds at 100 Mbps, or about 5 minutes at 25 Mbps." },
      { q: "Why is my download slower than my plan speed?", a: "Wi-Fi interference, other devices, the server's own limit and protocol overhead. Wired connections usually get closer to the plan speed." },
      { q: "What's the difference between Mbps and MB/s?", a: "Mbps is megabits per second; MB/s is megabytes per second, 8 times larger. 100 Mbps = 12.5 MB/s." },
      { q: "Can I calculate upload time?", a: "Yes, enter your upload speed, which is often much lower than download on cable and DSL." },
      { q: "Does GB mean 1,000 or 1,024 MB?", a: "Choose GB for 1,000³ bytes or GiB for 1,024³; game stores and Windows often show GiB as GB." },
    ],
  },

  "volume-converter": {
    title: "Volume Converter: Liters, Gallons, Cups, m³",
    description: "Convert volume between litres, millilitres, cubic metres, US and UK gallons, quarts, pints, cups, fluid ounces, cubic feet and barrels. Every unit at once.",
    intro: [
      "Enter a volume, choose its unit and the unit you want, and see the result plus the same volume in every other unit: millilitres, litres, cubic centimetres and metres, US teaspoons, tablespoons, fluid ounces, cups, pints, quarts and gallons, UK fluid ounces, pints and gallons, cubic inches, cubic feet and oil barrels.",
      "US and UK units differ, and both are included, so you can convert a British recipe or a US fuel figure correctly.",
    ],
    steps: ["Enter the volume.", "Choose the units to convert from and to.", "Read the result and the full list."],
    sections: [
      {
        h: "US vs UK units",
        body: [
          {
            table: {
              columns: ["Unit", "US", "UK (imperial)"],
              rows: [
                ["Fluid ounce", "29.57 mL", "28.41 mL"],
                ["Pint", "473.2 mL (16 fl oz)", "568.3 mL (20 fl oz)"],
                ["Gallon", "3.785 L", "4.546 L"],
              ],
            },
          },
          "A UK pint of beer is about 20% bigger than a US pint, and a UK gallon of fuel about 20% bigger than a US gallon.",
        ],
      },
      {
        h: "Common conversions",
        body: [
          {
            table: {
              columns: ["From", "Equals"],
              rows: [
                ["1 litre", "1,000 mL = 0.264 US gal = 33.81 US fl oz"],
                ["1 m³", "1,000 L = 35.31 ft³"],
                ["1 ft³", "28.32 L = 7.48 US gal"],
                ["1 oil barrel", "158.99 L = 42 US gal"],
                ["1 US cup", "240 mL (US legal cup)"],
              ],
            },
          },
          "Quick pages: Liters to Gallons, Gallons to Liters, mL to fl oz, Cups to mL. For kitchen measures and metric cups, the Cooking Measurement Converter; for the volume of a shape, the Volume Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How many litres are in a gallon?", a: "3.785 in a US gallon, 4.546 in a UK gallon." },
      { q: "How many mL in a cup?", a: "240 mL in a US legal cup (used here), 236.6 mL in a US customary cup, 250 mL in a metric cup." },
      { q: "How many cubic feet in a cubic metre?", a: "35.31." },
      { q: "Is a litre the same as a cubic decimetre?", a: "Yes, exactly: 1 L = 1 dm³ = 1,000 cm³." },
      { q: "How many fluid ounces in a litre?", a: "33.81 US fl oz, or 35.20 UK fl oz." },
    ],
  },
};
