import type { ToolInput, ToolOutput } from "@/registry/types";

/**
 * A test case for one tool. `check` returns nothing (or undefined) on success,
 * or a string describing the failure. `error: true` means the processor MUST
 * throw a ToolError for this input.
 */
export interface Case {
  name: string;
  input: ToolInput | (() => ToolInput | Promise<ToolInput>);
  opts?: Record<string, unknown>;
  params?: Record<string, unknown>;
  check?: (out: ToolOutput) => string | void | Promise<string | void>;
  error?: boolean;
}

export type Suite = Record<string, Case[]>;

/* ---------- helpers ---------- */
export const eq = (text: string, expected: string, opts?: Record<string, unknown>, name = "normal input"): Case => ({
  name,
  input: { text },
  opts,
  check: (o) => (o.text === expected ? undefined : `expected ${JSON.stringify(expected)} got ${JSON.stringify(o.text)}`),
});

export const eq2 = (text: string, text2: string, expected: string, opts?: Record<string, unknown>, name = "normal input"): Case => ({
  name,
  input: { text, text2 },
  opts,
  check: (o) => (o.text === expected ? undefined : `expected ${JSON.stringify(expected)} got ${JSON.stringify(o.text)}`),
});

export const has = (text: string, needle: string | RegExp, opts?: Record<string, unknown>, name = "normal input"): Case => ({
  name,
  input: { text },
  opts,
  check: (o) => {
    const t = o.text ?? "";
    const ok = typeof needle === "string" ? t.includes(needle) : needle.test(t);
    return ok ? undefined : `output ${JSON.stringify(t.slice(0, 300))} does not contain ${String(needle)}`;
  },
});

export const stat = (input: ToolInput | string, label: string, value: string, opts?: Record<string, unknown>, name = `stat ${label}`): Case => ({
  name,
  input: typeof input === "string" ? { text: input } : input,
  opts,
  check: (o) => {
    const s = o.stats?.find((x) => x.label === label);
    if (!s) return `no stat named ${label}; got ${o.stats?.map((x) => x.label).join(", ")}`;
    return s.value === value ? undefined : `stat ${label}: expected ${value} got ${s.value}`;
  },
});

export const statStarts = (input: ToolInput | string, label: string, prefix: string, opts?: Record<string, unknown>): Case => ({
  name: `stat ${label} starts ${prefix}`,
  input: typeof input === "string" ? { text: input } : input,
  opts,
  check: (o) => {
    const s = o.stats?.find((x) => x.label === label);
    if (!s) return `no stat named ${label}; got ${o.stats?.map((x) => x.label).join(", ")}`;
    return s.value.startsWith(prefix) ? undefined : `stat ${label}: expected to start ${prefix} got ${s.value}`;
  },
});

export const err = (input: ToolInput | string, opts?: Record<string, unknown>, name = "invalid input is rejected"): Case => ({
  name,
  input: typeof input === "string" ? { text: input } : input,
  opts,
  error: true,
});

export const values = (values: Record<string, unknown>, label: string, expected: string, name?: string): Case => stat({ values }, label, expected, undefined, name ?? `${label} = ${expected}`);

export const fn = (name: string, input: Case["input"], check: Case["check"], opts?: Record<string, unknown>): Case => ({ name, input, check, opts });

export function approx(actual: string | undefined, expected: number, tol = 1e-6): string | void {
  const n = Number(String(actual ?? "").replace(/[^0-9eE.+-]/g, ""));
  if (!Number.isFinite(n)) return `not a number: ${actual}`;
  if (Math.abs(n - expected) > Math.max(tol, Math.abs(expected) * tol)) return `expected \u2248${expected} got ${actual}`;
}
