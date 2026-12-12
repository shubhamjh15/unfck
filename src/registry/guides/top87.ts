import type { Guide } from "./types";

/** Batch 87 (JSON outputs are real). */
export const TOP_GUIDES_87: Record<string, Guide> = {
  "json-unflattener": {
    title: "JSON Unflattener: Dot Keys to Nested JSON",
    description: "Turn flat dot-notation keys (user.address.city, orders.0.id) back into nested JSON objects and arrays. Custom separator; one object or an array.",
    intro: [
      "Flat key-value data is everywhere: CSV columns named address.city, translation files with home.hero.title keys, environment variables, analytics exports and form libraries. Most code and APIs want nested JSON instead.",
      "Paste a flat JSON object, or an array of them, and every key is split on the separator (a dot by default) and rebuilt into nested objects. Numeric index runs such as orders.0 and orders.1 become real arrays again, so data flattened by the JSON Flattener round-trips.",
    ],
    steps: [
      "Paste the flat JSON: {\"user.name\": \"Ana\", \"user.address.city\": \"Lisbon\"}.",
      "Change the separator if your keys use something else, such as _, / or __.",
      "Copy the nested JSON.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "{ \"user.name\": \"Ana\", \"tags.0\": \"a\", \"tags.1\": \"b\",\n  \"orders.0.id\": 1, \"orders.1.id\": 2, \"codes.2\": \"x\" }" },
          { code: "{ \"user\": { \"name\": \"Ana\" },\n  \"tags\": [\"a\", \"b\"],\n  \"orders\": [ { \"id\": 1 }, { \"id\": 2 } ],\n  \"codes\": { \"2\": \"x\" } }" },
          "tags and orders became arrays because their keys run 0, 1, … without gaps. codes.2 stayed an object, since turning it into an array would invent empty slots 0 and 1.",
        ],
      },
      {
        h: "Gotchas",
        body: [
          {
            list: [
              "**Choose a separator that isn't inside your key names.** If a key contains a dot (\"version.1.2\"), use another separator for the flat form.",
              "**Conflicting keys:** if both \"a\": 1 and \"a.b\": 2 exist, “a” can't be both a value and an object, so the later key wins.",
              "**Joined arrays:** values such as \"a; b\" (how the JSON Flattener stores plain arrays) stay strings. Split them yourself if needed.",
            ],
          },
          "To flatten again, use the JSON Flattener. To turn a CSV whose headers use dot paths into nested JSON, use CSV to JSON. To list every path in a nested document, use the JSON Path Lister.",
          { code: "// JavaScript (lodash)\nconst out = {}; for (const [k, v] of Object.entries(flat)) _.set(out, k, v);\n\n# Python\nfrom flatten_dict import unflatten\nunflatten(flat, splitter=\"dot\")" },
        ],
      },
    ],
    faq: [
      { q: "How do I convert dot notation keys to nested JSON?", a: "Paste the flat JSON here. Every key is split on the dot and rebuilt as nested objects: \"user.address.city\" becomes { \"user\": { \"address\": { \"city\": … } } }." },
      { q: "Are arrays restored?", a: "Yes, when the numeric keys run from 0 without gaps: tags.0 and tags.1 become [\"a\", \"b\"]. Sparse indexes stay as objects so no empty slots are invented." },
      { q: "Can I use a separator other than a dot?", a: "Yes. Set it to _, /, __ or any other string that matches how your keys were flattened." },
      { q: "Does it work on an array of flat records?", a: "Yes. Paste an array, and each object in it is unflattened separately. That's handy for CSV rows converted to JSON." },
      { q: "How do I unflatten JSON in JavaScript?", a: "Loop over the entries and set each value with lodash's _.set(obj, key, value), or write a small reducer that splits keys on the separator." },
      { q: "Is my JSON uploaded?", a: "No. It's processed in your browser." },
    ],
  },

  "json-array-merger": {
    title: "JSON Array Merger: Combine Two Arrays",
    description: "Concatenate two JSON arrays into one, keeping order, with an option to remove duplicate items, objects included. Merge paginated API results or lists.",
    intro: [
      "Paginated API responses, exports from two systems, two lists of records: combining JSON arrays by hand means careful copy-pasting of brackets and commas, and spotting duplicates is harder still.",
      "Paste array A and array B and get one array: A's items, then B's. Tick Remove duplicates to drop any item that exactly matches an earlier one, whether it's a number, a string or a whole object.",
    ],
    steps: [
      "Paste the first array into A and the second into B.",
      "Tick Remove duplicates if needed.",
      "Copy the merged array. The stats show the item count.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "A: [1, 2, {\"a\": 1}]\nB: [2, 3, {\"a\": 1}]\n\nMerged with Remove duplicates: [1, 2, {\"a\": 1}, 3]   (4 items)\nWithout:                       [1, 2, {\"a\": 1}, 2, 3, {\"a\": 1}]" },
          "Duplicates are exact matches. Objects count as equal only if their keys and values match in the same key order, so {\"a\":1,\"b\":2} and {\"b\":2,\"a\":1} are treated as different. Sort keys first with the JSON Key Sorter if your data might differ in order.",
        ],
      },
      {
        h: "Merging by ID",
        body: [
          "To merge records that share an id but have different fields (updating rather than appending), this tool isn't enough: it compares whole items. Do it in code (below), or merge the objects one at a time with the JSON Object Merger. To compare two arrays and see what changed, use JSON Diff.",
          { code: "// JavaScript: concatenate and dedupe by id (later wins)\nconst merged = [...new Map([...a, ...b].map(x => [x.id, x])).values()];\n\n# Python\nmerged = list({x[\"id\"]: x for x in a + b}.values())\n\n# jq\njq -s 'add | unique_by(.id)' a.json b.json" },
        ],
      },
    ],
    faq: [
      { q: "How do I merge two JSON arrays?", a: "Paste one into A and the other into B. The result is A's items followed by B's. Tick Remove duplicates to drop items that exactly repeat earlier ones." },
      { q: "How are duplicates detected?", a: "Items are compared by their exact JSON text. Identical numbers, strings and objects (same keys, values and key order) are duplicates, and the first occurrence is kept." },
      { q: "Can I merge objects with the same id?", a: "Not here: whole items are compared. Use a script keyed by id, or the JSON Object Merger for individual objects." },
      { q: "Can I merge more than two arrays?", a: "Merge two, then paste the result into A and the next array into B, and repeat. With jq: jq -s 'add' *.json." },
      { q: "Does order matter?", a: "Yes. A's items come first, in order, then B's. With duplicates removed, the earliest occurrence stays." },
      { q: "Is my data uploaded?", a: "No. Merging happens in your browser." },
    ],
  },

  "json-object-merger": {
    title: "JSON Object Merger: Deep Merge Two Objects",
    description: "Deep-merge two JSON objects: nested objects are combined key by key and B wins on conflicts. Or do a shallow merge. Combine configs, defaults and overrides.",
    intro: [
      "Default settings plus environment overrides, a base config plus a local one, two partial API objects: merging JSON objects is common, and a naive merge throws away nested settings.",
      "Paste object A and object B. With Deep merge on, nested objects are combined key by key, so overriding db.port keeps db.host. Wherever both have the same key, B's value wins. With Deep merge off, top-level keys from B replace A's entirely, like JavaScript's {...a, ...b}.",
    ],
    steps: [
      "Paste the base object into A and the overrides into B.",
      "Keep Deep merge on to combine nested objects, or turn it off for a shallow merge.",
      "Copy the merged object.",
    ],
    sections: [
      {
        h: "Deep vs shallow (real output)",
        body: [
          { code: "A: { \"name\": \"app\", \"db\": { \"host\": \"localhost\", \"port\": 5432 }, \"tags\": [\"a\"] }\nB: { \"db\": { \"port\": 6543, \"ssl\": true }, \"tags\": [\"b\"] }" },
          {
            table: {
              columns: ["Mode", "Result"],
              rows: [
                ["Deep", "{ \"name\": \"app\", \"db\": { \"host\": \"localhost\", \"port\": 6543, \"ssl\": true }, \"tags\": [\"b\"] }"],
                ["Shallow", "{ \"name\": \"app\", \"db\": { \"port\": 6543 } } (with A's db replaced entirely)"],
              ],
            },
          },
          "Arrays aren't combined: B's array replaces A's (tags became [\"b\"]). That's the usual convention for config merging. To concatenate arrays, use the JSON Array Merger.",
        ],
      },
      {
        h: "Merging in code",
        body: [
          { code: "// JavaScript\nconst shallow = { ...a, ...b };\nconst deep = structuredClone(a); _.merge(deep, b);   // lodash (merges arrays by index!)\n\n# Python 3.9+\nshallow = a | b\n\n# jq (deep merge, arrays replaced)\njq -s '.[0] * .[1]' a.json b.json" },
          "Note that lodash's merge combines arrays index by index rather than replacing them. jq's * operator matches this tool's behaviour. To see the differences between two objects instead of merging them, use JSON Diff. To rename or remove keys afterwards, use the JSON Key Renamer or the JSON Key Remover.",
        ],
      },
    ],
    faq: [
      { q: "How do I merge two JSON objects?", a: "Paste them into A and B. With Deep merge on, nested objects are combined and B wins on conflicting keys. Copy the result." },
      { q: "What's the difference between deep and shallow merge?", a: "Shallow merge replaces each top-level key wholesale, so a nested object from B wipes out A's. Deep merge goes inside nested objects and only replaces the keys that conflict." },
      { q: "Which value wins on a conflict?", a: "B's. Put defaults in A and overrides in B." },
      { q: "What happens to arrays?", a: "B's array replaces A's; arrays aren't concatenated or merged by index. Use the JSON Array Merger to combine arrays." },
      { q: "How do I deep-merge JSON with jq?", a: "jq -s '.[0] * .[1]' a.json b.json deep-merges objects, with the second file winning, the same rules as this tool." },
      { q: "Is my data uploaded?", a: "No. The merge runs in your browser." },
    ],
  },

  "json-key-renamer": {
    title: "JSON Key Renamer: Rename Keys Everywhere",
    description: "Rename JSON keys throughout a document, at every nesting level and inside arrays: user_id → userId. Several renames at once, with a count of keys changed.",
    intro: [
      "Moving data between systems often means renaming fields: snake_case to camelCase, legacy names to new ones, or one API's field names to another's. Find-and-replace is risky, because it also changes matching values and partial words.",
      "Paste JSON and list your renames, one per line, as old = new (or old -> new, old: new). Every matching key is renamed at every level, inside nested objects and arrays. Values are never touched, and the stats show how many keys were renamed.",
    ],
    steps: [
      "Paste the JSON.",
      "Enter renames, one per line: user_id = userId.",
      "Copy the result and check the “Keys renamed” count.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "JSON:    { \"user_id\": 1, \"user_name\": \"Ana\", \"items\": [ { \"user_id\": 2 } ] }\nRenames: user_id = userId\n         user_name -> name\n\nResult:  { \"userId\": 1, \"name\": \"Ana\", \"items\": [ { \"userId\": 2 } ] }\nKeys renamed: 3" },
          "Matching is exact and case-sensitive: user_id doesn't match User_ID or user_identifier. Renamed keys keep their position in the object.",
        ],
      },
      {
        h: "Tips",
        body: [
          {
            list: [
              "**Converting the naming style of every key?** Generate the rename list with the camelCase Converter or the snake_case Converter, applied to the key list from the JSON Path Lister.",
              "**Removing keys** rather than renaming them: use the JSON Key Remover.",
              "**Checking the result:** compare before and after with JSON Diff.",
            ],
          },
          { code: "# jq: rename at every level\njq 'walk(if type == \"object\" then with_entries(.key |= if . == \"user_id\" then \"userId\" else . end) else . end)' data.json" },
        ],
      },
    ],
    faq: [
      { q: "How do I rename a key in JSON?", a: "Paste the JSON, enter old_name = new_name, and copy the result. The key is renamed everywhere it appears, including inside nested objects and arrays." },
      { q: "Can I rename several keys at once?", a: "Yes. Put one rename per line (old = new, old -> new or old: new) and all are applied in one pass." },
      { q: "Does it change values?", a: "No. Only key names are changed. A value that happens to equal an old key name is left alone, unlike with find-and-replace." },
      { q: "Is matching case-sensitive?", a: "Yes, and it's exact: user_id doesn't match User_Id or user_id_old." },
      { q: "How do I rename keys with jq?", a: "Use walk with with_entries to rename at every level, as in the example above. For a top-level key only: jq '.newKey = .oldKey | del(.oldKey)'." },
      { q: "Is my JSON uploaded?", a: "No. Renaming happens in your browser." },
    ],
  },

  "json-key-remover": {
    title: "JSON Key Remover: Delete Keys Everywhere",
    description: "Delete keys like password, token or _id from a JSON document at every level, including inside arrays. Clean API responses before sharing them.",
    intro: [
      "Before sharing an API response, a log line or a database export, you often need to strip fields: passwords, tokens, internal _id fields, timestamps, or bulky metadata. Doing it by hand in a big nested document is slow, and it's easy to miss one.",
      "Paste the JSON and list the keys to remove, separated by commas. Every occurrence is deleted at every nesting level, including inside arrays of objects, and the stats show how many were removed.",
    ],
    steps: [
      "Paste the JSON.",
      "Enter the keys to remove: password, _id, token.",
      "Copy the cleaned JSON and check the “Keys removed” count.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "JSON:   { \"id\": 1, \"password\": \"x\", \"profile\": { \"password\": \"y\", \"email\": \"a@x.com\", \"_id\": \"z\" } }\nRemove: password, _id\n\nResult: { \"id\": 1, \"profile\": { \"email\": \"a@x.com\" } }\nKeys removed: 3" },
          "Matching is by exact key name, case-sensitive: Password and password are different keys.",
        ],
      },
      {
        h: "Before sharing data",
        body: [
          {
            list: [
              "Common keys to strip: password, passwordHash, token, accessToken, refreshToken, apiKey, secret, authorization, cookie, ssn, and internal IDs such as _id and __v.",
              "Check values too: secrets sometimes hide in URLs or free-text fields. Search for them with the JSON Value Searcher.",
              "To keep only a few fields instead, extracting is simpler than deleting. In jq: jq '{id, email}'.",
            ],
          },
          "To rename keys rather than remove them, use the JSON Key Renamer. To see what's in a document first, use the JSON Path Lister.",
          { code: "# jq: delete keys at every level\njq 'walk(if type == \"object\" then del(.password, ._id) else . end)' data.json" },
        ],
      },
    ],
    faq: [
      { q: "How do I remove a key from JSON?", a: "Paste the JSON, list the key names (comma-separated), and copy the result. Each key is removed wherever it appears, at any depth." },
      { q: "Does it remove nested keys?", a: "Yes. Keys are removed at every level, including inside objects nested in arrays." },
      { q: "Is matching case-sensitive?", a: "Yes. Removing password won't remove Password. List both if needed." },
      { q: "How do I remove a key with jq?", a: "For a top-level key: jq 'del(.password)'. For every level: jq 'walk(if type == \"object\" then del(.password) else . end)'." },
      { q: "Can I remove keys by pattern, like everything starting with _?", a: "Not here; names must match exactly. Use jq with with_entries(select(.key | startswith(\"_\") | not)) for patterns." },
      { q: "Is my data uploaded?", a: "No. It's processed in your browser, which matters when the JSON contains secrets." },
    ],
  },

  "csv-to-excel": {
    title: "CSV to Excel (.xlsx) Converter, Typed Numbers",
    description: "Convert CSV to a real Excel .xlsx workbook: numbers stored as numbers, true/false as booleans, and leading-zero codes kept as text. No import wizard.",
    intro: [
      "Opening a CSV directly in Excel is a lottery: leading zeros vanish from ZIP codes and IDs, long numbers turn into 1.23E+15, dates flip day and month, and semicolon files land in one column. Emailing a CSV to someone who just wants a spreadsheet invites all of that.",
      "Paste or open the CSV and download a proper .xlsx file. Numbers become real numeric cells you can sum and chart, true and false become booleans, and values like 007 or 01234 stay text, so their zeros are kept. The delimiter is detected automatically.",
    ],
    steps: [
      "Paste the CSV or open the file.",
      "Check the table preview.",
      "Download the .xlsx and open it in Excel, Google Sheets, Numbers or LibreOffice.",
    ],
    sections: [
      {
        h: "How values are stored",
        body: [
          {
            table: {
              columns: ["CSV value", "In the .xlsx"],
              rows: [
                ["42, -3.5, 1e6", "Number"],
                ["01234, 007", "Text (leading zeros kept)"],
                ["Numbers with 16+ digits (card or account numbers)", "Text (no 1.23E+15 rounding)"],
                ["true / false", "Boolean"],
                ["2026-01-15", "Text, exactly as written (no day/month swapping)"],
                ["Anything else", "Text"],
              ],
            },
          },
          "The header row stays as text. Dates are deliberately not converted, to avoid Excel's regional day/month guessing; turn them into real dates in Excel with DATEVALUE or Text to Columns if you need date maths.",
        ],
      },
      {
        h: "Related conversions",
        body: [
          "For JSON data, use JSON to Excel. To go the other way, use Excel to CSV. To combine several sheets or workbooks, use the Excel Workbook Merger. To view a CSV without converting it, use the CSV Viewer.",
          { code: "# Python (pandas + openpyxl)\npd.read_csv(\"data.csv\", dtype={\"zip\": str}).to_excel(\"data.xlsx\", index=False)\n\n' Excel without the wizard pitfalls\nData → From Text/CSV → Transform Data → set column types → Close & Load" },
        ],
      },
    ],
    faq: [
      { q: "How do I convert CSV to Excel?", a: "Paste or open the CSV here and download the .xlsx. Numbers are stored as numbers and codes with leading zeros stay as text, so nothing gets mangled." },
      { q: "Why does Excel remove leading zeros from my CSV?", a: "Excel guesses that 01234 is the number 1234 when it opens a CSV. Converting here stores such values as text, so the zeros stay." },
      { q: "Why do long numbers show as 1.23E+15?", a: "Excel stores numbers with 15 significant digits and switches to scientific notation. Here, values of 16 or more characters are kept as text, so every digit is preserved." },
      { q: "Are dates converted?", a: "No. Dates are kept exactly as written, as text, to avoid Excel swapping day and month. Convert them in Excel if you need date calculations." },
      { q: "Can I convert a semicolon-separated CSV?", a: "Yes. The delimiter is detected automatically, or you can choose it." },
      { q: "Is my data uploaded?", a: "No. The workbook is built in your browser with SheetJS." },
    ],
  },
};
