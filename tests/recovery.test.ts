import { expect, test } from "vitest";
import { TOOLS, TOOL_MAP } from "@/registry";
import { defaultOptions, runTool } from "@/runtime/run";
import { toolContent } from "@/registry/content";

const add = (values: Record<string, unknown>) => runTool(TOOL_MAP["date-calculator"], { values }, {});
test("months move first, then weekdays, in either direction", async () => {
  expect((await add({ date: "2025-01-31", months: 1, days: 1, business: true })).text).toBe("2025-03-03");
  expect((await add({ date: "2024-02-29", years: 1, business: true })).text).toBe("2025-02-28");
  expect((await add({ date: "2026-12-27", weeks: 1, business: true })).text).toBe("2027-01-01");
  expect((await add({ date: "2026-12-26", weeks: 1, business: true, op: "subtract" })).text).toBe("2026-12-21");
  await expect(add({ date: "2026-12-26", days: 1e20, business: true })).rejects.toThrow();
  await expect(add({ date: "2026-12-26", months: 1.1 })).rejects.toThrow();
});

test("end-of-month date gaps never produce negative leftover days", async () => {
  const gap = async (from: string, to: string) =>
    (await runTool(TOOL_MAP["date-difference-calculator"], { values: { from, to } }, {})).stats?.[0].value;
  expect(await gap("2025-01-31", "2025-03-01")).toBe("1 month, 1 day");
  expect(await gap("2024-01-31", "2024-02-29")).toBe("29 days");
});

test("sum preserves decimal adjustments and flags comma ambiguity", async () => {
  const sum = (text: string) => runTool(TOOL_MAP["sum-calculator"], { text }, {});
  expect((await sum("12.50 8.75 3.25 -2")).stats?.[0].value).toBe("22.5");
  expect((await sum("12,50; 4,25")).stats?.[0].value).toBe("16.75");
  expect((await sum("1000000000000000 .01 -1000000000000000")).stats?.[0].value).toBe("0.01");
  expect((await sum("-0.002 +.0001 .001")).stats?.[0].value).toBe("-0.0009");
  expect((await sum("1,250")).warnings?.length).toBe(1);
  expect((await sum("0.1 0.2")).stats?.[0].value).toBe("0.3");
});

test("occurrences count all hits and bound the matching context", async () => {
  const matches = (text: string, wholeWord = false) => runTool(TOOL_MAP["count-occurrences"], { text }, { find:"cat", wholeWord });
  const m = await matches("cat CAT cats catalogue", true);
  expect(m.table?.rows.map(row => row[2])).toEqual(["cat", "CAT"]);
  const many = await matches("cat ".repeat(22));
  expect(many.stats?.[0].value).toBe("22");
  expect(many.table?.rows).toHaveLength(8);
});

test("storage shows one byte count in decimal and binary units", async () => {
  const o = await runTool(TOOL_MAP["mb-to-gb"], {values:{value:1024}}, {});
  expect(o.stats?.[0].value).toBe("1.024 GB");
  expect(o.stats?.find(s=>s.value.includes("GiB"))?.value).toBe("0.9536743164 GiB");
  expect(o.stats?.find(s=>s.label === "Bytes")?.value).toBe("1,024,000,000 B");
});

test("visible form examples reproduce the published values with the UI defaults", async () => {
  const issues: string[] = [];
  for (const tool of TOOLS) {
    const ex = toolContent(tool).example;
    if (tool.kind !== "form" || !ex?.input?.values) continue;
    const values = { ...defaultOptions(tool), ...ex.input.values };
    const output = await runTool(tool, { values }, {});
    for (const stat of ex.stats ?? []) {
      if (!output.stats?.some(s => s.label === stat.label && s.value === stat.value)) issues.push(tool.id+" / "+stat.label);
    }
    if (ex.text && !output.text?.includes(ex.text)) issues.push(tool.id+" / text");
  }
  expect(issues).toEqual([]);
}, 60000);

test("each interactive example produces its promised result", async () => {
  const { WORKED_CASES } = await import("@/registry/worked-cases");
  const issues: string[] = [];
  for (const [id, cases] of Object.entries(WORKED_CASES)) {
    const t = TOOL_MAP[id];
    expect(["form","text"]).toContain(t.kind);
    for (const item of cases) {
      const o = await runTool(t, t.kind === "form" ? {values: {...defaultOptions(t), ...item.values}} : {text:item.text}, item.opts ?? {});
      const results = [o.text, ...(o.stats ?? []).map(s=>s.value), ...o.text?.split("\n") ?? []];
      if (!results.includes(item.expected)) issues.push(id+" "+item.label+": "+JSON.stringify(results).slice(0,130));
    }
  }
  expect(issues).toEqual([]);
});

test("sample assets fit the tool, and the archives contain both order sections", async () => {
  const { samplesFor, sampleType } = await import("@/registry/file-samples");
  const { readFileSync } = await import("node:fs");
  const { validateFiles } = await import("@/runtime/run");
  let count = 0;
  for (const tool of TOOLS) {
    const samples = samplesFor(tool);
    if (!samples.length) continue;
    const files = samples.map(n=>new File([new Uint8Array(readFileSync("public/samples/v1/"+n))],n,{type:sampleType(n)}));
    expect(files.length === 1 || tool.multiple, tool.id).toBe(true);
    await validateFiles(tool, files);
    if (["tar-extract", "unzip-files"].includes(tool.id)) {
      const o = await runTool(tool,{files},{});
      expect(o.files?.map(f=>f.name).sort()).toEqual(["mail.csv","print.csv"]);
    }
    count++;
  }
  expect(count).toBeGreaterThan(100);
}, 30000);

