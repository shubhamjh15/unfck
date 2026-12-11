import type { Guide } from "./types";

/** Batch 73 (all examples are real outputs). */
export const TOP_GUIDES_73: Record<string, Guide> = {
  "line-break-converter": {
    title: "Line Break Converter: CRLF ↔ LF ↔ CR",
    description: "Convert line endings between LF (Unix, macOS), CRLF (Windows) and CR. Fixes scripts, Git diffs and CSV imports broken by the wrong newlines.",
    intro: [
      "Every line of text ends with an invisible newline, and systems disagree on what it is. Windows uses two characters, CR LF (\\r\\n). Linux and macOS use LF (\\n) alone. Classic Mac OS used CR (\\r) alone. Mixing them breaks shell scripts (“bad interpreter: /bin/bash^M”), makes Git diffs show every line as changed, and confuses CSV importers.",
      "Paste the text and choose the target ending. Every line break, whatever kind it was (even a mix), is converted to the one you pick. Download or copy the result.",
    ],
    steps: [
      "Paste the text or file contents.",
      "Choose Convert to: LF (Unix, macOS), CRLF (Windows) or CR (classic Mac).",
      "Copy the converted text or download it.",
    ],
    sections: [
      {
        h: "Which line ending to use",
        body: [
          {
            table: {
              columns: ["Ending", "Characters", "Use for"],
              rows: [
                ["LF", "\\n (0A)", "Linux, macOS, web servers, shell scripts, most source code, Git repositories"],
                ["CRLF", "\\r\\n (0D 0A)", "Windows-only files: .bat and .cmd scripts, some Windows apps, the CSV and HTTP standards"],
                ["CR", "\\r (0D)", "Very old Mac files (before OS X), some legacy devices"],
              ],
            },
          },
          "When in doubt, use LF: every modern editor on every platform, Windows Notepad included since 2018, reads it correctly.",
        ],
      },
      {
        h: "Common line-ending problems",
        body: [
          {
            list: [
              "**/bin/bash^M: bad interpreter:** a shell script saved with CRLF on Windows. Convert to LF.",
              "**Every line changed in Git:** an editor rewrote the line endings. Set .gitattributes (* text=auto eol=lf) so Git normalises them.",
              "**A CSV opens as one long row:** the file uses CR only. Convert to LF or CRLF.",
              "**Stray ^M or \\r in output:** Windows text processed on Linux. Strip the \\r by converting to LF.",
            ],
          },
          { code: "# Command line\ndos2unix file.txt                 # CRLF → LF\nunix2dos file.txt                 # LF → CRLF\nsed -i 's/\\r$//' file.sh          # strip CR\n\n# Git: normalise on commit\ngit config --global core.autocrlf input    # macOS/Linux\ngit config --global core.autocrlf true     # Windows" },
          "In VS Code, click “CRLF” or “LF” in the status bar to switch a file's line endings. In Notepad++, use Edit → EOL Conversion.",
        ],
      },
      {
        h: "Line breaks inside apps",
        body: [
          {
            table: {
              columns: ["Where", "How to insert a line break"],
              rows: [
                ["Excel cell", "Alt+Enter (Windows) or Option+Enter (Mac). In a formula, use CHAR(10) and turn on Wrap Text"],
                ["Google Sheets cell", "Ctrl+Enter or Alt+Enter; in a formula, CHAR(10)"],
                ["Discord, Slack, Teams, ChatGPT", "Shift+Enter (Enter alone sends the message)"],
                ["HTML", "<br> for a line break; a new <p> for a paragraph"],
                ["Python / JavaScript strings", "\\n"],
                ["LaTeX", "\\\\ or \\newline; a blank line for a new paragraph"],
              ],
            },
          },
          "To remove line breaks altogether and join the lines, use Remove Line Breaks. To convert tab indentation at the same time, use the Tab to Space Converter.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert CRLF to LF?", a: "Paste the text here, choose LF (Unix, macOS), and copy or download the result. On the command line use dos2unix file, and in VS Code click CRLF in the status bar and choose LF." },
      { q: "What is the difference between CRLF and LF?", a: "Both end a line. LF (\\n, line feed) is the Unix, Linux and macOS convention. CRLF (\\r\\n, carriage return plus line feed) is the Windows convention, inherited from typewriters, where the carriage returned and then the paper fed one line." },
      { q: "Why does my script say bad interpreter ^M?", a: "The script has Windows CRLF line endings, so Linux reads the \\r as part of the command. Convert the file to LF here, or run dos2unix script.sh or sed -i 's/\\r$//' script.sh." },
      { q: "How do I add a line break in an Excel cell?", a: "Press Alt+Enter on Windows or Option+Enter on a Mac while editing the cell. In formulas, join text with CHAR(10), for example =A1&CHAR(10)&B1, and turn on Wrap Text." },
      { q: "How do I add a line break in Discord or ChatGPT?", a: "Press Shift+Enter. Enter on its own sends the message." },
      { q: "Can it fix a file with mixed line endings?", a: "Yes. Every CRLF, LF and CR is converted to the ending you choose, so mixed files come out consistent." },
    ],
  },

  "tab-to-spaces": {
    title: "Tab to Space Converter (Respects Tab Stops)",
    description: "Replace tabs with spaces, respecting tab stops so columns and indentation stay aligned. Choose the tab width (4 by default). For code and text.",
    intro: [
      "Tabs look different in every editor: 8 columns in a terminal, 4 in VS Code, 2 on GitHub settings for some users. Code or a text table that lines up perfectly in one place turns into a mess in another. Converting tabs to spaces fixes the layout everywhere.",
      "Paste the text and choose the tab width. Each tab is replaced by the number of spaces needed to reach the next tab stop, not a fixed count, so columns that were aligned with tabs stay aligned. Indentation tabs become the matching number of spaces.",
    ],
    steps: [
      "Paste the text or code.",
      "Set Tab width: the number of columns between tab stops (4 is common, 8 is the terminal default, 2 in many JS and YAML projects).",
      "Copy the result.",
    ],
    sections: [
      {
        h: "Example: tab stops, not fixed spaces (real output)",
        body: [
          "With a tab width of 4 (· = space):",
          { code: "a→b       →  a···b\nab→c      →  ab··c\nabcd→e    →  abcd····e\n→indent   →  ····indent" },
          "The tab after “a” became 3 spaces, after “ab” 2, and after “abcd” 4. In every line, the next text starts at the same column (4 or 8). That's how tabs behave in an editor, so the visual layout is preserved exactly. A plain find-and-replace of tab with 4 spaces would push the second column out of line.",
        ],
      },
      {
        h: "How many spaces is a tab?",
        body: [
          "A tab isn't a fixed number of spaces. It's a jump to the next tab stop, and the editor decides where the stops are. Common defaults: 8 columns in terminals, cat, less and many printers; 4 in most code editors and IDEs; 2 in many JavaScript, TypeScript, Ruby and YAML style guides. Choose the width the text was written with. If columns look wrong after converting, try another.",
          {
            list: [
              "**Python:** PEP 8 wants 4 spaces and Python 3 forbids mixing tabs and spaces in indentation, so convert tabs before mixing code.",
              "**YAML** doesn't allow tabs for indentation at all, so convert before parsing.",
              "**Makefiles** require tabs before recipe lines. Don't convert those.",
            ],
          },
          "To convert the other way, use the Space to Tab Converter. To replace odd Unicode spaces as well, use the Whitespace Normalizer.",
        ],
      },
      {
        h: "In editors and the command line",
        body: [
          { code: "# Command line\nexpand -t 4 file.txt > out.txt          # tabs → spaces, tab stops respected\nexpand -i -t 4 file.txt                  # only leading (indentation) tabs\n\n# Vim\n:set expandtab tabstop=4\n:retab\n\n# VS Code: status bar \"Tab Size\" → Convert Indentation to Spaces" },
          "Note that VS Code's command converts only indentation, while this tool (like expand) converts every tab, including ones that align columns in the middle of a line.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert tabs to spaces?", a: "Paste the text here, set the tab width (usually 4), and copy the result. Each tab becomes the spaces needed to reach the next tab stop, so alignment is preserved. On the command line, expand -t 4 file does the same." },
      { q: "How many spaces is a tab?", a: "It depends on the tab width setting: tabs jump to the next tab stop, usually every 8 columns in terminals and every 4 in code editors. That's why the same file can look different in different programs." },
      { q: "Why do my columns break after replacing tabs with 4 spaces?", a: "A tab fills up to the next stop, not always 4 spaces. A tab after a 3-letter word is 1 space wide. Replacing every tab with 4 spaces breaks alignment. This tool calculates the correct number for each tab." },
      { q: "How do I convert tabs to spaces in VS Code?", a: "Click “Tab Size” or “Spaces” in the status bar and choose “Convert Indentation to Spaces”. It only converts leading tabs; for tabs inside lines, use this tool or expand." },
      { q: "Should I use tabs or spaces?", a: "Follow your language's style guide or project: Python (PEP 8), JavaScript and most web projects use spaces, while Go and Makefiles use tabs. Consistency within a file matters most." },
      { q: "Is my code uploaded?", a: "No. The conversion runs in your browser as you type." },
    ],
  },

  "smart-quotes": {
    title: "Smart Quotes Converter: \"Straight\" → “Curly”",
    description: "Turn straight quotes into typographic curly quotes: \"…\" → “…”, ' → ’ in it's and '90s, plus ... → … and -- → –. For articles, books and polished copy. Live.",
    intro: [
      "Typewriter-style straight quotes (\" and ') look rough in published writing. Books, magazines and well-designed websites use curly “smart” quotes: opening and closing double quotes, single quotes, and a proper apostrophe. Text pasted from code editors, plain-text tools or AI chats often arrives straight.",
      "Paste text and the quotes are curled as you type. Opening and closing quotes are chosen by context, apostrophes in words like it's and the '90s become ’, three dots become a single ellipsis (…), and a spaced double hyphen ( -- ) becomes an en dash.",
    ],
    steps: [
      "Paste the text.",
      "Copy the version with curly quotes.",
      "Proofread quotes that open after unusual characters, and measurements (see below).",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "She said \"it's fine\" -- then left... 'Quoted' (and \"this\") back in the '90s, rock 'n' roll, 5'10\" tall" },
          "becomes:",
          { code: "She said “it’s fine” – then left… ‘Quoted’ (and “this”) back in the ’90s, rock ‘n’ roll, 5’10” tall" },
          {
            list: [
              "Quotes after a space, bracket or dash open (“ ‘), and the rest close (” ’).",
              "Apostrophes between letters (it’s) and before years (’90s) are ’.",
              "Two cases to fix by hand. “Rock ’n’ roll” should start with an apostrophe, because the letters are missing; the tool gives ‘n’. Feet and inches (5′10″) should use prime marks, not quotes.",
            ],
          },
        ],
      },
      {
        h: "Smart quotes in Word, Google Docs and on your keyboard",
        body: [
          {
            table: {
              columns: ["Where", "How"],
              rows: [
                ["Word: turn on or off", "File → Options → Proofing → AutoCorrect Options → AutoFormat As You Type → “Straight quotes with smart quotes” (on a Mac: Word → Preferences → AutoCorrect)"],
                ["Word: convert existing quotes", "With that option on, Find and Replace \" with \" (and ' with '). Word re-types them as curly"],
                ["Google Docs", "Tools → Preferences → “Use smart quotes”"],
                ["Mac keyboard", "“ Option+[   ” Option+Shift+[   ‘ Option+]   ’ Option+Shift+]"],
                ["Windows keyboard", "“ Alt+0147   ” Alt+0148   ‘ Alt+0145   ’ Alt+0146 (numeric keypad)"],
                ["HTML", "&ldquo; &rdquo; &lsquo; &rsquo;, or just type the characters in UTF-8"],
              ],
            },
          },
          "Smart quotes belong in prose, not code. For code, CSV, JSON and command lines, you need straight quotes. Convert back with the Straight Quote Converter.",
        ],
      },
      {
        h: "Other languages",
        body: [
          "This tool produces English-style quotes (“ ” and ‘ ’). Other languages use different marks: German „…“, French « … » with spaces inside, Swedish ”…”, Japanese 「…」. For those, replace the quotes by hand or with Find and Replace after converting.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert straight quotes to curly quotes?", a: "Paste the text here and copy the result: \" becomes “ or ” depending on position, ' becomes ‘ or ’, apostrophes become ’, ... becomes …, and a spaced -- becomes –." },
      { q: "What are smart quotes?", a: "Curly typographic quotation marks: “ ” for double and ‘ ’ for single quotes, with ’ also used as the apostrophe. They replace the straight \" and ' from typewriters and keyboards in professionally set text." },
      { q: "How do I turn smart quotes on or off in Word?", a: "Go to File → Options → Proofing → AutoCorrect Options → AutoFormat As You Type, and tick or untick “Straight quotes with smart quotes”. On a Mac it's under Word → Preferences → AutoCorrect." },
      { q: "How do I type curly quotes on a Mac or Windows?", a: "Mac: Option+[ and Option+Shift+[ for “ ”, and Option+] and Option+Shift+] for ‘ ’. Windows: Alt+0147 and Alt+0148 for “ ”, and Alt+0145 and Alt+0146 for ‘ ’, on the numeric keypad." },
      { q: "Should the apostrophe in ’90s face left or right?", a: "It's an apostrophe (’), the same as a closing single quote, because it stands for the missing “19”. A common mistake is an opening quote (‘90s). This tool gets it right." },
      { q: "Should I use smart quotes in code?", a: "No. Programming languages, JSON, CSV and shells need straight quotes. Curly quotes cause syntax errors. Use the Straight Quote Converter to fix code pasted from documents." },
    ],
  },

  "straight-quotes": {
    title: "Straight Quotes Converter: “Curly” → \"Plain\"",
    description: "Turn curly quotes and apostrophes into plain straight quotes, and … into three dots. Fixes code, JSON, CSV and commands pasted from Word or Docs.",
    intro: [
      "Copy code, a terminal command, JSON or a CSV snippet from Word, Google Docs, Slack, a blog or an AI chat and it may arrive with “curly” quotes and ’ apostrophes. They look almost the same, but to a computer they're different characters, so you get syntax errors, “command not found”, invalid JSON, or CSV fields that don't parse.",
      "Paste the text and every curly double quote (“ ” „ ‟ ″) becomes \", every curly single quote or apostrophe (‘ ’ ‚ ‛ ′) becomes ', and the ellipsis character (…) becomes three dots.",
    ],
    steps: [
      "Paste the text, code or data.",
      "Copy the result with straight quotes.",
      "Paste it into your editor, terminal or spreadsheet.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "“Hello,” she said — it’s ‘fine’… „Guten Tag“ 5′10″\n→ \"Hello,\" she said — it's 'fine'... \"Guten Tag\" 5'10\"" },
          "German low quotes („) and prime marks (′ ″) are straightened too. Dashes (—) are left alone. Use the Text Cleaner if you also need dashes and other typographic characters made plain ASCII.",
        ],
      },
      {
        h: "Where curly quotes break things",
        body: [
          {
            list: [
              "**Shell commands:** echo “hello” prints the quote characters, and quoted arguments with spaces split apart.",
              "**JSON:** {“key”: “value”} is invalid. JSON requires straight double quotes.",
              "**Code:** Python, JavaScript, SQL and every other language reject ‘ ’ and “ ” as string delimiters (SyntaxError: invalid character).",
              "**CSV:** fields wrapped in curly quotes aren't recognised as quoted, so embedded commas split the field.",
              "**Excel formulas** pasted from a document return #NAME? or a formula error.",
            ],
          },
        ],
      },
      {
        h: "Typing straight quotes in Word, Google Docs and on a Mac",
        body: [
          {
            table: {
              columns: ["Where", "How"],
              rows: [
                ["Word, temporarily", "Type the quote, then press Ctrl+Z (Cmd+Z) straight away to undo the auto-curl"],
                ["Word, permanently", "File → Options → Proofing → AutoCorrect Options → AutoFormat As You Type → untick “Straight quotes with smart quotes”"],
                ["Word: convert a document", "Turn that option off, then Find and Replace \" with \" and ' with '"],
                ["Find straight quotes in Word", "Find and Replace → More → Use wildcards, and search for \" or ' (Word matches both kinds unless wildcards are on)"],
                ["Google Docs", "Tools → Preferences → untick “Use smart quotes”"],
                ["Mac (system-wide)", "System Settings → Keyboard → Text Input → Edit → untick “Use smart quotes and dashes”"],
              ],
            },
          },
          "To make straight quotes curly again for publishing, use the Smart Quote Converter.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert curly quotes to straight quotes?", a: "Paste the text here: “ ” „ become \", ‘ ’ become ', and … becomes three dots. Copy the result into your code, terminal, JSON or spreadsheet." },
      { q: "How do I type straight quotes in Word?", a: "Press Ctrl+Z (Cmd+Z on a Mac) right after Word curls a quote to undo just the curl. To stop it permanently, untick “Straight quotes with smart quotes” in AutoCorrect Options → AutoFormat As You Type." },
      { q: "How do I get straight quotes in Google Docs?", a: "Go to Tools → Preferences and untick “Use smart quotes”. Quotes you type afterwards stay straight. Existing curly quotes need converting, for example by pasting the text here." },
      { q: "How do I stop my Mac from using curly quotes?", a: "System Settings → Keyboard → Text Input → Edit, and turn off “Use smart quotes and dashes”. Some apps, like Pages and Word, have their own setting too." },
      { q: "Why does my JSON or code fail with curly quotes?", a: "Programming languages and JSON only accept straight \" and ' as string delimiters. Curly quotes are different Unicode characters, so the parser sees invalid syntax. Straighten them here first." },
      { q: "Does it change apostrophes too?", a: "Yes. The curly apostrophe ’ becomes a straight ', so it’s becomes it's. That's what code and plain-text systems expect." },
    ],
  },

  "add-prefix-suffix": {
    title: "Add Prefix and Suffix to Every Line",
    description: "Add text to the start and/or end of every line: quote a list for SQL, add bullets, wrap lines in HTML tags or add file extensions. Live.",
    intro: [
      "A list of 200 IDs needs to become 'id1', 'id2', … for a SQL IN clause. Product names need a “- ” bullet. Every URL needs https:// in front. Every line needs a semicolon at the end. Editing each line by hand is the slow way.",
      "Paste the lines, type a prefix and/or a suffix, and every line gets them as you type. Empty lines are skipped by default so blank gaps stay blank, and line endings are preserved.",
    ],
    steps: [
      "Paste the lines.",
      "Type the Prefix (added to the start) and/or the Suffix (added to the end).",
      "Keep “Skip empty lines” ticked to leave blank lines alone.",
      "Copy the result.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          "Prefix ', suffix ',:",
          { code: "apple\nbanana\n\ncherry\n\n→\n'apple',\n'banana',\n\n'cherry'," },
          "Remove the last comma, wrap it in ( ), and it's ready for WHERE fruit IN (…). To put everything on one line, use the Text Merger (Join Lines) with “, ” as the separator.",
        ],
      },
      {
        h: "Recipes",
        body: [
          {
            table: {
              columns: ["Goal", "Prefix", "Suffix"],
              rows: [
                ["SQL IN list", "'", "',"],
                ["JSON array of strings", "\"", "\","],
                ["Markdown bullet list", "- ", ""],
                ["HTML list items", "<li>", "</li>"],
                ["Full URLs from paths", "https://example.com", ""],
                ["File names", "", ".jpg"],
                ["Hashtags", "#", ""],
                ["Shell commands", "rm ", ""],
                ["CSV column with a fixed value", "", ",active"],
              ],
            },
          },
          "For numbered lines (1., 2., 3.), use Add Line Numbers. To strip prefixes again, or make more complex edits, use Find and Replace.",
        ],
      },
      {
        h: "In bash, sed, Excel and Notepad++",
        body: [
          { code: "# sed\nsed \"s/^/'/; s/$/',/\" list.txt\n\n# awk\nawk '{print \"<li>\" $0 \"</li>\"}' list.txt\n\n# bash loop\nwhile read -r l; do echo \"prefix-$l-suffix\"; done < list.txt\n\n' Excel\n=\"'\" & A1 & \"',\"" },
          "In Notepad++ or VS Code, use Find and Replace with regex: find ^ to add a prefix, or $ to add a suffix. Or use multi-cursor editing: Alt+Shift+I in VS Code puts a cursor at the end of every selected line.",
        ],
      },
    ],
    faq: [
      { q: "How do I add a prefix and suffix to each line?", a: "Paste the lines here, type the prefix and/or suffix, and copy the result. Every line gets them, and empty lines are skipped unless you untick that option." },
      { q: "How do I add quotes and commas to a list for SQL?", a: "Use prefix ' and suffix ', to get 'a', 'b', 'c',. Remove the final comma and wrap the list in parentheses for an IN clause." },
      { q: "How do I add text to the beginning of every line in sed?", a: "sed 's/^/TEXT/' file adds a prefix, and sed 's/$/TEXT/' file adds a suffix. Combine them with a semicolon: sed 's/^/[/; s/$/]/'." },
      { q: "How do I add a prefix to every cell in Excel?", a: "Use a formula in a new column: =\"prefix\"&A1, or =\"prefix\"&A1&\"suffix\". Fill it down, then paste as values. Or paste the column here and paste the result back." },
      { q: "Can I skip empty lines?", a: "Yes. “Skip empty lines” is on by default, so blank lines stay blank instead of becoming just the prefix and suffix." },
      { q: "Can I add text in the middle of lines?", a: "Not with this tool; it only adds to the start and end. For edits in the middle, use Find and Replace, which supports regular expressions." },
    ],
  },

  "filter-lines": {
    title: "Filter Lines: Keep or Remove Matching Lines",
    description: "Keep or remove lines that contain a word or match a regular expression, in logs, lists and exports. Case-insensitive by default. Like grep, online.",
    intro: [
      "A 5,000-line log where you only care about errors. A list of URLs where you need just the ones containing /blog/. An export full of lines you want gone. Filtering by hand doesn't scale, and not everyone has grep on hand.",
      "Paste the text, type a word or pattern, and choose whether to keep or remove the matching lines. Matching ignores case unless you tick Match case. Tick Regular expression for patterns such as ^\\d{4}- or (error|fail). The stats show how many lines were kept.",
    ],
    steps: [
      "Paste the text (log, list, export).",
      "Type what to look for in Contains.",
      "Choose Keep matching lines or Remove matching lines.",
      "Tick Match case or Regular expression if needed, then copy the result.",
    ],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          { code: "2026-01-01 INFO started\n2026-01-01 ERROR disk full\nwarning: low memory\nError: timeout" },
          {
            table: {
              columns: ["Filter", "Lines kept"],
              rows: [
                ["Contains “error”, keep", "2026-01-01 ERROR disk full · Error: timeout (2 of 4)"],
                ["Contains “error”, remove", "2026-01-01 INFO started · warning: low memory (2 of 4)"],
                ["Regex ^\\d{4}-, keep", "the two lines starting with a date (2 of 4)"],
              ],
            },
          },
        ],
      },
      {
        h: "Useful regex patterns",
        body: [
          {
            table: {
              columns: ["Pattern", "Matches lines that…"],
              rows: [
                ["error|fail|exception", "contain any of these words"],
                ["^#", "start with # (comments)"],
                ["^\\s*$", "are empty or only whitespace (use Remove to drop them)"],
                ["\\.(jpg|png)$", "end in .jpg or .png"],
                ["https?://", "contain a URL"],
                ["^\\d{4}-\\d{2}-\\d{2}", "start with a date"],
                ["@gmail\\.com", "contain a Gmail address"],
              ],
            },
          },
          "Escape special characters (. * + ? ( ) [ ] | \\ ^ $) with a backslash to match them literally, or leave Regular expression off for a plain-text match. The Regex Tester helps build and check a pattern.",
        ],
      },
      {
        h: "Same thing in grep, Notepad++ and VS Code",
        body: [
          { code: "grep -i error app.log           # keep matching lines\ngrep -vi error app.log          # remove matching lines\ngrep -E '^[0-9]{4}-' app.log     # regex\nSelect-String -Pattern error app.log   # PowerShell" },
          {
            list: [
              "**Notepad++:** Search → Mark (tick “Bookmark line”) → Mark All, then Search → Bookmark → Remove Unmarked Lines (keep) or Remove Bookmarked Lines (remove).",
              "**VS Code:** with an extension such as “Filter Lines”, or Find with a regex like ^.*error.*$, then Alt+Enter to select all matches and copy them.",
            ],
          },
          "To remove repeated lines afterwards, use Remove Duplicate Lines. To change text inside the lines, use Find and Replace. To keep only one column of each line, use the Column Extractor.",
        ],
      },
    ],
    faq: [
      { q: "How do I keep only lines that contain a word?", a: "Paste the text here, type the word in Contains, choose Keep matching lines, and copy the result. Matching ignores case unless you tick Match case." },
      { q: "How do I remove lines containing a word?", a: "Type the word and choose Remove matching lines. Every line containing it is deleted and the rest are kept in order. On the command line, grep -v word file does the same." },
      { q: "How do I filter lines in Notepad++?", a: "Use Search → Mark with “Bookmark line” ticked, click Mark All, then Search → Bookmark → Remove Unmarked Lines to keep the matches, or Remove Bookmarked Lines to delete them." },
      { q: "Can I use regular expressions?", a: "Yes. Tick Regular expression to use JavaScript regex syntax, such as ^\\d+, error|warn or \\.pdf$. Invalid patterns show an error instead of silently matching nothing." },
      { q: "How do I remove empty lines?", a: "Tick Regular expression, enter ^\\s*$ and choose Remove matching lines, or use the dedicated Remove Empty Lines tool." },
      { q: "Is it like grep?", a: "Yes. Keep matching lines works like grep, Remove matching lines like grep -v, and case-insensitive matching like grep -i, without needing a terminal." },
    ],
  },
};
