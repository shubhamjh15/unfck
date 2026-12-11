import type { Guide } from "./types";

/** Batch 25. */
export const TOP_GUIDES_25: Record<string, Guide> = {
  "matrix-inverse": {
    title: "Matrix Inverse Calculator: 2×2, 3×3 and Larger",
    description: "Find the inverse of any square matrix by Gauss–Jordan elimination, with its determinant. Worked 2×2 example, when no inverse exists, and solving systems.",
    intro: [
      "Type a square matrix, one row per line, and get its inverse and determinant. For [4 7; 2 6] the determinant is 10 and the inverse is [0.6 −0.7; −0.2 0.4]. It works for 2×2, 3×3 and larger square matrices.",
      "If the determinant is 0 the matrix is singular and has no inverse, and the calculator tells you rather than returning nonsense.",
    ],
    steps: ["Enter a square matrix, one row per line (numbers separated by spaces or commas).", "Read the inverse and the determinant.", "Copy the result."],
    sections: [
      {
        h: "The 2×2 shortcut",
        body: [
          { code: "A = | a b |     A⁻¹ = 1/(ad − bc) × |  d −b |\n    | c d |                          | −c  a |\n\nA = | 4 7 |  →  det = 4×6 − 7×2 = 10\n    | 2 6 |      A⁻¹ = | 0.6 −0.7 |\n                       | −0.2  0.4 |" },
          "Larger matrices are inverted by Gauss–Jordan elimination: place A next to the identity matrix and row-reduce until A becomes the identity; the other side is then A⁻¹.",
        ],
      },
      {
        h: "Using the inverse",
        body: [
          {
            list: [
              "Check: A × A⁻¹ = I (the identity matrix). Multiply them in the Matrix Calculator to verify.",
              "Solve Ax = b as x = A⁻¹b. For two equations, the System of Equations Solver is quicker.",
              "Only square matrices with a non-zero determinant have an inverse; check with the Matrix Determinant Calculator.",
            ],
          },
          { code: "Excel: =MINVERSE(A1:C3)\nNumPy: np.linalg.inv(A)\nMATLAB: inv(A)" },
        ],
      },
    ],
    faq: [
      { q: "When does a matrix have no inverse?", a: "When its determinant is 0 (it's singular): its rows are linearly dependent." },
      { q: "Can a non-square matrix be inverted?", a: "No. Non-square matrices have pseudo-inverses, which this tool doesn't calculate." },
      { q: "Why are there tiny numbers like 1e-16 in my result?", a: "Floating-point rounding. Treat them as 0." },
      { q: "Is (AB)⁻¹ = A⁻¹B⁻¹?", a: "No, the order reverses: (AB)⁻¹ = B⁻¹A⁻¹." },
      { q: "Can I use fractions?", a: "Enter decimals (0.5 for 1/2). Results are shown as decimals." },
    ],
  },

  "average-speed-calculator": {
    title: "Speed Distance Time Calculator: Solve Any One",
    description: "Solve for speed, distance or time from the other two: speed = distance ÷ time. Formula triangle, worked examples and unit tips for km/h, mph and m/s.",
    intro: [
      "Choose what to solve for (speed, distance or time), enter the other two, and get the answer. 120 km in 1.5 hours is 80 km/h; 80 km/h for 1.5 hours is 120 km; 120 km at 80 km/h takes 1.5 hours.",
      "Use consistent units: kilometres and hours give km/h, miles and hours give mph, metres and seconds give m/s.",
    ],
    steps: ["Pick Solve for: speed, distance or time.", "Enter the two values you know, in matching units.", "Read the answer."],
    sections: [
      {
        h: "The formula triangle",
        body: [
          { code: "speed    = distance ÷ time\ndistance = speed × time\ntime     = distance ÷ speed" },
          "Time comes out as a decimal: 1.75 hours is 1 hour 45 minutes (0.75 × 60). The Time Duration Calculator converts decimal hours to h:mm.",
        ],
      },
      {
        h: "Examples",
        body: [
          {
            table: {
              columns: ["Question", "Answer"],
              rows: [
                ["A 300-mile drive at an average 60 mph takes?", "5 hours"],
                ["You cycle 45 km in 1 h 30 min (1.5 h). Speed?", "30 km/h"],
                ["Walking at 5 km/h for 40 min (0.667 h), distance?", "3.33 km"],
                ["A 100 m sprint in 10 s. Speed?", "10 m/s = 36 km/h"],
              ],
            },
          },
          "Average speed over a whole trip is total distance ÷ total time, not the average of the speeds. For running pace (min per km or mile), use the Running Pace Calculator; for unit conversions, km/h to mph or the Speed Converter.",
        ],
      },
    ],
    faq: [
      { q: "How do I calculate average speed?", a: "Divide the total distance by the total time, including stops if you want the overall average." },
      { q: "How do I convert minutes to hours for the formula?", a: "Divide by 60: 45 minutes = 0.75 hours." },
      { q: "Why isn't my average speed the average of two speeds?", a: "You spend longer at the slower speed. 60 km/h one way and 40 km/h back averages 48 km/h, not 50." },
      { q: "How do I convert m/s to km/h?", a: "Multiply by 3.6: 10 m/s = 36 km/h." },
      { q: "How long does it take to travel a distance?", a: "Choose Solve for time and enter the distance and speed." },
    ],
  },

  "random-date-generator": {
    title: "Random Date Generator: Dates and Times in Range",
    description: "Generate random dates (and optionally times) between any two dates, up to 1,000 at once, sorted or not. ISO format for test data, games and scheduling.",
    intro: [
      "Set a start and end date, choose how many dates you need, and get random dates in that range in ISO format (2024-07-19). Tick Include time to add a random time of day (2024-07-19 14:32:07), and Sort to put them in order.",
      "Dates are picked with your browser's secure random generator, so every day in the range is equally likely. Up to 1,000 at a time.",
    ],
    steps: ["Choose the From and To dates.", "Set how many, and whether to include times and sort.", "Generate and copy."],
    sections: [
      {
        h: "Uses",
        body: [
          {
            list: [
              "Test data: birthdays, order dates, sign-up dates. Pair with the Fake Data Generator for full records.",
              "Random draws and schedules: pick a random day for a review, a spot check or a giveaway.",
              "Games and quizzes: \"what day of the week was…\" questions, checked with the Day of the Week Calculator.",
              "Teaching probability and date arithmetic.",
            ],
          },
        ],
      },
      {
        h: "Notes on the output",
        body: [
          "Dates and times are in UTC and ISO 8601 format, which sorts correctly as text and imports cleanly into spreadsheets and databases. To convert them to another format, use the Date Format Converter. For random numbers instead, the Random Number Generator.",
          { code: "Excel: =RANDBETWEEN(DATE(2000,1,1), DATE(2030,12,31))  then format as a date" },
        ],
      },
    ],
    faq: [
      { q: "Can I generate random birthdays?", a: "Yes. Set a range like 1960-01-01 to 2005-12-31 for adults." },
      { q: "Are the end dates included?", a: "Yes, both the From and To dates can be picked." },
      { q: "Can I get dates without duplicates?", a: "Duplicates are possible, as with any random draw, though unlikely over long ranges. Remove them with Remove Duplicate Lines." },
      { q: "Which time zone are the times in?", a: "UTC." },
      { q: "How many dates can I generate?", a: "Up to 1,000 at once." },
    ],
  },

  "strikethrough-text-generator": {
    title: "Strikethrough Text Generator: S̶t̶r̶i̶k̶e̶ Text",
    description: "Make strikethrough text you can copy and paste into Instagram, X, Facebook, LinkedIn and bios, where formatting isn't available. Works with any characters.",
    intro: [
      "Type text and get a s̶t̶r̶u̶c̶k̶ ̶t̶h̶r̶o̶u̶g̶h̶ version to paste where there's no formatting toolbar: social posts, bios, comments, product titles and usernames. It works by adding a Unicode \"combining long stroke\" after every character, so it works with letters, numbers, accents and symbols alike.",
      "Strikethrough is great for jokes, corrections, price drops (\"£̶4̶0̶ £25\") and crossed-off lists.",
    ],
    steps: ["Type or paste your text.", "Copy the strikethrough result.", "Paste it where you need it."],
    sections: [
      {
        h: "Where it works, and native alternatives",
        body: [
          {
            table: {
              columns: ["Platform", "Native strikethrough?", "Use this tool?"],
              rows: [
                ["Instagram, X, Facebook, LinkedIn, TikTok", "No", "Yes"],
                ["WhatsApp", "Yes: ~text~", "Not needed"],
                ["Discord, Reddit, GitHub, Slack", "Yes: ~~text~~ (Slack: ~text~)", "Not needed"],
                ["Word, Google Docs, Excel", "Yes: toolbar; Docs Alt + Shift + 5, Excel Ctrl + 5", "Not needed"],
              ],
            },
          },
        ],
      },
      {
        h: "Accessibility",
        body: [
          "Screen readers often skip the stroke marks or read them oddly, and search can't find struck-through words reliably. Use it for flavour, not for information people must understand. For other effects, try the Underline Text Generator or Bold Text Generator.",
        ],
      },
    ],
    faq: [
      { q: "How do I cross out text on Instagram?", a: "Generate it here and paste it into your caption or bio; Instagram has no formatting buttons." },
      { q: "How do I strikethrough in WhatsApp?", a: "Put tildes around the text: ~like this~." },
      { q: "Why does my strikethrough look broken?", a: "Some fonts draw the combining stroke slightly off, especially at spaces. It varies by app and device." },
      { q: "Does it work with emoji?", a: "The stroke is added, but it often won't line up well over emoji." },
      { q: "What's the Excel shortcut for strikethrough?", a: "Ctrl + 5 on Windows, Cmd + Shift + X on Mac." },
    ],
  },

  "html-formatter": {
    title: "HTML Formatter: Beautify HTML Code Online",
    description: "Beautify HTML with Prettier: consistent indentation, line width, inline CSS and JavaScript formatted too, comments kept. Code is parsed, never run. Private.",
    intro: [
      "Paste messy or minified HTML, or open an .html file, and get it neatly formatted with Prettier, the formatter most web teams use. Nesting is indented consistently, long lines are wrapped at the width you choose, and CSS in <style> blocks and JavaScript in <script> blocks are formatted too. Comments are kept.",
      "The code is parsed in your browser and never executed, so pasting a page's source is safe.",
    ],
    steps: ["Paste HTML or open a file.", "Choose the indent and line width.", "Format, then copy or download."],
    sections: [
      {
        h: "Why format HTML",
        body: [
          {
            list: [
              "Read minified source from a CMS, email template or exported page.",
              "Spot unclosed or misnested tags, which become obvious once indented.",
              "Get clean diffs in version control by formatting the same way every time.",
            ],
          },
          "Prettier is opinionated by design: it reformats whitespace and line breaks inside tags. Inline formatting (text inside <p>, <pre>) is handled carefully, but check whitespace-sensitive layouts after formatting.",
        ],
      },
      {
        h: "Related tools",
        body: [
          "Shrink HTML for production with the HTML Minifier; catch common mistakes with the HTML Linter; convert HTML into JSX for React with HTML to JSX. For CSS and JavaScript files on their own, use the CSS Formatter and JavaScript Formatter.",
        ],
      },
    ],
    faq: [
      { q: "Is pasting HTML here safe?", a: "Yes. It's parsed as text and formatted; scripts in it never run, and nothing is uploaded." },
      { q: "Does it fix broken HTML?", a: "It formats what it can parse. Badly broken markup produces an error pointing to the problem; use the HTML Linter to find issues." },
      { q: "Can I change the indentation and line width?", a: "Yes, set the indent and the line width before formatting." },
      { q: "Will it change how my page looks?", a: "Normally no. Whitespace between inline elements can matter in rare cases, so check the rendered page." },
      { q: "How do I format HTML in VS Code?", a: "Shift + Alt + F (Windows) or Shift + Option + F (Mac), or install the Prettier extension." },
    ],
  },

  "markdown-formatter": {
    title: "Markdown Formatter: Clean Up Markdown Files",
    description: "Normalise Markdown with Prettier: consistent lists, headings, emphasis, spacing and aligned tables. Ideal for READMEs and docs before committing. Runs locally.",
    intro: [
      "Paste Markdown or open a .md file and get it normalised with Prettier: consistent list markers and indentation, ATX headings, blank lines where they belong, and tables with their columns aligned. It's the quickest way to tidy a README, docs page or notes before committing them.",
      "Content isn't changed, only its layout. Everything runs in your browser.",
    ],
    steps: ["Paste Markdown or open a .md file.", "Format.", "Copy or download the cleaned file."],
    sections: [
      {
        h: "What gets normalised",
        body: [
          {
            table: {
              columns: ["Before", "After"],
              rows: [
                ["* item / + item mixed", "- item (one marker style)"],
                ["Heading\\n=======", "# Heading"],
                ["Ragged table columns", "Columns padded and aligned"],
                ["Missing blank lines around lists and code", "Blank lines added"],
                ["__bold__ / *italic*", "**bold** / _italic_"],
              ],
            },
          },
        ],
      },
      {
        h: "Next steps",
        body: [
          "Preview or publish as HTML with Markdown to HTML, make a document with Markdown to PDF or Markdown to Word, or build a table from a spreadsheet with CSV to Markdown Table.",
        ],
      },
    ],
    faq: [
      { q: "Does formatting change my content?", a: "No, only whitespace, markers and table alignment. The rendered output stays the same." },
      { q: "Which Markdown flavour is supported?", a: "CommonMark with GitHub-style tables, task lists and fenced code blocks." },
      { q: "Will it wrap long lines?", a: "No, paragraphs are left on their lines, so diffs stay small." },
      { q: "Can I format MDX?", a: "Plain Markdown is supported; JSX inside MDX may not format as expected." },
      { q: "Is my document uploaded?", a: "No." },
    ],
  },
};
