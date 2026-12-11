import type { Guide } from "./types";

/** Batch 80 (archive safety limits from the processor; Markdown output is real). */
export const TOP_GUIDES_80: Record<string, Guide> = {
  "gzip-decompress": {
    title: "GZIP Decompress: Open .gz Files Online",
    description: "Decompress .gz files to the original in your browser, with the original name restored from the GZIP header. A .tgz becomes a .tar. Nothing uploaded.",
    intro: [
      "A .gz file is a single file compressed with GZIP. You see them as log archives (access.log.gz), database dumps (backup.sql.gz), downloaded datasets, and the outer layer of .tar.gz bundles. Windows can't open them without extra software.",
      "Drop one or more .gz files and download the decompressed originals. The original file name is restored from the GZIP header when it's stored there. Otherwise .gz is simply removed. A .tgz becomes a .tar, which you can open next with Extract TAR / TAR.GZ. Everything happens in your browser.",
    ],
    steps: [
      "Drop one or more .gz, .gzip or .tgz files.",
      "Each one is decompressed.",
      "Download the originals. For .tar results, open them with Extract TAR / TAR.GZ.",
    ],
    sections: [
      {
        h: "Safety limits",
        body: [
          "Compressed files can be crafted to explode into enormous sizes (“zip bombs”). Before decompressing, the tool reads the expected size from the GZIP trailer and refuses anything that would expand beyond 2 GB. Damaged files get a clear error instead of a partial result. Nothing inside is ever opened or run.",
          "If a file isn't actually GZIP (it doesn't start with the bytes 1F 8B), you're told so. Check what it really is with the File Type Identifier.",
        ],
      },
      {
        h: ".gz, .tar.gz and .zip: what's the difference?",
        body: [
          {
            table: {
              columns: ["Format", "Holds", "Open with"],
              rows: [
                [".gz", "One compressed file", "This tool"],
                [".tar", "Many files bundled, not compressed", "Extract TAR / TAR.GZ"],
                [".tar.gz / .tgz", "A .tar that has then been gzipped", "Extract TAR / TAR.GZ, in one step"],
                [".zip", "Many files, each compressed", "Unzip / Extract ZIP"],
              ],
            },
          },
          "To compress a file into .gz, use GZIP Compress.",
        ],
      },
      {
        h: "Decompressing .gz on Windows, Mac, Linux and in code",
        body: [
          { code: "# Linux / macOS\ngunzip file.gz            # replaces file.gz with file\ngunzip -k file.gz         # keep the .gz too\nzcat file.log.gz | less   # read without extracting\n\n# Windows: 7-Zip (right-click → 7-Zip → Extract Here), or in PowerShell 7+ / Windows 11:\ntar -xzf archive.tar.gz   # .tar.gz only\n\n# Python\nimport gzip, shutil\nwith gzip.open(\"file.gz\", \"rb\") as s, open(\"file\", \"wb\") as d: shutil.copyfileobj(s, d)" },
          "macOS opens .gz files with a double-click (Archive Utility). For GZIP-compressed text in an API response or a Base64 string, decode the Base64 first with the Base64 Decoder, then save the bytes as a .gz file.",
        ],
      },
    ],
    faq: [
      { q: "How do I open a .gz file?", a: "Drop it here and download the decompressed file. On Linux or macOS, run gunzip file.gz. On Windows, use 7-Zip, or this page without installing anything." },
      { q: "How do I decompress a .gz file on Windows?", a: "Windows has no built-in GZIP opener for single .gz files. Use this tool in the browser, or install 7-Zip and choose Extract Here. For .tar.gz, Windows 10 and 11 include tar: tar -xzf file.tar.gz." },
      { q: "What is a .gz file?", a: "A single file compressed with GZIP, the standard compression on Linux servers. Unlike ZIP, it holds one file. Multiple files are first bundled into a .tar, then gzipped into a .tar.gz." },
      { q: "Why did I get a .tar file after decompressing?", a: "The original was a .tar.gz or .tgz, a TAR bundle wrapped in GZIP. Open the .tar with Extract TAR / TAR.GZ to get the files, or put the .tar.gz straight in there to do both steps at once." },
      { q: "How do I decompress GZIP in Python?", a: "Use the gzip module: gzip.open(\"file.gz\", \"rb\").read(), or gzip.decompress(data) for bytes already in memory." },
      { q: "Is my file uploaded?", a: "No. It's decompressed in your browser with the fflate library. Nothing is sent anywhere, and nothing inside the file is opened or executed." },
    ],
  },

  "targz-create": {
    title: "Create a .tar.gz File Online (Tarball)",
    description: "Bundle files into a .tar.gz tarball in your browser: ustar format, maximum compression, file dates kept. The Unix standard for source code and backups.",
    intro: [
      "A .tar.gz, or tarball, is the standard way to package files on Linux and Unix: release source code, server backups, Docker build contexts, and uploads to hosts that want .tar.gz rather than .zip. Making one normally needs a terminal or 7-Zip.",
      "Drop your files and download archive.tar.gz. The files are bundled into a ustar-format TAR archive with their modification dates, then compressed with GZIP at maximum compression. Everything happens in your browser.",
    ],
    steps: [
      "Drop the files to include.",
      "Wait while they're read and compressed.",
      "Download archive.tar.gz and rename it if you like.",
    ],
    sections: [
      {
        h: "What's in the archive",
        body: [
          {
            list: [
              "**Format:** ustar TAR, readable by tar on every Linux and macOS system, by Windows' built-in tar, 7-Zip, WinRAR and Python's tarfile.",
              "**Compression:** GZIP at level 9, the smallest standard GZIP output.",
              "**File dates** are kept as each file's last-modified time.",
              "**Layout:** files are stored by name. If you need a nested folder structure inside the archive, build it on a computer with tar (below).",
              "**Not stored:** Unix owner, group and permission bits. Every file gets ordinary permissions, so mark scripts executable again after extracting (chmod +x).",
            ],
          },
          "For a plain, uncompressed .tar, use Create TAR. For a .zip, which suits Windows users best, use Create ZIP. To open a tarball, use Extract TAR / TAR.GZ.",
        ],
      },
      {
        h: "Creating .tar.gz on Linux, Mac and Windows",
        body: [
          { code: "# Linux / macOS: a folder\ntar -czf project.tar.gz project/\n\n# exclude things\ntar -czf site.tar.gz --exclude=node_modules --exclude=.git site/\n\n# Windows 10/11 (built-in tar in cmd or PowerShell)\ntar -czf backup.tar.gz C:\\data\\folder\n\n# 7-Zip: add to .tar first, then add the .tar to .gz (two steps)" },
          "The flags: c creates, z gzips, f names the output file. Use x instead of c to extract, and t to list the contents.",
        ],
      },
      {
        h: "tar.gz or zip?",
        body: [
          "ZIP compresses each file separately and is opened natively by Windows and macOS. That makes it the better choice for sharing with general users. tar.gz compresses everything as one stream, which is often smaller for many similar files such as source code and logs. It's the convention for Linux software, servers and developer tools.",
        ],
      },
    ],
    faq: [
      { q: "How do I create a .tar.gz file?", a: "Drop your files here and download archive.tar.gz. On Linux or macOS, run tar -czf name.tar.gz folder/. Windows 10 and 11 include the same tar command." },
      { q: "How do I create a tar.gz on Windows?", a: "Use this page, or open Command Prompt or PowerShell and run tar -czf archive.tar.gz folder. With 7-Zip, create a .tar first, then compress the .tar to .gz." },
      { q: "What's the difference between .tar and .tar.gz?", a: "A .tar just bundles files together without compressing them. A .tar.gz is that bundle compressed with GZIP. .tgz is the same thing with a shorter extension." },
      { q: "Does it keep folder structure?", a: "Files are stored by name at the top level of the archive. For nested folders, create the tarball on a computer with tar -czf archive.tar.gz folder/." },
      { q: "Are file permissions preserved?", a: "No. Standard permissions are written, so executable scripts need chmod +x after extracting. Use command-line tar if permissions matter." },
      { q: "Are my files uploaded?", a: "No. The archive is built and compressed in your browser, and the files stay on your device." },
    ],
  },

  "tar-extract": {
    title: "Extract TAR / TAR.GZ Files Online",
    description: "Open .tar, .tar.gz and .tgz archives in your browser: see every file with its size and date, and download what's inside. Long names supported, safely.",
    intro: [
      "Tarballs are everywhere in software: source releases, backups, datasets, exported logs and container layers. On Windows and Chromebooks, opening one usually means installing something.",
      "Drop a .tar, .tar.gz or .tgz. If it's gzipped, it's decompressed first. Then every entry is listed with its path, size and modification date, and every regular file is available to download. GNU long file names and PAX extended headers are read correctly, and header checksums are verified.",
    ],
    steps: [
      "Drop the .tar, .tar.gz or .tgz file.",
      "Browse the list of entries: path, size, modified date.",
      "Download the files you need, or all of them.",
    ],
    sections: [
      {
        h: "Built-in safety",
        body: [
          {
            list: [
              "Archives that would expand beyond 2 GB, compress more than 1000:1, or contain over 10,000 entries are refused, which protects your device from decompression bombs.",
              "Entries with absolute paths (/etc/passwd) or ../ path traversal are skipped and reported, never written.",
              "Only regular files are offered for download. Symlinks, device files and folders are listed but not extracted.",
              "Nothing inside is opened or executed.",
            ],
          },
        ],
      },
      {
        h: "Extracting on Linux, Mac and Windows",
        body: [
          { code: "tar -xzf archive.tar.gz                # .tar.gz / .tgz\ntar -xf archive.tar                    # plain .tar (and modern tar auto-detects gzip)\ntar -xzf archive.tar.gz -C /target/dir # into a specific folder\ntar -tzf archive.tar.gz                # list without extracting\ntar -xJf archive.tar.xz                # .tar.xz" },
          {
            list: [
              "**Windows 10/11:** the same tar command works in Command Prompt and PowerShell. 7-Zip and WinRAR open tarballs with a double-click (for 7-Zip, .tar.gz takes two steps: .gz, then .tar).",
              "**macOS:** double-click to extract with Archive Utility, or use tar in Terminal.",
              "**Ubuntu desktop:** right-click → Extract Here.",
            ],
          },
          "This tool handles .tar and GZIP-compressed tar. .tar.xz, .tar.bz2 and .tar.zst use other compressors: use command-line tar or 7-Zip for those. For ZIP files, use Unzip / Extract ZIP. For a single .gz file, use GZIP Decompress (.gz). To make a tarball, use Create .tar.gz.",
        ],
      },
    ],
    faq: [
      { q: "How do I extract a .tar.gz file?", a: "Drop it here to see and download the files inside. On Linux or macOS, run tar -xzf file.tar.gz. Windows 10 and 11 have the same tar command built in." },
      { q: "How do I open a tar.gz file on Windows?", a: "Use this page, or run tar -xzf file.tar.gz in Command Prompt. 7-Zip and WinRAR also open them: in 7-Zip, extract the .gz first, then the .tar inside it." },
      { q: "How do I extract a tar.gz file in Linux?", a: "tar -xzf file.tar.gz extracts it into the current folder. Add -C /path to choose a destination, or use -tzf to list the contents without extracting." },
      { q: "What's the difference between tar, tar.gz and tgz?", a: ".tar bundles files without compression. .tar.gz and .tgz are the same format, a tar compressed with GZIP. tgz is just the shorter extension." },
      { q: "Does it support .tar.xz or .tar.bz2?", a: "No. Only uncompressed .tar and GZIP-compressed .tar.gz or .tgz. Use tar -xJf (xz) or tar -xjf (bz2) on the command line, or 7-Zip, for the others." },
      { q: "Is it safe to open an archive from the internet here?", a: "Yes. Nothing is executed, oversized or path-traversing entries are refused, and only regular files are offered for download. As always, scan downloaded programs before you run them." },
    ],
  },

  "file-type-identifier": {
    title: "File Type Identifier: What Is This File?",
    description: "Find out what a file really is from its magic bytes, even with a wrong or missing extension. Shows the format, MIME type and entropy. No upload.",
    intro: [
      "A file with no extension, a .dat from an old program, an attachment called “document” or a .jpg that won't open. The extension is just part of the name and can be wrong. The first bytes of a file, its “magic number”, usually say what it really is.",
      "Drop one or more files. Each one's opening bytes are matched against known signatures for images, audio, video, PDF, archives, Office documents and more. You get the real format and its MIME type, a warning when the extension doesn't match the content, and an entropy reading that shows whether the data looks like text, ordinary binary, or compressed or encrypted.",
    ],
    steps: [
      "Drop one or more files: any type, any size.",
      "Read the table: detected type, real format, MIME type, whether the extension matches, entropy and size.",
      "Rename the file with the right extension, or open it with the matching tool.",
    ],
    sections: [
      {
        h: "Common magic numbers",
        body: [
          {
            table: {
              columns: ["First bytes (hex)", "As text", "Format"],
              rows: [
                ["25 50 44 46", "%PDF", "PDF"],
                ["89 50 4E 47", ".PNG", "PNG image"],
                ["FF D8 FF", "", "JPEG image"],
                ["47 49 46 38", "GIF8", "GIF"],
                ["52 49 46 46 … 57 45 42 50", "RIFF…WEBP", "WebP"],
                ["50 4B 03 04", "PK", "ZIP, and ZIP-based DOCX, XLSX, PPTX, EPUB, APK, JAR"],
                ["1F 8B", "", "GZIP"],
                ["… 66 74 79 70", "…ftyp", "MP4, MOV, HEIC, AVIF (ISO media)"],
                ["49 44 33", "ID3", "MP3 with tags"],
                ["4D 5A", "MZ", "Windows executable (.exe, .dll)"],
              ],
            },
          },
          "Office files (DOCX, XLSX, PPTX) are ZIP archives inside, so a .docx detected as ZIP is reported as a match, not a mismatch.",
        ],
      },
      {
        h: "Reading the entropy",
        body: [
          "Entropy measures how random the first 64 KB looks, from 0 to 8 bits per byte:",
          {
            list: [
              "**Below about 5:** text or simple data (CSV, logs, source code).",
              "**5 to 7:** typical uncompressed binary, such as executables, BMPs and databases.",
              "**Close to 8:** compressed or encrypted data (ZIP, JPEG, MP4, encrypted containers). An unknown file near 8 bits/byte with no recognised signature is likely encrypted or a proprietary compressed format.",
            ],
          },
          "To look at the bytes yourself, use the Hex Viewer. If the file turns out to be a ZIP, look inside it with the ZIP Viewer. For an extension-to-MIME table, see the MIME Type Lookup.",
        ],
      },
      {
        h: "Identifying files on the command line",
        body: [
          { code: "# Linux / macOS\nfile mystery.bin\nfile --mime-type mystery.bin\n\n# Python (python-magic, wraps libmagic)\nimport magic; magic.from_file(\"mystery.bin\", mime=True)\n\n# Windows: no built-in equivalent; check the first bytes in PowerShell\nFormat-Hex mystery.bin -Count 16" },
        ],
      },
    ],
    faq: [
      { q: "How do I find out what type a file is?", a: "Drop it here. The tool reads the file's first bytes (its magic number) and identifies the real format, whatever the extension says. On Linux or macOS, the file command does the same." },
      { q: "How do I open a file with no extension?", a: "Identify it here first. Then add the right extension (for example .pdf or .jpg) and open it in the matching app, or use the matching tool on this site." },
      { q: "Can a file have the wrong extension?", a: "Yes, often: renamed downloads, files saved by apps that pick generic names, or disguised malware. The table flags “NO: extension doesn't match the content” when the signature disagrees with the name." },
      { q: "What is the difference between file type and MIME type?", a: "The file type is the format itself (PNG, PDF). The MIME type is the standard label for it used by browsers and servers (image/png, application/pdf). The tool shows both." },
      { q: "What does high entropy mean?", a: "Data that looks random, close to 8 bits per byte. That's normal for compressed files like JPEG, ZIP and MP4. An unknown file with high entropy is usually compressed or encrypted." },
      { q: "Is my file uploaded?", a: "No. Only the first bytes are read, in your browser. Nothing is sent anywhere and the file is never opened or run." },
    ],
  },

  "markdown-to-docx": {
    title: "Markdown to Word (.docx) Converter",
    description: "Convert Markdown into an editable Word .docx with real Heading styles, numbered and bulleted lists, tables and code formatting. TOC-ready. Free.",
    intro: [
      "You write in Markdown, in notes apps, GitHub, AI chats or VS Code, but a client, a teacher or HR needs a Word document. Pasting Markdown into Word gives you # symbols and asterisks, and copying rendered HTML brings messy formatting.",
      "Paste Markdown, set a document title, and download a native .docx. Headings become Word's real Heading 1–6 styles, so the navigation pane and an automatic table of contents work. Lists become proper Word lists, tables become Word tables, code uses a monospace font, and bold, italic and strikethrough are kept.",
    ],
    steps: [
      "Paste the Markdown, or open a .md file.",
      "Set the document title (it's also used as the file name).",
      "Download the .docx and open it in Word, Google Docs, Pages or LibreOffice.",
    ],
    sections: [
      {
        h: "How Markdown maps to Word",
        body: [
          {
            table: {
              columns: ["Markdown", "In Word"],
              rows: [
                ["# … ###### headings", "Heading 1–6 styles (navigation pane, TOC)"],
                ["**bold**, *italic*, ~~strike~~", "Bold, italic, strikethrough"],
                ["- item / 1. item", "Bulleted and numbered lists, nested levels too"],
                ["| table |", "A Word table"],
                ["```code``` and `code`", "Monospace (Consolas) text"],
                ["> quote", "An indented, italic paragraph"],
                ["---", "A horizontal rule"],
                ["[text](url)", "The text, followed by the URL in grey"],
              ],
            },
          },
          "Images aren't embedded; add them in Word afterwards. Links are written as text plus the address, so they survive printing. Make them clickable in Word with Ctrl+K if needed.",
        ],
      },
      {
        h: "After converting",
        body: [
          {
            list: [
              "**Change the look in one place:** modify the Heading and Normal styles (Home → Styles → right-click → Modify), and the whole document updates.",
              "**Add a table of contents:** References → Table of Contents. It picks up the headings automatically.",
              "**Google Docs:** upload the .docx to Drive and open it with Google Docs. Headings stay headings.",
            ],
          },
          "To convert the other way, use Word to Markdown. For a PDF instead of an editable file, use Markdown to PDF. For a web page, use Markdown to HTML.",
        ],
      },
      {
        h: "Other ways: Pandoc and VS Code",
        body: [
          { code: "# Pandoc (the classic command-line converter)\npandoc notes.md -o notes.docx\npandoc notes.md -o notes.docx --reference-doc=company-template.docx\n\n# Python\npypandoc.convert_file(\"notes.md\", \"docx\", outputfile=\"notes.docx\")" },
          "In VS Code, extensions such as “Markdown PDF” or a Pandoc runner do the same from the editor. Pandoc's --reference-doc applies your company's Word template. This tool is quicker for one-off documents, with nothing to install.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert Markdown to Word?", a: "Paste the Markdown here, set a title and download the .docx. Headings become Word heading styles, and lists, tables and code are converted natively. On the command line, pandoc file.md -o file.docx does the same." },
      { q: "Will headings work in Word's navigation pane?", a: "Yes. # to ###### become Word's built-in Heading 1–6 styles, so the navigation pane, an automatic table of contents and outline view all work." },
      { q: "How do I paste Markdown into Word?", a: "Word doesn't understand Markdown syntax when you paste. Convert it here first and open the .docx, or copy the formatted content from that document into your existing file." },
      { q: "Are tables supported?", a: "Yes. Markdown pipe tables become real Word tables, which you can style with Word's table designs." },
      { q: "Are images included?", a: "No. Images aren't embedded in the .docx. Insert them in Word afterwards (Insert → Pictures)." },
      { q: "Can I convert ChatGPT or Claude output to Word?", a: "Yes. Copy the response as Markdown (most chat apps have a copy button that keeps Markdown), paste it here and download a cleanly formatted Word document." },
    ],
  },

  "html-to-markdown": {
    title: "HTML to Markdown Converter (Clean, Live)",
    description: "Convert HTML or a web page's source into clean Markdown: headings, bold, links, lists, fenced code blocks and pipe tables. Scripts and styles removed.",
    intro: [
      "Moving content from a website, CMS or HTML email into a Markdown world (GitHub READMEs, Obsidian, Notion imports, static-site generators, docs sites, or prompts for AI tools) means stripping tags without losing structure.",
      "Paste HTML and get Markdown as you type. Headings become #, emphasis becomes ** and *, links and images keep their URLs, lists become - and 1., code blocks are fenced with their language, and tables become pipe tables. Scripts, styles, iframes and forms are removed first.",
    ],
    steps: [
      "Paste HTML: a snippet, an article's source, or a whole page from View Source.",
      "Copy the Markdown, or download it as a .md file.",
      "Tidy anything that had no Markdown equivalent, such as complex layouts or embedded widgets.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "<h1>Release notes</h1><p>Some <strong>bold</strong>, <em>italic</em> and a <a href=\"https://example.com\">link</a>.</p>\n<ul><li>Fast</li><li>Private</li></ul><ol><li>One</li><li>Two</li></ol>\n<pre><code class=\"language-js\">const x = 1;</code></pre><blockquote>Quoted</blockquote><img src=\"a.png\" alt=\"Logo\">" },
          { code: "# Release notes\n\nSome **bold**, *italic* and a [link](https://example.com).\n\n-   Fast\n-   Private\n\n1.  One\n2.  Two\n\n```js\nconst x = 1;\n```\n\n> Quoted\n\n![Logo](a.png)" },
          "The code block kept its language (js) from the class=\"language-js\" attribute, so it stays syntax-highlighted on GitHub and in docs tools.",
        ],
      },
      {
        h: "What converts, and what doesn't",
        body: [
          {
            list: [
              "**Tables** become pipe tables with a header row. Cells keep only their text: links and formatting inside cells are flattened.",
              "**Relative links and images** (href=\"/about\") stay relative. Add the site's domain if the Markdown will live somewhere else.",
              "**Layout** (columns, cards, buttons, embeds) has no Markdown equivalent and ends up as plain paragraphs or disappears.",
              "**Inline styles and classes** are dropped. Markdown has no styling.",
            ],
          },
          "To go the other way, use Markdown to HTML. For plain text with no formatting at all, use Strip HTML Tags. For a table only, HTML Table to CSV gives you spreadsheet data. To tidy the resulting Markdown, use the Markdown Formatter.",
        ],
      },
      {
        h: "HTML to Markdown in code",
        body: [
          { code: "// JavaScript (Turndown, the library this tool uses)\nimport TurndownService from \"turndown\";\nnew TurndownService({ headingStyle: \"atx\", codeBlockStyle: \"fenced\" }).turndown(html);\n\n# Python\nimport markdownify; markdownify.markdownify(html, heading_style=\"ATX\")\n# or: pip install html2text → html2text.html2text(html)\n\n# Pandoc\npandoc page.html -f html -t gfm -o page.md" },
          "Markdown can also contain raw HTML: most renderers, GitHub included, display inline HTML such as <details> or <kbd> as is. So you can keep a few HTML elements that Markdown can't express.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert HTML to Markdown?", a: "Paste the HTML here and copy the Markdown. Headings, emphasis, links, images, lists, code blocks and tables are converted, and scripts, styles and forms are removed." },
      { q: "How do I convert a web page to Markdown?", a: "Open the page, view the source (Ctrl+U), copy the article part, or the whole page, and paste it here. Navigation and footers convert too, so trim them for a clean result." },
      { q: "How do I convert HTML to Markdown in Python?", a: "Use markdownify (markdownify.markdownify(html)) or html2text. Both handle headings, links and lists. Pandoc, run from Python with pypandoc, is the most complete." },
      { q: "Are HTML tables converted?", a: "Yes, into GitHub-style pipe tables. Only the text of each cell is kept; links or formatting inside cells are flattened." },
      { q: "Can I use HTML inside Markdown?", a: "Usually, yes. GitHub, most static-site generators and many editors render inline HTML within Markdown. Some platforms sanitise it, so check yours." },
      { q: "Is my HTML uploaded?", a: "No. It's sanitised and converted in your browser." },
    ],
  },
};
