import { eq, eq2, err, fn, has, stat, type Suite } from "../types";
import { textFile, xlsxFile } from "../fixtures";

const csv = 'name,age,city\nAna,31,"Lisbon, PT"\nBo,27,Oslo\nAna,31,"Lisbon, PT"\n';

const xl = (name: string, check: Parameters<typeof fn>[2], opts?: Record<string, unknown>) => fn(name, async () => ({ files: [await xlsxFile()] }), check, opts);
const fileNamed = (o: { files?: { name: string }[] }, n: number) => (o.files?.length === n ? undefined : `expected ${n} files, got ${o.files?.map((f) => f.name).join(", ")}`);

export const suite: Suite = {
  "csv-to-json": [
    has(csv, '"city": "Lisbon, PT"'),
    has("id,zip\n1,01234", '"zip": "01234"', undefined, "keeps leading zeros"),
    has("a.b,a.c\n1,x", '"a": {\n      "b": 1', { unflatten: true }, "unflatten"),
    err('a,b\n"broken,1'),
  ],
  "json-to-csv": [eq('[{"a":1,"b":{"c":"x,y"}},{"a":2,"d":true}]', 'a,b.c,d\n1,"x,y",\n2,,true'), err('"just a string"')],
  "csv-to-tsv": [eq("a,b\n1,2", "a\tb\n1\t2")],
  "tsv-to-csv": [eq("a\tb\n1\tx,y", 'a,b\n1,"x,y"')],
  "csv-viewer": [stat(csv, "Rows", "3")],
  "csv-formatter": [eq("a ; b\n 1 ;2", "a,b\n1,2", { delimiter: ";" })],
  "csv-validator": [stat("a,b\n1,2\n3", "Valid", "No \u2717"), stat("a,b\n1,2", "Valid", "Yes \u2713")],
  "csv-merger": [
    fn("union of columns", () => ({ files: [textFile("a,b\n1,2", "1.csv"), textFile("b,c\n3,4", "2.csv")] }), (o) => (o.text === "a,b,c\n1,2,\n,3,4" ? undefined : JSON.stringify(o.text))),
    err({ files: [] }),
  ],
  "csv-splitter": [fn("3 files", { text: "h\n1\n2\n3\n4\n5" }, (o) => fileNamed(o, 3), { rows: 2 })],
  "csv-duplicate-remover": [stat(csv, "Duplicates removed", "1"), stat("e,n\na@x,1\nA@x,2", "Duplicates removed", "1", { columns: "e" })],
  "csv-column-extractor": [eq(csv, "city,name\n\"Lisbon, PT\",Ana\nOslo,Bo\n\"Lisbon, PT\",Ana", { columns: "city,1" }), err(csv, { columns: "nope" })],
  "csv-column-remover": [eq("a,b,c\n1,2,3", "a,c\n1,3", { columns: "b" })],
  "csv-column-reorderer": [eq("a,b,c\n1,2,3", "c,a,b\n3,1,2", { order: "c,a" })],
  "csv-row-filter": [eq(csv, "name,age,city\nBo,27,Oslo", { column: "age", op: "lt", value: "30" }), eq(csv, "name,age,city\nBo,27,Oslo", { column: "city", op: "equals", value: "oslo" })],
  "csv-sorter": [eq("n,v\na,10\nb,9", "n,v\nb,9\na,10", { column: "v" }), eq("n,v\na,10\nb,9", "n,v\na,10\nb,9", { column: "v", type: "text" })],
  "csv-transposer": [eq("a,b\n1,2", "a,1\nb,2")],
  "csv-delimiter-converter": [eq("a,b\n1,2", "a;b\n1;2")],
  "csv-encoding-converter": [
    fn("latin-1 to utf-8", () => ({ files: [new File([new Uint8Array([0x63, 0x61, 0x66, 0xe9])], "x.csv")] }), (o) => (o.text === "caf\u00e9" ? undefined : JSON.stringify(o.text)), { from: "windows-1252" }),
  ],
  "csv-empty-row-remover": [stat("a,b\n,\n1,2\n\n", "Empty rows removed", "2")],
  "csv-empty-column-remover": [eq("a,b,c\n1,,3", "a,c\n1,3")],
  "csv-column-cleaner": [eq("First Name ,Age\n  ann   lee ,3", "first_name,age\nAnn Lee,3", { case: "title", headers: "snake" })],
  "csv-type-inspector": [fn("detects types", { text: "n,e,d\n1,a@b.co,2024-01-02\n2.5,c@d.io,2024-02-03" }, (o) => {
    const t = o.table?.rows.map((r) => r[1]).join();
    return t === "decimal,email,date" ? undefined : t;
  })],
  "csv-row-counter": [stat(csv, "Data rows", "3"), stat(csv, "Columns", "3")],
  "csv-to-markdown-table": [eq("a,b\n1,22", "| a   | b   |\n| --- | --- |\n| 1   | 22  |")],
  "csv-to-html-table": [has("a,b\n<1>,2", "<td>&lt;1&gt;</td>")],
  "csv-to-sql": [has("id,name\n1,O'Neil", `INSERT INTO "my_table" ("id", "name") VALUES\n  (1, 'O''Neil');`), has("id,name\n1,x", '"id" INTEGER', undefined, "create table types")],
  "csv-to-xml": [has("a,b c\n1,<2>", "<b_c>&lt;2&gt;</b_c>")],
  "markdown-table-to-csv": [eq("| a | b |\n|---|:-:|\n| 1 | x\\|y |", 'a,b\n1,x|y')],
  "html-table-to-csv": [eq("<table><tr><th>a</th><th>b</th></tr><tr><td>1</td><td>2, 3</td></tr></table>", 'a,b\n1,"2, 3"'), err("<p>no table</p>")],
  "table-to-json": [has("| a | b |\n|---|---|\n| 1 | x |", '"a": 1')],
  "json-to-table": [fn("table", { text: '[{"a":1},{"a":2,"b":3}]' }, (o) => (o.table?.columns.join() === "a,b" && o.table.rows.length === 2 ? undefined : JSON.stringify(o.table)))],
  "json-array-flattener": [has('{"a":{"b":{"c":1}}}', '"a.b.c": 1')],
  "json-unflattener": [has('{"a.b.c":1}', '"c": 1')],
  "json-array-merger": [eq2("[1,2]", "[2,3]", "[\n  1,\n  2,\n  3\n]", { unique: true }), err({ text: "{}", text2: "[]" })],
  "json-object-merger": [eq2('{"a":{"x":1,"y":2}}', '{"a":{"y":3}}', '{\n  "a": {\n    "x": 1,\n    "y": 3\n  }\n}')],
  "json-key-renamer": [has('[{"first_name":"a"}]', '"firstName": "a"', { map: "first_name = firstName" }), err("{}", { map: "" })],
  "json-key-remover": [eq('{"a":1,"password":"x","n":{"password":2}}', '{\n  "a": 1,\n  "n": {}\n}', { keys: "password" })],
  "excel-to-csv": [xl("first sheet", (o) => (o.text === "name,age\nAna,31\nBo,27" ? undefined : JSON.stringify(o.text))), xl("named sheet", (o) => (o.text === "sku,qty\nX1,5" ? undefined : JSON.stringify(o.text)), { sheet: "Stock" })],
  "excel-to-json": [xl("records", (o) => (JSON.parse(o.text ?? "[]")[1]?.age === 27 ? undefined : o.text))],
  "csv-to-excel": [fn("xlsx output", { text: "a,b\n1,2" }, (o) => fileNamed(o, 1))],
  "json-to-excel": [fn("xlsx output", { text: '[{"a":1}]' }, (o) => fileNamed(o, 1))],
  "excel-sheet-viewer": [xl("rows", (o) => (o.table?.rows.length === 2 ? undefined : JSON.stringify(o.table)))],
  "excel-sheet-extractor": [xl("one csv per sheet", (o) => fileNamed(o, 2))],
  "excel-sheet-merger": [fn("merges", async () => ({ files: [await xlsxFile(), await xlsxFile()] }), (o) => (o.stats?.[0].value === "4" ? undefined : JSON.stringify(o.stats)))],
  "excel-sheets-to-one": [xl("stacks", (o) => (o.stats?.[0].value === "3" ? undefined : JSON.stringify(o.stats)))],
  "spreadsheet-info": [xl("2 sheets", (o) => (o.stats?.[0].value === "2" ? undefined : JSON.stringify(o.stats)))],
  "spreadsheet-formula-viewer": [xl("no formulas", (o) => (o.stats?.[0].value === "0" ? undefined : JSON.stringify(o.stats)))],
  "spreadsheet-duplicate-finder": [fn("finds", () => ({ files: [textFile(csv, "d.csv")] }), (o) => (o.stats?.[0].value === "1" ? undefined : JSON.stringify(o.stats)))],
};

