import type { Guide } from "./types";

/** Batch 68 (RTF, kebab, tab and double-struck outputs are real). */
export const TOP_GUIDES_68: Record<string, Guide> = {
  "rtf-to-text": {
    title: "RTF to Text: Convert Rich Text to Plain TXT",
    description: "Extract clean plain text from an .rtf file. Formatting codes, font tables and pictures are skipped; accents, quotes and dashes are decoded. Private.",
    intro: [
      "RTF (Rich Text Format) files come from WordPad, TextEdit, older Word versions, legal and medical systems, and many export features. Opened in a plain editor, they're a wall of codes like {\\rtf1\\ansi\\deff0{\\fonttbl… with your words buried inside.",
      "Choose an .rtf file and get just the text, as you'd read it in a word processor: paragraphs on their own lines, tabs kept, and special characters such as é, curly quotes and dashes decoded properly. Font tables, colour tables, document info, headers, footers and embedded pictures are skipped. Download the result as a .txt file. Nothing is uploaded.",
    ],
    steps: [
      "Choose the .rtf file.",
      "The plain text appears. Read it or copy it.",
      "Download it as a .txt file named after the original.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          "RTF source:",
          { code: "{\\rtf1\\ansi\\deff0{\\fonttbl{\\f0 Arial;}}{\\colortbl;\\red255\\green0\\blue0;}\\f0\\fs24 Hello \\b bold\\b0  world.\\par Caf\\'e9 \\u8212? done\\par {\\*\\generator Word;}\\tab Tabbed\\line next}" },
          "Plain text:",
          { code: "Hello bold world.\nCafé — done\n\tTabbed\nnext" },
          "The font and colour tables and the hidden generator note are gone. \\b and \\b0 (bold on and off) are dropped, and only the word remains. \\par and \\line become line breaks, \\tab becomes a tab, \\'e9 is decoded as é, and \\u8212? as an em dash.",
        ],
      },
      {
        h: "What's kept and what's dropped",
        body: [
          {
            table: {
              columns: ["RTF content", "Result"],
              rows: [
                ["Body text and paragraphs", "Kept, one paragraph per line"],
                ["Tabs and line breaks", "Kept"],
                ["Accented letters, symbols, Unicode (\\'xx, \\uN)", "Decoded to real characters"],
                ["Bold, italic, fonts, sizes, colours", "Dropped (it's plain text)"],
                ["Font, colour, style and list tables", "Skipped"],
                ["Headers and footers", "Skipped"],
                ["Embedded pictures and objects", "Skipped"],
                ["Hidden \\* destinations (generator info, bookmarks)", "Skipped"],
                ["Table cells", "Kept as text; the layout isn't preserved"],
              ],
            },
          },
        ],
      },
      {
        h: "Other ways to convert RTF to TXT",
        body: [
          {
            list: [
              "**Windows:** open the file in WordPad (or Word) → File → Save as → Plain text document. WordPad has been removed from the newest versions of Windows 11, which is one reason people look for an online converter.",
              "**Mac:** open it in TextEdit → Format → Make Plain Text (⇧⌘T) → save. Or in Terminal: textutil -convert txt file.rtf.",
              "**Python:** pip install striprtf, then from striprtf.striprtf import rtf_to_text; rtf_to_text(data).",
              "**C# / .NET:** load the RTF into a RichTextBox (WinForms) and read its .Text property, or use a library such as RtfPipe.",
            ],
          },
          "For other document formats, use Word to Text for .docx, ODT to Text for LibreOffice files and PDF to Text for PDFs. If you'd rather keep formatting, open the RTF in Word or Google Docs instead. Both open RTF directly.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert RTF to plain text?", a: "Choose the .rtf file here, then copy the text or download it as .txt. Formatting codes and embedded objects are removed and special characters are decoded. On a Mac you can also use TextEdit → Format → Make Plain Text; on Windows, WordPad or Word → Save as Plain text." },
      { q: "What is an RTF file?", a: "Rich Text Format, a document format Microsoft created in 1987. It stores text plus formatting as readable codes such as \\b for bold and \\par for a new paragraph. Almost every word processor can open it, which is why systems still use it for exports." },
      { q: "How do I convert RTF to TXT on a Mac?", a: "Open the file in TextEdit, choose Format → Make Plain Text, and save. Or run textutil -convert txt yourfile.rtf in Terminal. You can also drop the file here." },
      { q: "How do I convert RTF to text in Python?", a: "Install striprtf (pip install striprtf) and call rtf_to_text(rtf_string). It strips control words and decodes special characters, much like this tool." },
      { q: "Will accents and special characters survive?", a: "Yes. RTF's escaped characters, both \\'e9-style codes and \\u Unicode codes, are decoded, so é, ñ, €, curly quotes and dashes come out correctly in the text file." },
      { q: "Is my file uploaded?", a: "No. The RTF is read and parsed in your browser, so confidential documents stay on your device." },
    ],
  },

  "hreflang-generator": {
    title: "Hreflang Tag Generator for Multilingual SEO",
    description: "Generate hreflang link tags and XML sitemap entries for multilingual and multi-region sites. Codes are validated and x-default is supported.",
    intro: [
      "If your site has versions for different languages or countries (English, Spanish, UK English, US English), hreflang tags tell Google which version to show to which searcher. Without them, a UK visitor may land on your US prices, or Google may treat your translations as duplicate content.",
      "List each version as a language code and URL, one per line, and optionally set an x-default page. You get the complete set of <link rel=\"alternate\" hreflang> tags for your pages' <head>, plus the equivalent XML sitemap entries. Codes are checked, so a typo like en-uk or eng is caught before it reaches Google.",
    ],
    steps: [
      "Enter one version per line: language code, a space, then the full URL. For example: en https://example.com/ and en-gb https://example.com/uk/.",
      "Optionally set the x-default URL: the page for everyone else, often a language picker or your main version.",
      "Copy the <link> tags into the <head> of every version, or use the sitemap block instead.",
    ],
    sections: [
      {
        h: "Example output",
        body: [
          "Input:",
          { code: "en https://example.com/\nen-gb https://example.com/uk/\nes https://example.com/es/\nx-default (option) https://example.com/" },
          "Tags for the <head> of every version:",
          { code: "<link rel=\"alternate\" hreflang=\"en\" href=\"https://example.com/\" />\n<link rel=\"alternate\" hreflang=\"en-gb\" href=\"https://example.com/uk/\" />\n<link rel=\"alternate\" hreflang=\"es\" href=\"https://example.com/es/\" />\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://example.com/\" />" },
          "Or, in the sitemap, one <url> per version, each listing all the alternates, with xmlns:xhtml declared on <urlset>. Use one method, not both: both work, and the sitemap is easier to manage on large sites.",
        ],
      },
      {
        h: "Hreflang rules that trip people up",
        body: [
          {
            list: [
              "**Every version lists every version, including itself.** If the Spanish page links to English, the English page must link back to Spanish. Missing return links mean Google may ignore the set.",
              "**Codes:** a language from ISO 639-1 (en, es, de, pt), optionally a region from ISO 3166-1 (gb, us, br, mx). It's en-gb, not en-uk. A region alone (gb) is invalid. A script can be added: zh-hant.",
              "**Use absolute URLs** with https://, exactly as the pages are served, matching their canonical URLs.",
              "**Point to indexable pages:** not redirects, not noindex pages, and not pages whose canonical points elsewhere.",
              "**x-default** is for visitors who match none of the versions. It's optional but recommended.",
              "**hreflang is a hint, not a redirect.** Google uses it to pick which URL to show; it doesn't move visitors. Don't auto-redirect by IP either, because that can stop Google crawling your other versions.",
            ],
          },
          "The generator lowercases codes. hreflang is case-insensitive, so en-gb and en-GB are the same.",
        ],
      },
      {
        h: "Adding hreflang in WordPress and other platforms",
        body: [
          {
            list: [
              "**WordPress:** multilingual plugins (WPML, Polylang, TranslatePress) output hreflang automatically for translated pages. Don't add a second set by hand.",
              "**Shopify:** Shopify Markets and translated storefronts add hreflang for your published languages and markets.",
              "**Next.js:** set alternates.languages in the metadata export, and Next writes the tags.",
              "**Static sites:** paste the generated tags into each page template, changing nothing between versions. The block is identical on every version.",
            ],
          },
          "To produce a full sitemap.xml, use the Sitemap XML Generator. To check a page's tags, use the On-Page SEO Checker, or view source (Ctrl+U) and search for hreflang.",
        ],
      },
      {
        h: "How to check hreflang tags",
        body: [
          "View the page source and confirm that every alternate is listed, return links included. Google Search Console no longer has a dedicated international targeting report. Instead, use the URL Inspection tool to see which canonical Google picked, and crawl the site with a tool such as Screaming Frog, which flags missing return links, non-200 targets and invalid codes.",
        ],
      },
    ],
    faq: [
      { q: "What are hreflang tags?", a: "HTML link tags (<link rel=\"alternate\" hreflang=\"es\" href=\"…\">) that tell search engines which language or regional versions of a page exist, so they can show each searcher the right version. Google and Yandex use them; Bing relies more on the content-language meta tag." },
      { q: "How do I implement hreflang tags?", a: "List every version with its language or region code and URL, generate the tags here, and add the same complete set to the <head> of every version, each page including itself. Or put the same information in your XML sitemap. Make sure all URLs are absolute and indexable." },
      { q: "What is x-default in hreflang?", a: "The fallback page for users whose language or region doesn't match any listed version, often a language selector or your main international page. It's optional but recommended." },
      { q: "Is it en-uk or en-gb?", a: "en-gb. Region codes follow ISO 3166-1, where the United Kingdom is GB. en-uk is invalid and is ignored, and the generator rejects it." },
      { q: "Do hreflang tags need return links?", a: "Yes. If page A lists page B as an alternate, page B must list page A too. Without these reciprocal links, Google may ignore the hreflang annotations for those pages." },
      { q: "How do I pronounce hreflang?", a: "Usually “H-ref-lang”: say the letter H, then “ref” as in href, then “lang”. It's the hyperlink-reference attribute for language." },
    ],
  },

  "nginx-config-generator": {
    title: "Nginx Config Generator: HTTPS, SPA, Proxy",
    description: "Generate an nginx server block for a static site, SPA or reverse proxy, with an HTTPS redirect, Let's Encrypt paths, HTTP/2, gzip and security headers.",
    intro: [
      "Writing an nginx server block from scratch means remembering a dozen directives and their exact syntax: redirects, SSL paths, try_files, proxy headers, caching. One wrong line and nginx won't start.",
      "Enter your domain, choose what nginx should serve (static files, a single-page app or a reverse proxy to your Node, Python or Go app), and get a ready server block. It includes an HTTP-to-HTTPS redirect, Let's Encrypt certificate paths, HTTP/2, HSTS and basic security headers, gzip, and long cache headers for static assets.",
    ],
    steps: [
      "Enter the domain, such as example.com.",
      "Choose Serve: Static files, Single-page app (all routes go to index.html) or Reverse proxy.",
      "Set the root folder (for static and SPA) or the Proxy to address (for proxy, such as http://127.0.0.1:3000).",
      "Keep “HTTPS with redirect” on if you have, or will get, a certificate. Then copy the config.",
    ],
    sections: [
      {
        h: "What the three modes do",
        body: [
          {
            table: {
              columns: ["Mode", "Key directive", "Use for"],
              rows: [
                ["Static files", "try_files $uri $uri/ =404", "Plain HTML sites and static exports (Hugo, Jekyll, Astro)"],
                ["Single-page app", "try_files $uri $uri/ /index.html", "React, Vue, Angular and Svelte apps with client-side routing, so /dashboard doesn't 404 on refresh"],
                ["Reverse proxy", "proxy_pass http://127.0.0.1:3000", "Node/Express, Next.js server, Django or Flask (via Gunicorn), Go apps, Docker containers"],
              ],
            },
          },
          "The proxy mode sets Host, X-Real-IP, X-Forwarded-For and X-Forwarded-Proto, so your app sees the real client and scheme. It also includes the Upgrade and Connection headers that WebSockets need. Static and SPA modes add a one-year immutable cache for CSS, JS, fonts and images. That's right for fingerprinted build files (app.3f9a.js). If your file names don't change between deploys, shorten it.",
        ],
      },
      {
        h: "Installing the config (Ubuntu/Debian)",
        body: [
          { code: "sudo apt install nginx certbot python3-certbot-nginx\nsudo nano /etc/nginx/sites-available/example.com     # paste the config\nsudo ln -s /etc/nginx/sites-available/example.com /etc/nginx/sites-enabled/\n\n# get the certificate first (HTTP-only config, or certbot --nginx), then:\nsudo nginx -t          # test the syntax\nsudo systemctl reload nginx" },
          "With HTTPS on, the config points at /etc/letsencrypt/live/<domain>/. Those files must exist before nginx will load it. Either run sudo certbot --nginx -d example.com -d www.example.com first, or start with HTTPS off, get the certificate, then switch to the HTTPS version. On RHEL, Fedora and Amazon Linux, put the file in /etc/nginx/conf.d/example.com.conf instead.",
        ],
      },
      {
        h: "Things to adjust",
        body: [
          {
            list: [
              "**www over HTTPS:** the port 80 block redirects both example.com and www, but the HTTPS block answers only example.com. If people may type https://www.…, add www.example.com to the certificate and either add it to server_name or add a small 443 block that redirects www to the bare domain.",
              "**http2 on;** needs nginx 1.25.1 or newer. On older versions, delete that line and write listen 443 ssl http2; instead.",
              "**HSTS** (Strict-Transport-Security) tells browsers to insist on HTTPS for a year. Make sure HTTPS works on every subdomain you use before relying on it.",
              "**Upload size:** add client_max_body_size 20m; if users upload files. The default is 1 MB.",
              "**Load balancing:** define upstream app { server 127.0.0.1:3000; server 127.0.0.1:3001; } and use proxy_pass http://app;.",
            ],
          },
          "For containers, the Dockerfile Generator can produce a matching nginx image for static sites. To create redirects from old URLs, use the Redirect Rules Generator. To make a robots.txt for the site root, use the Robots.txt Generator.",
        ],
      },
      {
        h: "Nginx in Docker and Nginx Proxy Manager",
        body: [
          "In Docker, mount the config into the official image (-v ./site.conf:/etc/nginx/conf.d/default.conf), and set proxy_pass to the other container's service name, such as http://app:3000, not 127.0.0.1. Nginx Proxy Manager builds this kind of config through a web interface. Its “Custom locations” and “Advanced” tabs accept the same directives if you need to add something.",
        ],
      },
    ],
    faq: [
      { q: "How do I configure nginx as a reverse proxy?", a: "Choose Reverse proxy, enter your app's address (such as http://127.0.0.1:3000) and copy the server block. It forwards requests with proxy_pass and sets the Host and X-Forwarded headers. Put it in /etc/nginx/sites-available, enable it, run nginx -t and reload." },
      { q: "How do I configure nginx for HTTPS?", a: "Get a certificate (sudo certbot --nginx -d example.com is easiest), then use a config with a port 80 block that redirects to HTTPS and a port 443 block with ssl_certificate and ssl_certificate_key. This generator writes both, with Let's Encrypt paths." },
      { q: "Why does my React app 404 on refresh with nginx?", a: "nginx looks for a file at /dashboard, which doesn't exist, because the route lives in JavaScript. Use try_files $uri $uri/ /index.html; so unknown paths serve index.html and the app's router takes over. That's the Single-page app mode." },
      { q: "Where is the nginx config file?", a: "The main file is /etc/nginx/nginx.conf. Site configs go in /etc/nginx/sites-available/ (linked into sites-enabled/) on Ubuntu and Debian, or in /etc/nginx/conf.d/*.conf on RHEL, Fedora and Alpine-based images." },
      { q: "How do I test an nginx config?", a: "Run sudo nginx -t. It checks the syntax and that referenced files exist, such as certificates, and reports the exact line of any error. Reload with sudo systemctl reload nginx only after it passes." },
      { q: "Is this config secure?", a: "It's a sound starting point: HTTPS only, HSTS, nosniff and a sensible referrer policy. For stricter setups, add a Content-Security-Policy that fits your site, tune the TLS settings (Mozilla's SSL Configuration Generator is the reference), and add rate limiting where needed." },
    ],
  },

  "kebab-case-converter": {
    title: "kebab-case Converter: Text to kebab-case",
    description: "Convert phrases, camelCase, PascalCase or snake_case identifiers to kebab-case, line by line. Acronyms like XMLHttpRequest are split correctly.",
    intro: [
      "kebab-case writes words in lowercase joined by hyphens: background-color, user-profile-card. It's the standard for CSS class names and properties, HTML attributes, URL paths, file names in many projects, Vue and Angular component tags, and CLI flags such as --dry-run.",
      "Paste one name or phrase per line and each line becomes kebab-case as you type. Spaces, underscores and case changes all mark word boundaries, so backgroundColor, Background Color and background_color all become background-color, and runs of capitals like XML or HTTP stay together.",
    ],
    steps: [
      "Paste the phrases or identifiers, one per line.",
      "Each line is converted as you type.",
      "Copy the results. They line up with your input.",
    ],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          {
            table: {
              columns: ["Input", "kebab-case"],
              rows: [
                ["Hello World", "hello-world"],
                ["backgroundColor", "background-color"],
                ["XMLHttpRequest", "xml-http-request"],
                ["GetHTTPResponseCode", "get-http-response-code"],
                ["user_id", "user-id"],
                ["Café Menu Item 2", "café-menu-item-2"],
                ["  Already-kebab-case  ", "already-kebab-case"],
              ],
            },
          },
          "Accented letters are kept (café). That's fine for CSS classes and file names, but URLs are safer with plain ASCII. For URLs, use the URL Slug Generator, which turns é into e and & into “and”.",
        ],
      },
      {
        h: "Naming conventions compared",
        body: [
          {
            table: {
              columns: ["Style", "Example", "Typical use"],
              rows: [
                ["kebab-case", "user-profile-card", "CSS, HTML attributes, URLs, file names, CLI flags"],
                ["camelCase", "userProfileCard", "JavaScript and Java variables and functions"],
                ["PascalCase", "UserProfileCard", "Classes, React components, C# methods"],
                ["snake_case", "user_profile_card", "Python, Ruby, SQL columns"],
                ["CONSTANT_CASE", "USER_PROFILE_CARD", "Constants and environment variables"],
              ],
            },
          },
          "kebab-case can't be used for variable names in most programming languages, because user-id reads as “user minus id”. That's why the same idea is written in camelCase in JavaScript and kebab-case in CSS: element.style.backgroundColor matches background-color. Convert in the other direction with the camelCase Converter or the snake_case Converter.",
        ],
      },
      {
        h: "Why it's called kebab-case",
        body: [
          "The words look like pieces of food on a skewer: user-profile-card. It's also called spinal-case, lisp-case (Lisp uses it for names) and dash-case. When written in capitals, as in HTTP headers like Content-Type, it's sometimes called Train-Case.",
          { code: "// JavaScript one-liner\nconst kebab = s => s\n  .replace(/([a-z0-9])([A-Z])/g, \"$1-$2\")\n  .replace(/([A-Z]+)([A-Z][a-z])/g, \"$1-$2\")\n  .replace(/[\\s_]+/g, \"-\")\n  .toLowerCase();" },
        ],
      },
    ],
    faq: [
      { q: "What is kebab-case?", a: "A naming style where words are lowercase and joined by hyphens, such as background-color or my-component. It's standard for CSS, HTML attributes, URLs and many file names." },
      { q: "How do I convert camelCase to kebab-case?", a: "Paste the camelCase names here, one per line. A hyphen is inserted at each lowercase-to-uppercase change and everything is lowercased: backgroundColor → background-color, XMLHttpRequest → xml-http-request." },
      { q: "What's the difference between kebab-case and snake_case?", a: "Only the separator: kebab-case uses hyphens (user-id), snake_case uses underscores (user_id). snake_case works as a variable name in code; kebab-case usually doesn't, because the hyphen is read as a minus sign." },
      { q: "Is kebab-case good for URLs?", a: "Yes. Hyphen-separated lowercase words are the recommended URL style, and Google treats hyphens as word separators. For URLs, also remove accents and symbols. The URL Slug Generator does both." },
      { q: "Why is it called kebab case?", a: "Because the hyphenated words look like food on a kebab skewer. Other names for it are spinal-case, lisp-case and dash-case." },
      { q: "Can I convert many names at once?", a: "Yes. Paste one per line. Each line is converted on its own, and the output keeps the same order, so you can paste it straight back into a spreadsheet or code." },
    ],
  },

  "spaces-to-tabs": {
    title: "Convert Spaces to Tabs (Leading Indentation)",
    description: "Turn leading spaces into tab characters, with your own tab width (4 by default). Leftover spaces are kept so alignment isn't lost. Live and private.",
    intro: [
      "Your project uses tabs for indentation, but the code you pasted from a tutorial, an AI assistant or another project uses spaces. Mixed indentation breaks Python, Makefiles and YAML-adjacent configs, upsets linters, and makes diffs noisy.",
      "Paste the text, set how many spaces make one tab (4 by default), and every run of leading spaces becomes tabs as you type. If a line's indentation isn't an exact multiple, the leftover spaces stay after the tabs, so nothing shifts. Spaces inside lines, between words or for alignment after code, are not touched.",
    ],
    steps: [
      "Paste the code or text.",
      "Set Spaces per tab to match the original indentation: 4 is common, and 2 is common in JavaScript, HTML and YAML.",
      "Copy the result. Leading spaces are now tabs.",
    ],
    sections: [
      {
        h: "Example (real output, 4 spaces per tab)",
        body: [
          { code: "def f():\n····if x:\n········return 1\n······odd\n··two" },
          "becomes (→ is a tab):",
          { code: "def f():\n→if x:\n→→return 1\n→··odd\n··two" },
          "Four spaces became one tab and eight became two. The 6-space line became one tab plus two leftover spaces, and the 2-space line stayed as spaces, because it isn't a full tab's worth. If you get leftovers you didn't expect, the tab width is probably wrong: try 2.",
        ],
      },
      {
        h: "Which tab width to choose",
        body: [
          "Pick the number of spaces the original code uses per indentation level. Look at the first indented line: 2 spaces means 2, and 4 means 4. Using the wrong width gives too many tabs (width too small) or leftover spaces everywhere (width too large). After converting, each reader's editor decides how wide a tab looks, which is the main argument for tabs: people who like 2-wide and people who like 8-wide indentation can share the same file.",
        ],
      },
      {
        h: "Converting in VS Code, Notepad++ and Vim",
        body: [
          {
            table: {
              columns: ["Editor", "How"],
              rows: [
                ["VS Code", "Click “Spaces: 4” in the status bar → Convert Indentation to Tabs. Or Command Palette → “Convert Indentation to Tabs”"],
                ["Notepad++", "Edit → Blank Operations → Space to TAB (Leading)"],
                ["Vim", ":set noexpandtab then :%retab!, using the current tabstop"],
                ["Sublime Text", "View → Indentation → Convert Indentation to Tabs"],
                ["Command line", "unexpand --first-only -t 4 file.txt"],
              ],
            },
          },
          "To go the other way, use the Tab to Space Converter. To strip indentation entirely, use Remove Leading Spaces. For indentation to stay consistent, add an .editorconfig to the project (indent_style = tab, indent_size = 4) so editors pick it up automatically.",
        ],
      },
      {
        h: "Tabs in Word, Excel and Canva",
        body: [
          "In word processors, a tab is a jump to the next tab stop, not indentation in the code sense. In Word, set tab stops on the ruler and press Tab. In Excel, Tab moves to the next cell, so to indent text inside a cell use Home → Increase Indent. Canva has no tab key in text boxes. Use spaces, or set the paragraph's indentation in the text settings. This tool is for plain text and code, where a tab is a real character (U+0009).",
        ],
      },
    ],
    faq: [
      { q: "How do I convert spaces to tabs?", a: "Paste the text into this tool, set how many spaces equal one tab (usually 4 or 2), and copy the result. Leading spaces on every line are replaced by tabs, and any leftover spaces are kept." },
      { q: "How do I convert spaces to tabs in VS Code?", a: "Click the “Spaces: N” indicator in the status bar and choose “Convert Indentation to Tabs”, or run that command from the Command Palette (Ctrl+Shift+P). Then set the file to use tabs going forward from the same menu." },
      { q: "How do I convert spaces to tabs in Notepad++?", a: "Use Edit → Blank Operations → Space to TAB (Leading) to convert only indentation, or Space to TAB (All) to convert every run of spaces, which can break alignment inside lines." },
      { q: "How many spaces is a tab?", a: "There's no fixed number: a tab is one character, and each editor chooses how wide to show it, commonly 4 or 8 spaces, or 2 in some setups. When converting, use the number of spaces per indentation level in the original text." },
      { q: "Does it change spaces inside lines?", a: "No. Only spaces at the start of each line (indentation) are converted. Spaces between words, in strings, or for alignment after code stay exactly as they are." },
      { q: "Should I use tabs or spaces?", a: "Either works if a project is consistent. Tabs let each developer choose the visual width. Spaces look identical everywhere. Python's PEP 8 and most JavaScript style guides prefer spaces. Go, and Makefiles (which require them), use tabs." },
    ],
  },

  "double-struck-text-generator": {
    title: "Double-Struck Text Generator (𝔹𝕠𝕒𝕣𝕕 𝔹𝕠𝕝𝕕)",
    description: "Turn text into double-struck (blackboard bold) Unicode letters and digits to copy and paste into bios, posts, usernames and maths notes. Live and free.",
    intro: [
      "Double-struck letters, also called blackboard bold or outline letters, look like this: ℝ𝕖𝕒𝕝 ℕ𝕦𝕞𝕓𝕖𝕣𝕤. Mathematicians use them for number sets (ℝ for the reals, ℕ for the naturals, ℤ for the integers). On social media they're an eye-catching style for names, bios and headings.",
      "Type your text and get the double-struck version as you type, ready to copy. Letters A–Z, a–z and the digits 0–9 are converted. Everything else, including punctuation, accented letters and emoji, is left as it is.",
    ],
    steps: [
      "Type or paste your text.",
      "Copy the double-struck output.",
      "Paste it into Instagram, X, TikTok, Discord, a document or a maths note.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "Real numbers R, Complex C 2026! hello\n→ ℝ𝕖𝕒𝕝 𝕟𝕦𝕞𝕓𝕖𝕣𝕤 ℝ, ℂ𝕠𝕞𝕡𝕝𝕖𝕩 ℂ 𝟚𝟘𝟚𝟞! 𝕙𝕖𝕝𝕝𝕠" },
          "Seven capitals (ℂ ℍ ℕ ℙ ℚ ℝ ℤ) come from Unicode's older Letterlike Symbols block, because they existed before the rest of the alphabet was added. They can look slightly different from the other letters in some fonts. That's normal, not a bug.",
        ],
      },
      {
        h: "Double-struck letters in maths",
        body: [
          {
            table: {
              columns: ["Symbol", "Meaning", "LaTeX"],
              rows: [
                ["ℕ", "Natural numbers (0 or 1, 2, 3 …)", "\\mathbb{N}"],
                ["ℤ", "Integers (… −1, 0, 1 …), from German Zahlen", "\\mathbb{Z}"],
                ["ℚ", "Rational numbers (fractions), from quotient", "\\mathbb{Q}"],
                ["ℝ", "Real numbers", "\\mathbb{R}"],
                ["ℂ", "Complex numbers", "\\mathbb{C}"],
                ["ℙ", "Prime numbers, or probability", "\\mathbb{P}"],
                ["𝔽", "A field (𝔽₂, 𝔽_q)", "\\mathbb{F}"],
              ],
            },
          },
          "In LaTeX, \\mathbb needs the amssymb package and supports capitals only. For digits and lowercase, use the bbm or bbold package. To use these symbols in Word, Google Docs, Slack or a plain-text note without LaTeX, copy them from here.",
        ],
      },
      {
        h: "Before you use it in a profile",
        body: [
          {
            list: [
              "**Screen readers** may read each letter as “mathematical double-struck capital R” or skip it, so keep essential text plain.",
              "**Search:** platforms treat 𝕙𝕖𝕝𝕝𝕠 as different from hello, so a stylised name won't come up when people search for the plain spelling.",
              "**Usernames** usually allow only plain letters and digits. Display names and bios accept Unicode.",
              "**Not the same as double strikethrough.** If you wanted text with two lines through it, that's a different effect. Use the Strikethrough Text Generator for a single line.",
            ],
          },
          "Other styles that work the same way: the Bold Text Generator, Italic Text Generator, Cursive Text Generator and Monospace Text Generator.",
        ],
      },
    ],
    faq: [
      { q: "How do I type double-struck letters?", a: "Type normally in this generator and copy the double-struck result. Keyboards have no keys for these characters. In LaTeX use \\mathbb{R}, and in Word use Insert → Symbol → Letterlike Symbols for ℝ, ℕ, ℤ, ℚ and ℂ." },
      { q: "What is double-struck (blackboard bold) text?", a: "Letters drawn with a doubled stroke, originally how mathematicians wrote bold letters on a blackboard. Unicode includes a full double-struck alphabet and digits, so you can use them anywhere that displays Unicode text." },
      { q: "What does ℝ mean in maths?", a: "The set of real numbers: all the numbers on the number line, including fractions and irrationals like π and √2. Similarly ℕ is the natural numbers, ℤ the integers, ℚ the rationals and ℂ the complex numbers." },
      { q: "Why do some letters look different?", a: "ℂ, ℍ, ℕ, ℙ, ℚ, ℝ and ℤ come from an older Unicode block (Letterlike Symbols), so some fonts draw them in a slightly different style from the other double-struck letters." },
      { q: "Will it work on Instagram and Discord?", a: "Yes. Double-struck characters are standard Unicode and show on modern phones and computers, in bios, captions, comments, display names and messages. Very old devices may show empty boxes." },
      { q: "Is this double strikethrough text?", a: "No. Double-struck means outlined letters like 𝔸𝔹ℂ. Strikethrough means a line through the text, like s̶t̶r̶i̶k̶e̶. For that, use the Strikethrough Text Generator." },
    ],
  },
};
