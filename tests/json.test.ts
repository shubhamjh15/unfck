import { describe, expect, it } from "vitest";
import { duplicateKeys, formatJson, isExact, inferValue, markInexact, stringifyKeep } from "../src/runtime/json";

describe("lossless JSON", () => {
  it("matches JSON.stringify on ordinary input", () => {
    for (const v of [{}, [], [[]], [{}], { a: [] }, 1, "x", null, true, { a: 1, b: [1, { c: [null, false, "q\"\\{}[]:,"] }], d: { e: {} } }, ["\u00fc", "\u2028", "a:b,c"]]) {
      const s = JSON.stringify(v);
      for (const i of [0, 2, 4]) expect(formatJson(s, { indent: i })).toBe(JSON.stringify(v, null, i));
      expect(formatJson(JSON.stringify(v, null, 3), { indent: "\t" })).toBe(JSON.stringify(v, null, "\t"));
    }
  });
  it("never changes a number, a repeated key or an escape", () => {
    const s = '{"id":12345678901234567890,"p":1.10,"e":1E400,"z":-0,"a":1,"a":2,"u":"\\u00fc\\/"}';
    expect(formatJson(s, { indent: 0 })).toBe(s);
    expect(formatJson(formatJson(s), { indent: 0 })).toBe(s);
  });
  it("sorts by the real key, keeping repeats in order", () => {
    expect(formatJson('{"b":1,"10":1,"9":1,"\\u0061":1,"b":2}', { indent: 0, sort: true })).toBe('{"10":1,"9":1,"\\u0061":1,"b":1,"b":2}');
  });
  it("handles very deep nesting", () => {
    const s = "[".repeat(5000) + "]".repeat(5000);
    expect(formatJson(s, { indent: 0 })).toBe(s);
  });
  it("finds repeated keys per object only", () => {
    expect(duplicateKeys('{"a":{"x":1},"b":{"x":1}}')).toEqual([]);
    expect(duplicateKeys('[{"a":1,"\\u0061":2}]')).toEqual(["a"]);
  });
  it("knows which numbers a double holds", () => {
    for (const n of ["1", "1.10", "-0", "0.1", "1e3", "100000000000000000000", "9007199254740992", "1.5E-7", "0.000"]) expect([n, isExact(n)]).toEqual([n, true]);
    for (const n of ["9007199254740993", "12345678901234567890", "1e400", "0.12345678901234567891", "1e-400"]) expect([n, isExact(n)]).toEqual([n, false]);
  });
  it("types table cells without breaking codes", () => {
    expect(["1", "-2.5", "1e3", "TRUE", "null", ""].map(inferValue)).toEqual([1, -2.5, 1000, true, null, ""]);
    for (const v of ["00501", "+49123", "1234567890123456", "1e999", " x "]) expect(inferValue(v)).toBe(v);
  });
  it("carries long numbers through a rebuild", () => {
    const s = '{"id":12345678901234567890,"s":"12345678901234567890","n":[1,2.5]}';
    expect(stringifyKeep(JSON.parse(markInexact(s)))).toBe(s);
  });
});
