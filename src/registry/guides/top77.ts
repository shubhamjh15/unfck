import type { Guide } from "./types";

/** Batch 77 (search, duplicate, YAML, TOML and XML outputs are real). */
export const TOP_GUIDES_77: Record<string, Guide> = {
  "json-value-search": {
    title: "JSON Value Searcher: Find Paths by Key or Value",
    description: "Search a JSON document for a key or value and get every matching path ($.orders[0].email). Find where an ID, email or setting lives in a large API response.",
    intro: [
      "A 3,000-line API response, and you need to know where a particular customer ID appears, or every place an email field shows up, or which setting holds the value “eu-west-1”. Ctrl+F finds the text but not the path you'd use in code.",
      "Paste JSON and type a search term. Every leaf whose path or value contains the term (ignoring case) is listed with its full JSONPath and its value, with a count of matches.",
    ],
    steps: [
      "Paste the JSON.",
      "Type the key or value to find, such as email, 4512 or eu-west.",
      "Read the matching paths and values. Copy a path straight into your code.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "{\"user\":{\"name\":\"Ana\",\"email\":\"ana@x.com\"},\"orders\":[{\"id\":7,\"email\":\"billing@x.com\"}]}" },
          "Searching for email gives:",
          {
            table: {
              columns: ["Path", "Value"],
              rows: [
                ["$.user.email", "\"ana@x.com\""],
                ["$.orders[0].email", "\"billing@x.com\""],
              ],
            },
          },
          "The search matches key names (anywhere in the path) and values, as a substring, ignoring case. Searching for “x.com” would find the same two rows through their values.",
        ],
      },
      {
        h: "Tips",
        body: [
          {
            list: [
              "**Find a field by name:** search for the key. Every path containing it is listed, at any depth.",
              "**Track an ID:** search for the number to see everywhere it's referenced.",
              "**Searching numbers** matches their digits as text, so 7 also matches 17 and 70. Add context if needed, such as searching the path “id”.",
              "**See everything:** to list every path without filtering, use the JSON Path Lister.",
              "**Query with conditions** (items where price > 10): use the JSONPath Tester.",
            ],
          },
          { code: "# jq: all paths whose key is \"email\"\njq 'paths(..) as $p | select($p[-1] == \"email\") | $p' data.json\n\n# jq: paths whose value contains \"x.com\"\njq '[paths(scalars) as $p | select(getpath($p) | tostring | test(\"x.com\")) | $p]' data.json" },
        ],
      },
    ],
    faq: [
      { q: "How do I search a JSON file for a value?", a: "Paste the JSON here and type the value. Every matching leaf is listed with its full path, such as $.orders[0].email, and its value. Matching ignores case and works on partial text." },
      { q: "How do I find the path of a key in nested JSON?", a: "Search for the key name. Every path that contains it is listed, however deep, with bracket notation for array positions." },
      { q: "Does it search keys or values?", a: "Both. A row matches if the search term appears in its path (which includes the key names) or in its value." },
      { q: "Is the search case-sensitive?", a: "No. “Email”, “email” and “EMAIL” all match." },
      { q: "Can I search with conditions, like price over 10?", a: "Not here; this is a text search. For filters such as $.items[?(@.price > 10)], use the JSONPath Tester." },
      { q: "Is my JSON uploaded?", a: "No. Parsing and searching happen in your browser." },
    ],
  },

  "json-duplicate-key-detector": {
    title: "JSON Duplicate Key Detector (with Line Numbers)",
    description: "Find duplicate keys in a JSON object that JSON.parse and most parsers silently overwrite. Each duplicate is listed with its line number. Valid JSON is required.",
    intro: [
      "{\"name\": \"Ana\", \"name\": \"Ben\"} is technically valid JSON, but almost every parser silently keeps only the last value. The first one vanishes without an error. In hand-edited config files, merged translation files and generated payloads, that's a classic source of “why is my setting ignored?” bugs.",
      "Paste JSON and every key that appears twice in the same object is listed with the line where the repeat occurs. Keys with the same name in different objects are fine and aren't flagged.",
    ],
    steps: [
      "Paste the JSON. It has to be valid, so fix syntax errors first with the JSON Validator.",
      "Read the list of duplicates and their line numbers.",
      "Decide which value is correct and delete the other occurrence.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "{\n  \"name\": \"Ana\",\n  \"age\": 30,\n  \"name\": \"Ben\",\n  \"nested\": { \"a\": 1, \"a\": 2 }\n}" },
          "Result:",
          { code: "“name” on line 4\n“a” on line 5" },
          "JSON.parse would return name: \"Ben\" and nested.a: 2, so “Ana” and 1 disappear without warning. Both repeats are found, including the one inside the nested object.",
        ],
      },
      {
        h: "Why duplicates are dangerous",
        body: [
          {
            list: [
              "**Silent data loss:** JavaScript, Python's json and most other parsers keep the last value without an error.",
              "**Inconsistent behaviour:** some parsers keep the first value, and some reject the document. The same file can mean different things to different services.",
              "**Security:** attackers have used duplicate keys to make a validator and an executor see different values, for example in JWTs and API gateways.",
              "**Merged files:** copy-pasting blocks into translation files, package.json or settings.json often creates duplicates.",
            ],
          },
          "RFC 8259 says object names “SHOULD be unique”, which is a recommendation rather than a rule, so a validator alone won't complain. After fixing, format the file with the JSON Formatter, or sort keys with the JSON Key Sorter. Sorting puts duplicates next to each other in editors that keep them.",
        ],
      },
      {
        h: "Catching duplicates automatically",
        body: [
          { code: "# Python: fail on duplicates\nimport json\ndef no_dups(pairs):\n    keys = [k for k, _ in pairs]\n    dup = {k for k in keys if keys.count(k) > 1}\n    if dup: raise ValueError(f\"duplicate keys: {dup}\")\n    return dict(pairs)\njson.loads(text, object_pairs_hook=no_dups)\n\n# ESLint (jsonc / eslint-plugin-jsonc): \"jsonc/no-dupe-keys\": \"error\"" },
          "VS Code's JSON language service also underlines duplicate keys in .json files.",
        ],
      },
    ],
    faq: [
      { q: "How do I find duplicate keys in JSON?", a: "Paste the JSON here. Every key that's repeated within the same object is listed with the line number of the repeat." },
      { q: "Are duplicate keys allowed in JSON?", a: "The JSON standard (RFC 8259) says names SHOULD be unique but doesn't forbid duplicates, so they're technically valid. Parsers then behave inconsistently, and most keep only the last value." },
      { q: "What does JSON.parse do with duplicate keys?", a: "It keeps the last occurrence and discards the earlier ones without any error. Python's json module does the same by default." },
      { q: "Does it flag the same key in different objects?", a: "No. Each object is checked separately, so a name key in user and another in company is fine. Only repeats within one object are reported." },
      { q: "Why do I get a parse error?", a: "The input must be valid JSON before duplicates can be checked. Fix the syntax error first. The message shows where it is, and the JSON Validator explains it in detail." },
      { q: "How do I prevent duplicate keys?", a: "Turn on duplicate-key checks in your editor or linter (VS Code warns about them, and eslint-plugin-jsonc has no-dupe-keys). In Python, use json.loads with an object_pairs_hook that raises on duplicates." },
    ],
  },

  "yaml-to-json": {
    title: "YAML to JSON Converter (Multi-Document)",
    description: "Convert YAML to JSON: anchors are resolved and multi-document files (---) become an array. Handy for Kubernetes, OpenAPI/Swagger and CI configs.",
    intro: [
      "YAML is pleasant to write; JSON is what APIs, validators and most code expect. Converting Kubernetes manifests, OpenAPI/Swagger specs, GitHub Actions workflows or Docker Compose files to JSON lets you validate them against a JSON Schema, feed them to tools, or see exactly how YAML interpreted your values.",
      "Paste YAML and get JSON with 2 spaces, 4 spaces or tab indentation. Anchors (&) and aliases (*) are expanded, and files with several documents separated by --- become a JSON array. Invalid YAML gives the parser's error message.",
    ],
    steps: [
      "Paste the YAML, or open a .yaml or .yml file.",
      "Choose the indentation.",
      "Copy the JSON or download it.",
    ],
    sections: [
      {
        h: "Example, and a YAML gotcha (real output)",
        body: [
          { code: "name: app\nversion: 1.10\ncountry: NO\nenabled: yes\nport: 8080\ntags: [web, api]\nanchors:\n  base: &b {x: 1}\n  copy: *b\n---\nsecond: doc" },
          "becomes a two-item array (because of ---). The first document:",
          { code: "{ \"name\": \"app\", \"version\": 1.1, \"country\": \"NO\", \"enabled\": \"yes\", \"port\": 8080,\n  \"tags\": [\"web\", \"api\"], \"anchors\": { \"base\": { \"x\": 1 }, \"copy\": { \"x\": 1 } } }" },
          {
            list: [
              "**version: 1.10 became 1.1.** YAML reads unquoted 1.10 as a number, and the trailing zero is lost. Quote versions, ZIP codes and IDs: version: \"1.10\".",
              "**country: NO and enabled: yes stayed strings,** because the parser follows YAML 1.2, where only true and false are booleans. Under the older YAML 1.1 rules (PyYAML, some Ruby tools), NO becomes false: the famous “Norway problem”. Quote such values to be safe everywhere.",
              "**The alias *b** was expanded into a copy of the anchored object.",
            ],
          },
        ],
      },
      {
        h: "Common uses",
        body: [
          {
            list: [
              "**OpenAPI / Swagger:** some tools only accept swagger.json. Convert the YAML spec here.",
              "**Kubernetes:** kubectl accepts both, but JSON is easier to process with jq or to embed in code.",
              "**JSON Schema validation:** convert the YAML config, then validate with the JSON Schema Validator.",
              "**Debugging:** see what YAML actually parsed, such as numbers, booleans and merged anchors.",
            ],
          },
          "To go back, use JSON to YAML. To check YAML syntax without converting, use the YAML Validator. To tidy the YAML itself, use the YAML Formatter.",
        ],
      },
      {
        h: "On the command line and in code",
        body: [
          { code: "# yq (Mike Farah's)\nyq -o=json file.yaml\n\n# Python\npython -c 'import sys,yaml,json; print(json.dumps(yaml.safe_load(sys.stdin), indent=2))' < file.yaml\n\n// Node (js-yaml)\nJSON.stringify(yaml.load(text), null, 2)" },
          "PyYAML follows YAML 1.1 (yes/no/on/off become booleans), while js-yaml, which this tool uses, follows YAML 1.2. The same file can therefore convert differently in Python. Another reason to quote ambiguous values.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert YAML to JSON?", a: "Paste the YAML here and copy the JSON. Anchors are expanded and multi-document files become an array. On the command line, yq -o=json file.yaml does the same." },
      { q: "Why did my version number change from 1.10 to 1.1?", a: "Unquoted 1.10 is a number in YAML, and numbers lose trailing zeros. Write version: \"1.10\" so it stays a string. The same goes for ZIP codes with leading zeros and long IDs." },
      { q: "What happens to multiple YAML documents (---)?", a: "Each document becomes an item in a JSON array. A file with a single document becomes a single JSON object or value." },
      { q: "Are YAML anchors and aliases supported?", a: "Yes. &anchor and *alias are resolved, so every alias is replaced by a full copy of the anchored value in the JSON." },
      { q: "How do I convert Swagger YAML to JSON?", a: "Paste the OpenAPI/Swagger YAML here and download the JSON. The structure is the same; only the syntax changes. Swagger Editor can also export either format." },
      { q: "Does “yes” become true?", a: "Not here. This tool follows YAML 1.2, where only true and false are booleans. Tools based on YAML 1.1, like PyYAML, turn yes, no, on and off into booleans. Quote them if the value must stay text." },
    ],
  },

  "toml-to-json": {
    title: "TOML to JSON Converter (Cargo, pyproject, wrangler)",
    description: "Convert TOML to JSON: tables become objects and dates become ISO strings, with huge integers kept exact. For Cargo.toml, pyproject.toml and wrangler.toml.",
    intro: [
      "TOML is the config format of Rust (Cargo.toml), Python packaging (pyproject.toml), Cloudflare Workers (wrangler.toml), Hugo, Netlify and many tools. Sometimes you need that config as JSON: to process it with jq, validate it against a schema, move it to a format like wrangler.jsonc, or read it from a program without a TOML library.",
      "Paste TOML and get JSON. [tables] become objects, [[arrays of tables]] become arrays of objects, and dates and times become ISO strings. Integers too big for JavaScript numbers stay exact, written as strings. Invalid TOML gives a clear error.",
    ],
    steps: [
      "Paste the TOML, or open a .toml file.",
      "Choose the indentation.",
      "Copy the JSON or download it.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "title = \"App\"\nport = 8080\nbig = 9007199254740993\nstarted = 2026-01-15\ntime = 1979-05-27T07:32:00Z\nlocal = 07:32:00\n[server]\nhosts = [\"a\", \"b\"]" },
          { code: "{\n  \"title\": \"App\",\n  \"port\": 8080,\n  \"big\": \"9007199254740993\",\n  \"started\": \"2026-01-15\",\n  \"time\": \"1979-05-27T07:32:00.000Z\",\n  \"local\": \"07:32:00.000\",\n  \"server\": { \"hosts\": [\"a\", \"b\"] }\n}" },
          {
            list: [
              "**big** exceeds JavaScript's safe integer limit (2⁵³), so it's written as a string to keep every digit. Most JSON tools would silently round it to 9007199254740992.",
              "**Dates and times** become ISO 8601 strings, since JSON has no date type.",
            ],
          },
        ],
      },
      {
        h: "wrangler.toml to wrangler.json",
        body: [
          "Cloudflare's Wrangler supports wrangler.json and wrangler.jsonc alongside wrangler.toml, and newer Cloudflare docs show the JSON form. Convert your wrangler.toml here and save the result as wrangler.jsonc. You can then add // comments, which JSONC allows. Keep only one config file in the project so Wrangler doesn't pick the wrong one.",
        ],
      },
      {
        h: "On the command line and in code",
        body: [
          { code: "# Python 3.11+ (built-in tomllib)\npython -c 'import tomllib,json,sys; print(json.dumps(tomllib.load(open(sys.argv[1],\"rb\")), indent=2, default=str))' Cargo.toml\n\n# yq\nyq -p toml -o json Cargo.toml\n\n// Node\nimport { parse } from \"smol-toml\";\nJSON.stringify(parse(text), (_k, v) => typeof v === \"bigint\" ? v.toString() : v, 2);" },
          "To go back, use JSON to TOML. To check and tidy TOML, use the TOML Formatter.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert TOML to JSON?", a: "Paste the TOML here and copy the JSON. Tables become nested objects, arrays of tables become arrays, and dates become ISO strings. In Python 3.11+, tomllib.load plus json.dumps does the same." },
      { q: "How do I convert wrangler.toml to wrangler.json?", a: "Paste wrangler.toml here, save the output as wrangler.json or wrangler.jsonc, and remove the old TOML file. Wrangler reads the same settings from either format." },
      { q: "What happens to TOML dates?", a: "JSON has no date type, so offset date-times, local dates and local times become ISO 8601 strings, such as \"2026-01-15\" or \"1979-05-27T07:32:00.000Z\"." },
      { q: "Why is a large number shown as a string?", a: "It's bigger than 2⁵³ − 1, the largest integer JavaScript (and many JSON tools) can represent exactly. Writing it as a string keeps every digit instead of rounding." },
      { q: "Are comments kept?", a: "No. JSON has no comments, so TOML comments are dropped. If you need comments, save as .jsonc and add them back by hand." },
      { q: "Is my config uploaded?", a: "No. Parsing happens in your browser, so tokens or secrets in the file stay on your device." },
    ],
  },

  "toml-formatter": {
    title: "TOML Formatter & Validator Online",
    description: "Validate TOML and normalise its layout: consistent spacing, tables grouped, arrays tidied. Parse errors show the problem. Comments are removed.",
    intro: [
      "Hand-edited TOML drifts: mixed spacing around =, inline tables in some places and sections in others, keys scattered between tables. And a single misplaced quote or duplicate key breaks the whole file, with the error only showing up when your build fails.",
      "Paste TOML to validate it. If it's valid, you get a normalised version with consistent key = value spacing and tables written as [sections]. If it's not, you get the parser's error message. Comments are removed when reformatting, because the parser doesn't keep them, so use the output as a clean reference or check, not as an in-place reformat of a commented file.",
    ],
    steps: [
      "Paste the TOML.",
      "If there's an error, fix the line it points to and try again.",
      "Copy the normalised TOML. Re-add any comments you need.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "# comment\ntitle=\"App\"\n[server]\nport=8080 # inline\nhosts=[\"a\",\"b\"]\n[server.tls]\nenabled=true" },
          "becomes:",
          { code: "title = \"App\"\n\n[server]\nport = 8080\nhosts = [ \"a\", \"b\" ]\n\n[server.tls]\nenabled = true" },
          "Spacing is normalised and the tables are separated by blank lines. Both comments are gone. That's the trade-off of reformatting through a parser. Times are also written with milliseconds (07:32:00 → 07:32:00.000), which means the same thing.",
        ],
      },
      {
        h: "Common TOML errors",
        body: [
          {
            table: {
              columns: ["Error", "Cause"],
              rows: [
                ["Duplicate key / table defined twice", "The same key or [table] header appears twice. TOML forbids this, unlike JSON"],
                ["Invalid string", "An unescaped backslash in a normal \"…\" string, as in Windows paths. Use single quotes ('C:\\path') for literal strings"],
                ["Unexpected character", "A missing quote around a string value: name = App instead of name = \"App\""],
                ["Mixed array types", "Allowed since TOML 1.0, but older parsers may reject them"],
                ["Inline table across lines", "Inline tables { … } must stay on one line in TOML 1.0"],
              ],
            },
          },
        ],
      },
      {
        h: "Formatting TOML without losing comments",
        body: [
          "To reformat a real project file and keep its comments, use Taplo, the TOML toolkit behind the “Even Better TOML” VS Code extension. Run taplo fmt on the command line, or use it as a pre-commit hook. It also works in Neovim, Helix and Zed through the Taplo language server. Use this tool to validate quickly, or to produce a clean canonical version. To convert TOML to JSON, use TOML to JSON. To create TOML from JSON, use JSON to TOML.",
          { code: "# Taplo\ncargo install taplo-cli   # or: npm i -g @taplo/cli\ntaplo fmt Cargo.toml\ntaplo check *.toml\n\n# Python: validate only\npython -c 'import tomllib,sys; tomllib.load(open(sys.argv[1],\"rb\")); print(\"ok\")' pyproject.toml" },
        ],
      },
    ],
    faq: [
      { q: "How do I validate a TOML file?", a: "Paste it here. Valid TOML gives a normalised version; invalid TOML gives the parser's error. In Python 3.11+, tomllib.load raises an error with the problem's location." },
      { q: "Does the TOML formatter keep comments?", a: "No. The file is parsed and written out again, and comments aren't part of the parsed data. To format and keep comments, use Taplo (taplo fmt) or the Even Better TOML extension in VS Code." },
      { q: "How do I format TOML in VS Code?", a: "Install the “Even Better TOML” extension, which uses Taplo, and run Format Document. It keeps comments and can format on save." },
      { q: "Why does TOML say a key is defined twice?", a: "TOML doesn't allow the same key or table header twice in a document. Merge the two definitions into one. JSON is more permissive here, which is why copied JSON configs sometimes fail as TOML." },
      { q: "How do I write Windows paths in TOML?", a: "Use a literal string in single quotes, path = 'C:\\Users\\me', where backslashes aren't escapes. Or double each backslash inside double quotes." },
      { q: "Is my file uploaded?", a: "No. Parsing and formatting happen in your browser." },
    ],
  },

  "xml-to-json": {
    title: "XML to JSON Converter (Attributes as @_)",
    description: "Convert XML to JSON: attributes become @_name keys, repeated elements become arrays, entities are decoded and numbers parsed. XML is validated first. Private.",
    intro: [
      "SOAP responses, RSS feeds, sitemaps, Office files, bank exports and old APIs speak XML, while modern code wants JSON. Converting by hand means deciding where attributes, repeated elements and text go.",
      "Paste XML and get JSON. The XML is validated first, and errors are reported with line and column. Elements become keys, attributes become keys prefixed with @_ (as in @_id), repeated sibling elements become arrays, entities like &amp; are decoded, and numeric text becomes numbers.",
    ],
    steps: [
      "Paste the XML, or open an .xml file.",
      "Fix any validation error it reports.",
      "Copy the JSON or download it.",
    ],
    sections: [
      {
        h: "Example (real output)",
        body: [
          { code: "<?xml version=\"1.0\"?>\n<catalog>\n  <book id=\"1\" lang=\"en\"><title>Dune</title><price>9.99</price></book>\n  <book id=\"2\"><title>Emma &amp; Co</title><price>5</price></book>\n</catalog>" },
          { code: "{\n  \"?xml\": { \"@_version\": \"1.0\" },\n  \"catalog\": {\n    \"book\": [\n      { \"title\": \"Dune\", \"price\": 9.99, \"@_id\": \"1\", \"@_lang\": \"en\" },\n      { \"title\": \"Emma & Co\", \"price\": 5, \"@_id\": \"2\" }\n    ]\n  }\n}" },
        ],
      },
      {
        h: "How XML maps to JSON",
        body: [
          {
            table: {
              columns: ["XML", "JSON"],
              rows: [
                ["<title>Dune</title>", "\"title\": \"Dune\""],
                ["id=\"1\" attribute", "\"@_id\": \"1\" (attribute values stay strings)"],
                ["Two or more <book> siblings", "\"book\": [ … ] (an array)"],
                ["A single <book>", "\"book\": { … } (an object, not an array)"],
                ["<price>9.99</price>", "9.99 (numeric text becomes a number)"],
                ["Text plus attributes, as in <a href=\"x\">Hi</a>", "{ \"#text\": \"Hi\", \"@_href\": \"x\" }"],
                ["<?xml …?> declaration", "\"?xml\" key (delete it if you don't need it)"],
              ],
            },
          },
          "Watch the single-vs-many difference: a feed with one item gives an object, and with several gives an array. Code that reads the JSON should handle both, for example by wrapping with Array.isArray(x) ? x : [x]. Number parsing can also strip leading zeros from codes like 007. Keep the original XML if exact text matters.",
        ],
      },
      {
        h: "On the command line and in code",
        body: [
          { code: "# Python (xmltodict)\nimport xmltodict, json\njson.dumps(xmltodict.parse(xml), indent=2)        # uses @attr and #text\n\n// JavaScript (fast-xml-parser, which this tool uses)\nnew XMLParser({ ignoreAttributes: false, attributeNamePrefix: \"@_\" }).parse(xml)\n\n# yq\nyq -p xml -o json file.xml" },
          "To go the other way, use JSON to XML. It turns @_ keys back into attributes. To tidy the XML first, use the XML Formatter. To check it against the rules, use the XML Validator.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert XML to JSON?", a: "Paste the XML here. It's validated, then converted: elements become keys, attributes become @_ keys, repeated elements become arrays, and numeric text becomes numbers. Copy or download the JSON." },
      { q: "How are XML attributes represented?", a: "As keys with an @_ prefix: <book id=\"1\"> gives \"@_id\": \"1\". Element text that sits alongside attributes goes in a \"#text\" key." },
      { q: "Why is a list sometimes an object instead of an array?", a: "An element that appears once becomes an object; when it repeats, it becomes an array. That's inherent to converting XML without a schema. Normalise it in code with Array.isArray(x) ? x : [x]." },
      { q: "How do I convert XML to JSON in Python?", a: "Use the xmltodict package: json.dumps(xmltodict.parse(xml_string)). It uses @attribute and #text conventions much like this tool." },
      { q: "Why do I get an “Invalid XML” error?", a: "The XML isn't well-formed: an unclosed or mismatched tag, an unescaped & or <, or several root elements. The message gives the line and column to fix." },
      { q: "Is my XML uploaded?", a: "No. Validation and conversion run in your browser." },
    ],
  },
};
