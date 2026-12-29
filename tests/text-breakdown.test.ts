import { describe, expect, it } from "vitest";
import { sentences } from "@/processors/text";
import { runTool } from "@/runtime/run";
import { TOOL_MAP } from "@/registry";
const result = (id: string, text: string, opts: Record<string, unknown> = {}) =>
  runTool(TOOL_MAP[id], {text}, opts);

describe("reviewing the boundaries behind text counts", () => {
  it.each([
    ["Dr. Rao took the 3.5 km route. She was early.", ["Dr. Rao took the 3.5 km route.", "She was early."]],
    ["He left at 3 p.m. She stayed.", ["He left at 3 p.m.", "She stayed."]],
    ["She said “Wait.” Then she left.", ["She said “Wait.”", "Then she left."]],
    ["Are you sure? yes!", ["Are you sure?", "yes!"]],
    ["雨です。行きますか？", ["雨です。", "行きますか？"]],
    ["नमस्ते। आप कैसे हैं?", ["नमस्ते।", "आप कैसे हैं?"]],
    ["One wrapped\nline\n\nNext thought", ["One wrapped\nline", "Next thought"]],
    ["First\r\rSecond", ["First", "Second"]],
    ["No punctuation", ["No punctuation"]],
    ["…\n\n!!!", []],
  ] as const)("splits %s", (s, expected) => expect(sentences(s)).toEqual(expected));
  it("uses the same sentence boundaries in the word counter and detail rows", async () => {
    const s = "Dr. Rao left. We stayed a while! Why?";
    const a = await result("sentence-counter", s);
    expect(a.table?.rows).toEqual([[1, 3, "Dr. Rao left."], [2, 4, "We stayed a while!"], [3, 1, "Why?"]]);
    expect(a.stats?.find(x => x.label === "Average words per sentence")?.value).toBe("2.7");
    expect((await result("word-counter", s)).stats?.find(x => x.label === "Sentences")?.value).toBe("3");
  });
  it("splits on whitespace-only lines and ignores leading, repeated and trailing blank lines", async () => {
    const s = " \r\n\r\nA well-known route.\r\nGo west!\r\n \t \r\n\r\nWait.\n\n";
    const o = await result("paragraph-counter", s);
    expect(o.table?.rows).toEqual([[1, 5, 2, "A well-known route. Go west!"], [2, 1, 1, "Wait."]]);
    expect(o.stats?.slice(0, 4).map(x => x.value)).toEqual(["2", "6", "3", "3.0"]);
  });
  it("can treat exported single line endings as paragraphs", async () => {
    const s = "First item\rSecond item\nThird item\r\n\r\nLast item";
    expect((await result("paragraph-counter", s)).stats?.[0].value).toBe("2");
    const o = await result("paragraph-counter", s, {breaks:"line"});
    expect(o.stats?.[0].value).toBe("4");
    expect(o.table?.rows[3]).toEqual([4, 2, 1, "Last item"]);
  });
  it("keeps total counts exact beyond the preview, even for a long export", async () => {
    const o = await result("paragraph-counter", "Hello world!\n\n".repeat(1001));
    expect(o.stats?.slice(0,3).map(x=>x.value)).toEqual(["1,001", "2,002", "1,001"]);
    expect(o.table?.rows).toHaveLength(1000);
    expect(o.notes?.join(" ")).toContain("1,000");
    const b = await result("sentence-counter", "Hello world! ".repeat(1001));
    expect(b.stats?.[0].value).toBe("1,001");
    expect(b.table?.rows).toHaveLength(1000);
  });
  it("handles an empty selection without imaginary paragraphs or averages", async () => {
    for (const k of ["sentence-counter", "paragraph-counter"]) {
      const o = await result(k, "   \r\n \n ");
      expect(o.stats?.[0].value).toBe("0");
      expect(o.table?.rows ?? []).toHaveLength(0);
    }
  });
});
