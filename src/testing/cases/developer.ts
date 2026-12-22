import { eq, eq2, err, fn, has, stat, type Suite } from "../types";

const j = '{"b":1,"a":[1,2,{"c":null}]}';

export const suite: Suite = {
  "json-formatter": [eq(j, '{\n  "b": 1,\n  "a": [\n    1,\n    2,\n    {\n      "c": null\n    }\n  ]\n}'), has(j, /^\{\n  "a"/, { sortKeys: true }, "sort keys"), err('{"a":1,}'), err("")],
  "json-validator": [stat(j, "Valid JSON", "Yes \u2713"), err("{a:1}")],
  "json-minifier": [eq('{ "a" : [ 1, 2 ] }', '{"a":[1,2]}'), err("[")],
  "json-sorter": [eq('{"b":{"d":1,"c":2},"a":0}', '{\n  "a": 0,\n  "b": {\n    "c": 2,\n    "d": 1\n  }\n}')],
  "json-array-sorter": [eq('[{"n":"b","a":3},{"n":"a","a":10}]', '[\n  {\n    "n": "b",\n    "a": 3\n  },\n  {\n    "n": "a",\n    "a": 10\n  }\n]', { key: "a" }), err('{"a":1}')],
  "json-key-extractor": [fn("paths", { text: '{"a":{"b":[1]}}' }, (o) => (o.text === "$.a.b[0]" ? undefined : o.text))],
  "json-value-search": [stat('{"name":"Ana","x":{"name":"Bo"}}', "Matches", "2", { query: "name" }), err("{}", { query: "" })],
  "json-duplicate-key-detector": [stat('{"a":1,"b":{"a":2},"a":3}', "Duplicate keys", "1"), stat('{"a":1,"b":[{"a":1},{"a":2}]}', "Duplicate keys", "0")],
  "json-to-yaml": [eq('{"a":1,"b":["x"]}', "a: 1\nb:\n  - x\n")],
  "yaml-to-json": [eq("a: 1\nb:\n  - x\n", '{\n  "a": 1,\n  "b": [\n    "x"\n  ]\n}'), err("a: [1\nb")],
  "yaml-formatter": [eq("a:   1\nb:\n    - x", "a: 1\nb:\n  - x\n")],
  "yaml-validator": [stat("a: 1\n---\nb: 2", "Documents", "2"), err("a: : :\n - [")],
  "json-to-toml": [has('{"title":"x","owner":{"name":"Tom"}}', /title = "x"[\s\S]*\[owner\]\nname = "Tom"/), err("[1,2]")],
  "toml-to-json": [eq('a = 1\n[b]\nc = "x"', '{\n  "a": 1,\n  "b": {\n    "c": "x"\n  }\n}'), err("a = = 1")],
  "toml-formatter": [has("a=1\n[b]\nc='x'", 'c = "x"')],
  "json-to-xml": [has('{"note":{"to":"Ana","@_id":"1"}}', '<note id="1">'), has('[1,2]', "<root>")],
  "xml-to-json": [has('<note id="7"><to>Ana</to></note>', '"@_id": "7"'), err("<a><b></a>")],
  "xml-formatter": [eq("<a><b>1</b><c/></a>", "<a>\n  <b>1</b>\n  <c/>\n</a>"), err("<a>")],
  "xml-minifier": [eq("<a>\n  <b>1</b>\n  <!-- x -->\n</a>", "<a><b>1</b></a>")],
  "xml-validator": [stat("<a/>", "Well-formed XML", "Yes \u2713"), err("<a></b>")],
  "html-formatter": [has("<div><p>Hi</p></div>", "<div><p>Hi</p></div>")],
  "html-minifier": [eq("<div>\n  <!-- c -->\n  <p> Hi </p>\n</div>", "<div><p> Hi </p></div>"), has("<pre>  a\n b</pre>", "<pre>  a\n b</pre>", undefined, "keeps pre")],
  "html-validator": [stat('<div><img src="x"><p id="a"></p><p id="a"></p>', "Issues", "3"), stat("<ul><li>a<li>b</ul>", "Issues", "0", undefined, "optional end tags")],
  "css-formatter": [eq("a{color:red;margin:0}", "a {\n  color: red;\n  margin: 0;\n}\n")],
  "scss-formatter": [eq("a{b{c:d}}", "a {\n  b {\n    c: d;\n  }\n}\n")],
  "less-formatter": [eq("@x:1px;a{b:@x}", "@x: 1px;\na {\n  b: @x;\n}\n")],
  "css-minifier": [eq("a { color: #ff0000; margin: 0px; }\n/* c */\nb{}", "a{color:red;margin:0}")],
  "css-validator": [stat("a{color:red}", "Syntax errors", "0"), fn("finds error", { text: "a{color:red" }, (o) => (o.stats?.[0].value !== "0" ? undefined : "expected an error"))],
  "js-formatter": [eq("const a={b:1}", "const a = { b: 1 };\n"), err("const = ;")],
  "typescript-formatter": [eq("let a:number=1", "let a: number = 1;\n")],
  "js-minifier": [has("function add(first, second) { return first + second; }\nconsole.log(add(1, 2));", /^function add\((\w),(\w)\)\{return \1\+\2\}console\.log\(add\(1,2\)\);$/), err("function (")],
  "js-validator": [stat("let x = 1;", "Valid syntax", "Yes \u2713"), err("let x = ;")],
  "markdown-formatter": [eq("#  Title\n*  a\n*  b", "# Title\n\n- a\n- b\n")],
  "graphql-formatter": [eq("query{user(id:1){name}}", "query {\n  user(id: 1) {\n    name\n  }\n}\n")],
  "sql-formatter": [eq("select a,b from t where x=1", "SELECT\n  a,\n  b\nFROM\n  t\nWHERE\n  x = 1")],
  "sql-minifier": [eq("SELECT a, -- c\n  'x  y'\nFROM t ;", "SELECT a,'x  y' FROM t;")],
  "jwt-decoder": [has("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c", '"name": "John Doe"'), err("abc"), err("a.b")],
  "jwt-encoder": [eq('{"sub":"1234567890","name":"John Doe","iat":1516239022}', "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c", { secret: "your-256-bit-secret" })],
  "regex-tester": [stat("a1 b22 c333", "Matches", "3", { pattern: "\\d+", flags: "g" }), err("x", { pattern: "(" })],
  "regex-escape": [eq("a.b*(c)", "a\\.b\\*\\(c\\)")],
  "url-parser": [fn("host", { text: "https://u:p@ex.com:8080/a%20b?x=1#h" }, (o) => (o.table?.rows.find((r) => r[0] === "Hostname")?.[1] === "ex.com" && o.table.rows.find((r) => r[0] === "Path")?.[1] === "/a b" ? undefined : JSON.stringify(o.table?.rows))), err("not a url")],
  "query-string-parser": [eq("https://x.com/?a=1&b=2&a=3", '{\n  "a": [\n    "1",\n    "3"\n  ],\n  "b": "2"\n}')],
  "query-string-builder": [eq('{"q":"cats & dogs","p":[1,2]}', "q=cats+%26+dogs&p=1&p=2"), eq('{"a":1}', "https://x.com/?a=1", { base: "https://x.com/" })],
  "json-schema-validator": [stat({ text: '{"age":5}', text2: '{"type":"object","properties":{"age":{"type":"string"}}}' }, "Valid", "No \u2717"), stat({ text: '{"age":"5"}', text2: '{"type":"object","properties":{"age":{"type":"string"}}}' }, "Valid", "Yes \u2713")],
  "json-diff": [stat({ text: '{"a":1,"b":2}', text2: '{"a":1,"b":3,"c":4}' }, "Differences", "2")],
  "diff-checker": [stat({ text: "a\nb\nc\n", text2: "a\nB\nc\n" }, "Added lines", "1"), stat({ text: "same", text2: "same" }, "Identical", "Yes")],
  "json-path-tester": [eq('{"s":{"b":[{"a":"X"},{"a":"Y"}]}}', '[\n  "X",\n  "Y"\n]', { path: "$.s.b[*].a" })],
  "json-to-typescript": [has('{"id":1,"tags":["a"],"owner":{"name":"x"}}', "export interface Root {\n  id: number;\n  tags: string[];\n  owner: Owner;\n}")],
  "html-to-jsx": [eq('<div class="a" style="font-size: 12px; color:red" onclick="x()"><img src="a.png"><label for="f">L</label></div>', '<div className="a" style={{ fontSize: "12px", color: "red" }} onClick="x()"><img src="a.png" /><label htmlFor="f">L</label></div>')],
  "cron-expression-explainer": [has("0 9 * * 1-5", /09:00/), fn("5 next runs", { text: "*/5 * * * *" }, (o) => (o.stats?.length === 5 ? undefined : `got ${o.stats?.length}`)), err("61 * * * *")],
  "user-agent-parser": [fn("chrome on windows", { text: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36" }, (o) => (String(o.table?.rows[0][1]).startsWith("Chrome 120") && String(o.table?.rows[2][1]).startsWith("Windows") ? undefined : JSON.stringify(o.table?.rows)))],
  "mime-type-lookup": [fn("pdf", { text: "pdf" }, (o) => (o.table?.rows.some((r) => r[1] === "application/pdf") ? undefined : "missing"))],
  "http-status-codes": [fn("404", { text: "404" }, (o) => (o.table?.rows[0][1] === "Not Found" ? undefined : "missing"))],
  "port-number-reference": [fn("5432", { text: "5432" }, (o) => (o.table?.rows[0][2] === "PostgreSQL" ? undefined : "missing"))],
  "uuid-validator": [stat("f47ac10b-58cc-4372-a567-0e02b2c3d479", "Version", "Version 4"), stat("nope", "Valid UUID", "No \u2717"), stat("0190a6b3-2c4e-7d5a-9f1e-3b2a1c0d9e8f", "Version", "Version 7")],
};

export { eq2 };

// real-world input that used to lose data; kept after the plain cases, which the tool pages show as examples
const careful: Suite = {
  "json-formatter": [
    eq('{"id":12345678901234567890,"p":1.10,"a":1,"a":2}', '{\n  "id": 12345678901234567890,\n  "p": 1.10,\n  "a": 1,\n  "a": 2\n}'),
    fn("repeated key warning", { text: '{"id":12345678901234567890,"p":1.10,"a":1,"a":2}' }, (o) => (o.warnings?.some((w) => /\u201ca\u201d appears more than once/.test(w)) ? undefined : JSON.stringify(o))),
  ],
  "json-minifier": [
    eq('{ "id" : 12345678901234567890, "e": 1E400 }', '{"id":12345678901234567890,"e":1E400}'),
  ],
  "json-sorter": [
    has('{"b":12345678901234567890,"a":1,"a":2}', /"a": 1,\n {2}"a": 2,\n {2}"b": 12345678901234567890/),
  ],
  "json-array-sorter": [
    has('[{"n":12345678901234567891},{"n":12345678901234567890}]', /890\n[\s\S]*891\n/, { key: "n" }, "long ids"),
  ],
  "json-key-extractor": [
    fn("long number", { text: '{"id":12345678901234567890}' }, (o) => (o.table?.rows[0].join() === "$.id,number,12345678901234567890" ? undefined : JSON.stringify(o.table))),
  ],
  "json-to-yaml": [
    eq('{"id":12345678901234567890,"zip":"00501"}', "id: 12345678901234567890\nzip: '00501'\n"),
  ],
  "yaml-to-json": [
    has("id: 12345678901234567890\nzip: '00501'", '"id": 12345678901234567890,\n  "zip": "00501"'),
    fn("unquoted zeros", { text: "zip: 01234" }, (o) => (o.warnings?.some((w) => /01234/.test(w)) ? undefined : JSON.stringify(o))),
    fn("infinity", { text: "a: .inf" }, (o) => (o.warnings?.some((w) => /null/.test(w)) ? undefined : JSON.stringify(o))),
  ],
  "json-to-toml": [
    has('{"a":9007199254740993,"b":12345678901234567890}', /a = 9007199254740993\nb = "12345678901234567890"/),
    fn("null left out", { text: '{"a":null,"b":1}' }, (o) => (o.warnings?.some((w) => /\$\.a was left out/.test(w)) ? undefined : JSON.stringify(o))),
  ],
  "json-to-xml": [
    has('{"r":{"id":12345678901234567890}}', "<id>12345678901234567890</id>"),
  ],
  "xml-to-json": [
    has("<r><zip>00501</zip><tel>+4912345</tel><id>12345678901234567890</id><n>5</n><b>true</b></r>", '"zip": "00501",\n    "tel": "+4912345",\n    "id": "12345678901234567890",\n    "n": 5,\n    "b": true'),
    has("<r><n>5</n></r>", '"n": "5"', { parseValues: false }, "types off"),
  ],
  "json-diff": [
    stat({ text: '{"id":12345678901234567890}', text2: '{"id":12345678901234567891}' }, "Differences", "1"),
  ],
  "json-path-tester": [
    eq('[{"id":12345678901234567890,"n":1}]', "[\n  12345678901234567890\n]", { path: "$[*].id" }),
  ],
};
for (const [id, cases] of Object.entries(careful)) suite[id].push(...cases);
