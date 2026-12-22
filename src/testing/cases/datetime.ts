import { eq, err, fn, has, type Case, type Suite } from "../types";

const stat = (vals: Record<string, unknown>, label: string, re: RegExp | string, name = `${label} = ${re}`): Case =>
  fn(name, { values: vals }, (o) => {
    const s = o.stats?.find((x) => x.label === label);
    const ok = s && (typeof re === "string" ? s.value === re : re.test(s.value));
    return ok ? undefined : `${label}: ${s?.value ?? "missing"}`;
  });
const tstat = (text: string, opts: Record<string, unknown>, label: string, re: RegExp | string): Case =>
  fn(`${label}`, { text }, (o) => {
    const s = o.stats?.find((x) => x.label === label);
    const ok = s && (typeof re === "string" ? s.value === re : re.test(s.value));
    return ok ? undefined : `${label}: ${s?.value ?? "missing"}`;
  }, opts);

export const suite: Suite = {
  "unix-timestamp-converter": [
    tstat("1700000000", { timezone: "UTC" }, "ISO 8601 (UTC)", "2023-11-14T22:13:20.000Z"),
    tstat("1700000000000", { timezone: "UTC" }, "Detected unit", "ms"),
    tstat("1700000000000000", { timezone: "UTC" }, "Detected unit", "us"),
    tstat("2023-11-14T22:13:20Z", { timezone: "UTC" }, "Unix seconds", "1700000000"),
    fn("batch -> table", { text: "0\n1700000000\nnot a date" }, (o) => (o.table?.rows.length === 3 && String(o.table.rows[0][2]) === "1970-01-01T00:00:00.000Z" ? undefined : JSON.stringify(o.table?.rows[0])), { timezone: "UTC" }),
    tstat("1700000000", { timezone: "Asia/Kolkata" }, "ISO 8601 (zone)", "2023-11-15T03:43:20+05:30"),
    err({ text: "1" }, { timezone: "Not/AZone" }, "bad zone"),
  ],
  "date-to-timestamp": [
    stat({ datetime: "2023-11-14T22:13:20", timezone: "UTC" }, "Unix seconds", "1700000000"),
    stat({ datetime: "2024-07-01T12:00", timezone: "America/New_York" }, "Offset used", "UTC-04:00", "DST offset in New York summer"),
    stat({ datetime: "2024-01-01T12:00", timezone: "America/New_York" }, "Offset used", "UTC-05:00", "standard offset in winter"),
  ],
  "date-difference-calculator": [
    stat({ from: "2024-01-31", to: "2024-02-29" }, "Difference", "29 days"),
    stat({ from: "2020-02-29", to: "2024-03-01" }, "Difference", "4 years, 1 day"),
    stat({ from: "2024-01-01", to: "2024-12-31", includeEnd: true }, "Total days", "366"),
    stat({ from: "2024-06-03", to: "2024-06-10" }, "Business days (Mon\u2013Fri)", "5"),
    stat({ from: "2024-06-10", to: "2024-06-03" }, "Total days", "-7", "reversed"),
    err({ values: { from: "2024-02-30", to: "2024-03-01" } }),
  ],
  "date-calculator": [
    fn("Jan 31 + 1 month = Feb 29 (leap)", { values: { date: "2024-01-31", op: "add", months: 1 } }, (o) => (o.text === "2024-02-29" ? undefined : o.text)),
    fn("+30 days", { values: { date: "2026-12-03", op: "add", days: 30 } }, (o) => (o.text === "2027-01-02" ? undefined : o.text)),
    fn("-1 year", { values: { date: "2024-02-29", op: "subtract", years: 1 } }, (o) => (o.text === "2023-02-28" ? undefined : o.text)),
    fn("5 business days from Friday = next Friday", { values: { date: "2024-06-07", op: "add", days: 5, business: true } }, (o) => (o.text === "2024-06-14" ? undefined : o.text)),
  ],
  "business-days-calculator": [
    stat({ from: "2024-12-23", to: "2024-12-27", weekend: "sat-sun", holidays: "2024-12-25\n2024-12-26", includeEnd: true }, "Working days", "3"),
    stat({ from: "2024-06-02", to: "2024-06-08", weekend: "fri-sat", holidays: "", includeEnd: true }, "Working days", "5", "Friday-Saturday weekend"),
    err({ values: { from: "2024-01-01", to: "2024-01-05", holidays: "nope" } }, undefined, "bad holiday"),
  ],
  "week-number-calculator": [
    stat({ date: "2021-01-03" }, "ISO week", "W53 of 2020", "Jan 3 2021 is in 2020-W53"),
    stat({ date: "2024-12-30" }, "ISO week", "W01 of 2025", "Dec 30 2024 is 2025-W01"),
    stat({ date: "2024-03-01" }, "Day of year", "61 of 366"),
  ],
  "day-of-the-week-calculator": [fn("1969-07-20 was a Sunday", { values: { date: "1969-07-20" } }, (o) => (o.text === "Sunday" ? undefined : o.text))],
  "timezone-converter": [
    fn("NY 09:00 -> London 14:00 (winter)", { values: { datetime: "2024-01-15T09:00", from: "America/New_York", to: "Europe/London, Asia/Kolkata" } }, (o) => {
      const r = o.table?.rows ?? [];
      return /14:00:00/.test(String(r[1]?.[1])) && /19:30:00/.test(String(r[2]?.[1])) ? undefined : JSON.stringify(r);
    }),
    err({ values: { datetime: "2024-01-15T09:00", from: "Mars/Base", to: "UTC" } }),
    fn("abbreviations follow summer time", { values: { datetime: "2024-07-15T09:00", from: "America/New_York", to: "Europe/London, Europe/Paris, Asia/Kolkata, Australia/Sydney, America/Phoenix, Asia/Tashkent" } }, (o) => {
      const got = (o.table?.rows ?? []).map((r) => r[3]).join(" ");
      return got === "EDT BST CEST IST AEST MST UTC+05:00" ? undefined : got;
    }),
  ],
  "military-time-converter": [
    eq("2200", "2200 (22:00) = 10:00 PM"),
    eq("7:30 am", "0730 (07:30) = 7:30 AM", undefined, "12-hour in"),
    eq("12 am\n12 pm", "0000 (00:00) = 12:00 AM\n1200 (12:00) = 12:00 PM", undefined, "midnight and noon"),
    tstat("0905", {}, "Said aloud", "zero nine zero five hours"),
    tstat("2400", {}, "Military time", "0000"),
    err("banana"),
    err("2575"),
  ],
  "time-duration-calculator": [eq("1:30\n45m\n- 0:15", "2:00:00"), eq("2h 15m + 30s", "2:15:30", undefined, "units"), eq("90", "1:30:00", undefined, "bare minutes"), err("banana")],
  "leap-year-checker": [stat({ year: 2000 }, "Leap year?", /^Yes/), stat({ year: 1900 }, "Leap year?", /^No/), stat({ year: 2024 }, "Next leap years", "2028, 2032, 2036, 2040, 2044")],
  "date-format-converter": [
    has("2023-11-14T22:13:20Z", "Tue, 14 Nov 2023 22:13:20 GMT", { timezone: "UTC" }),
    has("1700000000", "2023-11-14 22:13:20", { timezone: "UTC" }, "unix input -> SQL"),
    err("yesterday-ish"),
  ],
  "days-until-calculator": [fn("today is 0", { values: { date: new Date(Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate())).toISOString().slice(0, 10) } }, (o) => (o.text === "Today" ? undefined : o.text))],
  "excel-date-converter": [eq("45658", "2025-01-01"), eq("2025-01-01", "45658", undefined, "date -> serial"), err("0")],
  "julian-date-converter": [eq("2000-01-01T12:00:00Z", "2451545.000000"), has("2451545", "2000-01-01T12:00:00", undefined, "jd -> date")],
};
