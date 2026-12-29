import { expect, test } from "vitest";
import { TOOL_MAP, TOOLS } from "@/registry";
import { previewRows } from "@/runtime/preview";
import { fileOutcome } from "@/registry/file-outcome";
import { toolContent } from "@/registry/content";
import { runTool, validateFiles } from "@/runtime/run";
import * as X from "xlsx";

const csv = (s: string) => new File([s], "list.csv", { type: "text/csv" });
const check = (file: File, opts: Record<string,unknown> = {}) =>
  runTool(TOOL_MAP["spreadsheet-duplicate-finder"], { files: [file] }, opts);

test("pair tools reject extra files rather than silently ignoring them", async () => {
  const f = csv("one,two\n3,4");
  for (const id of ["file-compare", "compare-pdf", "interleave-pdf", "add-audio-to-video"]) {
    await expect(validateFiles(TOOL_MAP[id], [f,f,f]), id).rejects.toThrow(/exactly 2/i);
  }
  await expect(validateFiles(TOOL_MAP["file-hash-comparator"], [f,f,f])).resolves.toBeUndefined();
});

test("duplicate finder numbers CSV records, preserving gaps and quoted line breaks", async () => {
  const f = csv('id,name\n011,Asha\n\n002,"Ram\nJha"\n011,Meera\n,No email\n,Blank\n');
  const result = await check(f, {columns: "id"});
  expect(result.stats?.slice(0,2).map(s=>s.value)).toEqual(["1","2"]);
  expect(result.table?.rows[0][0]).toBe("2, 5");
  expect(result.notes?.join(" ")).toMatch(/2 .*blank/i);
  expect((await check(f,{columns:"id", skipBlankKeys:false})).table?.rows[1][0]).toBe("6, 7");
  expect((await check(f)).stats?.[0].value).toBe("0");
});

test("workbook matches retain physical rows even with leading padding and a different selected sheet", async () => {
  const wb = X.utils.book_new();
  X.utils.book_append_sheet(wb,X.utils.aoa_to_sheet([["ID"],["A"],["B"]]),"Summary");
  const ws = X.utils.aoa_to_sheet([]);
  X.utils.sheet_add_aoa(ws, [["Email","Qty"],[" Test@site.test ",2],[],["test@site.test",4]], {origin: "B4"});
  X.utils.book_append_sheet(wb,ws,"Attendees");
  const f = new File([new Uint8Array(X.write(wb, {type:"array",bookType:"xlsx"}))],"report.xlsx");
  expect((await check(f)).stats?.[0].value).toBe("0");
  for (const columns of ["Email","2"]) {
    const res = await check(f, {sheet: "Attendees", columns});
    expect(res.table?.rows[0][0]).toBe("5, 7");
    expect(res.notes?.join(" ")).toContain("Attendees");
  }
  expect((await check(f,{sheet:"Attendees", columns:"Email", caseSensitive:true})).table?.rows).toEqual([]);
  await expect(check(f,{sheet:"Wrong"})).rejects.toThrow(/Attendees/);
  for (const id of ["excel-to-csv", "excel-to-json", "excel-sheet-viewer"]) {
    await expect(runTool(TOOL_MAP[id], {files:[f]}, {sheet:"Attendeees"}),id).rejects.toThrow(/Attendees/);
    const result = await runTool(TOOL_MAP[id], {files:[f]}, {sheet:"Attendees"});
    expect(result.stats?.find(s=>s.label==="Sheet")?.value).toBe("Attendees");
  }
});

test("duplicates can be checked without a header or with ambiguous column labels", async () => {
  expect((await check(csv("AB,1\nAB,2"),{header:false,columns:"1"})).table?.rows[0][0]).toBe("1, 2");
  const f = csv("name,Name\none,A\none,B");
  await expect(check(f,{columns:"name"})).rejects.toThrow(/more than once/);
  await expect(check(f,{columns:",,"})).rejects.toThrow(/column/i);
  expect((await check(f,{columns:"1"})).stats?.[0].value).toBe("1");
  await expect(check(csv("  \n  \n"))).rejects.toThrow(/empty|rows/);
});

test("the downloadable row index includes every group without exporting private cells", async () => {
  const lines=Array.from({length:501},(_,i)=>"SECRET-"+i+",example");
  const result=await check(csv(["code,person",...lines,...lines].join("\n")));
  expect(result.stats?.[0].value).toBe("501");
  expect(result.table?.rows.length).toBe(500);
  expect(result.notes?.join(" ")).toMatch(/500.*501/);
  const index=await result.files?.[0].blob.text();
  expect(index).not.toContain("SECRET");
  expect(index?.trim().split("\n")).toHaveLength(1003);
  expect(index).toMatch(/501,1003,2/);
});

test("all file tools have a declared input format", () => {
  expect(TOOLS.filter(t=>t.kind==="file" && !t.inputFormats.length).map(t=>t.id)).toEqual([]);
});

test("every file page describes its real output and file count", () => {
  for (const t of TOOLS.filter(t=>t.kind==="file")) {
    const {input,output,count} = fileOutcome(t);
    expect(input.length, t.id).toBeGreaterThan(0);
    expect(output.length, t.id).toBeGreaterThan(0);
    expect(fileOutcome(t,true).output, t.id).not.toMatch(/same format|^info$|undefined/i);
    const facts = Object.fromEntries(toolContent(t).facts);
    expect(facts["Output"], t.id).toBe(output);
    expect(facts["Files per run"], t.id).toBe(count);
    if (t.maxFiles === 2) expect(count).toBe("Exactly 2");
  }
  expect(fileOutcome(TOOL_MAP["image-resizer"]).output).toContain("WEBP");
  expect(fileOutcome(TOOL_MAP["image-to-base64"]).output).toContain("Base64");
});

test("the last row of a 5,000-row preview is accessible by page or filter", () => {
  const rows = Array.from({length:5000}, (_,i) => [i, i === 4999 ? "Orchid" : "ivy"]);
  const last = previewRows(rows, "", 19);
  expect(last.visible.at(-1)).toEqual([4999, "Orchid"]);
  expect(last.start).toBe(4751);
  expect(last.end).toBe(5000);
  expect(previewRows(rows,"oRCHID",19).visible).toEqual([[4999,"Orchid"]]);
  expect(previewRows(rows,"absent",0).count).toBe(0);
  expect(previewRows([[0,""]],"0",0).count).toBe(1);
  expect(rows.length).toBe(5000);
});
