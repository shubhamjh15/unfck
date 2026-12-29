import { expect, it } from "vitest";
import { CATALOG } from "@/registry/catalog";
import { fileChoices, fileKind, handoffFiles, setHandoff, takeHandoff } from "@/runtime/handoff";
import { sniff } from "@/runtime/sniff";

function file(name: string, type: string, text = "test") { return new File([text], name, {type}); }

it("suggests only tools that can receive the selected file, never the reverse conversion alone", async () => {
  const pdf = file("test.PDF", "application/pdf", "%PDF-1.7");
  const tools = fileChoices(CATALOG, pdf, await sniff(pdf));
  expect(tools.map(t=>t.id)).toContain("merge-pdf");
  expect(tools.map(t=>t.id)).not.toContain("jpg-to-pdf");
  expect(tools.some(t=>t.id==="pdf-to-jpg" || t.id==="pdf-to-word")).toBe(true);
  const misleading = file("test.jpg", "image/jpeg", "%PDF-1.7");
  expect(fileChoices(CATALOG, misleading, await sniff(misleading)).some(t=>t.id==="jpg-to-png")).toBe(false);
});
it("distinguishes a spreadsheet or a word processing document from a ZIP", async () => {
  for (const [name, id] of [["xlsx", "excel-sheet-viewer"], ["docx", "docx-to-pdf"]]) {
    const f = file("file." + name, "", "PK\u0003\u0004" + " ".repeat(24));
    const magic = await sniff(f);
    expect(fileKind(f,magic).ext).toBe(name);
    const hits=fileChoices(CATALOG, f, magic).map(t=>t.id);
    expect(hits).toContain(id);
    expect(hits).not.toContain("unzip-files");
  }
});
it("can send local text to a suitable text tool", async () => {
  const csv = file("rain.csv", "text/csv", "date,mm\nThursday,12");
  const json = file("tiny.json","application/json",'{"total":123}');
  expect(fileChoices(CATALOG,csv,await sniff(csv)).map(t=>t.id)).toContain("csv-to-json");
  expect(fileChoices(CATALOG,json,await sniff(json)).map(t=>t.id)).toContain("json-formatter");
  const over = {name:"too-large.json",type: "application/json",size:51*1024*1024} as File;
  expect(fileChoices(CATALOG,over,null).some(t=>t.id==="json-formatter")).toBe(false);
});
it("retains no handoff for a different destination and only allows one read", () => {
  const files = [file("clip.mp4", "video/mp4")];
  setHandoff(files,"video-trimmer");
  expect(takeHandoff("audio-converter")).toBeNull();
  expect(takeHandoff("video-trimmer")).toBeNull();
  setHandoff(files,"video-trimmer");
  expect(takeHandoff("video-trimmer")).toEqual(files);
  expect(takeHandoff("video-trimmer")).toBeNull();
});
it("avoids a false transfer promise for a ZIP or too many results", () => {
  const image = file("image.jpg", "image/jpeg");
  const zip = file("frames.zip", "application/zip");
  expect(handoffFiles({}, [image])).toEqual([]);
  expect(handoffFiles({accept:"video/*"}, [zip])).toEqual([]);
  expect(handoffFiles({accept:".jpg", maxFiles:1}, [image,image])).toEqual([]);
  expect(handoffFiles({accept:"image/*", maxFiles:1}, [image])).toEqual([image]);
});
