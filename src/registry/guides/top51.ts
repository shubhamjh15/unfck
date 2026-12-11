import type { Guide } from "./types";

/** Batch 51 (examples are real outputs). */
export const TOP_GUIDES_51: Record<string, Guide> = {
  "remove-empty-lines": {
    title: "Remove Empty Lines: Delete Blank Lines Online",
    description: "Delete blank lines from text, including lines that contain only spaces or tabs, while keeping every line with content. For lists, code, CSVs and pasted text.",
    intro: [
      "Paste text and every blank line is removed, including lines that only contain spaces or tabs (untick that option to remove only truly empty lines). Lines with content stay exactly as they are and in order.",
      "Use it to tidy lists copied from emails or PDFs, compact code or logs, and clean data before importing.",
    ],
    steps: ["Paste the text.", "Choose whether whitespace-only lines count as empty.", "Copy the result."],
    sections: [
      {
        h: "Related cleanups",
        body: [
          {
            table: {
              columns: ["Need", "Tool"],
              rows: [
                ["Keep paragraphs, just reduce big gaps", "Text Cleaner (collapses 3+ blank lines to one)"],
                ["Join broken lines into paragraphs", "Remove Line Breaks"],
                ["Remove duplicate lines", "Remove Duplicate Lines"],
                ["Trim spaces at line ends", "Trim Lines"],
                ["Collapse double spaces", "Remove Extra Spaces"],
              ],
            },
          },
          { code: "VS Code / editors with regex find: ^\\s*$\\n → replace with nothing\nLinux: grep -v '^\\s*$' file.txt" },
        ],
      },
    ],
    faq: [
      { q: "How do I remove blank lines from text?", a: "Paste it here and copy the result." },
      { q: "What about lines with only spaces?", a: "They're removed too by default; untick the option to keep them." },
      { q: "Does it change other lines?", a: "No, lines with content are left exactly as they are." },
      { q: "How do I remove blank rows in Excel?", a: "Filter the column for blanks and delete those rows, or use Go To Special → Blanks." },
      { q: "Is my text uploaded?", a: "No." },
    ],
  },

  "small-caps-text": {
    title: "Small Caps Text Generator: ꜱᴍᴀʟʟ ᴄᴀᴘꜱ",
    description: "Turn text into ꜱᴍᴀʟʟ ᴄᴀᴘꜱ Unicode letters to copy and paste into bios, usernames, Discord and posts. Numbers and punctuation stay as they are.",
    intro: [
      "Type text and get it in small capitals: \"Hello World\" becomes ʜᴇʟʟᴏ ᴡᴏʀʟᴅ. Letters are swapped for Unicode small-capital look-alikes, so they paste anywhere text goes: Instagram and TikTok bios, Discord names, game usernames and posts. Numbers and punctuation are left unchanged.",
      "Unicode has no small-capital X, so x stays a normal lowercase letter, and q uses the closest look-alike (ǫ).",
    ],
    steps: ["Type or paste text.", "Copy the small caps version.", "Paste it where you want."],
    sections: [
      {
        h: "Use it carefully",
        body: [
          "Screen readers may read these letters as phonetic symbols, and search won't find them, so keep usernames people search for and important information in normal text. For real typographic small caps in documents, use your editor's font settings (Word: Ctrl + Shift + K; CSS: font-variant: small-caps).",
          "More styles: Bold Text Generator, Italic Text Generator, Cursive Text Generator and Upside Down Text.",
        ],
      },
    ],
    faq: [
      { q: "How do I type in small caps?", a: "Generate them here and copy, or in Word press Ctrl + Shift + K." },
      { q: "Does it work in Discord and Instagram?", a: "Yes, it's ordinary Unicode text." },
      { q: "Why do some letters look different?", a: "There's no small-capital X in Unicode, so x stays normal, and q uses the look-alike ǫ." },
      { q: "Are numbers converted?", a: "No, numbers and punctuation stay as typed." },
      { q: "Is my text uploaded?", a: "No." },
    ],
  },

  "css-minifier": {
    title: "CSS Minifier: Compress and Optimise CSS",
    description: "Minify CSS with CSSO: remove whitespace and comments, shorten values and safely merge duplicate rules. Shows the percentage saved. Runs locally.",
    intro: [
      "Paste CSS and get a minified version from CSSO, a structural optimiser. Beyond removing whitespace and comments, it shortens values (#ff0000 → red, 0px → 0) and, with restructuring on, merges rules that share declarations. You see how many characters and what percentage you saved.",
      "For example, two rules both setting color: #ff0000 are merged: .a{margin:0}.a,.b{color:red}.",
    ],
    steps: ["Paste CSS or open a .css file.", "Keep Merge and restructure on (off for the most conservative output).", "Copy or download the minified CSS."],
    sections: [
      {
        h: "Example",
        body: [
          { code: ".a { color: #ff0000; margin: 0px 0px 0px 0px; }\n.b { color: #ff0000; }\n\n→ .a{margin:0}.a,.b{color:red}" },
          "Restructuring is safe for normal stylesheets. If you rely on rule order in unusual ways (overlapping selectors that override each other), compare the result or turn restructuring off.",
        ],
      },
      {
        h: "Related",
        body: [
          "Make CSS readable again with the CSS Formatter. Minify the rest of the page with the HTML Minifier and JavaScript Minifier. Servers should still gzip or Brotli-compress CSS on top of minification.",
        ],
      },
    ],
    faq: [
      { q: "Is minified CSS safe?", a: "Yes, CSSO keeps behaviour the same; switch off restructuring for the most conservative result." },
      { q: "How much smaller will my CSS get?", a: "Typically 20–40% for hand-written CSS, more for verbose code." },
      { q: "Does it keep comments?", a: "It removes them, except /*! … */ comments, which CSSO keeps for licences." },
      { q: "Can it minify SCSS?", a: "Compile SCSS to CSS first." },
      { q: "Is my CSS uploaded?", a: "No." },
    ],
  },

  "json-path-tester": {
    title: "JSONPath Tester: Query JSON Online",
    description: "Test JSONPath expressions like $.store.book[*].author against your JSON and see the matching values. Wildcards, recursive descent, slices and filters.",
    intro: [
      "Paste JSON, type a JSONPath expression and see every matching value as a JSON array, with a count. $.store.book[*].author returns every book's author; $..price finds every price at any depth. It uses jsonpath-plus with script evaluation turned off, so expressions can't run code.",
    ],
    steps: ["Paste the JSON.", "Type a JSONPath expression.", "Read the results."],
    sections: [
      {
        h: "JSONPath cheat sheet",
        body: [
          {
            table: {
              columns: ["Expression", "Meaning"],
              rows: [
                ["$", "The root"],
                ["$.store.name", "A child by name"],
                ["$['store']['name']", "Bracket notation"],
                ["$.items[0]", "First array item"],
                ["$.items[-1:]", "Last item"],
                ["$.items[0:3]", "First three items"],
                ["$.items[*]", "All items"],
                ["$..price", "Every price at any depth"],
                ["$.items[?(@.price < 10)]", "Items where price is under 10"],
              ],
            },
          },
          "Filter expressions work for simple comparisons; script evaluation is disabled for safety. To list every path in a document, use the JSON Path Lister; to tidy keys, the JSON Key Sorter or JSON Key Renamer.",
        ],
      },
    ],
    faq: [
      { q: "What is JSONPath?", a: "A query language for JSON, like XPath for XML: $ is the root, . goes into keys, [ ] into arrays." },
      { q: "How do I get all values of a key?", a: "Use recursive descent: $..key." },
      { q: "Why do I get an empty array?", a: "No values match: check key names and capitalisation, and whether you need [*] for arrays." },
      { q: "Is JSONPath the same as jq?", a: "No, jq is a different, more powerful language used on the command line." },
      { q: "Is my JSON uploaded?", a: "No." },
    ],
  },

  "json-to-typescript": {
    title: "JSON to TypeScript: Generate Interfaces",
    description: "Generate TypeScript interfaces from a JSON sample: nested objects become named interfaces, arrays become typed arrays. Name the root type. Runs locally.",
    intro: [
      "Paste a JSON sample, such as an API response, and get TypeScript interfaces for it. Nested objects become their own named interfaces and arrays become typed arrays. Set the root type name (Root by default).",
      "{\"id\": 1, \"name\": \"Ada\", \"tags\": [\"a\"], \"address\": {\"city\": \"London\", \"zip\": null}, \"active\": true} with root name User gives an Address interface and a User interface with id: number, name: string, tags: string[], address: Address and active: boolean.",
    ],
    steps: ["Paste a JSON sample.", "Set the root type name.", "Copy the interfaces into your code."],
    sections: [
      {
        h: "Example output",
        body: [
          { code: "export interface Address {\n  city: string;\n  zip: null;\n}\n\nexport interface User {\n  id: number;\n  name: string;\n  tags: string[];\n  address: Address;\n  active: boolean;\n}" },
          "Types are inferred from one sample, so review them: a field that's null in the sample (like zip) usually needs a real type such as string | null, and optional fields need a ?. Use a larger, more varied sample for better results.",
        ],
      },
      {
        h: "Related",
        body: [
          "Validate API data at runtime against a JSON Schema with the JSON Schema Validator. Pretty-print the sample first with the JSON Formatter, or view it as a table with the JSON Table Viewer.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert JSON to a TypeScript interface?", a: "Paste the JSON here and copy the generated interfaces." },
      { q: "Does it handle nested objects?", a: "Yes, each nested object becomes its own interface." },
      { q: "Why is a field typed as null?", a: "It was null in your sample. Change it to the real type, for example string | null." },
      { q: "Does it generate Zod or classes?", a: "No, plain TypeScript interfaces." },
      { q: "Is my JSON uploaded?", a: "No." },
    ],
  },

  "hex-to-oklch": {
    title: "HEX to OKLCH Converter: Modern CSS Colour",
    description: "Convert HEX colours to OKLCH (lightness, chroma, hue), the perceptual colour space in modern CSS: #0b6e4f is oklch(47.8% 0.098 164.9). Why OKLCH is better.",
    intro: [
      "Paste a hex colour (or any CSS colour) and get it in OKLCH: perceived lightness, chroma (colourfulness) and hue. #7cffc4 is oklch(91% 0.144 162.1); #ff0000 is oklch(62.8% 0.258 29.2); #0b6e4f is oklch(47.8% 0.098 164.9).",
      "OKLCH is supported in all current browsers via the oklch() function, and is quickly becoming the preferred way to define design-system colours.",
    ],
    steps: ["Paste the hex code.", "Copy the oklch() value into your CSS."],
    sections: [
      {
        h: "Why OKLCH",
        body: [
          {
            list: [
              "Lightness is perceptual: two colours at 70% look equally light, unlike HSL where yellow and blue at 50% look very different.",
              "Changing only lightness gives clean tints and shades without hue shifts.",
              "It can describe wide-gamut (P3) colours that hex can't.",
              "Great for generating consistent palettes and accessible contrast steps.",
            ],
          },
          "Build palettes in OKLCH with the Color Palette Generator and Tailwind Color Scale Generator, blend in OKLab with the Color Mixer, and see all formats in the Color Converter.",
        ],
      },
    ],
    faq: [
      { q: "What do the three OKLCH numbers mean?", a: "Lightness (0–100%), chroma (0 is grey; higher is more colourful, rarely above 0.4) and hue angle (0–360)." },
      { q: "Do all browsers support oklch()?", a: "All current major browsers do. Add a hex fallback for very old ones." },
      { q: "Is OKLCH the same as LCH?", a: "Similar idea, but OKLCH is based on OKLab, which fixes hue shifts in blues that CIELCH has." },
      { q: "Can I convert OKLCH back to hex?", a: "Yes, paste oklch(…) into the Color Converter." },
      { q: "Is anything uploaded?", a: "No." },
    ],
  },
};