test("form fields have stable types and keep single-choice answers", async () => {
  const { PDFDocument } = await import("pdf-lib");
  const doc = await PDFDocument.create();
  const page = doc.addPage();
  const form = doc.getForm();
  const name = form.createTextField("Name");
  name.setText("Mira");
  name.addToPage(page);
  const group = form.createRadioGroup("Paper");
  group.addOptionToPage("A4", page, {x: 24, y: 56});
  group.addOptionToPage("Letter", page, {x: 24, y: 94});
  group.select("Letter");
  const file = new File([new Uint8Array(await doc.save())],"answers.pdf",{type:"application/pdf"});
  const o = await runTool(TOOL_MAP["pdf-form-field-viewer"], {files:[file]}, {});
  expect(o.table?.rows.map(r=>r.slice(0,3))).toEqual([["Name","TextField","Mira"],["Paper","RadioGroup","Letter"]]);
});

test("FBA break-even respects the fee floor and never rounds a threshold down", async () => {
  const run = (cost: number, minimum = 0.30, referral = 15) => runTool(TOOL_MAP["amazon-fba-calculator"], {values:{price:2, cost, minimum, referral, inbound:0, storage:0, fbaFee:0}}, {});
  for (const [amount, expected] of [[0.85, "$1.15"], [1.7, "$2.00"], [8.5, "$10.00"], [2, "$2.36"]] as const) {
    expect((await run(amount)).stats?.find(s=>s.label==="Break-even price")?.value).toBe(expected);
  }
  expect((await run(0.85, 0)).stats?.find(s=>s.label==="Break-even price")?.value).toBe("$1.00");
  await expect(run(2, 0, 100)).rejects.toThrow();
});

test("measurement and calendar tools reject inputs outside the models", async () => {
  const run = (id:string, values:Record<string,unknown>)=>runTool(TOOL_MAP[id],{values},{});
  await expect(run("body-fat-calculator", {sex:"female", neck:90, hip:40, waist:50, height:165})).rejects.toThrow();
  await expect(run("bmr-calculator", {age:12, weight:45, height:156, sex:"female", activity:1.2})).rejects.toThrow();
  await expect(run("pregnancy-due-date-calculator",{lmp:"2026-02-30",cycle:28})).rejects.toThrow();
  for (const [cycle, day] of [[26,4],[28,6],[32,10]]) {
    const r=await run("pregnancy-due-date-calculator",{lmp:"2026-03-01",cycle});
    expect(r.stats?.[0].value).toContain(day+" December 2026");
  }
});

test("tiny archives report added bytes, and page numbering leaves at least one page",async()=>{
  const {readFileSync}=await import("node:fs");
  const sample=(n:string,type:string)=>new File([new Uint8Array(readFileSync("public/samples/v1/"+n))], n, {type});
  const zip=await runTool(TOOL_MAP["zip-files"],{files:[sample("print.csv","text/csv"),sample("mail.csv","text/csv")]},{});
  expect(zip.stats?.find(s=>s.label==="Added")?.value).toContain("196");
  const doc=sample("order.pdf","application/pdf");
  await expect(runTool(TOOL_MAP["add-page-numbers-to-pdf"],{files:[doc]},{skip:5})).rejects.toThrow(/Skip fewer/);
  expect((await runTool(TOOL_MAP["add-page-numbers-to-pdf"],{files:[doc]},{skip:1})).stats?.[0].value).toBe("3");
});

test("every available sample has a check and all method references are attached to live tools",async()=>{
  const {samplesFor}=await import("@/registry/file-samples");
  const {SAMPLE_EXERCISES}=await import("@/registry/sample-exercises");
  const {methodSources}=await import("@/registry/method-sources");
  const withExample=TOOLS.filter(t=>samplesFor(t).length).map(t=>t.id).sort();
  expect([...Object.keys(SAMPLE_EXERCISES),"pdf-to-word","pdf-to-excel"].sort()).toEqual(withExample);
  const sections=Object.values(SAMPLE_EXERCISES);
  expect(new Set(sections.map(s=>s[1])).size).toEqual(sections.length);
  for(const t of TOOLS) for(const item of methodSources(t.id)){
    expect(new URL(item.url).protocol).toBe("https:");
    expect(item.name.trim()).toBeTruthy();
  }
});

test("all live tool pages have their own opening, snippet and substantive guide",async()=>{
  const {copyV2}=await import("@/registry/copy-v2");
  const {GUIDES}=await import("@/registry/guides");
  const pages=TOOLS.map(t=>copyV2(t.id)!);
  expect(new Set(pages.map(p=>p.lead)).size).toBe(TOOLS.length);
  expect(new Set(pages.map(p=>p.description)).size).toBe(TOOLS.length);
  for (const t of TOOLS) {
    expect(GUIDES[t.id]?.sections.length,t.id).toBeGreaterThan(0);
    expect(copyV2(t.id)?.lead,t.id).not.toMatch(/^(?:Drop your file here|Paste your text here|Enter your values to|Use this free tool)/i);
  }
});

test("each category exercise links to two distinct tools on its shelf", async () => {
  const { CATEGORY_JOBS } = await import("@/registry/category-jobs");
  const { ACTIVE_CATEGORIES } = await import("@/registry");
  for (const category of ACTIVE_CATEGORIES) {
    const job = CATEGORY_JOBS[category.id];
    expect(job, category.id).toBeDefined();
    const [, , first, second] = job!;
    expect(first).not.toBe(second);
    for (const id of [first, second]) expect(TOOL_MAP[id]?.category, id).toBe(category.id);
  }
});
