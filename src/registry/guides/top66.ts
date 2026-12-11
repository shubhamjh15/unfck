import type { Guide } from "./types";

/** Batch 66 (stats, Excel dates, query and CSV outputs are real). */
export const TOP_GUIDES_66: Record<string, Guide> = {
  "text-statistics": {
    title: "Text Statistics: Analyse Any Text Online",
    description: "Words, unique words, characters, sentences, paragraphs, lines, average word length and vocabulary variety, all in one view, updating as you type. Private.",
    intro: [
      "Sometimes a word count isn't enough. Editors check whether a writer repeats themselves, students compare essay drafts, translators quote by size, SEO writers watch sentence counts, and researchers want quick numbers for a sample of text.",
      "Paste any text and eight statistics update as you type: words, unique words, characters, sentences, paragraphs, lines, average word length, and the share of words that are unique. The text stays in your browser.",
    ],
    steps: [
      "Paste or type your text.",
      "Read the eight statistics. They update with every keystroke.",
      "Edit and watch the numbers change, for example to see whether cutting filler raises the share of unique words.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "The cat sat on the mat. The cat was happy!\n\nIt purred." },
          {
            table: {
              columns: ["Statistic", "Value", "How it's counted"],
              rows: [
                ["Words", "12", "Runs of letters and digits; contractions like “don't” count as one word"],
                ["Unique words", "9", "Distinct words, ignoring case: “The” and “the” are the same word"],
                ["Characters", "54", "Every visible character, space and line break. An emoji counts as one"],
                ["Sentences", "3", "Split at . ! ? followed by a space or the end"],
                ["Paragraphs", "2", "Blocks separated by a blank line"],
                ["Lines", "3", "Line breaks + 1 (the blank line is part of the paragraph gap)"],
                ["Average word length", "3.25", "Letters per word, averaged"],
                ["Lexical density", "75.0%", "Unique words ÷ total words (9 ÷ 12)"],
              ],
            },
          },
        ],
      },
      {
        h: "What “lexical density” means here",
        body: [
          "The percentage shown is the share of words that are unique: unique words divided by total words. Linguists call this the type-token ratio (TTR). It's a rough measure of vocabulary variety: higher means fewer repeats. In linguistics, “lexical density” more strictly means the share of content words (nouns, verbs, adjectives, adverbs) versus function words such as the, of and is. The figure here is the simpler unique-word ratio.",
          {
            list: [
              "**It falls as texts get longer.** Common words like the, and and of repeat inevitably, so a 100-word paragraph might score 70% while a 5,000-word essay scores 30%. Compare texts of similar length.",
              "**Use it to spot repetition.** If one draft scores clearly lower than another of the same length, look for repeated words with the Word Frequency Counter.",
              "**It isn't a quality score.** Technical writing repeats key terms on purpose, and that's good for clarity.",
            ],
          },
        ],
      },
      {
        h: "Using the numbers",
        body: [
          {
            list: [
              "**Average word length:** everyday English averages about 4.5–5 letters per word. Academic and legal text often runs above 5.5. A high figure can mean jargon.",
              "**Words per sentence:** divide words by sentences. 15–20 is comfortable for most readers, and over 25 starts to feel heavy.",
              "**Paragraph length:** words ÷ paragraphs. On screens, paragraphs of 40–80 words are easier to scan.",
            ],
          },
          "For reading time and limits for tweets and meta descriptions, use the Word Counter. For characters with and without spaces, use the Character Counter. To see how often a particular keyword appears, use the Keyword Density Checker. For sentences alone, use the Sentence Counter.",
        ],
      },
    ],
    faq: [
      { q: "How do I analyse text online?", a: "Paste the text into this tool. It counts words, unique words, characters, sentences, paragraphs and lines, and works out the average word length and the share of unique words, all live and without uploading anything." },
      { q: "What is lexical density?", a: "In this tool it's unique words divided by total words, a measure of vocabulary variety also called the type-token ratio. Linguists more strictly use the term for the share of content words (nouns, verbs, adjectives, adverbs) in a text." },
      { q: "What is a good type-token ratio?", a: "It depends heavily on length, so there's no single target. Short passages of 100 words often score 60–80%, while long texts fall to 30–50% as common words repeat. Compare drafts of the same length rather than chasing a number." },
      { q: "What is the average word length in English?", a: "Around 4.5–5 letters for general writing. Simple text such as children's books is lower, around 4. Academic, legal and technical writing is often 5.5 or more because of longer specialist words." },
      { q: "How are sentences counted?", a: "The text is split at full stops, question marks and exclamation marks followed by a space or the end of the text. Abbreviations like “e.g.” or “Dr.” can be counted as sentence ends, so treat the count as close rather than exact." },
      { q: "Is my text stored or uploaded?", a: "No. All the counting happens in your browser as you type. Nothing is sent anywhere." },
    ],
  },

  "remove-trailing-spaces": {
    title: "Remove Trailing Spaces from Every Line",
    description: "Strip spaces, tabs and non-breaking spaces from the end of every line. Fixes Git diffs, Excel lookups and copied text. With Excel, SQL and Python tips.",
    intro: [
      "Trailing whitespace is invisible and annoying. It makes Git diffs light up with changes nobody made, breaks Excel lookups because “Smith ” isn't “Smith”, fails linters, and leaves stray padding at the end of copied text.",
      "Paste the text and spaces, tabs and non-breaking spaces at the end of every line are removed as you type. Leading indentation, spaces between words and your line breaks are left alone.",
    ],
    steps: [
      "Paste the text, code or column of values.",
      "Trailing spaces, tabs and non-breaking spaces vanish from every line.",
      "Copy the result. Indentation and line endings, whether Windows or Unix, are unchanged.",
    ],
    sections: [
      {
        h: "What is removed",
        body: [
          {
            table: {
              columns: ["At the end of a line", "Result"],
              rows: [
                ["Spaces", "Removed"],
                ["Tabs", "Removed"],
                ["Non-breaking spaces (U+00A0)", "Removed"],
                ["Leading indentation", "Kept: use Remove Leading Spaces"],
                ["Double spaces between words", "Kept: use Remove Extra Spaces"],
                ["Other Unicode spaces (em space, thin space)", "Kept: run Whitespace Normalizer first"],
              ],
            },
          },
          "To strip both ends of every line in one go, use Trim Lines.",
        ],
      },
      {
        h: "Excel: remove trailing spaces with and without a formula",
        body: [
          { code: "=TRIM(A1)                                ' removes leading/trailing spaces, squeezes doubles\n=TRIM(SUBSTITUTE(A1, CHAR(160), \" \"))     ' also handles non-breaking spaces from the web" },
          "**Without a formula:** select the column → Ctrl+H → Find what: a single space → Replace with: nothing. That removes every space, not just trailing ones, so it only suits codes and IDs. For names and text, paste the column here and paste the result back. Only the trailing spaces go. In Excel 365, Data → Text to Columns doesn't trim, but Power Query's Transform → Format → Trim does.",
          "**Why it matters:** VLOOKUP and XLOOKUP return #N/A when one side has a trailing space, COUNTIF misses matches, and Remove Duplicates treats “Ana” and “Ana ” as different values.",
        ],
      },
      {
        h: "In code and editors",
        body: [
          { code: "# Python\nclean = \"\\n\".join(line.rstrip() for line in text.splitlines())\n\n-- SQL\nSELECT RTRIM(name) FROM customers;        -- SQL Server, MySQL, Oracle, PostgreSQL\n\n# R\ntrimws(x, which = \"right\")\n\n// Java\nline.stripTrailing();   // Java 11+, Unicode-aware\n\n# sed: whole file, in place\nsed -i 's/[ \\t]*$//' file.txt" },
          {
            list: [
              "**VS Code:** set \"files.trimTrailingWhitespace\": true, or run Command Palette → “Trim Trailing Whitespace”.",
              "**Notepad++:** Edit → Blank Operations → Trim Trailing Space.",
              "**Microsoft Word:** Find & Replace with wildcards on. Find “ {1,}^13”, which is one or more spaces before a paragraph mark, and replace with “^p”.",
              "**Git:** git diff --check lists trailing whitespace, and an .editorconfig with trim_trailing_whitespace = true stops it coming back.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "How do I remove trailing spaces from text?", a: "Paste the text into this tool. Spaces, tabs and non-breaking spaces at the end of every line are removed as you type. Indentation and line breaks stay as they are." },
      { q: "How do I remove trailing spaces in Excel?", a: "Use =TRIM(A1) in a helper column and paste the results back as values. If spaces remain, they're non-breaking: use =TRIM(SUBSTITUTE(A1,CHAR(160),\" \")). Or paste the column here and paste the cleaned text back." },
      { q: "How do I remove trailing spaces in Excel without a formula?", a: "Paste the column into this tool and copy the result back, or use Power Query (Transform → Format → Trim). Find & Replace of a space with nothing works only when the cells shouldn't contain any spaces at all." },
      { q: "How do I remove trailing spaces in Python?", a: "Use str.rstrip(): \"hello   \".rstrip() gives \"hello\". For each line of a text block, use \"\\n\".join(l.rstrip() for l in text.splitlines())." },
      { q: "How do I remove trailing spaces in SQL?", a: "RTRIM(column) removes trailing spaces in SQL Server, MySQL, Oracle and PostgreSQL. Run UPDATE t SET col = RTRIM(col) to clean the data permanently. TRIM() removes both sides." },
      { q: "Why does trailing whitespace matter in code?", a: "It shows up as noise in diffs and code reviews, can break Markdown line breaks and some config formats, and fails many linters. Most teams set their editor to trim it on save." },
    ],
  },

  "remove-html-tags": {
    title: "Strip HTML Tags: Get Clean Text from HTML",
    description: "Remove HTML tags and decode entities like &amp; and &nbsp;, keeping readable text. Paragraphs and line breaks survive; scripts and styles are dropped.",
    intro: [
      "You copied a web page's source, an email template, a CMS export or a database field full of markup, and you just want the words. Deleting tags by hand is slow, and a simple find-and-replace leaves entities like &amp; and &nbsp; behind.",
      "Paste HTML and get plain text. Every tag is removed. <script> and <style> blocks disappear along with their contents. <br>, and the ends of paragraphs, headings, list items and table rows, become line breaks so the structure stays readable, and entities are decoded into real characters. The HTML is never rendered or run, so pasting untrusted markup is safe.",
    ],
    steps: [
      "Paste the HTML: a snippet, a full page source, or an email template.",
      "Copy the clean text that appears.",
      "If you want to keep headings, links and lists as formatting, use HTML to Markdown instead.",
    ],
    sections: [
      {
        h: "What happens to each part",
        body: [
          {
            table: {
              columns: ["HTML", "Becomes"],
              rows: [
                ["<script>…</script>, <style>…</style>", "Removed entirely, contents included"],
                ["<br>", "A line break"],
                ["</p>, </div>, </li>, </h1>–</h6>, </tr>", "A line break, so paragraphs and rows stay separate"],
                ["All other tags (<b>, <a>, <span>, <img> …)", "Removed; their text stays"],
                ["&amp; &lt; &gt; &quot; &nbsp; &eacute; &#8212; …", "Decoded: & < > \" (space) é —"],
                ["Three or more blank lines in a row", "Collapsed to one blank line"],
              ],
            },
          },
          "A few things to know: link URLs are dropped and only the link text is kept, so use the URL Extractor first if you need the addresses. Image alt text is dropped too. Table cells within a row are joined with no separator (<td>a</td><td>b</td> gives “ab”), so for tables use HTML Table to CSV. List items lose their bullets.",
        ],
      },
      {
        h: "Example",
        body: [
          { code: "<style>p{color:red}</style>\n<h2>Fish &amp; Chips</h2>\n<p>Open <b>daily</b>&nbsp;from 11&ndash;9.<br>Call us!</p>\n<script>track()</script>" },
          "becomes:",
          { code: "Fish & Chips\n\nOpen daily from 11–9.\nCall us!" },
          "The blank line comes from the line break after </h2> in the source plus the one the tool adds for the heading. &nbsp; becomes a non-breaking space, which looks like a normal space.",
        ],
      },
      {
        h: "Strip HTML tags in code",
        body: [
          { code: "// JavaScript (browser): let the parser do it, safely\nconst text = new DOMParser().parseFromString(html, \"text/html\").body.textContent;\n\n# Python\nfrom bs4 import BeautifulSoup\ntext = BeautifulSoup(html, \"html.parser\").get_text(\"\\n\")\n\n// PHP\n$text = html_entity_decode(strip_tags($html));\n\n// C#\nvar text = System.Net.WebUtility.HtmlDecode(Regex.Replace(html, \"<[^>]+>\", \"\"));" },
          "A plain regex like <[^>]+> is fine for quick jobs and is roughly what the PHP and C# lines above do. But it doesn't remove script contents or decode entities, and it can trip over a > inside an attribute. For untrusted input in production, use a real HTML parser. Never use strip_tags as a security measure against XSS: escape output instead.",
          "If you only need to decode entities and keep the tags, use the HTML Entity Decoder.",
        ],
      },
    ],
    faq: [
      { q: "How do I strip HTML tags from text?", a: "Paste the HTML into this tool. Tags are removed, scripts and styles are dropped, entities like &amp; are decoded, and paragraphs and line breaks are kept as new lines, leaving clean readable text." },
      { q: "How do I strip HTML tags in JavaScript?", a: "In a browser, use new DOMParser().parseFromString(html, \"text/html\").body.textContent. It uses the real HTML parser and doesn't run scripts. A regex such as html.replace(/<[^>]*>/g, \"\") works for simple cases but leaves entities and script contents." },
      { q: "How do I remove HTML tags in Python?", a: "Use BeautifulSoup: BeautifulSoup(html, \"html.parser\").get_text(\"\\n\"). It handles malformed HTML and decodes entities. For a dependency-free quick fix, re.sub(r\"<[^>]+>\", \"\", html) plus html.unescape()." },
      { q: "Does it decode &nbsp; and &amp;?", a: "Yes. All named and numeric HTML entities are decoded: &amp; → &, &nbsp; → space, &eacute; → é, &#8212; → —. Where they appear inside HTML, &lt;b&gt; sequences become the literal text <b>." },
      { q: "Is it safe to paste untrusted HTML?", a: "Yes. The HTML is processed as text and is never rendered on the page, so scripts can't run, images don't load and links can't be followed." },
      { q: "How do I keep links and headings?", a: "Use HTML to Markdown instead. It keeps headings as #, links as [text](url), lists as bullets and emphasis as *italic* or **bold**, which is readable as plain text and keeps the structure." },
    ],
  },

  "query-string-parser": {
    title: "Query String Parser: URL Params to JSON",
    description: "Paste a URL or ?a=1&b=2 query string and see every parameter decoded in a table and as JSON. Repeated keys become arrays and %XX codes are decoded.",
    intro: [
      "Long URLs from ads, emails, analytics dashboards and APIs pack a lot into the query string, the part after the ?: search terms, filters, tracking codes, tokens. Reading q=red+shoes&size=9&size=10&utm_source=newsletter&name=Jos%C3%A9 by eye is error-prone.",
      "Paste a full URL or just the query string. Every parameter is decoded (%C3%A9 becomes é, + becomes a space) and shown in a key/value table and as JSON. Repeated keys are collected into arrays, and anything after # is ignored.",
    ],
    steps: [
      "Paste a full URL, or just the query string, with or without the leading ?.",
      "Read the table: one row per parameter, in order, duplicates included.",
      "Copy the JSON, where repeated keys become arrays, for use in code or tests.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "https://shop.example.com/search?q=red+shoes&size=9&size=10&utm_source=newsletter&name=Jos%C3%A9#reviews" },
          { code: "{\n  \"q\": \"red shoes\",\n  \"size\": [\"9\", \"10\"],\n  \"utm_source\": \"newsletter\",\n  \"name\": \"José\"\n}" },
          "+ became a space, %C3%A9 became é, the two size values were collected into an array, and #reviews was dropped because the fragment isn't part of the query string. All values are strings, because a query string has no types. Convert numbers in your own code if you need them.",
        ],
      },
      {
        h: "Query string anatomy",
        body: [
          { code: "https://example.com/path ? key=value & key2=value2 # fragment\n                         └────────── query ──────────┘" },
          {
            list: [
              "**? starts it**, and parameters are separated by &.",
              "**Each parameter is key=value.** A key without = (like ?debug) is read with an empty value.",
              "**Special characters are percent-encoded:** a space is %20 or +, & is %26, = is %3D, and é is %C3%A9.",
              "**Keys can repeat** (size=9&size=10). How servers treat that varies: PHP keeps the last value unless the key ends in [], Express makes an array, and so do most frameworks.",
              "**The #fragment is never sent to the server.** It stays in the browser.",
            ],
          },
        ],
      },
      {
        h: "Common uses",
        body: [
          {
            list: [
              "**Checking UTM tags** on campaign links (utm_source, utm_medium, utm_campaign, utm_term, utm_content) before launch. Build them with the UTM Link Builder.",
              "**Debugging APIs:** see exactly which filters and paging values a front end sent.",
              "**Finding tracking junk:** fbclid, gclid, mc_eid and similar. Remove them for clean sharing with the Tracking Parameter Remover.",
              "**Reading redirect URLs:** a parameter like ?url=https%3A%2F%2F… holds another URL. Decode it here, then parse that one too.",
            ],
          },
          "To split a full URL into protocol, host, path and fragment as well, use the URL Parser. To build a query string from key/value pairs, use the Query String Builder. To decode a single encoded value, use the URL Decoder.",
        ],
      },
      {
        h: "Parsing query strings in code",
        body: [
          { code: "// JavaScript\nconst p = new URL(url).searchParams;\np.get(\"q\");          // \"red shoes\"\np.getAll(\"size\");    // [\"9\", \"10\"]\n\n# Python\nfrom urllib.parse import urlparse, parse_qs\nparse_qs(urlparse(url).query)   # {'q': ['red shoes'], 'size': ['9', '10'], …}\n\n// C#\nvar q = System.Web.HttpUtility.ParseQueryString(new Uri(url).Query);\n\n// Java (Spring)\nUriComponentsBuilder.fromUriString(url).build().getQueryParams();" },
          "This tool uses the browser's URLSearchParams, the same parser as the JavaScript example, so what you see here is what front-end code will get.",
        ],
      },
    ],
    faq: [
      { q: "How do I parse a query string?", a: "Paste the URL or query string into this tool. It splits it at &, decodes each key and value (%XX codes and +), shows them in a table and outputs JSON, with repeated keys as arrays." },
      { q: "What is a query string in a URL?", a: "The part after the ?, made of key=value pairs joined by &, such as ?q=shoes&page=2. It passes extra information to the server: search terms, filters, page numbers or tracking codes." },
      { q: "How do I get query parameters in JavaScript?", a: "Use new URL(url).searchParams, or new URLSearchParams(location.search) for the current page. Then call .get(\"key\") for one value or .getAll(\"key\") for repeated keys." },
      { q: "How do I parse a query string in Python?", a: "Use urllib.parse: parse_qs(urlparse(url).query) returns a dict of lists, and parse_qsl gives a list of (key, value) pairs that keeps the order." },
      { q: "What happens with repeated parameters?", a: "In the table, each occurrence gets its own row. In the JSON, the values are collected into an array: size=9&size=10 → \"size\": [\"9\", \"10\"]. Servers differ in how they read repeated keys, so check your framework." },
      { q: "Why does + become a space?", a: "In query strings (form encoding), + traditionally means a space. A literal plus sign must be written as %2B. This parser follows that rule, like browsers and most servers do." },
    ],
  },

  "excel-date-converter": {
    title: "Excel Date Converter: Serial Number ↔ Date",
    description: "Convert Excel serial numbers like 46359 to dates and back, including times stored as decimals. Explains the 1900/1904 systems, with handy Excel formulas.",
    intro: [
      "Excel stores every date as a number: the count of days since the start of 1900. Open a CSV, a database export or an API response and you'll often find 46359 where you expected a date, or 45658.75 where you expected a date and time. You'll also see the reverse problem: a date that needs to become a number for another system.",
      "Type an Excel serial number to get the date, or a date to get the serial. Decimal parts are converted to a time of day: .5 is noon, and .75 is 18:00.",
    ],
    steps: [
      "Type a serial number (46359), or a date (2026-12-03).",
      "Read the result: a date, an ISO timestamp if there's a time, and the weekday.",
      "For the reverse, enter the date in YYYY-MM-DD form to get the Excel serial.",
    ],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          {
            table: {
              columns: ["Input", "Result"],
              rows: [
                ["46359", "2026-12-03 (Thursday)"],
                ["45658.75", "2025-01-01 18:00 (the .75 is ¾ of a day)"],
                ["2026-12-11", "46367"],
                ["2000-01-01", "36526"],
                ["1900-03-01", "61"],
              ],
            },
          },
        ],
      },
      {
        h: "How Excel dates work",
        body: [
          {
            list: [
              "**Days since 1900.** In Excel's default 1900 date system, serial 1 is 1 January 1900, and each day adds 1.",
              "**Times are fractions.** 0.5 is 12:00, 0.25 is 06:00, and 1 hour is 1/24 ≈ 0.041667. So 46359.5 is noon on 3 December 2026.",
              "**The 1900 leap-year bug.** Excel treats 1900 as a leap year and has a 29 February 1900 (serial 60) that never existed. Lotus 1-2-3 had the same bug, and Excel copied it for compatibility. This tool follows the real calendar, so it matches Excel exactly from 1 March 1900 (serial 61) onwards, which covers almost every real-world date. Serials 1–59 come out one day earlier than Excel shows.",
              "**The 1904 system.** Older Mac workbooks count from 1904, so their serials are 1,462 lower for the same date. If dates from a Mac file look four years and one day off, that's why. The setting is under File → Options → Advanced → “Use 1904 date system”.",
            ],
          },
          "Google Sheets uses the same serials as Excel for modern dates; its day 0 is 30 December 1899. LibreOffice does the same.",
        ],
      },
      {
        h: "Excel formulas for dates",
        body: [
          {
            table: {
              columns: ["You want", "Formula"],
              rows: [
                ["Serial → visible date", "Format the cell as Date (Ctrl+1 → Date), or =TEXT(A1, \"yyyy-mm-dd\")"],
                ["Date → its serial number", "Format the cell as General or Number, or =VALUE(A1) for a date stored as text"],
                ["Date → text", "=TEXT(A1, \"dd/mm/yyyy\"), or \"mmmm yyyy\" for “December 2026”"],
                ["Date → month or year", "=MONTH(A1), =YEAR(A1), or =TEXT(A1, \"mmm yyyy\")"],
                ["Date → day of the week", "=TEXT(A1, \"dddd\") gives Thursday; =WEEKDAY(A1) gives a number"],
                ["Text like 2026-12-03 → real date", "=DATEVALUE(A1), or Data → Text to Columns → Date"],
                ["Unix timestamp → Excel date", "=A1/86400 + DATE(1970,1,1)"],
              ],
            },
          },
          "If a column of dates shows as 5-digit numbers after an import, the values are fine: only the cell format is General. Select the column and choose a Date format.",
        ],
      },
      {
        h: "Excel dates in code",
        body: [
          { code: "# Python (pandas)\npd.to_datetime(46359, unit=\"D\", origin=\"1899-12-30\")   # 2026-12-03\n\n// JavaScript\nnew Date(Date.UTC(1899, 11, 30) + 46359 * 86400000)    // 2026-12-03T00:00:00Z\n\n-- SQL Server\nSELECT DATEADD(day, 46359, '1899-12-30');" },
          "Using 30 December 1899 as day 0 absorbs Excel's phantom leap day, so these formulas match Excel for all dates from March 1900. For Unix timestamps, use the Unix Timestamp Converter. For other date formats, such as US to European order, use the Date Format Converter. For Julian day numbers, use the Julian Date Converter.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert an Excel serial number to a date?", a: "Type it into this tool. 46359 → 3 December 2026. In Excel itself, select the cell and change its format to Date (Ctrl+1), or use =TEXT(A1,\"yyyy-mm-dd\")." },
      { q: "Why does Excel show my date as a number?", a: "The cell is formatted as General or Number, so Excel shows the underlying serial (days since 1900) instead of a date. Select the cells and choose a Date format. The value doesn't change." },
      { q: "How do I convert a date to a number in Excel?", a: "Change the cell's format to General or Number to see its serial, such as 46367 for 11 December 2026. If the date is stored as text, use =DATEVALUE(A1) or =VALUE(A1) to turn it into a real date number first." },
      { q: "How do I convert an Excel date to text?", a: "Use =TEXT(A1, \"yyyy-mm-dd\"), or any pattern: \"dd/mm/yyyy\", \"mmmm d, yyyy\", \"dddd\" for the weekday. The result is text, so it won't sort or calculate as a date any more." },
      { q: "What does the decimal part of an Excel date mean?", a: "The time of day, as a fraction of 24 hours. .5 is noon, .25 is 06:00 and .75 is 18:00. 45658.75 means 1 January 2025 at 18:00." },
      { q: "Why are my dates 4 years off?", a: "The workbook uses the 1904 date system, the old Mac default, while you're reading it as the 1900 system, or the other way round. The difference is 1,462 days. Turn the setting on or off under File → Options → Advanced → “Use 1904 date system”." },
    ],
  },

  "csv-column-cleaner": {
    title: "CSV Cleaner: Trim, Fix Case, Clean Headers",
    description: "Clean messy CSV data: trim and squash spaces, remove invisible characters, change cell case, and turn headers into snake_case. Private, in your browser.",
    intro: [
      "Exported spreadsheets are rarely clean: stray spaces before and after values, double spaces in the middle, invisible zero-width characters from copy-paste, inconsistent capitals, and headers like “ E-mail Address ” that break database imports and code. Fixing it by hand doesn't scale past a few rows.",
      "Paste CSV or open a file. Every cell is trimmed, runs of spaces are squashed to one, and invisible characters are removed. Optionally, cells can be set to lower, UPPER or Title case, and headers turned into snake_case column names that work in SQL, pandas and code. The output is a clean CSV.",
    ],
    steps: [
      "Paste the CSV, or load a .csv, .tsv or .txt file. The delimiter is detected automatically.",
      "Choose Cell case: Keep (the default), lower, UPPER or Title.",
      "Choose Headers: Keep, or snake_case.",
      "Copy the cleaned CSV or download it.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          "Input, with messy spacing, an invisible zero-width space after “BEN”, and awkward headers:",
          { code: "First Name, E-mail Address ,Total (USD)\n  ana   silva ,ANA@Example.com,  12\nBEN​  o'neil,ben@example.com,7" },
          "With Cell case = Title and Headers = snake_case:",
          { code: "first_name,e_mail_address,total_usd\nAna Silva,ANA@Example.Com,12\nBEN O'Neil,Ben@Example.Com,7" },
          "Spaces were trimmed and squashed, the hidden character is gone, and the headers are now safe column names. The example also shows Title case's limits. It capitalises the first letter of every word but doesn't lowercase the rest, so “BEN” stays “BEN”. And it applies to every column, so the emails were changed too. Apply case changes only to data where that's what you want. If columns need different treatment, clean with Keep, then adjust the case per column in a spreadsheet.",
        ],
      },
      {
        h: "What each clean-up does",
        body: [
          {
            table: {
              columns: ["Step", "Applies to", "Effect"],
              rows: [
                ["Trim", "Data cells (headers are trimmed too)", "Removes spaces, tabs and line breaks at both ends"],
                ["Squash spaces", "Data cells", "Any run of whitespace inside a cell becomes one space"],
                ["Remove invisible characters", "Data cells", "Zero-width spaces, joiners and the byte-order mark (U+FEFF) are removed"],
                ["Cell case", "Data cells", "lower / UPPER / Title (first letter of each word)"],
                ["snake_case headers", "First row", "Lowercase, with every run of non-letters and non-digits turned into one _: “Total (USD)” → total_usd"],
              ],
            },
          },
          "Quoted fields, embedded commas and line breaks inside quotes are parsed correctly. Squashing turns a line break inside a cell into a space.",
        ],
      },
      {
        h: "More CSV clean-up",
        body: [
          {
            list: [
              "**Duplicate rows:** remove them afterwards with the CSV Duplicate Row Remover. Trimming first makes “Ana” and “Ana ” count as duplicates.",
              "**Change the delimiter or quoting:** the CSV Formatter switches between comma, semicolon and tab, and can quote every field.",
              "**Check the structure:** the CSV Validator finds rows with the wrong number of columns.",
              "**Look before you clean:** the CSV Viewer shows the file as a sortable table.",
              "**Split a huge file:** the CSV Splitter breaks it into smaller files.",
            ],
          },
        ],
      },
      {
        h: "Cleaning CSV in Excel or Python",
        body: [
          { code: "' Excel: TRIM also squashes spaces; CLEAN removes control characters\n=PROPER(TRIM(CLEAN(A2)))\n\n# Python (pandas)\ndf = pd.read_csv(\"file.csv\")\ndf.columns = df.columns.str.strip().str.lower().str.replace(r\"[^a-z0-9]+\", \"_\", regex=True).str.strip(\"_\")\ndf = df.apply(lambda c: c.str.strip().str.replace(r\"\\s+\", \" \", regex=True) if c.dtype == \"object\" else c)" },
          "Excel's TRIM doesn't remove non-breaking spaces or zero-width characters, which is the usual reason imported text still won't match. This tool removes zero-width characters. Non-breaking spaces count as whitespace, so they're trimmed and squashed too.",
        ],
      },
    ],
    faq: [
      { q: "How do I clean a CSV file online?", a: "Paste the CSV or open the file in this tool. It trims every cell, collapses repeated spaces, removes invisible characters, and can change cell case and convert headers to snake_case. Download the cleaned CSV. Nothing is uploaded." },
      { q: "How do I remove extra spaces from a CSV?", a: "This tool trims both ends of every cell and squashes runs of spaces inside cells to a single space, automatically. In Excel, =TRIM(A1) does the same for one cell at a time." },
      { q: "What does snake_case headers do?", a: "It lowercases each header and replaces spaces and punctuation with underscores: “First Name” → first_name, “Total (USD)” → total_usd. Those names work as SQL column names, pandas attributes and code variables." },
      { q: "Why does my data still not match after TRIM in Excel?", a: "There are probably invisible characters, such as zero-width spaces or non-breaking spaces, that TRIM doesn't remove. This tool removes zero-width characters and treats non-breaking spaces as whitespace, so they're cleaned too." },
      { q: "Will Title case change email addresses?", a: "Yes. Case changes apply to every data cell, so emails and codes would be changed. Use Cell case = Keep for mixed data, and change case per column in your spreadsheet afterwards if needed." },
      { q: "Is my CSV uploaded?", a: "No. The file is parsed and cleaned in your browser, so customer lists and financial exports stay on your device." },
    ],
  },
};
