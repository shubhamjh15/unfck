import { expect, test } from "vitest";
import { TOOL_MAP } from "@/registry";
import { runTool } from "@/runtime/run";

const add = (text: string, layout = "list") => runTool(TOOL_MAP["sum-calculator"], {text}, {layout});
const total = async (text: string, layout?: string) => (await add(text, layout)).stats?.[0].value;

test("the same comma has three possible readings, all explicit", async () => {
  expect(await total("1,250")).toBe("251");
  expect(await total("1,250", "column")).toBe("1,250");
  expect(await total("1,250", "decimal")).toBe("1.25");
  expect(await total("1.250,50\n0,125\n-0,10", "decimal")).toBe("1,250.525");
  expect(await total("1,23,456.78\n–456.78", "column")).toBe("123,000");
  expect(await total("1\u202f234,03 €\n(0,04 €)", "decimal")).toBe("1,233.99");
});

test("a pasted statement has a checkable running total, even with blank rows", async () => {
  const out = await add("$1,100.00\n\n($13.45)\n-$4.55\n$0", "column");
  expect(out.stats?.slice(0, 4).map(s=>s.value)).toEqual(["1,082","4","1,100","-18"]);
  expect(out.table?.rows[1]).toEqual([3,"($13.45)","-13.45","1,086.55"]);
  expect(out.table?.rows[3].at(-1)).toBe("1,082");
  expect(await total("1e25 1.23 -1e25")).toBe("1.23");
  expect(await total(".25 +.50 -.75")).toBe("0");
});

test("mistyped amounts and conflicting currency signs stop the calculation", async () => {
  for (const s of ["1,23.00", "1,234,56", "2 00", "(.2-)", "--2", "3%", "1\t2", "(-2)", "1,234 567.23", "3e7"]) {
    await expect(add("1\n"+s, "column"), s).rejects.toThrow(/Line 2/);
  }
  await expect(add("$1.00\n£1.00", "column")).rejects.toThrow(/currenc/i);
  await expect(add("$1.00; £1.00")).rejects.toThrow(/currenc/i);
  await expect(add("1e-102")).rejects.toThrow(/100/);
  await expect(add("0x10 2")).rejects.toThrow();
});

test("large columns include the last line in the sum without a massive preview", async () => {
  const out = await add("0.1\n".repeat(10000)+"-0.01", "column");
  expect(out.stats?.[0].value).toBe("999.99");
  expect(out.stats?.[1].value).toBe("10001");
  expect(out.table).toBeUndefined();
});
