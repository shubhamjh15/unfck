import type { Guide } from "./types";

/** Batch 84 (behaviour verified in the image and data processors). */
export const TOP_GUIDES_84: Record<string, Guide> = {
  "base64-to-image": {
    title: "Base64 to Image Converter (Data URL Decoder)",
    description: "Turn a Base64 string or data:image URL back into an image file you can see and download. PNG, JPG, GIF, WebP and SVG are detected automatically.",
    intro: [
      "Images often travel as Base64 text: inline data:image/png;base64,… URLs in HTML and CSS, image fields in JSON APIs, email sources, database exports and canvas.toDataURL() output. To check what's inside, or save it as a real file, you need to decode it.",
      "Paste the Base64 string, with or without the data: prefix. It's decoded, the real format is detected from the bytes themselves (not from the prefix), and you get a preview with the format, dimensions and size, plus a download. URL-safe Base64 (with - and _) and line breaks are handled.",
    ],
    steps: [
      "Paste the Base64 string or the full data: URL.",
      "Check the preview, format, dimensions and size.",
      "Download the image file.",
    ],
    sections: [
      {
        h: "Accepted input",
        body: [
          {
            list: [
              "A full data URL: data:image/png;base64,iVBORw0KGgo…",
              "Raw Base64 without a prefix: iVBORw0KGgo… or /9j/4AAQ… (JPEG)",
              "URL-safe Base64 (- and _ instead of + and /), and text wrapped over several lines",
            ],
          },
          "If the data decodes to something that isn't an image, such as a PDF or a ZIP, you're told what it is. This tool saves images only, so decode other file types with a script or desktop tool. You can often recognise the type from the start of the string: iVBORw0KGgo is PNG, /9j/ is JPEG, R0lGOD is GIF, UklGR is WebP, and PHN2Zy is SVG.",
        ],
      },
      {
        h: "Going the other way, and in code",
        body: [
          "To turn an image into Base64 or a data URL, use Image to Base64. For Base64 text that isn't an image, use the Base64 Decoder.",
          { code: "// Browser\nconst img = new Image(); img.src = \"data:image/png;base64,\" + b64;\n\n# Python\nimport base64; open(\"out.png\", \"wb\").write(base64.b64decode(b64))\n\n# Command line\nbase64 -d image.b64 > image.png         # Linux\ncertutil -decode image.b64 image.png     # Windows" },
        ],
      },
    ],
    faq: [
      { q: "How do I convert Base64 to an image?", a: "Paste the Base64 or data URL here. The image is decoded and previewed, its format is detected, and you can download it as a file." },
      { q: "Do I need the data:image prefix?", a: "No. Raw Base64 works too. The format is detected from the decoded bytes, so even a wrong prefix doesn't matter." },
      { q: "Why does it say this isn't an image?", a: "The Base64 decodes to another file type, such as a PDF or a ZIP, or to text. The message names the type. This tool only saves images, so use a script or desktop tool for other files." },
      { q: "How do I decode Base64 to an image in Python?", a: "base64.b64decode(string) gives the bytes; write them to a file with the right extension. Strip any data:...;base64, prefix first." },
      { q: "Why is my Base64 invalid?", a: "Usually it's truncated, or includes extra characters such as quotes or JSON escapes (\\/ or \\n). Remove those and paste only the Base64 part." },
      { q: "Is my data uploaded?", a: "No. Decoding happens in your browser." },
    ],
  },

  "open-graph-image-resizer": {
    title: "Open Graph Image Resizer (1200×630 Share Image)",
    description: "Make a 1200×630 Open Graph image, or a 1200×600 X large card, from any picture. Fill and crop, or fit on a background colour. Right for link previews.",
    intro: [
      "When someone shares your link on Facebook, LinkedIn, WhatsApp, Slack, Discord or X, the preview image comes from your og:image tag. The wrong size gets awkwardly cropped or shrunk to a tiny thumbnail.",
      "Drop any image and get it at exactly 1200 × 630 px (1.91:1, the Open Graph standard) or 1200 × 600 (2:1, X's large card). Choose Fill to cover the frame, cropping the edges, or Fit inside to show the whole image on a background colour. Save as JPG, PNG or WebP.",
    ],
    steps: [
      "Drop the image (a photo, screenshot, logo or designed banner).",
      "Choose the size: Open Graph (1200 × 630) or X large card (1200 × 600).",
      "Choose Fill (crop edges) or Fit inside (add background), and the background colour.",
      "Download the image, upload it to your site, and reference it in og:image.",
    ],
    sections: [
      {
        h: "Share image checklist",
        body: [
          {
            list: [
              "**Size:** 1200 × 630 works on every platform; X shows it as a large card too.",
              "**File size:** keep it under about 1 MB; WhatsApp is safest under 300 KB. JPG at default quality usually lands well under that.",
              "**Safe area:** keep text and logos in the middle, away from the edges. Some apps crop to a square or 2:1.",
              "**Text size:** previews are small on phones, so use big, bold, short text.",
              "**Logos:** use Fit inside with your brand colour so the logo isn't cropped.",
            ],
          },
          "Then add the tags: the Open Graph Tag Generator writes og:image and the rest, and the X / Twitter Card Generator adds the twitter:card tags. For other platform sizes, use the Social Media Image Resizer.",
        ],
      },
      {
        h: "Testing the preview",
        body: [
          "After uploading, check with Facebook's Sharing Debugger or LinkedIn's Post Inspector, both of which also refresh their cache, or paste the link into a private chat. If an old image still shows, add ?v=2 to the URL to force a new fetch.",
        ],
      },
    ],
    faq: [
      { q: "What size should an Open Graph image be?", a: "1200 × 630 pixels (1.91:1). It displays well on Facebook, LinkedIn, WhatsApp, Slack, Discord and as an X large card. Keep the file under about 1 MB." },
      { q: "How do I resize an image for og:image?", a: "Drop it here, choose Open Graph (1200 × 630), pick Fill or Fit inside, and download. Upload the file to your site and put its full URL in the og:image tag." },
      { q: "Should I use 1200×630 or 1200×600?", a: "1200×630 is the general Open Graph standard. 1200×600 (2:1) matches X's large card exactly. Use 1200×630 if you only make one, since X handles it fine." },
      { q: "How do I stop my logo from being cropped?", a: "Choose Fit inside (add background) and a background colour. The whole logo is shown, centred, with the colour filling the rest." },
      { q: "Why isn't my new image showing when I share the link?", a: "Platforms cache previews. Re-scrape with Facebook's Sharing Debugger or LinkedIn's Post Inspector, or add a query string such as ?v=2 to the shared URL." },
      { q: "Is my image uploaded?", a: "No. Resizing happens in your browser." },
    ],
  },

  "gif-to-jpg-frames": {
    title: "GIF to JPG Frames: Extract Every Frame",
    description: "Split an animated GIF into individual JPG images, one per frame, fully composited so each frame looks complete. Shows frame count, size and total duration.",
    intro: [
      "To pick the best moment from a GIF for a thumbnail, edit individual frames, make a storyboard, feed frames into another tool or study an animation step by step, you need each frame as its own image.",
      "Choose a GIF and get every frame as a numbered JPG (name-frame-001.jpg, -002…). Frames are composited correctly, honouring the GIF's disposal rules, so each JPG shows the full picture as it appeared in the animation, not just the small changed patch many GIFs store. The stats show the frame count, dimensions and total duration.",
    ],
    steps: [
      "Choose the GIF.",
      "Wait while frames are extracted (with progress for long GIFs).",
      "Download the frames individually or all at once.",
    ],
    sections: [
      {
        h: "Good to know",
        body: [
          {
            list: [
              "**JPG has no transparency:** transparent areas become white. If you need transparency, extract to PNG instead (see below).",
              "**Quality** is set high (92%), so frames look like the GIF. The GIF's own 256-colour limit still applies.",
              "**Long GIFs make many files:** a 10-second GIF at 20 fps is 200 JPGs.",
              "**Frame timing** isn't stored in JPGs. The total duration is shown in the stats.",
            ],
          },
          "To get all frames in one image plus a CSS animation, use GIF to Sprite Sheet. To build a GIF from images, use Images to GIF. To grab frames from a video file, use Video to Images (Frames).",
        ],
      },
      {
        h: "Other ways to split a GIF",
        body: [
          { code: "# ImageMagick (coalesce = full frames, like this tool)\nmagick input.gif -coalesce frame-%03d.jpg\n\n# FFmpeg\nffmpeg -i input.gif frame-%03d.png\n\n# Python (Pillow)\nfrom PIL import Image, ImageSequence\nfor k, fr in enumerate(ImageSequence.Iterator(Image.open(\"in.gif\"))): fr.convert(\"RGB\").save(f\"f{k:03}.jpg\")" },
          "In Photoshop, File → Import → Video Frames to Layers, or open the GIF and export the layers. On a Mac, Preview shows each frame in the sidebar, and you can drag frames out.",
        ],
      },
    ],
    faq: [
      { q: "How do I extract frames from a GIF?", a: "Choose the GIF here and download every frame as a numbered JPG. Frames are composited, so each one is a complete picture." },
      { q: "Can I get the frames as PNG?", a: "This tool outputs JPG. For PNG with transparency, use ImageMagick (magick in.gif -coalesce f-%03d.png), or open the GIF in GIMP and export the layers." },
      { q: "Why do some extracted frames look broken in other tools?", a: "Many GIFs store only the changed part of each frame. Without compositing (coalescing), you get partial patches. This tool composites every frame against the previous ones, as a browser shows them." },
      { q: "How many frames does my GIF have?", a: "The stats show the frame count, dimensions and total duration after extraction." },
      { q: "How do I pick a single frame as a thumbnail?", a: "Extract all frames, preview them, and keep the one you like. Resize it with the Image Resizer if needed." },
      { q: "Is my GIF uploaded?", a: "No. Frames are decoded and saved in your browser." },
    ],
  },

  "gif-to-sprite-sheet": {
    title: "GIF to Sprite Sheet + CSS Animation",
    description: "Turn an animated GIF into a sprite sheet PNG, in one row or a grid, plus ready-to-use CSS with steps() animation. For games and web animations.",
    intro: [
      "Sprite sheets pack every frame of an animation into one image. Game engines (Phaser, Unity, Godot, Pygame) use them, and on the web a sprite sheet animated with CSS can replace a GIF with a sharper PNG and full control over playback.",
      "Choose a GIF and get a PNG sprite sheet, with frames side by side in one row or in a grid if you set columns, and a sprite.css file with a ready-made .sprite class and @keyframes using steps(). Frames are fully composited, and transparency is kept.",
    ],
    steps: [
      "Choose the GIF.",
      "Leave Columns blank for a single row (needed for the CSS), or set a number for a grid.",
      "Download the PNG and sprite.css. Use class=\"sprite\" on an element.",
    ],
    sections: [
      {
        h: "The CSS you get",
        body: [
          { code: ".sprite {\n  width: 64px;              /* one frame */\n  height: 64px;\n  background: url(\"loader-sprite.png\") 0 0;\n  animation: play 1.20s steps(12) infinite;\n}\n@keyframes play { to { background-position: -768px 0; } }" },
          {
            list: [
              "**steps(12)** jumps frame by frame instead of sliding.",
              "**The duration** is the GIF's total duration. Every frame gets equal time in CSS, so GIFs with uneven frame delays (a long pause on one frame) play slightly differently.",
              "**Grids:** the CSS assumes one row. For a multi-row sheet, animate the rows in your engine or with your own keyframes.",
              "**Retina:** for sharp results on high-density screens, make the sheet from a GIF twice the display size and set background-size to half.",
            ],
          },
        ],
      },
      {
        h: "Using the sheet in game engines",
        body: [
          "Engines need the frame size: the GIF's width and height, shown in the stats with the sheet size. In Phaser: this.load.spritesheet(\"key\", \"sheet.png\", { frameWidth: 64, frameHeight: 64 }). In Unity, set Sprite Mode to Multiple and slice by cell size. In Godot, use an AnimatedSprite2D with SpriteFrames from a sprite sheet, entering the columns and rows. To export separate frames instead, use GIF to JPG Frames. To make a GIF from images, use Images to GIF.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert a GIF to a sprite sheet?", a: "Choose the GIF here and download the PNG sprite sheet plus sprite.css. Leave Columns blank for one row, or set a number for a grid." },
      { q: "How do I animate a sprite sheet with CSS?", a: "Set the element to one frame's size, use the sheet as its background, and animate background-position across the full width with steps(frameCount). The generated sprite.css does exactly this." },
      { q: "Is a CSS sprite better than a GIF?", a: "Often. A PNG sheet supports full colour and smooth transparency, which GIF's 256 colours and 1-bit transparency can't, and CSS lets you pause, speed up or reverse playback. GIFs are simpler to drop in anywhere." },
      { q: "Is transparency kept?", a: "Yes. The sheet is a PNG and frames are composited with their transparency." },
      { q: "How do I use it in Phaser or Unity?", a: "Load it as a sprite sheet with the frame width and height, which match the GIF's dimensions shown in the stats. In Unity, slice it by cell size in the Sprite Editor." },
      { q: "Is my GIF uploaded?", a: "No. Everything happens in your browser." },
    ],
  },

  "tsv-to-csv": {
    title: "TSV to CSV Converter (Tab to Comma)",
    description: "Convert tab-separated values, including data pasted from Excel or Google Sheets, into proper CSV. Commas and quotes inside cells are escaped correctly.",
    intro: [
      "Copy cells from Excel or Google Sheets and you get TSV: columns separated by tabs. Databases, exports and many tools produce .tsv files too. But most importers, APIs and scripts expect CSV.",
      "Paste TSV or open a .tsv file and get standard CSV. Values containing commas, quotes or line breaks are wrapped in quotes, and inner quotes are doubled, so nothing shifts columns when the CSV is opened again.",
    ],
    steps: [
      "Paste the TSV (or copy cells straight from a spreadsheet), or open a .tsv or .txt file.",
      "Copy the CSV, or download it as a .csv file.",
    ],
    sections: [
      {
        h: "Why not just replace tabs with commas?",
        body: [
          "Because values can contain commas. A cell like Silva, Ana would become two columns after a naive find-and-replace. Proper CSV wraps it in quotes: \"Silva, Ana\". The same goes for quotes (written as \"\") and line breaks inside cells. This converter applies those rules, so the CSV round-trips cleanly.",
          {
            table: {
              columns: ["TSV cell", "CSV value"],
              rows: [
                ["Ana", "Ana"],
                ["Silva, Ana", "\"Silva, Ana\""],
                ["5\" screen", "\"5\"\" screen\""],
              ],
            },
          },
        ],
      },
      {
        h: "Related conversions",
        body: [
          "To go the other way, or to switch between comma, semicolon, tab and pipe, use the CSV Delimiter Converter. To export straight to an Excel file, use CSV to Excel. To check the result, open it in the CSV Viewer.",
          { code: "# Python\nimport csv\nrows = csv.reader(open(\"in.tsv\"), delimiter=\"\\t\")\ncsv.writer(open(\"out.csv\", \"w\", newline=\"\")).writerows(rows)\n\n# Command line (csvkit)\ncsvformat -t in.tsv > out.csv" },
        ],
      },
    ],
    faq: [
      { q: "How do I convert TSV to CSV?", a: "Paste the TSV or open the file here, and download the CSV. Values with commas, quotes or line breaks are quoted correctly, so columns stay aligned." },
      { q: "How do I convert Excel cells to CSV text?", a: "Select the cells in Excel or Google Sheets, copy them (which gives TSV), paste here, and copy the CSV. For a whole sheet, File → Save As → CSV in Excel works too." },
      { q: "What is a TSV file?", a: "Tab-separated values: plain text where each row is a line and columns are separated by tab characters. It's what spreadsheets put on the clipboard, and some databases export it." },
      { q: "Can I just replace tabs with commas?", a: "Only if no value contains a comma, quote or line break. Otherwise columns shift. This converter quotes those values properly." },
      { q: "How do I convert TSV to CSV in Excel?", a: "Open the .tsv in Excel (choose Delimited, Tab in the import wizard), then File → Save As → CSV. Note that Excel may reformat dates and drop leading zeros." },
      { q: "Is my data uploaded?", a: "No. Conversion happens in your browser." },
    ],
  },

  "csv-duplicate-remover": {
    title: "CSV Duplicate Row Remover (by All or Some Columns)",
    description: "Remove duplicate rows from a CSV, comparing all columns or only the ones you choose, such as email. The first occurrence is kept; case is ignored.",
    intro: [
      "Merged mailing lists, repeated exports and copy-paste accidents leave CSVs full of duplicate rows. Sometimes rows are completely identical; sometimes they're the same person with a different date or name spelling, and you want to dedupe by email alone.",
      "Paste or open the CSV. By default, rows are duplicates when every column matches. Or list the columns to compare (email, or name,city). The first occurrence of each is kept, in the original order, and later duplicates are removed. Matching ignores case unless you tick Case sensitive.",
    ],
    steps: [
      "Paste the CSV or open the file. The delimiter is detected automatically.",
      "Optionally enter the columns to compare: names or numbers, comma-separated.",
      "Tick Case sensitive if “ANA@x.com” and “ana@x.com” should count as different.",
      "Download the de-duplicated CSV.",
    ],
    sections: [
      {
        h: "All columns vs key columns",
        body: [
          { code: "email,name,signup\nana@x.com,Ana,2026-01-02\nben@x.com,Ben,2026-01-05\nANA@x.com,Ana Silva,2026-03-10" },
          {
            table: {
              columns: ["Compare", "Result"],
              rows: [
                ["All columns", "All 3 rows kept: names and dates differ"],
                ["email", "Row 3 removed (same email, ignoring case); Ana's first row is kept"],
                ["email, Case sensitive on", "All 3 kept: ANA@ ≠ ana@"],
              ],
            },
          },
        ],
      },
      {
        h: "Tips",
        body: [
          {
            list: [
              "**Keep the best row first:** the first occurrence wins, so sort first (say, by date, newest first, with the CSV Sorter) if you want to keep the latest record.",
              "**Clean before deduping:** stray spaces make “Ana” and “Ana ” different. Trim everything with the CSV Cleaner first.",
              "**Excel files:** to find duplicates without removing them, use the Spreadsheet Duplicate Finder. In Excel itself, Data → Remove Duplicates does the same job.",
            ],
          },
          "For plain lists without columns, use Remove Duplicate Lines.",
        ],
      },
    ],
    faq: [
      { q: "How do I remove duplicate rows from a CSV?", a: "Paste or open the CSV here and download the result. By default, rows are duplicates if all columns match; enter column names to compare only those, such as email." },
      { q: "Can I remove duplicates based on one column?", a: "Yes. Type the column name or number in “Compare only these columns”, such as email. Rows with the same value there are removed, apart from the first." },
      { q: "Which duplicate is kept?", a: "The first occurrence, in the original order. Sort the file first if you want a particular one (such as the newest) to come first." },
      { q: "Is the comparison case-sensitive?", a: "No, by default: “Ana@x.com” and “ana@x.com” match. Tick Case sensitive to treat them as different." },
      { q: "Why aren't some duplicates removed?", a: "There's probably an invisible difference: extra spaces, a different date format, or a non-breaking space. Clean the data with the CSV Cleaner and try again." },
      { q: "Is my data uploaded?", a: "No. The CSV is processed in your browser." },
    ],
  },
};
