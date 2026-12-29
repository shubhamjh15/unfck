import type { Guide } from "./types";

/** Batch 62 (JSX, case, monospace and fake-data samples are real outputs). */
export const TOP_GUIDES_62: Record<string, Guide> = {
  "toggle-case-converter": {
    title: "Toggle Case Converter: hELLO wORLD",
    description: "Flip the case of every letter at once: capitals become lowercase and lowercase become capitals. Fix text typed with Caps Lock on. Live, free and private.",
    intro: [
      "You typed a whole paragraph before noticing Caps Lock was on, and now it reads “hELLO, i'M RUNNING LATE”. Retyping it is a waste of time. Toggle case, also called invert case, reverse case or swap case, fixes it in one step by flipping every letter: upper becomes lower and lower becomes upper.",
      "Paste the text and the toggled version appears as you type. Digits, spaces and punctuation stay as they are, and accented letters flip too.",
    ],
    steps: [
      "Paste or type the text.",
      "The toggled text appears instantly: every capital becomes lowercase and every lowercase letter becomes a capital.",
      "Copy the result. Run it again to flip it back.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "Hello World! iPhone 15 ÉCOLE straße\n→ hELLO wORLD! IpHONE 15 école STRASSE" },
          "Digits and punctuation are untouched. É becomes é. The German ß becomes SS, its official capital form, which is why “straße” turns into “STRASSE”. Because of that one exception, toggling twice gives back the original everywhere except for ß.",
        ],
      },
      {
        h: "What toggle case is for",
        body: [
          {
            list: [
              "**Undoing Caps Lock accidents:** “tHIS IS MY REPORT” becomes “This is my report”.",
              "**Fixing pasted text** from old systems or forms that inverted the case.",
              "**Stylised text** for usernames, memes and puzzles.",
              "**Testing:** checking that a search, a login or a comparison in your code ignores case.",
            ],
          },
          "Toggle case is not the same as alternating case. Toggling flips each letter's existing case. Alternating case ignores the original and forces a pattern, “aLtErNaTiNg”; for that, use the Alternating Case Generator. For normal sentence or title capitalisation, use the Case Converter, the Sentence Case Converter or the Title Case Converter.",
        ],
      },
      {
        h: "How to toggle case in Word, Google Docs and Excel",
        body: [
          {
            table: {
              columns: ["App", "How"],
              rows: [
                ["Microsoft Word (Windows)", "Select the text, then Home → Change Case (the Aa button) → tOGGLE cASE. Shift+F3 cycles through lowercase, UPPERCASE and Capitalize Each Word, but not toggle"],
                ["Word for Mac", "Format → Change Case → tOGGLE cASE"],
                ["Google Docs", "Format → Text → Capitalization offers lowercase, UPPERCASE and Title Case, but no toggle. Paste the text here instead"],
                ["Excel / Google Sheets", "There's no built-in toggle function, only UPPER, LOWER and PROPER. Paste the column here, toggle it and paste it back"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "What is toggle case?", a: "Toggle case flips the case of every letter: uppercase letters become lowercase and lowercase letters become uppercase. “Hello World” becomes “hELLO wORLD”. It's also called invert case, reverse case or swap case." },
      { q: "How do I fix text typed with Caps Lock on?", a: "Paste it into this tool. Text typed with Caps Lock on usually has the case backwards, like “hELLO tHERE”, so toggling turns it into “Hello There”. Then copy it back." },
      { q: "How do I toggle case in Microsoft Word?", a: "Select the text and choose Home → Change Case (the Aa button) → tOGGLE cASE. On a Mac, use Format → Change Case. The Shift+F3 shortcut cycles through lowercase, UPPERCASE and Capitalize Each Word, but doesn't include toggle." },
      { q: "Is there a toggle case function in Excel?", a: "No. Excel has UPPER, LOWER and PROPER, but nothing that flips each letter. The quickest way is to copy the cells, toggle them here and paste the result back into the column." },
      { q: "What's the difference between toggle case and alternating case?", a: "Toggle case flips whatever case each letter already has, so it depends on the input. Alternating case ignores the input's case and forces a lower-upper-lower pattern (“aLtErNaTe”). Use the Alternating Case Generator for that." },
      { q: "Does it work with accented and non-English letters?", a: "Yes. Any letter that has upper and lower case forms is flipped: É ↔ é, Ñ ↔ ñ, Greek and Cyrillic letters too. Scripts without case, such as Chinese, Arabic or Hindi, are left as they are." },
    ],
  },

  "monospace-text-generator": {
    title: "Monospace Text Generator (Copy & Paste)",
    description: "Turn text into monospace Unicode characters to paste into Instagram, X and TikTok bios, where fonts can't be changed. Plus WhatsApp and Discord tips.",
    intro: [
      "Most apps don't let you change fonts. Instagram bios, X posts, TikTok captions and YouTube comments all use the platform's own typeface. Monospace “fonts” you can copy and paste get around that. They aren't a font at all, but a special set of Unicode characters that look like typewriter letters: 𝚖𝚘𝚗𝚘𝚜𝚙𝚊𝚌𝚎.",
      "Type your text and the monospace version appears as you type, ready to copy. Letters A–Z, a–z and the digits 0–9 are converted; spaces, punctuation and everything else are left as they are.",
    ],
    steps: [
      "Type or paste your text.",
      "Copy the 𝚖𝚘𝚗𝚘𝚜𝚙𝚊𝚌𝚎 output.",
      "Paste it into a bio, post, username or comment. It shows wherever the reader's device has a font with these characters, which almost every modern phone and computer does.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "Hello World 2026! café\n→ 𝙷𝚎𝚕𝚕𝚘 𝚆𝚘𝚛𝚕𝚍 𝟸𝟶𝟸𝟼! 𝚌𝚊𝚏é" },
          "Letters and digits are swapped for characters from Unicode's “Mathematical Monospace” block, which runs from U+1D670 to U+1D7FF. The ! stays as it is, and so does the é, because Unicode has no monospace versions of punctuation or accented letters.",
        ],
      },
      {
        h: "Monospace in WhatsApp, Discord, Slack and Word",
        body: [
          "Many apps have their own monospace formatting, which uses a real font and is better for longer text than Unicode characters:",
          {
            table: {
              columns: ["App", "How to write monospace"],
              rows: [
                ["WhatsApp", "Wrap the text in three backticks: ```text```. Single backticks `text` give inline code on recent versions"],
                ["Discord", "`text` for inline code, or ``` on lines of their own around a block"],
                ["Slack, Teams, GitHub, Reddit", "`text` for inline, ``` for a block (Markdown code)"],
                ["Telegram", "`text`, or select the text and choose Format → Monospace"],
                ["Microsoft Word / Google Docs", "Change the font to Consolas, Courier New or Roboto Mono"],
                ["Instagram, X, TikTok, Facebook", "No formatting, so use this generator's Unicode characters"],
              ],
            },
          },
        ],
      },
      {
        h: "Things to know before you use it",
        body: [
          {
            list: [
              "**Screen readers struggle.** Some read each character by its Unicode name, such as “mathematical monospace small h”, or skip it. Keep important information, like a name, link or call to action, in normal text.",
              "**Search can't find it.** Platforms treat 𝚑𝚎𝚕𝚕𝚘 and hello as different words, so a monospace username or hashtag won't show up in searches for the plain spelling.",
              "**Some places reject it.** Usernames, emails and passwords usually allow only plain characters. Display names and bios are fine.",
              "**It can't be styled further.** You can't make Unicode monospace bold or italic: each character already has a fixed look.",
            ],
          },
          "Other Unicode styles work the same way: the Bold Text Generator, Italic Text Generator, Cursive Text Generator, Double-Struck Text Generator and Small Caps Text Generator.",
        ],
      },
      {
        h: "What “monospace” means",
        body: [
          "In a monospaced (fixed-width) font, every character takes up the same width: an i is as wide as an m. Typewriters worked this way, and code editors and terminals still do, because columns of text line up. Common monospace fonts include Courier New, Consolas, Menlo, Monaco, Source Code Pro, Fira Code and JetBrains Mono.",
        ],
      },
    ],
    faq: [
      { q: "How do I get monospace text to copy and paste?", a: "Type your text into this generator and copy the result. It is made of Unicode monospace characters, so it keeps its look when pasted into Instagram, X, TikTok, Facebook, YouTube or anywhere else that shows Unicode text." },
      { q: "How do I write monospace in WhatsApp?", a: "Put three backticks on each side: ```your text```. WhatsApp shows it in a monospace font. On recent versions, single backticks give inline code. You can also paste Unicode monospace text from this generator." },
      { q: "How do I write monospace in Discord?", a: "Wrap the text in single backticks, `like this`, for inline code. For a block, put ``` on the line before and the line after. Discord uses a real monospace font for both." },
      { q: "Is monospace text a font?", a: "Not when you copy and paste it. The generator's output is made of special Unicode characters (the Mathematical Monospace block), not a font. That's why it works in apps that don't let you change fonts. In Word or a code editor, monospace is a real font such as Consolas or Courier New." },
      { q: "Why do some characters not change?", a: "Unicode has monospace versions only of A–Z, a–z and 0–9. Punctuation, accented letters such as é and ñ, emoji and other scripts have no monospace form, so they stay as they are." },
      { q: "What is an example of a monospace font?", a: "Courier New is the classic typewriter-style example. Others include Consolas (Windows), Menlo and Monaco (macOS), Roboto Mono, Source Code Pro, Fira Code and JetBrains Mono. In all of them every character has the same width." },
    ],
  },

  "html-to-jsx": {
    title: "HTML to JSX Converter for React (Online)",
    description: "Convert HTML into JSX for React: class → className, for → htmlFor, inline styles → objects, void tags self-closed, SVG attributes camelCased. Private.",
    intro: [
      "You found a snippet: a Tailwind component, a Bootstrap form, an SVG icon or an email template. Paste it into a React component and it breaks. JSX looks like HTML but has its own rules: class must be className, style must be an object, and every tag must be closed.",
      "Paste HTML and get JSX as you type. Attributes are renamed, style strings become style objects, comments become JSX comments, and void tags such as <img> and <br> are self-closed. SVG attributes like stroke-width and viewBox are converted as well.",
    ],
    steps: [
      "Paste the HTML: a snippet, a whole section or an SVG.",
      "The JSX appears as you type.",
      "Copy it into your component's return (…) and wrap it in a single parent element, or a <>…</> fragment, if there are several top-level elements.",
      "Replace any inline event handler strings with functions (see below).",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          "HTML input:",
          { code: "<!-- card -->\n<div class=\"card\" style=\"background-color: #fff; margin-top: 8px\" onclick=\"go()\">\n  <label for=\"email\">Email</label>\n  <input type=\"email\" id=\"email\" tabindex=\"1\" readonly>\n  <img src=\"a.png\" alt=\"Logo\">\n  <svg viewBox=\"0 0 24 24\"><path stroke-width=\"2\" d=\"M0 0h24\"/></svg>\n  <br>\n</div>" },
          "JSX output:",
          { code: "{/* card */}\n<div className=\"card\" style={{ backgroundColor: \"#fff\", marginTop: \"8px\" }} onClick=\"go()\">\n  <label htmlFor=\"email\">Email</label>\n  <input type=\"email\" id=\"email\" tabIndex=\"1\" readOnly />\n  <img src=\"a.png\" alt=\"Logo\" />\n  <svg viewBox=\"0 0 24 24\"><path strokeWidth=\"2\" d=\"M0 0h24\"/></svg>\n  <br />\n</div>" },
          "One thing is left for you: onClick=\"go()\" is still a string. React needs a function, so change it to onClick={go} or onClick={() => go()}. The tool renames event attributes but can't rewrite JavaScript inside them.",
        ],
      },
      {
        h: "HTML vs JSX: every difference that matters",
        body: [
          {
            table: {
              columns: ["HTML", "JSX", "Handled?"],
              rows: [
                ["class=\"…\"", "className=\"…\"", "Yes"],
                ["for=\"…\"", "htmlFor=\"…\"", "Yes"],
                ["style=\"color: red; font-size: 12px\"", "style={{ color: \"red\", fontSize: \"12px\" }}", "Yes"],
                ["<img>, <br>, <input>, <hr>, <meta>", "<img />, <br />, …", "Yes"],
                ["tabindex, readonly, maxlength, colspan, srcset", "tabIndex, readOnly, maxLength, colSpan, srcSet", "Yes"],
                ["onclick, onchange, onsubmit", "onClick, onChange, onSubmit", "Name yes; the value must become a function"],
                ["stroke-width, fill-rule, viewbox, xlink:href", "strokeWidth, fillRule, viewBox, xlinkHref", "Yes"],
                ["<!-- comment -->", "{/* comment */}", "Yes"],
                ["data-*, aria-*", "Unchanged (JSX keeps them)", "Yes"],
                ["<script> contents", "Move into the component or a hook", "No"],
              ],
            },
          },
          "Vendor prefixes are camelCased the React way: -webkit-transition becomes WebkitTransition, and -ms-transform becomes msTransform, with a lowercase ms as React expects.",
        ],
      },
      {
        h: "After converting: common fixes",
        body: [
          {
            list: [
              "**One parent element.** A component returns one root. Wrap siblings in <>…</>.",
              "**Curly braces in text.** A literal { or } in your text must be written as {\"{\"} in JSX.",
              "**Numbers in styles.** \"8px\" works as it is. React also accepts the plain number 8 for pixel values.",
              "**Forms.** value without onChange makes React warn about a read-only field. Use defaultValue for uncontrolled inputs.",
              "**Self-closed non-void tags** such as <path/> already work in JSX and are left as they are.",
            ],
          },
          "If the HTML arrives minified, tidy it first with the HTML Formatter so the JSX is readable. To move content the other way, out of HTML and into Markdown, use HTML to Markdown.",
        ],
      },
      {
        h: "Do I need to convert JSX back to HTML?",
        body: [
          "Not by hand. Browsers can't run JSX directly: a build tool (Vite, Next.js, or Babel on its own) compiles it into JavaScript, and React renders that into HTML in the browser. To get static HTML from React components, render them on the server or use your framework's static export, for example renderToStaticMarkup from react-dom/server. If an AI assistant gave you a .jsx file and you want to open it as a web page, it has to go through a React setup first: paste it into a Vite React project, or a sandbox such as StackBlitz or CodeSandbox.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert HTML to JSX?", a: "Paste the HTML into this converter. It changes class to className and for to htmlFor, turns inline styles into objects, camelCases attributes such as tabIndex, onClick and strokeWidth, self-closes void tags such as <img /> and converts comments. Then copy the JSX into your component." },
      { q: "What is the difference between HTML and JSX?", a: "JSX is a JavaScript syntax extension that looks like HTML. The main differences: class is className, for is htmlFor, style takes an object, attributes are camelCased, every tag must be closed, a component returns one root element, and {…} contains JavaScript expressions." },
      { q: "Why do I need className instead of class in React?", a: "JSX compiles to JavaScript, and class is a reserved word in JavaScript. React uses the DOM property name className instead. For the same reason, for becomes htmlFor." },
      { q: "Does it convert SVG to JSX?", a: "Yes. SVG attributes with hyphens are camelCased: stroke-width becomes strokeWidth, fill-rule fillRule, clip-path clipPath, and xlink:href xlinkHref. viewBox gets the right case too. You can paste an icon straight from a design tool and use it as a React component." },
      { q: "How do I convert HTML to JSX in VS Code?", a: "VS Code has no built-in command for it. Extensions such as “html to JSX” add one, or you can paste the HTML here, copy the result and paste it back. Since nothing is uploaded, it's safe for private code." },
      { q: "Why does onclick become onClick=\"go()\" and not work?", a: "The converter renames the attribute, but the value is JavaScript that must become a function reference. Change onClick=\"go()\" to onClick={go} or onClick={() => go()}. React doesn't run string event handlers." },
    ],
  },

  "image-padding": {
    title: "Add Padding to Image Online (White or Clear)",
    description: "Add an even border of space around any image: white, any colour, or transparent. Batch-process JPG, PNG, WebP and HEIC. Free and private, in your browser.",
    intro: [
      "Padding is empty space around an image. It gives a product photo breathing room on a marketplace, stops a logo touching the edge of its icon, gives a screenshot a margin in a document, or adds a white edge for printing. Opening an editor and resizing the canvas by hand takes far longer than it should.",
      "Choose your images, set the padding in pixels, and pick a colour or tick Transparent. Each image is placed on a bigger canvas with the same space on all four sides; the photo itself is not resized or cropped. You can process several images at once, and nothing is uploaded.",
    ],
    steps: [
      "Drop one or more images: JPG, PNG, WebP, HEIC, AVIF, GIF, TIFF, BMP or SVG.",
      "Set Padding (px), the space added on each side. The default is 40.",
      "Pick a colour (white by default) or tick Transparent padding.",
      "Choose Save as (same format, JPG, PNG, WebP or AVIF) and download. Files are named like photo-padded.jpg.",
    ],
    sections: [
      {
        h: "How the size changes",
        body: [
          "The padding is added to every side, so each dimension grows by twice the padding:",
          {
            table: {
              columns: ["Original", "Padding", "Result"],
              rows: [
                ["1080 × 1080", "40 px", "1160 × 1160"],
                ["1920 × 1080", "100 px", "2120 × 1280"],
                ["512 × 512 (logo)", "64 px", "640 × 640"],
                ["800 × 600", "0 px", "800 × 600 (unchanged)"],
              ],
            },
          },
          "Because the padding is the same in pixels on every side, a wide image stays wide. To pad an image out to a particular shape, such as a square for Instagram or 9:16 for Stories, use Change Aspect Ratio (Pad). It works out uneven padding for you.",
        ],
      },
      {
        h: "Transparent vs coloured padding",
        body: [
          {
            list: [
              "**Transparent** padding is always saved as PNG, because JPG can't store transparency. Use it for logos, icons and stickers that will sit on different backgrounds.",
              "**White** padding is the standard for product photos on Amazon, eBay and Etsy, and for printing.",
              "**Any colour:** match a brand colour or a slide background so the image looks set into the page.",
              "Transparent areas already in a PNG stay transparent with transparent padding. With a colour picked, the whole canvas is filled with that colour first, so existing transparent areas take on the colour too. To do only that fill, without adding space, use Change Image Background Color.",
            ],
          },
          "For a solid frame that reads as a border rather than space, use Add Border to Image. The result looks the same, but its options are designed around a border's width and colour.",
        ],
      },
      {
        h: "Padding in HTML/CSS, Word, Figma and InDesign",
        body: [
          "If the image only needs space on a web page, you don't have to change the file. In CSS, padding sits inside the image's background and margin sits outside it:",
          { code: "img.padded {\n  padding: 20px;          /* space inside, shows the background */\n  background: #ffffff;\n  margin: 16px;           /* space outside, between elements */\n}" },
          {
            table: {
              columns: ["App", "How"],
              rows: [
                ["Microsoft Word", "Select the picture → Wrap Text → More Layout Options → “Distance from text” to set space around it"],
                ["Figma", "Put the image in a frame with auto layout and set the frame's padding"],
                ["InDesign", "Object → Text Wrap sets an offset, or make the frame larger than the image"],
                ["Python (Pillow)", "ImageOps.expand(img, border=40, fill=\"white\")"],
              ],
            },
          },
          "If you need the padding inside the file itself, for uploads, marketplaces, app icons or social posts, use this tool.",
        ],
      },
    ],
    faq: [
      { q: "How do I add padding to an image?", a: "Drop the image into this tool, set the padding in pixels, choose white, another colour or transparent, and download. The same amount of space is added on all four sides without resizing or cropping the picture." },
      { q: "How do I add white space around a picture online?", a: "Use this tool with the colour set to white (the default). Set the padding to the width of white edge you want. 40 px adds 40 px on each side, so a 1000 × 1000 photo becomes 1080 × 1080." },
      { q: "How do I add transparent padding to a PNG?", a: "Tick Transparent padding. The image is saved as a PNG with a see-through margin, which is ideal for logos and icons that need breathing room without a coloured box around them." },
      { q: "What is the difference between padding and margin?", a: "In CSS, padding is space inside an element's edge, filled with its background. Margin is space outside it, between it and other elements. In an image file there's no such distinction: padding means extra pixels around the picture." },
      { q: "Can I add padding to just one side?", a: "This tool adds the same padding on all four sides. To pad unevenly so an image reaches a target shape, such as a square or 16:9, use Change Aspect Ratio (Pad), which centres the image and adds the space where it's needed." },
      { q: "Can I add padding to many images at once?", a: "Yes. Drop in several images and each one gets the same padding and colour. Download them individually or together. Everything is processed in your browser, so private photos stay on your device." },
    ],
  },

  "knots-to-kmh": {
    updated: "2026-12-29",
    title: "Knots to km/h Converter (1 kn = 1.852 km/h)",
    description: "Convert knots to kilometres per hour instantly: 1 knot = 1.852 km/h exactly. Includes the reverse conversion, a quick reference table and knots to mph.",
    intro: [
      "Ships, aircraft and weather forecasts measure speed in knots, while road signs and most of the world use kilometres per hour. A knot is one nautical mile per hour, and since a nautical mile is exactly 1,852 metres, the conversion is clean: **1 knot = 1.852 km/h**.",
      "Enter a speed in knots and see it in km/h as you type, with the reverse conversion and a table of common values.",
    ],
    steps: [
      "Enter the speed in knots.",
      "Read the km/h value. The reverse line converts the same number from km/h to knots.",
      "Use the table for quick reference values: 1, 2, 5, 10, 20, 50 and 100 knots.",
    ],
    sections: [
      {
        h: "Formula and quick table",
        body: [
          { code: "km/h = knots × 1.852\nknots = km/h ÷ 1.852   (≈ km/h × 0.54)" },
          {
            table: {
              columns: ["Knots", "km/h", "mph", "Typical example"],
              rows: [
                ["1", "1.852", "1.151", "Slow drift"],
                ["5", "9.26", "5.75", "Sailing dinghy, light wind"],
                ["10", "18.52", "11.51", "Fresh breeze; small motorboat"],
                ["20", "37.04", "23.02", "Cargo ship cruising; strong wind"],
                ["34", "62.97", "39.13", "Gale force (Beaufort 8)"],
                ["50", "92.6", "57.54", "Fast ferry or powerboat"],
                ["64", "118.53", "73.65", "Hurricane force (Beaufort 12)"],
                ["100", "185.2", "115.08", "Hurricane gusts"],
                ["140", "259.28", "161.11", "Typical airliner landing speed"],
                ["450", "833.4", "517.85", "Airliner cruising speed"],
              ],
            },
          },
          "A handy mental shortcut is to double the knots and take off 7%: 20 kn → 40 − 2.8 ≈ 37 km/h. For mph, add 15%: 20 kn ≈ 23 mph.",
        ],
      },
      {
        h: "Why knots?",
        body: [
          "A nautical mile was defined as one minute of latitude, a sixtieth of a degree, so one knot is roughly one minute of latitude per hour. Navigators can read distances straight off a chart's latitude scale, which is why aviation, shipping and meteorology still use knots worldwide. Since 1929 the international nautical mile has been fixed at exactly 1,852 m, which is what makes the 1.852 factor exact.",
          "The name comes from the old “chip log”: sailors threw a wooden board overboard on a rope with knots tied at regular intervals and counted how many knots ran out in a set time.",
        ],
      },
      {
        h: "Other speed conversions",
        body: [
          "For every speed unit at once (knots, mph, km/h, m/s, ft/s and Mach), use the Speed Converter. For single pairs, see mph to km/h, km/h to mph and m/s to km/h. To work out how long a passage takes at a given speed, use the Speed, Distance & Time Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How many km/h is 1 knot?", a: "Exactly 1.852 km/h. A knot is one nautical mile per hour, and the international nautical mile is defined as 1,852 metres." },
      { q: "How do I convert knots to km/h?", a: "Multiply by 1.852. For example, 25 knots × 1.852 = 46.3 km/h. To go back, divide km/h by 1.852, or multiply by about 0.54." },
      { q: "How far is 30 knots in kilometres?", a: "A speed alone cannot tell you the distance. At 30 knots you cover 55.56 km in an hour. For 20 minutes, multiply 55.56 by 20/60 to get 18.52 km. This assumes a constant speed over the ground." },
      { q: "Is a knot faster than a mph?", a: "Yes. 1 knot = 1.151 mph, because a nautical mile (1,852 m) is longer than a statute mile (1,609.344 m). So 20 knots is about 23 mph." },
      { q: "Why do planes and ships use knots instead of km/h?", a: "Because a nautical mile is tied to the Earth's latitude, one minute of latitude, which makes chart navigation simple. International aviation and maritime rules standardised on knots and nautical miles, so pilots, sailors and weather services use them everywhere." },
      { q: "How fast is 100 knots in km/h?", a: "100 knots = 185.2 km/h, or about 115 mph. Wind at that speed is well into hurricane strength; for a light aircraft, it is a typical cruising speed." },
    ],
  },

  "fake-data-generator": {
    title: "Fake Data Generator: Mock JSON, CSV & SQL",
    description: "Generate realistic fake test data (names, emails, phones, addresses, dates, prices, UUIDs) as JSON, CSV or SQL inserts. Up to 5,000 rows. Safely fictional.",
    intro: [
      "Developers, testers and analysts need believable data that isn't real: to fill a database for a demo, test an import, populate a UI mock-up, load-test an API, or practise SQL and spreadsheets. Real customer data is off-limits, and typing “test1, test2” makes screens look wrong and hides bugs.",
      "List the fields you want, choose how many rows (up to 5,000) and pick JSON, CSV or SQL INSERT statements. The data looks realistic but is fictional by design: every email uses example.com, phone numbers use the fictional 555 code, and IP addresses come from a range reserved for documentation. A test can never email, call or reach a real person.",
    ],
    steps: [
      "Type the fields, separated by commas, for example id,name,email,phone,city,company,date. The full list of fields is below.",
      "Set Rows, from 1 to 5,000.",
      "Choose the format: JSON (an array of objects), CSV (with a header row) or SQL inserts.",
      "Copy the output or download it. Generate again for a fresh random set.",
    ],
    sections: [
      {
        h: "Available fields",
        body: [
          {
            table: {
              columns: ["Field", "What you get", "Sample"],
              rows: [
                ["id", "Random whole number below 1,000,000", "196096"],
                ["uuid", "Random UUID v4", "6e6d2079-f584-407e-8cfa-19b46a597c5e"],
                ["name / first_name / last_name", "From a diverse international list", "Amara Dubois"],
                ["email", "first.last + number @example.com", "mei.rahman58@example.com"],
                ["phone", "+1-555 format", "+1-555-052-0558"],
                ["city", "World cities", "Brisbane"],
                ["address", "House number + street", "(random each run)"],
                ["company", "Fictional company names", "Northwind Traders"],
                ["date", "YYYY-MM-DD, 2015–2025", "2024-01-15"],
                ["age", "18–87", "43"],
                ["price", "1.00–999.99", "482.97"],
                ["boolean", "true / false", "false"],
                ["url", "https://example.com/…", "(random each run)"],
                ["ip", "192.0.2.x (documentation range)", "192.0.2.230"],
                ["color", "Hex colour", "#71ee21"],
              ],
              caption: "Samples are real output from the generator.",
            },
          },
          "Each field is generated independently. That means the email doesn't match the name in the same row (“Amara Dubois” might get mei.rahman58@example.com), and id is random, so in large sets it can repeat. If you need a unique key, use uuid.",
        ],
      },
      {
        h: "The three output formats",
        body: [
          "**JSON:** an array of objects. Numbers and booleans are typed, the rest are strings. Ready for fixtures, mock APIs and front-end prototypes.",
          { code: "[\n  {\n    \"id\": 196096,\n    \"name\": \"Amara Dubois\",\n    \"email\": \"mei.rahman58@example.com\",\n    \"phone\": \"+1-555-052-0558\",\n    \"city\": \"Brisbane\",\n    \"company\": \"Northwind Traders\",\n    \"date\": \"2024-01-15\"\n  }\n]" },
          "**CSV:** a header row followed by one line per record. Values containing commas or quotes are quoted correctly. Opens in Excel and Google Sheets.",
          { code: "uuid,first_name,age,price,boolean\n6e6d2079-f584-407e-8cfa-19b46a597c5e,Hannah,43,482.97,false\n8f0e277a-d6c9-4aa8-a1cb-7b9301429cfa,Mira,85,80.33,true" },
          "**SQL inserts:** one INSERT per row into a table named people. Strings are quoted, with apostrophes escaped; numbers and booleans are not quoted. Rename the table to match yours.",
          { code: "INSERT INTO people (name, email, ip, color) VALUES ('Hana Gill', 'aiko.petrov68@example.com', '192.0.2.230', '#71ee21');" },
        ],
      },
      {
        h: "Why “safely fictional” matters",
        body: [
          {
            list: [
              "**example.com** is reserved by the internet standards body (RFC 2606) for exactly this purpose, so test emails go nowhere.",
              "**555** numbers are the long-standing convention for fictional phone numbers in North America.",
              "**192.0.2.0/24** is TEST-NET-1, reserved for documentation (RFC 5737), so traffic to it never reaches a real machine.",
              "Using fake data in development and demos keeps you on the right side of privacy rules such as GDPR, which apply to real personal data wherever it is copied.",
            ],
          },
          "This data is for testing software, not for deceiving people. Don't use it to fill in surveys, sign-up forms, research data or anything someone will rely on as genuine.",
        ],
      },
      {
        h: "Related generators",
        body: [
          "For names only, use the Random Name Generator. For placeholder paragraphs, use the Lorem Ipsum Generator. For a batch of unique IDs, use the UUID Generator. To turn the CSV output into SQL with your own table name and column types, use CSV to SQL. To convert the JSON to a spreadsheet, use JSON to CSV.",
        ],
      },
    ],
    faq: [
      { q: "How do I generate fake data for testing?", a: "List the fields you need (for example name,email,phone,city), set the number of rows and pick JSON, CSV or SQL. The tool creates realistic but fictional records you can paste into fixtures, import into a database or open in a spreadsheet." },
      { q: "Is the fake data safe to use?", a: "Yes, for testing. Emails use example.com, phones use the fictional 555 code, and IPs come from the 192.0.2.x documentation range, so nothing in it can reach a real person or server. Names and cities are realistic, but they are combined at random." },
      { q: "Can I generate fake data in CSV for Excel?", a: "Yes. Choose CSV and download the result. It has a header row and correctly quoted values, so it opens directly in Excel, Google Sheets or Numbers." },
      { q: "How many rows can I generate?", a: "Up to 5,000 per run. Generate again for more; each run is a new random set. For millions of rows, use a library such as Faker in your own code." },
      { q: "How do I create fake data in Python or JavaScript?", a: "In Python, the Faker package (pip install faker) does it: Faker().name(), .email() and so on. In JavaScript, @faker-js/faker does the same job. This tool is quicker when you just need a file of sample rows without writing code." },
      { q: "Can I use this to fill out surveys or fake research data?", a: "No. It's built for testing software and demos. Submitting invented data to surveys, studies or forms as if it were real misleads the people relying on it, and may break their terms or the law." },
    ],
  },
};
