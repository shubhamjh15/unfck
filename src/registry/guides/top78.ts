import type { Guide } from "./types";

/** Batch 78 (CSS, query and port outputs are real; studio details from the components). */
export const TOP_GUIDES_78: Record<string, Guide> = {
  "css-validator": {
    title: "CSS Syntax Checker: Find Errors by Line",
    description: "Check CSS for syntax errors, such as a missing semicolon, a broken rule or an unclosed brace, with line and column numbers. Private, in your browser.",
    intro: [
      "One missing semicolon or unclosed brace can silently break every rule after it. Browsers don't report CSS errors; they skip what they can't parse, so the symptom is “my styles don't apply” with no clue why.",
      "Paste CSS and get every syntax error with its line and column, plus a count of unbalanced braces. It parses the stylesheet with csso's CSS parser, so it catches real syntax problems. It doesn't check whether property names exist or which browsers support them.",
    ],
    steps: [
      "Paste the CSS.",
      "Read the number of syntax errors and the table of line, column and message.",
      "Fix the first error and check again. One mistake often causes the errors that follow it.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "1  .card {\n2    color: red\n3    padding: 10px;\n4  }\n5  .btn { margin: 0 }\n6  .x { width: calc(100% - ); }\n7  .y {" },
          {
            table: {
              columns: ["Line", "Column", "Error"],
              rows: [
                ["3", "10", "Parse error: Unexpected input"],
                ["—", "—", "1 unclosed {"],
              ],
            },
          },
          "The missing semicolon after “color: red” shows up on line 3, where “padding: 10px” runs into it: the error is reported where the parser got confused, often one line after the real mistake. The .y rule at the end is never closed. Line 5 is fine, since the last declaration in a rule doesn't need a semicolon.",
        ],
      },
      {
        h: "What it checks and what it doesn't",
        body: [
          {
            table: {
              columns: ["Checked", "Not checked"],
              rows: [
                ["Missing semicolons and colons between declarations", "Unknown or misspelled property names (colr: red)"],
                ["Unbalanced { } braces", "Invalid values (color: rede)"],
                ["Broken selectors and at-rules", "The contents of calc() expressions"],
                ["Unexpected characters", "Browser support (use caniuse.com)"],
              ],
            },
          },
          "For property and value checks, use the W3C CSS Validator (jigsaw.w3.org/css-validator) or Stylelint in your editor. VS Code also underlines unknown properties. Once the syntax is clean, tidy the file with the CSS Formatter or shrink it with the CSS Minifier.",
        ],
      },
      {
        h: "CSS syntax in 30 seconds",
        body: [
          { code: "selector {\n  property: value;\n  property: value;   /* the last semicolon is optional, but keep it */\n}\n\n@media (max-width: 600px) {\n  .card { padding: 8px; }\n}" },
          "Link a stylesheet from HTML with <link rel=\"stylesheet\" href=\"styles.css\"> inside <head>. Check the browser's DevTools Network tab: a 404 there is another common reason styles don't apply.",
        ],
      },
    ],
    faq: [
      { q: "How do I check my CSS for errors?", a: "Paste it here to get syntax errors with line and column numbers, plus unbalanced braces. For unknown properties and invalid values, use the W3C CSS Validator or Stylelint." },
      { q: "Why are my CSS styles not working?", a: "Common causes are a syntax error (a missing ; or }) that makes the browser skip the following rules, a selector that doesn't match, a more specific rule overriding yours, or the stylesheet not loading at all. Check the syntax here, then inspect the element in DevTools." },
      { q: "Does it flag misspelled properties?", a: "No. It checks syntax only, so colr: red parses fine. Use the W3C validator, Stylelint or your editor's CSS language support to catch unknown properties." },
      { q: "Why is the error on the wrong line?", a: "The parser reports the point where it got confused, which is often just after the real mistake. A missing semicolon is usually reported on the next line." },
      { q: "Does it support SCSS or LESS?", a: "No. Nesting, variables and mixins aren't plain CSS, so they show as errors. Check SCSS with the SCSS Formatter, which reports syntax errors when it can't parse." },
      { q: "Is my CSS uploaded?", a: "No. Parsing happens in your browser." },
    ],
  },

  "query-string-builder": {
    title: "Query String Builder: JSON to URL Params",
    description: "Build a URL query string from a JSON object: values are encoded, arrays become repeated keys, and you can attach it to a base URL. ?q=red+shoes&size=9&size=10.",
    intro: [
      "Building URLs by hand means remembering to encode spaces, accents, & and = in every value, and deciding how to send lists. Get one wrong and the server reads a different value, or none at all.",
      "Write the parameters as a JSON object and get a correctly encoded query string, attached to a base URL if you give one. Arrays become repeated keys (size=9&size=10), null values are skipped, and nested objects are sent as JSON text. Encoding follows the browser's URLSearchParams, the same as front-end code.",
    ],
    steps: [
      "Enter the parameters as JSON: {\"q\": \"red shoes\", \"page\": 2}.",
      "Optionally enter a base URL. If it already has a ?, the new parameters are added with &.",
      "Copy the full URL or the query string.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "Base: https://shop.example.com/search\n{ \"q\": \"red shoes\", \"size\": [9, 10], \"name\": \"José\",\n  \"filter\": { \"min\": 5 }, \"empty\": null, \"page\": 2 }" },
          { code: "https://shop.example.com/search?q=red+shoes&size=9&size=10&name=Jos%C3%A9&filter=%7B%22min%22%3A5%7D&page=2" },
          {
            list: [
              "The space in “red shoes” became +, form-style encoding that servers read as a space.",
              "é became %C3%A9 (UTF-8).",
              "The array became repeated keys, and null (empty) was left out.",
              "The nested object was sent as encoded JSON text.",
            ],
          },
        ],
      },
      {
        h: "Arrays: which style does your server expect?",
        body: [
          {
            table: {
              columns: ["Style", "Example", "Used by"],
              rows: [
                ["Repeated keys (this tool)", "size=9&size=10", "Most frameworks: Express, Flask, Django, Go, ASP.NET"],
                ["Brackets", "size[]=9&size[]=10", "PHP and Rails. Write the key as \"size[]\" in your JSON"],
                ["Comma list", "size=9,10", "Some APIs. Write the value as \"9,10\" in your JSON"],
              ],
            },
          },
          "To read a query string back into a table and JSON, use the Query String Parser. For campaign tracking links, the UTM Link Builder fills in utm_source, utm_medium and the rest for you. To encode a single value, use the URL Encoder.",
        ],
      },
      {
        h: "Building query strings in code",
        body: [
          { code: "// JavaScript\nconst url = new URL(\"https://shop.example.com/search\");\nurl.searchParams.set(\"q\", \"red shoes\");\n[9, 10].forEach(s => url.searchParams.append(\"size\", s));\n\n# Python\nfrom urllib.parse import urlencode\nurlencode({\"q\": \"red shoes\", \"size\": [9, 10]}, doseq=True)\n\n// C# (.NET)\nQueryHelpers.AddQueryString(\"https://x/search\", new Dictionary<string, string?> { [\"q\"] = \"red shoes\" });\n\n// Java (Spring)\nUriComponentsBuilder.fromUriString(base).queryParam(\"q\", \"red shoes\").encode().toUriString();" },
          "URLSearchParams encodes a space as +, which is standard for query strings. Some strict APIs expect %20 instead; replace + with %20 if yours does.",
        ],
      },
    ],
    faq: [
      { q: "How do I build a URL query string?", a: "Enter the parameters as a JSON object, optionally with a base URL, and copy the result. Values are URL-encoded, arrays become repeated keys, and null values are skipped." },
      { q: "How do I add query parameters in JavaScript?", a: "Use the URL API: const u = new URL(base); u.searchParams.set(\"q\", \"cats\"); then u.toString(). For several values for one key, use searchParams.append." },
      { q: "How are arrays sent in a query string?", a: "Here, as repeated keys: size=9&size=10. If your server expects size[]=9&size[]=10 (PHP, Rails), name the key \"size[]\" in the JSON." },
      { q: "Why is a space encoded as + instead of %20?", a: "In query strings, + is the traditional form encoding for a space, and servers decode it back. %20 is also valid. Replace + with %20 if an API insists on it." },
      { q: "How do I build a query string in Python?", a: "urllib.parse.urlencode(params, doseq=True); doseq=True expands lists into repeated keys. With requests, pass params={...} and it builds the string for you." },
      { q: "Can I add parameters to a URL that already has some?", a: "Yes. If the base URL already contains ?, the new parameters are appended with & instead of starting a new query string." },
    ],
  },

  "port-number-reference": {
    title: "Port Number Reference: Common TCP/UDP Ports",
    description: "Look up common TCP and UDP port numbers and their services: 22 SSH, 443 HTTPS, 5432 PostgreSQL, 3000 dev servers and 60 more. Search by number or name.",
    intro: [
      "Firewall rules, Docker port mappings, cloud security groups and “connection refused” errors all come down to port numbers. Which port does PostgreSQL use? Is 8443 HTTPS? What's on 6379?",
      "Search by port number or service name. The table covers 60 commonly used ports, each with its protocol (TCP, UDP or both) and service: from FTP, SSH and DNS through email, databases, Kubernetes and common development servers.",
    ],
    steps: [
      "Type a port number (443) or a service (ssh, postgres, redis).",
      "Read the matching rows: port, protocol, service.",
      "Leave the box empty to browse the whole list.",
    ],
    sections: [
      {
        h: "The ports you'll look up most",
        body: [
          {
            table: {
              columns: ["Port", "Protocol", "Service"],
              rows: [
                ["22", "TCP", "SSH, SFTP, SCP"],
                ["25 / 587 / 465", "TCP", "SMTP (relay / submission / submission over TLS)"],
                ["53", "TCP/UDP", "DNS"],
                ["80", "TCP", "HTTP"],
                ["443", "TCP/UDP", "HTTPS (UDP for HTTP/3 QUIC)"],
                ["3306", "TCP", "MySQL / MariaDB"],
                ["5432", "TCP", "PostgreSQL"],
                ["6379", "TCP", "Redis"],
                ["27017", "TCP", "MongoDB"],
                ["3000 / 5173 / 8080", "TCP", "Common dev servers (Node, Vite, alt HTTP)"],
                ["3389", "TCP", "Remote Desktop (RDP)"],
                ["6443", "TCP", "Kubernetes API"],
              ],
            },
          },
          "Search matches any part of the text, so “443” also finds 6443 and 8443. That's handy for spotting related alternates.",
        ],
      },
      {
        h: "Port number ranges",
        body: [
          {
            list: [
              "**0–1023: well-known ports.** Assigned by IANA to core services (HTTP, SSH, DNS). Binding to them needs admin or root rights on most systems.",
              "**1024–49151: registered ports.** Assigned to specific applications, such as databases and game servers.",
              "**49152–65535: dynamic or ephemeral ports.** Picked automatically for the client side of connections.",
            ],
          },
          "A port number alone doesn't guarantee which service is listening; anything can run on any port. Check what's actually listening on your machine:",
          { code: "# Linux\nsudo ss -tulpn | grep :5432\n# macOS\nlsof -iTCP:3000 -sTCP:LISTEN\n# Windows\nnetstat -ano | findstr :443" },
        ],
      },
      {
        h: "Security notes",
        body: [
          "Ports such as 23 (Telnet), 21 (FTP), 3389 (RDP), 3306, 5432, 6379 and 27017 should never be open to the whole internet. Restrict them to known IPs, a VPN or a private network. Many breaches start with a database or Redis instance exposed on its default port. For HTTP response codes, see the HTTP Status Code Reference. For file content types, use the MIME Type Lookup.",
        ],
      },
    ],
    faq: [
      { q: "What port does SSH use?", a: "TCP port 22, which also carries SFTP and SCP. Servers sometimes move SSH to another port to reduce automated scanning noise, but 22 is the default." },
      { q: "What is port 443 used for?", a: "HTTPS: web traffic encrypted with TLS. HTTP/3 also uses port 443, but over UDP (QUIC). Plain HTTP uses port 80." },
      { q: "What port does PostgreSQL / MySQL use?", a: "PostgreSQL uses 5432, and MySQL and MariaDB use 3306. Redis uses 6379, MongoDB 27017, and Microsoft SQL Server 1433." },
      { q: "What's the difference between TCP and UDP ports?", a: "They're separate number spaces for two protocols. TCP is connection-based and reliable (web, SSH, databases). UDP is connectionless and faster (DNS, video calls, games, QUIC). A service can use either or both." },
      { q: "How do I check which ports are open on my computer?", a: "Linux: ss -tulpn. macOS: lsof -iTCP -sTCP:LISTEN. Windows: netstat -ano. These list listening ports and the process using each one." },
      { q: "Which ports are well-known ports?", a: "0 to 1023. They're assigned by IANA to standard services and usually need administrator rights to bind to. 1024–49151 are registered ports, and 49152–65535 are dynamic ports." },
    ],
  },

  "screenshot-studio": {
    title: "Screenshot Studio: Beautiful Screenshots Free",
    description: "Turn plain screenshots into polished visuals: window frames, mesh backgrounds, soft shadows, 3D tilt, arrows, redaction and exact social sizes. Free.",
    intro: [
      "A raw screenshot in a tweet, launch post, README or slide looks unfinished. Designers spend minutes in Figma adding a background, a window frame and a shadow every time. Screenshot Studio does all of that in seconds, and it's free, without watermarks.",
      "Paste a screenshot (Ctrl+V), drop it or open it. Wrap it in a macOS, Windows, browser, phone or glass frame, and put it on a mesh, gradient, solid, blurred or custom background, with a real soft shadow and optional 3D perspective tilt. Then mark it up with arrows, boxes, highlights, numbered steps, text and pixelation that genuinely removes sensitive content. Export pixel-exact sizes for X, LinkedIn, Instagram, Product Hunt, Dribbble, YouTube or Open Graph, at up to 4× resolution. Everything happens in your browser tab.",
    ],
    steps: [
      "Paste a screenshot (Ctrl+V or Cmd+V), drop it, or open a file.",
      "Pick a Look, or set the background, frame, layout and perspective in the right-hand panel.",
      "Annotate with the tools on the left: arrows, boxes, text, numbered steps, redaction. Hold Shift to snap angles.",
      "Choose an export size and download as PNG, JPG or WebP, or copy straight to your clipboard.",
    ],
    sections: [
      {
        h: "Export sizes built in",
        body: [
          {
            table: {
              columns: ["Preset", "Size"],
              rows: [
                ["X / Twitter post", "1600 × 900"],
                ["Open Graph (link previews)", "1200 × 630"],
                ["LinkedIn post", "1200 × 627"],
                ["Instagram portrait / square", "1080 × 1350 / 1080 × 1080"],
                ["Story / Reel", "1080 × 1920"],
                ["Dribbble shot", "1600 × 1200"],
                ["Product Hunt gallery", "1270 × 760"],
                ["YouTube thumbnail", "1280 × 720"],
                ["Wallpaper 4K", "3840 × 2160"],
                ["Ratios", "Auto, 16:9, 4:3, 3:2, 1:1, 4:5, 9:16, 21:9"],
              ],
            },
          },
          "Exporting at 2× or 4× gives crisp results on high-resolution screens and in print. Very large exports, over about 16,000 px per side, can exceed what a browser can draw, so pick a smaller scale if an export fails.",
        ],
      },
      {
        h: "Redaction that actually hides things",
        body: [
          "Blurring an email address or API key isn't always safe: light blurs can sometimes be reversed or guessed. Screenshot Studio's pixelation is drawn into the exported pixels, so the original text isn't in the file. Use it generously on emails, names, tokens, account numbers and faces before you share. Check the exported file, not just the editor view.",
        ],
      },
      {
        h: "Tips for screenshots that look designed",
        body: [
          {
            list: [
              "**Capture at high resolution:** use a Retina or HiDPI screen, or zoom your browser to 125–150% before capturing.",
              "**Crop tightly** to the part that matters, then let the background and padding frame it.",
              "**Match the background to your brand** colours, or use a subtle mesh, so the UI stays the hero.",
              "**One message per image:** a single arrow or a few numbered steps beat a crowd of annotations.",
              "**Use 3D tilt sparingly:** a slight perspective adds depth. Too much makes the text hard to read.",
            ],
          },
          "For code snippets, Code to Image turns code into a styled image. For general photo edits, use the Photo Editor. To shrink exports for the web, use the Image Compressor. To change dimensions afterwards, use the Image Resizer.",
        ],
      },
      {
        h: "Screenshot Studio vs other tools",
        body: [
          "It covers the same ground as paid screenshot beautifiers: frames, backgrounds, shadows, social sizes and annotations. There's no account, watermark or upload, and no limit on exports. Your screenshot never leaves your device, which matters when it shows a dashboard, customer data or unreleased features.",
        ],
      },
    ],
    faq: [
      { q: "How do I make a screenshot look professional?", a: "Paste it into Screenshot Studio, pick a Look (a background, window frame and shadow), choose an export size such as 1600×900 for X, and download. Crop tightly first and capture at high resolution for the sharpest result." },
      { q: "How do I add a background to a screenshot?", a: "Paste the screenshot, then choose a mesh, gradient, solid, blurred or custom-image background in the right-hand panel. Adjust padding, corner radius and shadow until it looks right." },
      { q: "Is pixelation safe for hiding sensitive information?", a: "Yes, as done here: the pixelated area is drawn into the exported image, so the original text isn't stored in the file. Always check the exported file before sharing." },
      { q: "What size should a screenshot be for Twitter/X or LinkedIn?", a: "1600 × 900 for X, 1200 × 627 for LinkedIn posts, and 1200 × 630 for link previews (Open Graph). All are one-click export presets." },
      { q: "Is there a watermark or sign-up?", a: "No. Screenshot Studio is free, needs no account, adds no watermark, and runs entirely in your browser." },
      { q: "Can I paste a screenshot directly?", a: "Yes. Take a screenshot (Win+Shift+S on Windows, Cmd+Shift+4 on a Mac, which copies with Ctrl held), then press Ctrl+V or Cmd+V in the studio." },
    ],
  },

  "screen-info": {
    title: "Screen Resolution Checker: What's My Display?",
    description: "See your screen resolution in CSS and physical pixels, device pixel ratio, viewport size, colour depth, HDR and wide-gamut (P3) support.",
    intro: [
      "“What's my screen resolution?” has more than one answer. There's the resolution your operating system reports to websites, the physical pixels on the panel, the scaling between them (device pixel ratio), and the browser window's own size. Developers testing responsive designs, gamers, designers checking colour support and support teams all need these numbers.",
      "Open the Display info tab and your browser reports everything it knows: screen size in CSS pixels, physical resolution, device pixel ratio, current viewport, colour depth, whether the display supports HDR, whether it covers the P3 and Rec.2020 wide colour gamuts, orientation, and the number of touch points.",
    ],
    steps: [
      "Open the tool and choose Display info at the top.",
      "Read the values. Resize the window to see the viewport change.",
      "Use the other tabs for dead-pixel, uniformity and gradient tests.",
    ],
    sections: [
      {
        h: "What each value means",
        body: [
          {
            table: {
              columns: ["Value", "Meaning"],
              rows: [
                ["Screen (CSS pixels)", "The resolution websites see, after OS scaling. A 2560×1440 monitor at 150% scaling reports about 1707×960"],
                ["Physical pixels", "CSS size × pixel ratio: the panel's actual resolution, assuming normal browser zoom"],
                ["Device pixel ratio", "Physical pixels per CSS pixel: 1 on standard displays, 2 on Retina, 1.25–1.5 on scaled Windows laptops"],
                ["Viewport", "The browser window's content area: what your responsive CSS breakpoints react to"],
                ["Colour depth", "Bits per pixel, usually 24 (8 per channel); 30 or more for 10-bit displays"],
                ["HDR", "Whether the browser reports a high-dynamic-range display"],
                ["P3 / Rec.2020", "Wide colour gamuts: most Apple devices and modern phones cover P3"],
                ["Touch points", "0 on a non-touch device; 5 or 10 on touchscreens"],
              ],
            },
          },
          "Browser zoom changes the pixel ratio: at 200% zoom the ratio doubles and the CSS size halves. Reset zoom (Ctrl+0 or Cmd+0) before trusting the physical resolution figure.",
        ],
      },
      {
        h: "Finding your monitor's native resolution",
        body: [
          {
            list: [
              "**Windows:** Settings → System → Display → “Display resolution” (the one marked Recommended is native), with Scale shown just above.",
              "**macOS:** Apple menu → About This Mac → More Info → Displays, or System Settings → Displays.",
              "**Phones:** physical resolution is in the spec sheet. Websites see the CSS size, typically 360–430 px wide.",
            ],
          },
          "To check your monitor's refresh rate, use the Refresh Rate Test. To hunt for stuck or dead pixels, use the Dead Pixel Test.",
        ],
      },
    ],
    faq: [
      { q: "What is my screen resolution?", a: "Open this tool and choose Display info. You'll see the resolution websites use (CSS pixels) and the physical resolution, which is CSS pixels multiplied by the device pixel ratio." },
      { q: "Why does my resolution look smaller than my monitor's?", a: "Your operating system is scaling the display. At 150% scaling, a 2560×1440 monitor reports about 1707×960 CSS pixels, and the physical figure shows the real 2560×1440." },
      { q: "What is device pixel ratio?", a: "The number of physical pixels per CSS pixel: 1 on standard screens, 2 or 3 on Retina and high-density phone screens. Websites use it to serve sharper images to high-density displays." },
      { q: "Does my display support HDR or P3?", a: "Display info reports HDR and P3/Rec.2020 support as the browser detects them. HDR may also need to be switched on in your OS display settings to be detected." },
      { q: "What is my viewport size?", a: "The inner size of the browser window, shown live as Viewport. It's what CSS media queries respond to, and it changes as you resize the window." },
      { q: "Why does the physical resolution change when I zoom?", a: "Browser zoom changes the device pixel ratio the page sees. Reset zoom to 100% for an accurate physical resolution." },
    ],
  },

  "color-studio": {
    title: "Color Studio: Online Color Picker & Palette Tool",
    description: "Pick colours with a screen eyedropper, convert HEX, RGB, HSL and OKLCH, check WCAG and APCA contrast, build shade scales and export palettes.",
    intro: [
      "Picking a colour is rarely one step. You choose it, convert it to the format your code needs, check that text on it is readable, find matching colours, build lighter and darker shades, and save the set somewhere. That usually means four different sites.",
      "Color Studio does all of it on one page. There's a saturation/brightness picker with hue and opacity sliders, and a screen eyedropper where your browser supports it. Every format (HEX, RGB, HSL, HWB, HSV, CMYK, Lab, OKLCH, OKLab) is one click from your clipboard. You get WCAG and APCA contrast against any background, with a suggested fix, OKLCH-based harmonies, and a 50–950 shade scale. Save colours to a palette and export it as CSS variables, a Tailwind config, JSON or a PNG.",
    ],
    steps: [
      "Drag in the picker, use the eyedropper, or type any colour (#ff6b35, rgb(…), oklch(…), coral).",
      "Check contrast against your background and apply the suggested fix if it fails.",
      "Click harmonies or shades to explore. Press + Save to collect colours.",
      "Export the palette as CSS variables, Tailwind config, JSON or PNG.",
    ],
    sections: [
      {
        h: "What's inside",
        body: [
          {
            table: {
              columns: ["Feature", "Details"],
              rows: [
                ["Picker", "Saturation/brightness square, hue and opacity sliders"],
                ["Eyedropper", "Pick any colour on your screen (Chrome and Edge; uses the browser's EyeDropper API)"],
                ["Formats", "HEX, RGB, HSL, HWB, HSV, CMYK, Lab, OKLCH, OKLab, each copied with one click"],
                ["Contrast", "WCAG 2 ratio (AA/AAA) and APCA Lc against a chosen background, with a suggested passing colour"],
                ["Harmonies", "Analogous, complementary, triadic, tetradic, split-complementary and monochromatic, computed in OKLCH for even-looking results"],
                ["Shade scale", "50–950 tints and shades, like Tailwind's, as clickable swatches"],
                ["Palette export", "CSS custom properties, Tailwind config, JSON or a PNG swatch sheet"],
              ],
            },
          },
        ],
      },
      {
        h: "Why OKLCH for harmonies and scales",
        body: [
          "In HSL, colours with the same “lightness” look very different: yellow at 50% is far brighter than blue at 50%. OKLCH is designed so that equal numbers look equally light, which makes harmonies balanced and shade scales evenly stepped. Modern CSS supports it directly, as in color: oklch(70% 0.15 40), in all current browsers.",
        ],
      },
      {
        h: "Contrast: WCAG vs APCA",
        body: [
          "WCAG 2's contrast ratio is the legal and audit standard: 4.5:1 for normal text and 3:1 for large text at level AA. APCA, developed for future accessibility guidelines, models perception more accurately, especially for dark mode and thin fonts. Color Studio shows both. Meet WCAG for compliance, and use APCA as a second opinion. For a dedicated check with large-text rules, use the Color Contrast Checker.",
          "For one-off conversions, use the Color Converter. To generate palettes from a base colour, use the Color Palette Generator. For a full Tailwind scale with config output, use the Tailwind Color Scale Generator. For gradients, use the CSS Gradient Generator.",
        ],
      },
    ],
    faq: [
      { q: "How do I pick a colour from my screen?", a: "Click the eyedropper in Color Studio (Chrome or Edge on desktop), then click anywhere on your screen, including outside the browser. The colour appears in every format. Firefox and Safari don't support the browser EyeDropper API yet." },
      { q: "How do I get the HEX code of a colour?", a: "Pick or type the colour, then click the HEX value to copy it. RGB, HSL, OKLCH and the other formats are right next to it." },
      { q: "How do I check if text colour has enough contrast?", a: "Set your text colour and background in Color Studio and read the WCAG ratio (aim for 4.5:1 or more for body text) and the APCA value. If it fails, use the suggested colour." },
      { q: "How do I export a colour palette for Tailwind?", a: "Save your colours to the palette, then choose the Tailwind config export. Copy it into tailwind.config.js, or into an @theme block for Tailwind v4." },
      { q: "What is OKLCH?", a: "A perceptual colour space with Lightness, Chroma and Hue. Equal lightness values look equally bright, which makes it ideal for palettes, shade scales and harmonies. CSS supports it natively: oklch(L C H)." },
      { q: "Is Color Studio free?", a: "Yes, with no account. It runs entirely in your browser, and your saved palette stays on your device." },
    ],
  },
};
