import { describe, expect, it } from "vitest";
import { TOOLS } from "@/registry";
import { freshDefaults } from "@/runtime/run";
import { movingDefault } from "@/runtime/moving";

const at = (y: number, m: number, d: number, h = 12) => new Date(y, m - 1, d, h);

describe("moving date defaults", () => {
  it("uses the visitor's own calendar day, even just after midnight", () => {
    expect(movingDefault("today", at(2027, 1, 5, 0))).toBe("2027-01-05");
    expect(movingDefault("today", at(2027, 1, 5, 23))).toBe("2027-01-05");
    expect(movingDefault("todayT09:00", at(2027, 1, 5))).toBe("2027-01-05T09:00");
  });
  it("rolls a yearly date over once it has passed", () => {
    expect(movingDefault("next:12-25", at(2026, 12, 24))).toBe("2026-12-25");
    expect(movingDefault("next:12-25", at(2026, 12, 25))).toBe("2026-12-25");
    expect(movingDefault("next:12-25", at(2026, 12, 26))).toBe("2027-12-25");
    expect(movingDefault("newyear", at(2027, 1, 1))).toBe("2028-01-01");
    expect(movingDefault("year", at(2027, 6, 1))).toBe(2027);
  });
  it("no field ships a build-time date without a rule", () => {
    const y = new Date().getFullYear();
    const bad = TOOLS.flatMap((t) => [...(t.fields ?? []), ...(t.options ?? [])].filter((s) => !s.now && (s.type === "date" || s.type === "datetime" || s.id === "year") && new RegExp(`^(${y}|${y + 1})`).test(String(s.default ?? ""))).map((s) => `${t.id}.${s.id}`));
    expect(bad).toEqual([]);
  });
  it("resolves the rules of a real tool", () => {
    const t = TOOLS.find((x) => x.id === "days-until-calculator")!;
    expect(freshDefaults(t, at(2026, 12, 28)).date).toBe("2027-12-25");
  });
});
