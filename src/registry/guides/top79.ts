import type { Guide } from "./types";

/** Batch 79 (colour and date outputs are real; video settings from the processor). */
export const TOP_GUIDES_79: Record<string, Guide> = {
  "mp4-to-mov": {
    title: "MP4 to MOV Converter (No Upload, No Watermark)",
    description: "Convert MP4 to MOV in your browser: H.264 and AAC that open in iMovie, Final Cut, QuickTime and Premiere. Choose quality and size. Nothing is uploaded.",
    intro: [
      "Some apps and workflows want .mov files: older iMovie and Final Cut projects, some QuickTime-based tools, certain upload portals and TV systems. MP4 and MOV are close cousins (both come from Apple's QuickTime file format), but the extension and container details still matter to picky software.",
      "Drop one or more MP4s, choose a quality and an optional maximum resolution, and get MOV files with H.264 video and AAC audio. Conversion runs with FFmpeg compiled to WebAssembly in your browser tab. Your video is never uploaded and no watermark is added.",
    ],
    steps: [
      "Drop one or more MP4 files (other formats such as M4V, WebM and MKV work too).",
      "Choose Quality: High (bigger file), Balanced (default), Small or Smallest.",
      "Optionally cap the resolution at 4K, 1080p, 720p, 480p or 360p.",
      "Convert and download the .mov files.",
    ],
    sections: [
      {
        h: "What you get",
        body: [
          {
            table: {
              columns: ["Setting", "Output"],
              rows: [
                ["Video codec", "H.264, re-encoded at your quality choice (CRF 20 / 23 / 28 / 32)"],
                ["Audio codec", "AAC"],
                ["Resolution", "Same as the source, or scaled down to your maximum"],
                ["Plays in", "QuickTime, iMovie, Final Cut Pro, Premiere, DaVinci Resolve, iPhone, Android, TVs"],
              ],
            },
          },
          "The video is re-encoded, not just re-wrapped, so you can shrink it at the same time. At High or Balanced quality the difference from the original is hard to see. Because it's re-encoded, a 10-minute 1080p video takes a few minutes. The single-threaded browser engine runs at about real time for HD, slower than desktop apps. Files over about 2 GB can exceed browser memory.",
        ],
      },
      {
        h: "MP4 vs MOV: do you need to convert?",
        body: [
          "Often not. Modern iMovie, Final Cut, Premiere and DaVinci Resolve all import MP4 directly, and iPhones and Macs play it natively. Convert when a specific app, template or portal insists on .mov, or when you want to downscale or shrink the file anyway.",
          {
            list: [
              "**Editing in Final Cut with ProRes:** professional editors often transcode to Apple ProRes .mov for smoother editing. This tool makes H.264 MOV, which is smaller but harder for the editor to work with. Use Final Cut's own “Create optimized media” for ProRes.",
              "**Lossless re-wrap:** if you only need the .mov container with no quality change, desktop FFmpeg can copy the streams in seconds: ffmpeg -i in.mp4 -c copy out.mov.",
            ],
          },
          "To go the other way, use MOV to MP4. To convert to WebM, MKV or AVI, use the Video Converter. To make the file smaller without changing the format, use the Video Compressor.",
        ],
      },
      {
        h: "Privacy and the first run",
        body: [
          "The first video tool you use downloads the FFmpeg engine (about 31 MB) from a public CDN, and your browser caches it for next time. Your video stays on your device the whole time. That matters for family videos, client footage and anything confidential.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert MP4 to MOV?", a: "Drop the MP4 here, choose the quality and resolution, convert, and download the MOV. It's encoded with H.264 and AAC, so it opens in QuickTime, iMovie, Final Cut and practically every editor and player." },
      { q: "Is there a quality loss converting MP4 to MOV?", a: "The video is re-encoded, so technically yes, but at High or Balanced quality it's hard to see. For a perfectly lossless change of container, use desktop FFmpeg: ffmpeg -i in.mp4 -c copy out.mov." },
      { q: "Is MOV better than MP4?", a: "Neither is better; they're containers with the same roots, and both usually hold H.264 or HEVC video. MP4 is more universal on the web and Android. MOV is Apple's native format and is required by a few tools." },
      { q: "Can I convert MP4 to MOV on iPhone or Mac?", a: "On a Mac, QuickTime Player's File → Export As saves a .mov. On iPhone or any device, you can also use this page in the browser. It works without installing anything." },
      { q: "Is my video uploaded?", a: "No. FFmpeg runs in a WebAssembly worker in your browser tab. Only the engine itself is downloaded once; your video never leaves the device." },
      { q: "Can I convert several videos at once?", a: "Yes. Drop several MP4s; they're converted one after another with the same settings, and each gets its own .mov download." },
    ],
  },

  "rgb-to-hex": {
    title: "RGB to HEX Color Converter",
    description: "Convert RGB to HEX instantly: rgb(124, 255, 196) → #7cffc4. Alpha becomes 8-digit HEX and bare numbers work. HSL, CMYK and OKLCH shown alongside.",
    intro: [
      "Design tools, CSS, Android and many brand guides use HEX codes, while screen colour pickers, code and image editors often give RGB. Converting means turning each 0–255 channel into two hexadecimal digits, which is easy to get wrong by hand.",
      "Paste an RGB colour, in any CSS syntax or just three numbers, and get the HEX code instantly, with every other format (HSL, HWB, CMYK, Lab, OKLCH and the nearest colour name) alongside. Transparency is kept as an 8-digit HEX code.",
    ],
    steps: [
      "Paste the colour: rgb(124, 255, 196), rgb(124 255 196), or just 124, 255, 196.",
      "Copy the HEX code.",
      "Use the other formats if you need them.",
    ],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          {
            table: {
              columns: ["RGB", "HEX"],
              rows: [
                ["rgb(124, 255, 196)", "#7cffc4"],
                ["255, 165, 0", "#ffa500 (orange)"],
                ["rgb(0, 0, 0)", "#000000"],
                ["rgb(255 0 0 / 50%)", "#ff000080 (50% alpha as the last two digits)"],
              ],
            },
          },
        ],
      },
      {
        h: "How RGB becomes HEX",
        body: [
          "Each channel (0–255) is written as two hexadecimal digits, 00 to FF, in the order red, green, blue:",
          { code: "rgb(124, 255, 196)\n124 = 7×16 + 12 → 7C\n255 = 15×16 + 15 → FF\n196 = 12×16 + 4 → C4\n→ #7CFFC4" },
          "Case doesn't matter (#7cffc4 = #7CFFC4). Codes with repeated pairs can be shortened: #ffaa00 = #fa0. An alpha channel adds a fourth pair, where 80 ≈ 50% and FF = opaque. #RRGGBBAA works in all modern browsers.",
          { code: "// JavaScript\nconst hex = (r, g, b) => \"#\" + [r, g, b].map(x => x.toString(16).padStart(2, \"0\")).join(\"\");\n\n# Python\n\"#{:02x}{:02x}{:02x}\".format(124, 255, 196)\n\n' Excel\n=\"#\"&DEC2HEX(A1,2)&DEC2HEX(B1,2)&DEC2HEX(C1,2)" },
          "To go the other way, use HEX to RGB. For every format at once, use the Color Converter. To pick colours visually, use Color Studio. To check readability, use the Color Contrast Checker.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert RGB to HEX?", a: "Paste the RGB values here and copy the HEX code. By hand, convert each 0–255 channel to two hexadecimal digits: 255 → FF, 128 → 80, 0 → 00. Then join them as #RRGGBB." },
      { q: "What is the HEX code for rgb(255, 165, 0)?", a: "#FFA500, the CSS named colour orange." },
      { q: "How do I convert RGBA to HEX?", a: "Use 8-digit HEX: #RRGGBBAA, where the last pair is the alpha. 50% opacity is 80, so rgb(255 0 0 / 50%) is #FF000080. Paste RGBA here and the alpha is converted automatically." },
      { q: "How do I convert RGB to HEX in Excel?", a: "Use DEC2HEX on each channel and join the results: =\"#\"&DEC2HEX(R,2)&DEC2HEX(G,2)&DEC2HEX(B,2)." },
      { q: "Do I have to type rgb()?", a: "No. Three numbers separated by commas or spaces, like 124, 255, 196, work too, as do any CSS colour syntax and colour names." },
      { q: "Is HEX the same colour as RGB?", a: "Yes. HEX is just another way of writing the same three sRGB channel values, so the conversion is exact in both directions." },
    ],
  },

  "hsl-to-hex": {
    title: "HSL to HEX Color Converter",
    description: "Convert HSL to HEX instantly: hsl(210 50% 40%) → #336699. Alpha becomes 8-digit HEX, and both CSS syntaxes work. RGB, CMYK and OKLCH shown too.",
    intro: [
      "HSL (hue, saturation, lightness) is how many designers think about colour: pick a hue on the wheel, then adjust how vivid and how light it is. But design handoffs, brand guides and many tools want HEX.",
      "Paste an HSL colour in either CSS syntax, the newer hsl(210 50% 40%) or the classic hsl(210, 50%, 40%) and hsla(), and get the HEX code, with RGB, HWB, CMYK, Lab, OKLCH and the nearest colour name alongside.",
    ],
    steps: [
      "Paste the HSL colour, such as hsl(210 50% 40%) or hsla(120, 100%, 25%, 0.5).",
      "Copy the HEX code.",
      "Use the other formats if you need them.",
    ],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          {
            table: {
              columns: ["HSL", "HEX", "RGB"],
              rows: [
                ["hsl(0, 100%, 50%)", "#ff0000", "rgb(255, 0, 0)"],
                ["hsl(210 50% 40%)", "#336699", "rgb(51, 102, 153)"],
                ["hsl(153 100% 74%)", "#7affc3", "rgb(122, 255, 195)"],
                ["hsla(120, 100%, 25%, 0.5)", "#00800080", "rgba(0, 128, 0, 0.5)"],
              ],
            },
          },
          "Note the third row. #7cffc4 converts to roughly hsl(153 100% 74%), but that rounded HSL converts back to #7affc3, not #7cffc4. HSL written with whole-number percentages can't reach every HEX colour, so if you need exact round trips, keep HEX as the source of truth.",
        ],
      },
      {
        h: "Reading HSL",
        body: [
          {
            list: [
              "**Hue (0–360°):** the position on the colour wheel. 0 is red, 120 green, 240 blue.",
              "**Saturation (0–100%):** 0% is grey, 100% is the most vivid.",
              "**Lightness (0–100%):** 0% is black, 50% is the pure colour, 100% is white.",
            ],
          },
          "HSL lightness isn't perceptual: yellow and blue at 50% look very different in brightness. For palettes where equal lightness should look equal, use OKLCH. HEX to OKLCH and Color Studio work with it.",
          { code: "// JavaScript\nfunction hslToHex(h, s, l) {\n  s /= 100; l /= 100;\n  const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);\n  const f = n => Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1))));\n  return \"#\" + [f(0), f(8), f(4)].map(x => x.toString(16).padStart(2, \"0\")).join(\"\");\n}" },
          "To go from HEX to HSL, use HEX to HSL. For RGB output, use HSL to RGB. For every format at once, use the Color Converter.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert HSL to HEX?", a: "Paste the HSL colour here and copy the HEX code. Behind the scenes, HSL is converted to RGB channels (0–255), and each is written as two hex digits." },
      { q: "What is hsl(0, 100%, 50%) in HEX?", a: "#FF0000, pure red. hsl(120, 100%, 50%) is #00FF00 and hsl(240, 100%, 50%) is #0000FF." },
      { q: "Why doesn't my HEX → HSL → HEX round trip match?", a: "HSL is usually written with rounded whole numbers, which can't represent every one of the 16.7 million HEX colours. Small rounding errors appear when converting back. Keep HEX as the master value if exactness matters." },
      { q: "Does it support hsla and alpha?", a: "Yes. hsla(120, 100%, 25%, 0.5) or hsl(120 100% 25% / 50%) gives the 8-digit HEX #00800080." },
      { q: "Which HSL syntax should I use in CSS?", a: "Both work in all current browsers: the modern space-separated hsl(210 50% 40% / 0.8) and the classic comma form hsl(210, 50%, 40%)." },
      { q: "What's the difference between HSL and HSV/HSB?", a: "Both use hue and saturation, but HSL has lightness (50% is the pure colour) while HSV/HSB has value or brightness (100% is the pure colour). Photoshop's colour picker uses HSB. The Color Converter shows both." },
    ],
  },

  "hsl-to-rgb": {
    title: "HSL to RGB Color Converter",
    description: "Convert HSL to RGB instantly: hsl(210 50% 40%) → rgb(51, 102, 153), with alpha as rgba(). Both CSS syntaxes accepted. HEX, CMYK, OKLCH and more shown alongside.",
    intro: [
      "Code, canvas drawing, LED controllers, game engines and many APIs expect RGB values, while you may have chosen the colour in HSL. Converting by hand involves a piecewise formula that's easy to get wrong.",
      "Paste an HSL colour and get the RGB value, as rgb() or rgba() if it has transparency, with HEX, HWB, CMYK, Lab, OKLCH and the colour name alongside.",
    ],
    steps: [
      "Paste the HSL colour.",
      "Copy the rgb() value, or note the three numbers.",
    ],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          {
            table: {
              columns: ["HSL", "RGB"],
              rows: [
                ["hsl(0, 100%, 50%)", "rgb(255, 0, 0)"],
                ["hsl(210 50% 40%)", "rgb(51, 102, 153)"],
                ["hsl(153 100% 74%)", "rgb(122, 255, 195)"],
                ["hsla(120, 100%, 25%, 0.5)", "rgba(0, 128, 0, 0.5)"],
              ],
            },
          },
        ],
      },
      {
        h: "The formula",
        body: [
          { code: "C = (1 − |2L − 1|) × S          chroma\nX = C × (1 − |(H / 60) mod 2 − 1|)\nm = L − C / 2\n(R′, G′, B′) depends on the 60° sector of H:\n  0–60: (C, X, 0)   60–120: (X, C, 0)   120–180: (0, C, X)\n  180–240: (0, X, C)   240–300: (X, 0, C)   300–360: (C, 0, X)\nR, G, B = round((R′ + m) × 255), …\n\nExample hsl(210, 50%, 40%): C = 0.4, X = 0.2, m = 0.2\n→ sector 180–240 → (0, 0.2, 0.4) + 0.2 → (0.2, 0.4, 0.6) × 255 = (51, 102, 153)" },
          { code: "# Python (colorsys uses H, L, S order, with all values 0–1)\nimport colorsys\n[round(x * 255) for x in colorsys.hls_to_rgb(210/360, 0.40, 0.50)]   # [51, 102, 153]" },
          "Watch out: Python's colorsys takes HLS, with lightness before saturation. For the reverse, see HEX to HSL. For HEX output, use HSL to HEX. For everything at once, use the Color Converter.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert HSL to RGB?", a: "Paste the HSL colour here to get rgb() instantly. By formula: work out the chroma C = (1 − |2L − 1|) × S, assign it to channels based on the hue's 60° sector, add the lightness offset m, and multiply by 255." },
      { q: "What is hsl(210, 50%, 40%) in RGB?", a: "rgb(51, 102, 153), which is #336699 in HEX." },
      { q: "How do I convert HSL to RGB in Python?", a: "Use colorsys.hls_to_rgb(h/360, l/100, s/100) and multiply each result by 255. Note the argument order: hue, lightness, saturation." },
      { q: "Does it handle transparency?", a: "Yes. hsla() or hsl(… / alpha) gives rgba(r, g, b, alpha), keeping the same alpha value." },
      { q: "Why are some values off by one compared with another converter?", a: "Rounding. Different tools round intermediate values differently, so a channel can differ by 1. Both are effectively the same colour." },
      { q: "Is HSL just a different notation for RGB?", a: "Yes. Both describe sRGB colours. HSL rearranges them as hue, saturation and lightness, which is easier for people to adjust." },
    ],
  },

  "cmyk-to-hex": {
    title: "CMYK to HEX Color Converter",
    description: "Convert CMYK percentages to a HEX code for screens: cmyk(0, 100, 100, 0) → #ff0000. Plus why print colours look different on screen.",
    intro: [
      "Print specs, brand books and packaging files give colours in CMYK: cyan, magenta, yellow and black ink percentages. Websites, slides and apps need HEX. To show a brand colour on screen, you need a conversion.",
      "Paste CMYK values, such as cmyk(51%, 0%, 23%, 0%) or plain numbers, and get the HEX code, with RGB, HSL, Lab, OKLCH and the nearest colour name alongside.",
    ],
    steps: [
      "Paste the CMYK values: cmyk(0%, 100%, 100%, 0%) or cmyk(0,100,100,0).",
      "Copy the HEX code.",
      "Compare it on screen with a printed sample if exact colour matters (see below).",
    ],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          {
            table: {
              columns: ["CMYK", "HEX"],
              rows: [
                ["cmyk(0, 100, 100, 0)", "#ff0000"],
                ["cmyk(100, 0, 0, 0)", "#00ffff"],
                ["cmyk(0%, 0%, 0%, 100%)", "#000000"],
                ["cmyk(51%, 0%, 23%, 0%)", "#7dffc4"],
              ],
            },
          },
          "This is the standard device-independent formula: R = 255 × (1 − C) × (1 − K), and the same for G with M and B with Y.",
        ],
      },
      {
        h: "Why a printed colour won't match the HEX exactly",
        body: [
          "Real printing depends on the press, inks and paper, described by an ICC colour profile such as FOGRA39 for European coated paper or GRACoL/SWOP in the US. The same CMYK numbers look different on uncoated and coated stock. The simple formula ignores profiles, so pure process colours come out brighter on screen than they ever print. 100% cyan is #00ffff on screen but a duller blue on paper.",
          {
            list: [
              "**For brand colours,** use the official screen values in the brand guide (HEX or RGB) rather than converting CMYK yourself. Good guides list both.",
              "**For accurate conversions,** use profile-aware software: Photoshop or Illustrator (Edit → Convert to Profile), Affinity, or a Pantone guide's published sRGB values.",
              "**Lab** is the profile-independent bridge between print and screen. See HEX to Lab.",
            ],
          },
          "To go the other way, use HEX to CMYK. For every format at once, use the Color Converter. To build a palette from the result, use Color Studio.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert CMYK to HEX?", a: "Paste the CMYK values here and copy the HEX. The formula is R = 255 × (1 − C) × (1 − K), and likewise for G with M and B with Y, with C, M, Y and K as fractions from 0 to 1." },
      { q: "What is cmyk(0, 100, 100, 0) in HEX?", a: "#FF0000, red on screen. In print, 100% magenta plus 100% yellow gives a warm red that's a little less vivid than screen red." },
      { q: "Why does my CMYK colour look different on screen?", a: "Screens make colour with light (RGB) and printers with ink (CMYK). Simple conversions ignore the ink, paper and press profile, so on-screen values are approximate. Use profile-aware software for exact matches." },
      { q: "Can I convert Pantone to HEX here?", a: "Not directly. Pantone is a proprietary colour system. Use Pantone's own published sRGB/HEX values for a swatch, or its Lab values, then convert those." },
      { q: "Do I need the % signs?", a: "No. cmyk(0,100,100,0) and cmyk(0%,100%,100%,0%) both work." },
      { q: "Which is more accurate for print, CMYK or Lab?", a: "Lab, because it describes the colour itself rather than the ink amounts for one printing setup. Print workflows convert Lab to CMYK using the printer's specific profile." },
    ],
  },

  "date-calculator": {
    updated: "2026-12-29",
    title: "Date Calculator: Add or Subtract Days, Weeks & Months",
    description: "Add or subtract years, months, weeks, days or business days from any date. Month ends handled (Jan 31 + 1 month = Feb 28). Shows weekday and ISO week.",
    intro: [
      "What date is 30 days from today? When does a 90-day trial or a 6-month notice period end? What was the date 6 weeks ago? Counting on a calendar is slow and error-prone, especially across month ends and leap years.",
      "Enter a start date, choose Add or Subtract, and set any combination of years, months, weeks and days. Or count business days only, Monday to Friday. The result shows the date, its weekday, the ISO date, the number of calendar days from the start, and the ISO week number.",
    ],
    steps: [
      "Choose the start date and whether to add or subtract.",
      "Enter the amounts. Years and months move first, followed by weeks and days.",
      "For working days, enable Count business days only. Enter weekday closures in Holidays to skip. Leave the list empty to skip weekends alone.",
      "Read the weekday and ISO date. Days from start includes every calendar day crossed.",
    ],
    sections: [
      {
        h: "How the same start date can give two deadlines",
        body: [
          {
            table: {
              columns: ["Start", "Operation", "Result", "Note"],
              rows: [
                ["11 Dec 2026", "+ 30 days", "Sunday, 10 Jan 2027", "ISO week W1 of 2027"],
                ["11 Dec 2026", "− 6 weeks", "Friday, 30 Oct 2026", "42 days earlier"],
                ["31 Jan 2026", "+ 1 month", "Saturday, 28 Feb 2026", "Clamped to the last day of February"],
                ["29 Feb 2024", "+ 1 year", "Friday, 28 Feb 2025", "2025 has no 29 February"],
                ["Fri 11 Dec 2026", "+ 10 business days", "Friday, 25 Dec 2026", "No dates on the holiday list"],
                ["Fri 11 Dec 2026", "+ 10 business days", "Monday, 28 Dec 2026", "25 December entered as a closure"],
              ],
            },
          },
        ],
      },
      {
        h: "How months and business days work",
        body: [
          {
            list: [
              "**Months clamp to the month's end.** 31 January + 1 month is 28 February (29 in a leap year), not 3 March. That matches how contracts, subscriptions and calendar apps count.",
              "**Order of operations** matters. Years and months move together first. Weeks and days then count from that date. Set Days to 0 when you only want a month.",
              "**Business days** count Monday through Friday minus any holidays you enter. One workweek means five working days. From Friday 31 January 2025, adding one month lands on Friday 28 February. Add one working day to reach Monday 3 March. If that Monday appears in your list, the result moves to Tuesday 4 March.",
              "**Days from start** counts calendar days, which helps with “within 30 days” style deadlines.",
            ],
          },
          "To count the days between two dates, use the Date Difference Calculator. To count working days between dates, use the Business Days Calculator. For a live countdown to an event, use the Days Until / Since Calculator. For the week number of any date, use the Week Number Calculator.",
        ],
      },
      {
        h: "Date maths in Excel and code",
        body: [
          { code: "' Excel\n=A1+30                       ' add 30 days\n=EDATE(A1, 6)                ' add 6 months (clamps month-end)\n=WORKDAY(A1, 10, holidays)   ' add 10 business days, skipping a holiday range\n\n# Python\nfrom datetime import date, timedelta\ndate(2026, 12, 11) + timedelta(days=30)\nfrom dateutil.relativedelta import relativedelta\ndate(2026, 1, 31) + relativedelta(months=1)      # 2026-02-28\n\n// JavaScript (date-fns)\naddMonths(new Date(2026, 0, 31), 1);              // Feb 28" },
        ],
      },
    ],
    faq: [
      { q: "What date is 30 days from today?", a: "Enter today's date (the default), choose Add and 30 days. For example, 30 days after 11 December 2026 is Sunday, 10 January 2027." },
      { q: "How do I add months to a date?", a: "Enter the number of months and choose Add. If the target month is shorter, the date clamps to its last day: 31 January + 1 month = 28 or 29 February. In Excel, EDATE(date, months) does the same." },
      { q: "How do I add business days and skip public holidays?", a: "Turn on Count business days only. Paste the closure dates as YYYY-MM-DD, one per line. A weekend date or a duplicate does not add another day. The result lists the weekday closures it actually crossed." },
      { q: "How do I subtract days from a date?", a: "Choose Subtract and enter the days, weeks, months or years. For example, 6 weeks before 11 December 2026 is Friday, 30 October 2026." },
      { q: "What happens on 29 February?", a: "Adding a year to 29 February 2024 gives 28 February 2025, because 2025 has no leap day. Adding four years gives 29 February 2028." },
      { q: "What is the ISO week number shown?", a: "The week of the year under ISO 8601: weeks start on Monday, and week 1 contains the first Thursday of the year. Early January dates can belong to week 52 or 53 of the previous year." },
    ],
  },
};