// real-world input that used to lose data; kept after the plain cases, which the tool pages show as examples
const careful: Suite = {
  "csv-to-json": [
    fn("extra cells kept", { text: "a,b\n1,2,3" }, (o) => (o.text?.includes('"column_3": 3') && o.warnings?.[0]?.startsWith("Row 2") ? undefined : JSON.stringify(o))),
    has("a,a\n1,2", '"a": 1,\n    "a_2": 2', undefined, "repeated names"),
    eq("a,b,,\n1,2,,", '[\n  {\n    "a": 1,\n    "b": 2\n  }\n]'),
    has("a\n1,2", '"Column 2": 2', { header: false }, "no header, uneven rows"),
  ],
  "json-to-csv": [
    eq('[{"id":12345678901234567890,"t":[12345678901234567891]}]', "id,t\n12345678901234567890,12345678901234567891"),
  ],
  "csv-to-sql": [
    has("zip,n,big,mix\n00501,1,3000000000,5\n10001,2,1,x", /"zip" TEXT,\n {2}"n" INTEGER,\n {2}"big" BIGINT,\n {2}"mix" TEXT[\s\S]*\('00501', 1, 3000000000, '5'\)/, undefined, "codes stay text"),
    has("p\nC:\\new", "('C:\\\\new')", { dialect: "mysql" }, "mysql backslash"),
    has("ok,price\nyes,1.10\nno,2", "(TRUE, 1.10)", undefined, "booleans and decimals as written"),
  ],
  "json-array-flattener": [
    has('{"a":{"id":12345678901234567890}}', '"a.id": 12345678901234567890'),
  ],
  "json-key-remover": [
    has('{"id":12345678901234567890,"x":1}', '"id": 12345678901234567890', { keys: "x" }),
  ],
};
for (const [id, cases] of Object.entries(careful)) suite[id].push(...cases);
