import type { Guide } from "./types";

/** Batch 71 (sort, count, case outputs are real; config templates match the generators). */
export const TOP_GUIDES_71: Record<string, Guide> = {
  "csv-sorter": {
    title: "CSV Sorter: Sort a CSV File by Any Column",
    description: "Sort CSV rows by any column, ascending or descending, as numbers or text. Numbers are detected automatically; accents and case are handled naturally.",
    intro: [
      "Sorting a CSV sounds trivial until Excel reformats your dates, drops leading zeros, or sorts “10” before “9”. And sometimes you just want a sorted file without opening a spreadsheet at all.",
      "Paste the CSV or open the file, pick a column by number or header name, and get the rows sorted, header kept at the top. If every value in the column is a number (thousands separators allowed), it sorts numerically. Otherwise it sorts as text, ignoring case and accents and treating digits inside text naturally (item2 before item10).",
    ],
    steps: [
      "Paste the CSV, or load a .csv, .tsv or .txt file.",
      "Enter the column to sort by: a number (1 = first) or the header name.",
      "Choose Compare as (Detect, Text or Number) and the order (Ascending or Descending).",
      "Download the sorted CSV.",
    ],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          { code: "name,score,date\nben,9,2026-03-01\nAna,10,2026-01-15\ncara,\"1,200\",2025-12-31\nÉmile,2,2026-02-10\ndan,,2026-01-01" },
          {
            table: {
              columns: ["Sort by", "Order of names", "Why"],
              rows: [
                ["name", "Ana, ben, cara, dan, Émile", "Case is ignored, and É sorts as E"],
                ["score (ascending)", "dan, Émile, ben, Ana, cara", "Numeric: empty counts as 0, and \"1,200\" is 1200"],
                ["score (descending)", "cara, Ana, ben, Émile, dan", "Largest first"],
                ["date", "cara, dan, Ana, Émile, ben", "ISO dates (YYYY-MM-DD) sort correctly as text"],
              ],
            },
          },
        ],
      },
      {
        h: "Getting the sort you expect",
        body: [
          {
            list: [
              "**Numbers sorting as text (10 before 9)?** One non-numeric value, like “n/a” or “$5”, makes Detect fall back to text. Choose Compare as: Number to force numeric sorting. Non-numbers then count as 0.",
              "**Dates:** YYYY-MM-DD sorts correctly as text. Formats like 03/01/2026 don't, because they sort by month or day first. Convert them with the Date Format Converter first.",
              "**Ties** keep their original relative order in ascending sorts. Descending reverses the whole list, so tied rows appear in reverse order.",
              "**Sorting by two columns:** sort by the less important column first, then by the more important one.",
            ],
          },
          "To keep only some rows, use the CSV Row Filter before or after sorting. To browse the result as a table, use the CSV Viewer. To remove repeated rows, use the CSV Duplicate Row Remover.",
        ],
      },
      {
        h: "Sorting a CSV in Excel, Python or the command line",
        body: [
          { code: "' Excel: Data → Sort, or a sorted copy with\n=SORT(A2:C100, 2, -1)          ' by column 2, descending\n\n# Python (pandas)\npd.read_csv(\"data.csv\").sort_values(\"score\", ascending=False).to_csv(\"sorted.csv\", index=False)\n\n# Command line (header kept)\n(head -n 1 data.csv && tail -n +2 data.csv | sort -t, -k2 -n) > sorted.csv" },
          "The shell version breaks on quoted fields that contain commas. This tool parses CSV properly, so \"1,200\" is one value.",
        ],
      },
    ],
    faq: [
      { q: "How do I sort a CSV file?", a: "Paste or open the CSV here, enter the column number or header name, choose ascending or descending, and download the result. The header row stays at the top." },
      { q: "How do I sort a CSV by a column without Excel?", a: "Use this tool, which needs nothing installed, or pandas (df.sort_values(\"col\")) or csvkit (csvsort -c col file.csv) on the command line." },
      { q: "Why does 10 sort before 9?", a: "The column is being compared as text, character by character. Here, a column of numbers is sorted numerically automatically. If one value isn't a number, choose Compare as: Number to force it." },
      { q: "Is sorting case-sensitive?", a: "No. Text comparison ignores case and accents, so “ana”, “Ana” and “Ána” sort together, and digits inside text are compared as numbers (file2 before file10)." },
      { q: "Can I sort by multiple columns?", a: "Sort twice: first by the secondary column, then by the primary one. Rows that tie on the primary column keep the secondary order (for ascending sorts)." },
      { q: "Is my data uploaded?", a: "No. The CSV is parsed and sorted in your browser." },
    ],
  },

  "web-manifest-generator": {
    title: "Web App Manifest Generator (PWA)",
    description: "Generate a site.webmanifest so your site installs like an app: name, short name, start URL, display mode, theme and background colours, and icons.",
    intro: [
      "A web app manifest is a small JSON file that tells browsers how your site should behave when it's installed on a phone or desktop: its name under the icon, which icons to use, which page to open, whether to hide the browser bar, and the splash-screen colours. It's the core of a Progressive Web App (PWA), and Chrome, Edge and Android use it for “Install app”.",
      "Fill in the name, short name, description, start URL, display mode and colours, and copy a complete manifest with standard icon entries: 192 px, 512 px and a 512 px maskable icon. Then link it from your pages.",
    ],
    steps: [
      "Enter the app name and a short name (up to 12 characters; it's shown under the home-screen icon).",
      "Set the start URL (usually /) and the display mode (standalone is the most app-like).",
      "Pick the theme colour (the title bar and status bar) and the background colour (the splash screen).",
      "Save the result as site.webmanifest, create the icon files, and add <link rel=\"manifest\" href=\"/site.webmanifest\"> to your <head>.",
    ],
    sections: [
      {
        h: "What the manifest contains",
        body: [
          { code: "{\n  \"name\": \"My App\",\n  \"short_name\": \"My App\",\n  \"description\": \"\",\n  \"start_url\": \"/\",\n  \"scope\": \"/\",\n  \"display\": \"standalone\",\n  \"background_color\": \"#ffffff\",\n  \"theme_color\": \"#000000\",\n  \"icons\": [\n    { \"src\": \"/icon-192.png\", \"sizes\": \"192x192\", \"type\": \"image/png\" },\n    { \"src\": \"/icon-512.png\", \"sizes\": \"512x512\", \"type\": \"image/png\" },\n    { \"src\": \"/icon-maskable-512.png\", \"sizes\": \"512x512\", \"type\": \"image/png\", \"purpose\": \"maskable\" }\n  ]\n}" },
          {
            table: {
              columns: ["Field", "Effect"],
              rows: [
                ["name / short_name", "The full name (install dialogs, app switcher) and the short label under the icon. Short names are cut to 12 characters here"],
                ["start_url / scope", "The page that opens on launch, and which URLs count as “inside the app”"],
                ["display", "standalone: no browser bar. minimal-ui: a small bar. fullscreen: for games. browser: a normal tab"],
                ["theme_color", "Colours the title bar and status bar. Match it with <meta name=\"theme-color\">"],
                ["background_color", "The splash screen while the app loads"],
                ["icons", "192 and 512 px PNGs, plus a maskable version with padding so Android can crop it to circles or squircles"],
              ],
            },
          },
        ],
      },
      {
        h: "Icons: the part people get wrong",
        body: [
          {
            list: [
              "**You must create the icon files.** The manifest only points to /icon-192.png, /icon-512.png and /icon-maskable-512.png. Make them with the Favicon Generator, or rename the paths to match your files.",
              "**Maskable icons** need the logo inside the central 80% “safe zone”, with background colour filling the rest. Otherwise Android crops off the edges.",
              "**iOS** ignores manifest icons for the home screen and uses <link rel=\"apple-touch-icon\" href=\"/apple-touch-icon.png\"> (180 × 180), so add that too.",
            ],
          },
        ],
      },
      {
        h: "Making the site installable",
        body: [
          "To get Chrome's install prompt you need HTTPS, a linked manifest with a name, a start URL, a display mode other than browser, and 192 and 512 px icons. Recent Chrome versions no longer require a service worker just for installability, but you still need one for offline support and caching. Check everything in Chrome DevTools → Application → Manifest, which lists any problems. Lighthouse's PWA checks have been retired, so DevTools is the place to look now.",
          "To clear an installed web app's cached data, use DevTools → Application → Storage → “Clear site data”, or on Android go to Settings → Apps → [the app] → Storage → Clear storage.",
          "For your <title>, description and social tags, use the Meta Tag Generator.",
        ],
      },
    ],
    faq: [
      { q: "What is a web app manifest?", a: "A JSON file (site.webmanifest or manifest.json) linked from your pages that describes your site as an installable app: name, icons, start URL, display mode and colours. Browsers use it for “Install app” and home-screen icons." },
      { q: "How do I add a manifest to my website?", a: "Save the generated JSON as site.webmanifest in your site root, create the icon files it lists, and add <link rel=\"manifest\" href=\"/site.webmanifest\"> to the <head> of your pages. Check it in Chrome DevTools → Application → Manifest." },
      { q: "Is it manifest.json or site.webmanifest?", a: "Either name works, and so does any other. What matters is that the <link rel=\"manifest\"> points to it and the server sends it with a JSON-compatible type. .webmanifest (application/manifest+json) is the official extension." },
      { q: "What icon sizes does a PWA need?", a: "At least 192 × 192 and 512 × 512 PNGs, plus a 512 × 512 maskable icon for Android's adaptive shapes. Add a 180 × 180 apple-touch-icon for iOS home screens, since iOS doesn't use manifest icons." },
      { q: "Do I need a service worker?", a: "For offline support and caching, yes. For the basic install prompt, recent Chrome versions only need HTTPS, a valid manifest and icons. Other browsers have their own rules; Safari lets users add any site to the home screen." },
      { q: "What's the difference between theme_color and background_color?", a: "theme_color tints the title bar, status bar and task switcher while the app runs. background_color fills the splash screen shown while it's loading. Use your brand colour for one and your page background for the other." },
    ],
  },

  "dockerfile-generator": {
    title: "Dockerfile Generator: Node, Python, Go, Static",
    description: "Generate a production-ready Dockerfile for Node.js, Python, Go or a static site: multi-stage builds, non-root users and small base images.",
    intro: [
      "A good Dockerfile is short but full of decisions: which base image, how to cache dependencies, how to keep the image small, and how to avoid running as root. Copying a random example often gets one of those wrong.",
      "Pick your stack (Node.js, Python, Go or a static site), set the runtime version, entry file or build folder, and port, and copy a sensible production Dockerfile. Each one uses a slim or alpine base, installs dependencies in their own layer so rebuilds are fast, and runs as a non-root user where the image supports it.",
    ],
    steps: [
      "Choose the stack: Node.js, Python, Go or Static site (nginx).",
      "Set the runtime version (defaults: Node 22, Python 3.13, Go 1.23), the entry file or build folder, and the port.",
      "Copy the Dockerfile into your project root, and add a .dockerignore (see below).",
      "Build and run: docker build -t myapp . && docker run -p 3000:3000 myapp.",
    ],
    sections: [
      {
        h: "What each template does",
        body: [
          {
            table: {
              columns: ["Stack", "Base image", "Highlights"],
              rows: [
                ["Node.js", "node:22-alpine, two stages", "npm ci --omit=dev in a dependency stage (needs package-lock.json), NODE_ENV=production, runs as the built-in node user, CMD node server.js"],
                ["Python", "python:3.13-slim", "PYTHONUNBUFFERED for live logs, pip install --no-cache-dir, a dedicated app user, CMD python app.py"],
                ["Go", "golang:1.23-alpine → distroless/static", "Static binary (CGO_ENABLED=0) copied into a tiny distroless image, running as nonroot"],
                ["Static site", "nginx:alpine", "Copies your build folder (dist) into nginx's web root"],
              ],
            },
          },
        ],
      },
      {
        h: "Adjust these before shipping",
        body: [
          {
            list: [
              "**Add a .dockerignore** with node_modules, .git, .env and build output. Without it, COPY . . can copy your local node_modules over the clean one, and leak secrets into the image.",
              "**Build steps:** the Node template installs production dependencies and runs your file directly. For TypeScript, Next.js or Vite, add a build stage: install all dependencies, run npm run build, then copy only the build output into the final stage.",
              "**Python web apps:** replace python app.py with a production server, for example CMD [\"gunicorn\", \"-b\", \"0.0.0.0:8000\", \"app:app\"] for Flask or Django, or uvicorn for FastAPI.",
              "**Static SPAs:** nginx's default config returns 404 for client-side routes. Add a config with try_files … /index.html; the Nginx Config Generator writes one.",
              "**Pin versions** for reproducible builds: node:22.12-alpine rather than node:22-alpine, or pin by digest.",
            ],
          },
          { code: "# .dockerignore\nnode_modules\n.git\n.env*\ndist\nbuild\n__pycache__\n*.log" },
          "Use the .gitignore Generator for the matching .gitignore. Many of the same entries belong in both files.",
        ],
      },
      {
        h: "Docker Compose for local development",
        body: [
          { code: "# compose.yaml\nservices:\n  app:\n    build: .\n    ports: [\"3000:3000\"]\n    env_file: .env\n  db:\n    image: postgres:17-alpine\n    environment:\n      POSTGRES_PASSWORD: example\n    volumes: [\"pgdata:/var/lib/postgresql/data\"]\nvolumes:\n  pgdata:" },
          "Run docker compose up --build. For Laravel and other PHP apps, start from the official php:8.x-fpm image with nginx, or use Laravel Sail, which generates its own Docker setup.",
        ],
      },
    ],
    faq: [
      { q: "How do I create a Dockerfile?", a: "Choose your stack here, set the version, entry file and port, and copy the generated Dockerfile into your project root. Add a .dockerignore, then run docker build -t myapp . and docker run -p 3000:3000 myapp." },
      { q: "What is a multi-stage Docker build?", a: "A Dockerfile with several FROM stages, where later stages copy only what they need from earlier ones. Build tools and caches stay behind, so the final image is much smaller. The Go template compiles in one stage and ships just the binary in a distroless image." },
      { q: "Why run containers as a non-root user?", a: "If an attacker breaks into the app, a non-root user limits what they can do inside the container and on the host. The templates use node, app or nonroot users accordingly." },
      { q: "Alpine or slim: which base image?", a: "Alpine is smallest but uses musl libc, which can break some native modules, for example Python wheels. Debian-based slim images are a little bigger but more compatible. That's why Python uses slim here and Node uses alpine." },
      { q: "How do I build and run the image?", a: "docker build -t myapp . builds it, and docker run -p 3000:3000 myapp runs it with port 3000 mapped to your machine. Add --env-file .env to pass settings, rather than baking secrets into the image." },
      { q: "Can AI generate a Dockerfile for me?", a: "AI assistants can draft one, but check it for root users, missing .dockerignore entries, secrets copied into the image and unpinned versions. These templates already follow those practices, so they're a safe starting point to review against." },
    ],
  },

  "count-occurrences": {
    title: "Count Occurrences of a Word or Phrase",
    description: "Count how many times a word, phrase or character appears in text, with whole-word and case-sensitive options. Plus Excel, Python and SQL methods.",
    intro: [
      "How many times does “refund” appear in this support transcript? Did I use “very” twenty times in my essay? How many commas are in this line? Counting by eye is unreliable, and Ctrl+F counts don't always match what you mean, for example “cat” inside “catalogue”.",
      "Paste the text, type the word, phrase or character to find, and see the count straight away. Turn on Whole word to count “cat” but not “catalogue” or “cats”, and Case sensitive to tell “Apple” from “apple”.",
    ],
    steps: [
      "Paste the text.",
      "Type what to count in the Find box: a word, phrase, character or symbol.",
      "Tick Whole word and/or Case sensitive if needed.",
      "Read the count.",
    ],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          { code: "The cat sat. Cats are great; the CAT is the best catalogue item. aaaa" },
          {
            table: {
              columns: ["Find", "Options", "Count", "Matches"],
              rows: [
                ["cat", "none", "4", "cat, Cat(s), CAT, cat(alogue)"],
                ["cat", "Whole word", "2", "cat, CAT"],
                ["cat", "Case sensitive", "2", "cat, cat(alogue)"],
                ["the", "none", "3", "The, the, the"],
                ["aa", "none", "2", "aaaa contains two separate “aa”s"],
              ],
            },
          },
          "Matches don't overlap: “aa” in “aaaa” counts twice, not three times, which is how Ctrl+F and most programming functions count too. Whole word means the match can't touch letters, digits or underscores on either side.",
        ],
      },
      {
        h: "Counting in Excel",
        body: [
          { code: "' Occurrences of a word inside one cell (case-sensitive)\n=(LEN(A1) - LEN(SUBSTITUTE(A1, \"cat\", \"\"))) / LEN(\"cat\")\n\n' Case-insensitive version\n=(LEN(A1) - LEN(SUBSTITUTE(LOWER(A1), \"cat\", \"\"))) / LEN(\"cat\")\n\n' Cells in a column that contain the text (not total occurrences)\n=COUNTIF(A:A, \"*cat*\")\n\n' Cells exactly equal to a value\n=COUNTIF(A:A, \"cat\")" },
          "COUNTIF counts cells, not occurrences: a cell containing “cat cat” counts once. For a total across a column, wrap the LEN/SUBSTITUTE formula in SUMPRODUCT, or paste the column here.",
        ],
      },
      {
        h: "Counting in code",
        body: [
          { code: "# Python\ntext.count(\"cat\")                     # substring, case-sensitive\ntext.lower().count(\"cat\")             # case-insensitive\nimport re; len(re.findall(r\"\\bcat\\b\", text, re.I))   # whole word\nfrom collections import Counter; Counter(my_list)     # occurrences of each item in a list\n\n// Java\nint n = text.split(java.util.regex.Pattern.quote(\"cat\"), -1).length - 1;\n\n// JavaScript\n(text.match(/cat/gi) || []).length\n\n-- SQL (occurrences inside a column)\nSELECT (LENGTH(col) - LENGTH(REPLACE(col, 'cat', ''))) / LENGTH('cat') FROM t;\n-- rows per value\nSELECT col, COUNT(*) FROM t GROUP BY col;" },
          "To count every word at once and see the most frequent, use the Word Frequency Counter. To replace the occurrences you found, use Find and Replace. For total words and characters, use the Word Counter.",
        ],
      },
    ],
    faq: [
      { q: "How do I count how many times a word appears in text?", a: "Paste the text here and type the word in the Find box; the count appears instantly. Tick Whole word to skip matches inside longer words, and Case sensitive to tell capitals apart." },
      { q: "How do I count occurrences of a character in a string?", a: "Type the character in the Find box, such as a comma or the letter e. In Python use text.count(\",\"); in JavaScript, text.split(\",\").length - 1; in Excel, =LEN(A1)-LEN(SUBSTITUTE(A1,\",\",\"\"))." },
      { q: "How do I count occurrences of text in Excel?", a: "For occurrences inside one cell: =(LEN(A1)-LEN(SUBSTITUTE(A1,\"word\",\"\")))/LEN(\"word\"). To count cells that contain the word: =COUNTIF(A:A,\"*word*\"). COUNTIF counts each cell once, however many times the word appears in it." },
      { q: "How do I count occurrences in a list in Python?", a: "my_list.count(x) counts one item. collections.Counter(my_list) counts every item at once and gives a dictionary of item to count, with most_common() for the top ones." },
      { q: "Does it count overlapping matches?", a: "No. Like Ctrl+F and most programming functions, matches don't overlap: “aa” in “aaaa” counts 2. Overlapping counts need a regex lookahead such as (?=aa)." },
      { q: "What does Whole word do?", a: "It only counts matches that aren't part of a longer word: “cat” matches “the cat sat” but not “catalogue” or “cats”. The match can't touch a letter, digit or underscore on either side." },
    ],
  },

  "capitalize-words": {
    title: "Capitalize Each Word: Capitalization Fixer",
    description: "Capitalize the first letter of every word and lowercase the rest. Fixes ALL CAPS and Caps Lock text in one go. Plus Excel PROPER and Word tips.",
    intro: [
      "Names typed in ALL CAPS, product lists in lowercase, a heading hit by Caps Lock: inconsistent capitalisation looks careless, especially in spreadsheets, mailing lists and titles. Fixing each word by hand is tedious.",
      "Paste text and every word gets a capital first letter, with the rest lowercased, as you type. It handles words with apostrophes (o'neil's → O'neil's) and any language's letters. Hyphenated words get a capital after the hyphen too.",
    ],
    steps: [
      "Paste the text.",
      "Each word is capitalised as you type.",
      "Copy the result, and check names and acronyms (see below).",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "hELLO wORLD from NASA and the iPhone 15 o'neil's café-bar\n→ Hello World From Nasa And The Iphone 15 O'neil's Café-Bar" },
          "Every word is fixed the same way, which shows the limits too: NASA becomes Nasa, iPhone becomes Iphone, and O'neil's keeps its lowercase n. Small words such as “and” and “the” are capitalised as well.",
        ],
      },
      {
        h: "Capitalise each word, title case or sentence case?",
        body: [
          {
            table: {
              columns: ["Style", "Example", "Use"],
              rows: [
                ["Capitalise each word (this tool)", "The Lord Of The Rings", "Names, addresses, product lists, column data"],
                ["Title case", "The Lord of the Rings", "Headlines and titles: small words stay lowercase"],
                ["Sentence case", "The lord of the rings", "Normal sentences, most UI text, many modern headings"],
              ],
            },
          },
          "For headings, use the Title Case Converter, which follows AP, APA and Chicago rules for small words. For normal text, use the Sentence Case Converter. For all the options in one place, use the Case Converter.",
        ],
      },
      {
        h: "Capitalising in Excel, Google Sheets and Word",
        body: [
          {
            list: [
              "**Excel and Google Sheets:** =PROPER(A1) does exactly what this tool does, NASA → Nasa included. Fill it down, then paste as values.",
              "**Word:** select the text → Home → Change Case (Aa) → Capitalize Each Word, or press Shift+F3 to cycle through the cases.",
              "**Google Docs:** Format → Text → Capitalization → Title Case.",
              "**Python:** \"hello world\".title() gives \"Hello World\", but also turns “o'neil's” into “O'Neil'S”. string.capwords(s) avoids that apostrophe problem.",
              "**JavaScript:** s.toLowerCase().replace(/\\b\\p{L}/gu, c => c.toUpperCase()).",
            ],
          },
          "After any automatic fix, scan for acronyms (NASA, USA), brand names (iPhone, eBay) and names like McDonald or O'Neil, and correct those by hand.",
        ],
      },
    ],
    faq: [
      { q: "How do I capitalize the first letter of each word?", a: "Paste the text here and copy the result. Every word starts with a capital and the rest of the word is lowercased. In Excel or Google Sheets, =PROPER(A1) does the same thing." },
      { q: "How do I fix text typed in ALL CAPS?", a: "Paste it here to get Each Word Capitalised. For normal sentences, the Sentence Case Converter gives more natural results, capitalising only the first word of each sentence." },
      { q: "Why did NASA become Nasa?", a: "Every word is lowercased after its first letter, so acronyms and mixed-case brands (NASA, iPhone) are changed too. Fix those by hand after converting. Excel's PROPER does the same." },
      { q: "What's the difference between this and title case?", a: "This tool capitalises every word, including “and”, “of” and “the”. Title case leaves those small words lowercase unless they start the title, as style guides require for headlines." },
      { q: "How do I capitalize each word in Word?", a: "Select the text, then Home → Change Case (Aa) → Capitalize Each Word. Shift+F3 cycles between lowercase, UPPERCASE and Capitalize Each Word." },
      { q: "Does it work with accented and non-English letters?", a: "Yes. Letters from any alphabet with upper and lower case are handled: élan → Élan, öl → Öl. Scripts without case, such as Chinese or Arabic, are unchanged." },
    ],
  },

  "dot-case-converter": {
    title: "dot.case Converter: Text to dot.case",
    description: "Convert phrases, camelCase, snake_case or kebab-case names into dot.case, line by line: appConfigName → app.config.name. For config and i18n keys.",
    intro: [
      "dot.case writes words in lowercase joined by dots: app.config.name, server.port. It's the natural style for hierarchical config keys (Spring's application.properties, .NET settings, Java system properties), translation keys in i18n files, analytics event names, and some package and logger names.",
      "Paste one name or phrase per line and each becomes dot.case as you type. Spaces, underscores, hyphens and changes from lower to upper case all mark word boundaries, and runs of capitals like HTTP stay together.",
    ],
    steps: [
      "Paste the names or phrases, one per line.",
      "Each line is converted as you type.",
      "Copy the dot.case results.",
    ],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          {
            table: {
              columns: ["Input", "dot.case"],
              rows: [
                ["Hello World", "hello.world"],
                ["appConfigName", "app.config.name"],
                ["server_port", "server.port"],
                ["HTTPProxy Url", "http.proxy.url"],
              ],
            },
          },
        ],
      },
      {
        h: "Where dot.case is used",
        body: [
          {
            list: [
              "**Spring Boot:** application.properties keys such as server.port and spring.datasource.url. Environment variables map to them in CONSTANT_CASE (SERVER_PORT).",
              "**i18n translation keys:** home.hero.title, checkout.button.pay. Many libraries treat the dots as nesting in JSON files.",
              "**Analytics events:** checkout.payment.failed.",
              "**Java packages and logger names:** com.example.billing, though package names usually aren't converted from phrases.",
            ],
          },
          "Because dots often mean nesting, “app.config.name” in a JSON translation file can mean {\"app\": {\"config\": {\"name\": …}}}. Turn flat dot keys into nested JSON with the JSON Unflattener. For other styles, use the kebab-case Converter, snake_case Converter or camelCase Converter.",
        ],
      },
      {
        h: "In code",
        body: [
          { code: "// JavaScript\nconst dotCase = s => s\n  .replace(/([a-z0-9])([A-Z])/g, \"$1.$2\")\n  .replace(/([A-Z]+)([A-Z][a-z])/g, \"$1.$2\")\n  .replace(/[\\s_-]+/g, \".\")\n  .toLowerCase();\n\ndotCase(\"appConfigName\");   // \"app.config.name\"" },
        ],
      },
    ],
    faq: [
      { q: "What is dot.case?", a: "A naming style where words are lowercase and separated by dots, such as app.config.name. It's used for config keys, translation keys, event names and some package names." },
      { q: "How do I convert camelCase to dot.case?", a: "Paste the names here, one per line. A dot is inserted at each lowercase-to-uppercase change and everything is lowercased: appConfigName → app.config.name." },
      { q: "How do Spring properties map to environment variables?", a: "Spring's relaxed binding turns dots into underscores and uppercases the result: spring.datasource.url can be set as SPRING_DATASOURCE_URL. Use the CONSTANT_CASE Converter to produce those names." },
      { q: "Are dots in keys treated as nesting?", a: "In many tools, yes: Spring properties, i18n libraries and dotted JSON paths read a.b.c as nested. In plain JSON, a key containing dots is just a string. The JSON Unflattener turns dotted keys into nested objects." },
      { q: "Can I convert many names at once?", a: "Yes. Paste one per line. Each line is converted separately, and the output keeps the same order." },
      { q: "Does it handle acronyms?", a: "Yes. Runs of capitals stay together as one word: HTTPProxyUrl → http.proxy.url, not h.t.t.p.proxy.url." },
    ],
  },
};
