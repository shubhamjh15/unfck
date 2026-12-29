import { expect, test } from "vitest";
import { TOOL_MAP } from "@/registry";
import { runTool } from "@/runtime/run";

const wall = (datetime: string, timezone = "America/New_York", occurrence = "ask") =>
  runTool(TOOL_MAP["date-to-timestamp"], {values: {datetime, timezone, occurrence}}, {});
const unix = (text: string, unit = "auto") =>
  runTool(TOOL_MAP["unix-timestamp-converter"], {text}, {timezone: "UTC", unit});
const shift = (days: number, holidays: string, op = "add", business = true) =>
  runTool(TOOL_MAP["date-calculator"], {values: {date: "2026-12-24", days, holidays, op, business}}, {});

test("a missing wall time must not turn into a different time", async () => {
  for (const [date, zone] of [
    ["2024-03-10T02:30", "America/New_York"],
    ["2024-10-06T02:15", "Australia/Lord_Howe"],
    ["2011-12-30T12:00", "Pacific/Apia"],
  ]) await expect(wall(date, zone)).rejects.toThrow(/does not exist/);
  for (const date of ["2025-02-29T14:00", "2025-01-10T24:01", "2026-01-02T00:00Z", "2026-12-04T10:60"])
    await expect(wall(date)).rejects.toThrow();
});

test("both occurrences are available, including 30 minute changes", async () => {
  const fall = "2024-11-03T01:30";
  await expect(wall(fall)).rejects.toThrow(/UTC-04:00.*UTC-05:00/);
  const utc = async (date: string, zone: string, pick: string) =>
    (await wall(date, zone, pick)).stats?.find(s => s.label === "UTC")?.value;
  expect(await utc(fall, "America/New_York", "earlier")).toBe("2024-11-03T05:30:00.000Z");
  expect(await utc(fall, "America/New_York", "later")).toBe("2024-11-03T06:30:00.000Z");
  expect(await utc("2024-04-07T01:45", "Australia/Lord_Howe", "earlier")).toBe("2024-04-06T14:45:00.000Z");
  expect(await utc("2024-04-07T01:45", "Australia/Lord_Howe", "later")).toBe("2024-04-06T15:15:00.000Z");
  expect(await utc("2024-02-29T12:34:56.789", "Asia/Kathmandu", "ask")).toBe("2024-02-29T06:49:56.789Z");
  const other = await runTool(TOOL_MAP["timezone-converter"], {values: {datetime: fall, from: "America/New_York", to: "UTC", occurrence: "later"}}, {});
  expect(other.table?.rows[1][1]).toContain("06:30:00");
  expect(other.notes?.join(" ")).toMatch(/later/i);
});

test("Unix input units are controllable and drop submillisecond digits without rounding up", async () => {
  const iso = async (s: string, unit = "auto") => (await unix(s, unit)).stats?.find(t => t.label === "ISO 8601 (UTC)")?.value;
  expect(await iso("86400000","ms")).toBe("1970-01-02T00:00:00.000Z");
  expect(await iso("86400000","s")).toBe("1972-09-27T00:00:00.000Z");
  expect(await iso("1700000000999999999")).toBe("2023-11-14T22:13:20.999Z");
  expect(await iso("1700000000.999999999","s")).toBe("2023-11-14T22:13:20.999Z");
  expect(await iso("-1","ns")).toBe("1969-12-31T23:59:59.999Z");
  expect(await iso("-1.004","s")).toBe("1969-12-31T23:59:58.996Z");
  expect(await iso("2024-02-29T12:00:00+05:30")).toBe("2024-02-29T06:30:00.000Z");
  expect((await unix("1700000000999999999")).notes?.join(" ")).toMatch(/millisecond/);
});

test("batches keep invalid rows visible and never lose the 501st input", async () => {
  const batch = await unix("2024-02-30\n2024-02-29\n2025-02-29T00:00Z\n0");
  expect(batch.table?.rows.map(r => r[2])).toEqual(["","2024-02-29T00:00:00.000Z","","1970-01-01T00:00:00.000Z"]);
  expect(batch.text).toContain("invalid");
  await expect(unix("12345\n".repeat(501))).rejects.toThrow(/500/);
  expect((await unix("12345\n".repeat(500))).table?.rows).toHaveLength(500);
});

test("holiday adjustments skip duplicates, the start, weekends and chained dates", async () => {
  const closed = "2026-12-25\n2026-12-25\n2026-12-26\n2026-12-28\n2026-12-24";
  expect((await shift(1,closed)).text).toBe("2026-12-29");
  expect((await shift(1,closed)).notes?.join(" ")).toContain("2026-12-25, 2026-12-28");
  expect((await shift(1,"2026-12-22,2026-12-23", "subtract")).text).toBe("2026-12-21");
  expect((await shift(0,closed)).text).toBe("2026-12-24");
  expect((await shift(1,"bad","add",false)).text).toBe("2026-12-25");
  await expect(shift(1,"2026-12-25x")).rejects.toThrow(/holiday/i);
});
