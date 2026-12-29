import { ToolError, type EngineModule } from "@/registry/types";

/* ============================================================
   Date & time engine. Day arithmetic runs on UTC calendar dates
   (no DST surprises); time-zone work uses the browser's Intl/tz data.
   ============================================================ */

const DAY = 86400000;
const pad = (n: number, w = 2) => String(Math.trunc(Math.abs(n))).padStart(w, "0");
const WD = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MO = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "2026-12-03" -> UTC midnight ms */
function ymd(s: unknown, label = "date"): number {
  const t = String(s ?? "").trim();
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(t);
  if (!m) {
    if (!t) throw new ToolError(`Choose a ${label}.`);
    const d = Date.parse(t);
    if (Number.isNaN(d)) throw new ToolError(`\u201c${t}\u201d isn't a date I can read. Use YYYY-MM-DD.`);
    const x = new Date(d);
    return Date.UTC(x.getFullYear(), x.getMonth(), x.getDate());
  }
  const v = Date.UTC(+m[1], +m[2] - 1, +m[3]);
  const back = new Date(v);
  if (back.getUTCMonth() !== +m[2] - 1 || back.getUTCDate() !== +m[3] || back.getUTCFullYear() !== +m[1]) throw new ToolError(`${t} isn't a real calendar date.`);
  return v;
}
const iso = (ms: number) => new Date(ms).toISOString().slice(0, 10);
const longDate = (ms: number) => {
  const d = new Date(ms);
  return `${WD[d.getUTCDay()]}, ${d.getUTCDate()} ${MO[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
};
const isLeap = (y: number) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
const dim = (y: number, m: number) => [31, isLeap(y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m];
const plural = (n: number, w: string) => `${n.toLocaleString("en-US")} ${w}${n === 1 ? "" : "s"}`;

/** Calendar difference a -> b in years, months, days (a <= b). */
function ymdDiff(a: number, b: number) {
  const A = new Date(a),
    B = new Date(b);
  // Count completed month boundaries, then measure the real day gap from
  // the anchor. Borrowing February's length can yield a negative remainder.
  const months = (B.getUTCFullYear() - A.getUTCFullYear()) * 12 + B.getUTCMonth() - A.getUTCMonth()
    - Number(B.getUTCDate() < A.getUTCDate());
  const index = A.getUTCMonth() + months;
  const year = A.getUTCFullYear() + Math.floor(index / 12);
  const month = index % 12;
  const anchor = Date.UTC(year, month, Math.min(A.getUTCDate(), dim(year, month)));
  return { y: Math.floor(months / 12), m: months % 12, d: Math.round((b - anchor) / DAY) };
}

function parseHolidays(s: unknown) {
  const set = new Set<number>();
  for (const part of String(s ?? "").split(/[\n,;]+/)) {
    const t = part.trim();
    if (!t) continue;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(t)) throw new ToolError(`Enter each holiday as YYYY-MM-DD. Check “${t}”.`);
    set.add(ymd(t, "holiday"));
  }
  return set;
}
const weekendSet = (w: unknown) => (w === "fri-sat" ? [5, 6] : w === "sun" ? [0] : w === "none" ? [] : [0, 6]);

function businessDays(a: number, b: number, weekend: number[], holidays: Set<number>, inclusive: boolean) {
  const dir = b >= a ? 1 : -1;
  let n = 0;
  const skipped: string[] = [];
  const end = inclusive ? b + dir * DAY : b;
  for (let t = a; dir > 0 ? t < end : t > end; t += dir * DAY) {
    const wd = new Date(t).getUTCDay();
    if (weekend.includes(wd)) continue;
    if (holidays.has(t)) {
      skipped.push(iso(t));
      continue;
    }
    n++;
  }
  return { n: n * dir, skipped };
}

/* ISO week */
function isoWeek(ms: number) {
  const d = new Date(ms);
  const day = (d.getUTCDay() + 6) % 7; // Mon=0
  const th = new Date(ms + (3 - day) * DAY); // Thursday of this week
  const y = th.getUTCFullYear();
  const jan4 = Date.UTC(y, 0, 4);
  const w1 = jan4 - ((new Date(jan4).getUTCDay() + 6) % 7) * DAY;
  return { week: Math.floor((th.getTime() - w1) / (7 * DAY)) + 1 + (th.getTime() < w1 ? 0 : 0), year: y };
}
const dayOfYear = (ms: number) => Math.floor((ms - Date.UTC(new Date(ms).getUTCFullYear(), 0, 1)) / DAY) + 1;

/* timestamps */
const unixUnits = { s: 3, ms: 0, us: -3, ns: -6 } as const;
type UnixUnit = keyof typeof unixUnits;

/** Drop only digits smaller than a millisecond. Converting the input to Number
 * first can change the last millisecond of 19-digit timestamps. */
function unixValue(raw: string, choice?: unknown) {
  const negative = raw.startsWith("-");
  const [whole, fraction = ""] = raw.replace(/^[+-]/, "").replace(/^0+(?=\d)/, "").split(".");
  const auto = whole.length >= 18 ? "ns" : whole.length >= 15 ? "us" : whole.length >= 12 ? "ms" : "s";
  const unit: UnixUnit = choice === "s" || choice === "ms" || choice === "us" || choice === "ns" ? choice : auto;
  const point = whole.length + unixUnits[unit];
  const digits = whole + fraction;
  const ms = point <= 0 ? 0 : Number(digits.padEnd(point, "0").slice(0, point));
  const truncated = /[1-9]/.test(digits.slice(Math.max(0, point)));
  // The millisecond containing -1 ns starts at -1 ms.
  return { unit, ms: negative ? -ms - Number(truncated) : ms, truncated };
}

/** Browsers can silently change February 30 into March 1. */
function readDate(s: string) {
  const m = /^(\d{4})-(\d{1,2})-(\d{1,2})(?!\d)/.exec(s);
  if (m && (+m[2] < 1 || +m[2] > 12 || +m[3] < 1 || +m[3] > dim(+m[1], +m[2] - 1))) return NaN;
  return Date.parse(s);
}

function relative(ms: number, now = Date.now()) {
  const diff = ms - now;
  const abs = Math.abs(diff);
  const units: [number, Intl.RelativeTimeFormatUnit][] = [
    [365.2425 * DAY, "year"],
    [30.436875 * DAY, "month"],
    [7 * DAY, "week"],
    [DAY, "day"],
    [3600000, "hour"],
    [60000, "minute"],
    [1000, "second"],
  ];
  const [size, unit] = units.find(([s]) => abs >= s) ?? [1000, "second"];
  return new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(Math.round(diff / size), unit);
}
function fmtIn(ms: number, tz: string, opts: Intl.DateTimeFormatOptions = {}) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: tz, year: "numeric", month: "short", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, weekday: "short", ...opts }).format(ms);
}
function localParts(ms: number, tz: string) {
  return Object.fromEntries(new Intl.DateTimeFormat("en-US", {
    timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit", era: "short",
  }).formatToParts(ms).map((x) => [x.type, x.value]));
}

/** Civil offsets have historically included seconds. Only round for display. */
function offsetMs(ms: number, tz: string) {
  const p = localParts(ms, tz);
  const asUTC = new Date(0);
  asUTC.setUTCFullYear(p.era === "BC" ? 1 - Number(p.year) : Number(p.year), +p.month - 1, +p.day);
  asUTC.setUTCHours(+p.hour % 24, +p.minute, +p.second);
  return asUTC.getTime() - Math.floor(ms / 1000) * 1000;
}
const tzOffset = (ms: number, tz: string) => offsetMs(ms, tz) / 60000;
function offStr(min: number) {
  const s = Math.round(Math.abs(min) * 60);
  return `UTC${min >= 0 ? "+" : "-"}${pad(s / 3600)}:${pad(s / 60 % 60)}${s % 60 ? ":" + pad(s % 60) : ""}`;
}

/** Try the offsets on both sides of a clock change and keep only exact
 * matches. Skipped times have no match and repeated times have two. */
function zonedToInstant(local: string, tz: string, occurrence?: unknown) {
  const m = /^(\d{4}-\d{2}-\d{2})[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?$/.exec(local.trim());
  if (!m || +m[2] > 23 || +m[3] > 59 || +(m[4] ?? 0) > 59)
    throw new ToolError("Enter a local date and time like 2026-12-03 14:30. Choose the time zone separately.");
  const guess = ymd(m[1]) + (+m[2] * 3600 + +m[3] * 60 + +(m[4] ?? 0)) * 1000 + Number((m[5] ?? "").padEnd(3, "0"));
  const offsets = new Set([-1.5, 0, 1.5].map(d => offsetMs(guess + d * DAY, tz)));
  const matches = [...offsets].map(offset => guess - offset)
    .filter(ms => ms + offsetMs(ms, tz) === guess).sort((a, b) => a - b);
  const label = local.replace("T", " ");
  if (matches.length === 0) throw new ToolError(`${label} does not exist in ${tz}. The clock skipped this time. Choose a time before or after the change.`);
  if (matches.length === 1) return { ms: matches[0], notes: undefined };
  const [earlier, later] = matches;
  const detail = `${label} occurs twice in ${tz}. Earlier is ${offStr(tzOffset(earlier, tz))} and later is ${offStr(tzOffset(later, tz))}.`;
  if (occurrence !== "earlier" && occurrence !== "later")
    throw new ToolError(`${detail} Select Earlier or Later under “When a time repeats”.`);
  return { ms: occurrence === "earlier" ? earlier : later, notes: [`${detail} Using the ${occurrence} occurrence.`] };
}
/* Abbreviations people use, by zone: [standard, its offset in minutes, summer]. Browsers disagree
 * (Kolkata is "IST" in one and "GMT+5:30" in the next), so these are ours. */
const ABBR: [string, number, string | null, string][] = [
  ["GMT", 0, "BST", "Europe/London"],
  ["GMT", 0, "IST", "Europe/Dublin"],
  ["GMT", 0, null, "Africa/Accra Africa/Abidjan Atlantic/Reykjavik"],
  ["WET", 0, "WEST", "Europe/Lisbon"],
  ["CET", 60, "CEST", "Europe/Paris Europe/Berlin Europe/Madrid Europe/Rome Europe/Amsterdam Europe/Brussels Europe/Vienna Europe/Zurich Europe/Stockholm Europe/Oslo Europe/Copenhagen Europe/Prague Europe/Warsaw Europe/Budapest Europe/Belgrade Europe/Zagreb Europe/Luxembourg"],
  ["EET", 120, "EEST", "Europe/Athens Europe/Helsinki Europe/Kyiv Europe/Kiev Europe/Bucharest Europe/Sofia Europe/Riga Europe/Tallinn Europe/Vilnius Africa/Cairo Asia/Beirut"],
  ["MSK", 180, null, "Europe/Moscow"],
  ["WAT", 60, null, "Africa/Lagos"],
  ["SAST", 120, null, "Africa/Johannesburg"],
  ["EAT", 180, null, "Africa/Nairobi Africa/Addis_Ababa"],
  ["IST", 120, "IDT", "Asia/Jerusalem"],
  ["GST", 240, null, "Asia/Dubai"],
  ["PKT", 300, null, "Asia/Karachi"],
  ["IST", 330, null, "Asia/Kolkata Asia/Calcutta"],
  ["NPT", 345, null, "Asia/Kathmandu"],
  ["ICT", 420, null, "Asia/Bangkok Asia/Ho_Chi_Minh"],
  ["WIB", 420, null, "Asia/Jakarta"],
  ["SGT", 480, null, "Asia/Singapore"],
  ["HKT", 480, null, "Asia/Hong_Kong"],
  ["CST", 480, null, "Asia/Shanghai Asia/Taipei"],
  ["PHT", 480, null, "Asia/Manila"],
  ["JST", 540, null, "Asia/Tokyo"],
  ["KST", 540, null, "Asia/Seoul"],
  ["AWST", 480, null, "Australia/Perth"],
  ["ACST", 570, "ACDT", "Australia/Adelaide"],
  ["ACST", 570, null, "Australia/Darwin"],
  ["AEST", 600, "AEDT", "Australia/Sydney Australia/Melbourne Australia/Hobart Australia/Canberra"],
  ["AEST", 600, null, "Australia/Brisbane"],
  ["NZST", 720, "NZDT", "Pacific/Auckland"],
  ["BRT", -180, null, "America/Sao_Paulo"],
  ["ART", -180, null, "America/Argentina/Buenos_Aires America/Buenos_Aires"],
  ["NST", -210, "NDT", "America/St_Johns"],
  ["AST", -240, "ADT", "America/Halifax"],
  ["AST", -240, null, "America/Puerto_Rico"],
  ["EST", -300, "EDT", "America/New_York America/Toronto America/Detroit US/Eastern"],
  ["COT", -300, null, "America/Bogota"],
  ["CST", -360, "CDT", "America/Chicago America/Winnipeg US/Central"],
  ["CST", -360, null, "America/Mexico_City"],
  ["MST", -420, "MDT", "America/Denver America/Edmonton US/Mountain"],
  ["MST", -420, null, "America/Phoenix"],
  ["PST", -480, "PDT", "America/Los_Angeles America/Vancouver America/Tijuana US/Pacific"],
  ["AKST", -540, "AKDT", "America/Anchorage"],
  ["HST", -600, null, "Pacific/Honolulu"],
  ["UTC", 0, null, "UTC Etc/UTC"],
];
/** "IST", "EDT"…, or the plain offset when the zone has no common abbreviation at that offset. */
function zoneAbbr(tz: string, off: number) {
  const row = ABBR.find((r) => r[3].split(" ").some((z) => z.toLowerCase() === tz.toLowerCase()));
  if (row && off === row[1]) return row[0];
  if (row?.[2] && off === row[1] + 60) return row[2];
  return offStr(off);
}

const validTz = (tz: string) => {
  try {
    new Intl.DateTimeFormat("en", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
};

/** Parse "1:30:15", "90m", "1h 20m", "45" (minutes) into seconds. */
function durSecs(t: string): number {
  const s = t.trim().toLowerCase();
  if (!s) return 0;
  if (/^\d+(:\d{1,2}){1,2}(\.\d+)?$/.test(s)) {
    const p = s.split(":").map(Number);
    return p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p[0] * 3600 + p[1] * 60;
  }
  const re = /(\d+(?:\.\d+)?)\s*(d|days?|h|hrs?|hours?|m|mins?|minutes?|s|secs?|seconds?)/g;
  let total = 0,
    hit = false,
    m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    hit = true;
    const v = +m[1],
      u = m[2][0];
    total += u === "d" ? v * 86400 : u === "h" ? v * 3600 : u === "m" ? v * 60 : v;
  }
  if (hit) return total;
  if (/^\d+(\.\d+)?$/.test(s)) return +s * 60;
  throw new ToolError(`\u201c${t}\u201d isn't a duration. Use 1:30, 1:30:15, 90m, 1h 20m or 2.5h.`);
}
const hms = (sec: number) => {
  const neg = sec < 0;
  sec = Math.abs(Math.round(sec));
  return `${neg ? "-" : ""}${Math.floor(sec / 3600)}:${pad(Math.floor((sec % 3600) / 60))}:${pad(sec % 60)}`;
};

/* Excel + Julian */
const EXCEL_EPOCH = Date.UTC(1899, 11, 30);
const toExcel = (ms: number) => (ms - EXCEL_EPOCH) / DAY;
const fromExcel = (n: number) => EXCEL_EPOCH + n * DAY;
const toJD = (ms: number) => ms / DAY + 2440587.5;
const fromJD = (jd: number) => (jd - 2440587.5) * DAY;

function allFormats(ms: number, tz: string) {
  const d = new Date(ms);
  const off = tzOffset(ms, tz);
  const p = localParts(ms, tz);
  const local = new Date(ms + Math.round(off * 60000));
  const localISO = Number.isNaN(local.getTime()) ? d.toISOString() : local.toISOString().replace(/(?:\.000)?Z$/, "") + (off === 0 ? "Z" : offStr(off).slice(3));
  // The numeric offsets in these formats cannot express historical seconds.
  const useUtc = !Number.isInteger(off) || p.era === "BC" || Number(p.year) < 1000 || Number(p.year) > 9999;
  const rfc = useUtc ? d.toUTCString().replace("GMT", "+0000") : `${fmtIn(ms, tz, { weekday: "short" }).split(",")[0]}, ${p.day} ${MO[+p.month - 1].slice(0, 3)} ${p.year} ${p.hour}:${p.minute}:${p.second} ${offStr(off).slice(3).replace(":", "")}`;
  return [
    ["ISO 8601 (UTC)", d.toISOString()],
    ["ISO 8601 (zone)", useUtc ? d.toISOString() : localISO],
    ["RFC 2822", rfc],
    ["HTTP date", d.toUTCString()],
    ["SQL DATETIME", `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}:${p.second}`],
    ["Unix seconds", String(Math.floor(ms / 1000))],
    ["Unix milliseconds", String(ms)],
    ["Excel serial (UTC)", toExcel(ms).toFixed(6).replace(/\.?0+$/, "")],
    ["Julian day", toJD(ms).toFixed(6)],
    ["Human", fmtIn(ms, tz, { month: "long", weekday: "long" })],
    ["Relative", relative(ms)],
  ] as [string, string][];
}


/* ---------- military time ---------- */
const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty"];
const say = (n: number) => (n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? "-" + ONES[n % 10] : ""));
/** How military time is said aloud: 0900 "zero nine hundred", 1305 "thirteen zero five", 2230 "twenty-two thirty". */
const spokenMilitary = (h: number, m: number) => {
  const hh = h < 10 ? `zero ${ONES[h]}` : say(h);
  const mm = m === 0 ? "hundred" : m < 10 ? `zero ${ONES[m]}` : say(m);
  return `${hh} ${mm} hours`;
};
/** Parse 2200, 930, 22:00, 10 pm, 10:30pm, 7.45 a.m. into [hours, minutes] on a 24-hour clock. */
function parseClock(raw: string): { h: number; m: number; note?: string } {
  const s = raw.trim().toLowerCase().replace(/\s+/g, " ").replace(/\b([ap])\.?\s?m\.?$/, "$1m");
  let m = s.match(/^(\d{1,2})(?:[:.](\d{2}))?\s?(am|pm|a|p)$/);
  if (m) {
    let h = Number(m[1]);
    const mi = Number(m[2] ?? 0);
    if (h < 1 || h > 12 || mi > 59) throw new ToolError(`\u201c${raw}\u201d isn't a valid 12-hour time. Hours run 1\u201312 and minutes 00\u201359.`);
    const pm = m[3].startsWith("p");
    h = (h % 12) + (pm ? 12 : 0);
    return { h, m: mi };
  }
  m = s.match(/^(\d{1,2})[:.](\d{2})(?::\d{2})?(?: ?hrs| ?hours| ?h)?$/) ?? s.match(/^(\d{1,2})(\d{2})(?: ?hrs| ?hours| ?h)?$/);
  if (m) {
    const h = Number(m[1]), mi = Number(m[2]);
    if (h === 24 && mi === 0) return { h: 0, m: 0, note: "2400 is the end of the day; it's the same moment as 0000 the next day." };
    if (h > 23 || mi > 59) throw new ToolError(`\u201c${raw}\u201d isn't a valid time. Hours run 00\u201323 and minutes 00\u201359.`);
    return { h, m: mi };
  }
  throw new ToolError(`Couldn't read \u201c${raw}\u201d. Try 2200, 22:00, 10 PM or 10:30 pm.`);
}

export const processors: EngineModule = {
  "military-time": (i) => {
    const raw = (i.text ?? "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    if (!raw.length) throw new ToolError("Type a time, like 2200 or 10:30 PM. One per line for several.");
    const rows: string[][] = [];
    const out: string[] = [];
    const notes = new Set<string>();
    for (const r of raw.slice(0, 500)) {
      const { h, m, note } = parseClock(r);
      if (note) notes.add(note);
      const mil = `${pad(h)}${pad(m)}`;
      const twelve = `${h % 12 === 0 ? 12 : h % 12}:${pad(m)} ${h < 12 ? "AM" : "PM"}`;
      rows.push([r, mil, `${pad(h)}:${pad(m)}`, twelve, spokenMilitary(h, m)]);
      out.push(`${mil} (${pad(h)}:${pad(m)}) = ${twelve}`);
    }
    const one = rows.length === 1 ? rows[0] : null;
    return {
      text: out.join("\n"),
      stats: one ? [{ label: "Military time", value: one[1] }, { label: "12-hour", value: one[3] }, { label: "Said aloud", value: one[4] }] : [{ label: "Times converted", value: String(rows.length) }],
      // one time reads best as the figures above; a list reads best as a table
      ...(one ? {} : { table: { columns: ["You typed", "Military", "24-hour", "12-hour", "Said aloud"], rows } }),
      notes: [...notes, "Military time is the 24-hour clock written without a colon: midnight is 0000, noon is 1200 and 10 PM is 2200."],
    };
  },

  timestamp(i, o) {
    const tz = String(o.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone);
    if (!validTz(tz)) throw new ToolError(`Unknown time zone \u201c${tz}\u201d.`);
    const lines = String(i.text ?? "").split("\n").map((l) => l.trim()).filter(Boolean);
    if (!lines.length) {
      const now = Date.now();
      return { text: `Now: ${Math.floor(now / 1000)} (seconds) \u00b7 ${now} (ms)`, stats: allFormats(now, tz).map(([label, value]) => ({ label, value })) };
    }
    const rows: (string | number)[][] = [];
    let single: number | null = null;
    if (lines.length > 500) throw new ToolError(`You entered ${lines.length} values. Split them into batches of up to 500 lines.`);
    let lostPrecision = false;
    for (const l of lines) {
      let ms: number, unit: string;
      if (/^[+-]?\d+(\.\d+)?$/.test(l)) {
        const parsed = unixValue(l, o.unit);
        ms = parsed.ms;
        unit = parsed.unit;
        lostPrecision ||= parsed.truncated;
      } else {
        ms = readDate(l);
        unit = "date";
        if (Number.isNaN(ms)) {
          rows.push([l, "invalid date or timestamp", "", "", ""]);
          continue;
        }
      }
      if (!Number.isFinite(ms) || Math.abs(ms) > 8.64e15) {
        rows.push([l, "out of range", "", "", ""]);
        continue;
      }
      single = ms;
      rows.push([l, unit, new Date(ms).toISOString(), fmtIn(ms, tz), unit === "date" ? String(Math.floor(ms / 1000)) : relative(ms)]);
    }
    const notes = lostPrecision ? ["The dates show the millisecond containing each timestamp. Smaller fractions are omitted."] : undefined;
    if (lines.length === 1 && single !== null) {
      const f = allFormats(single, tz);
      const label = o.unit && o.unit !== "auto" && rows[0][1] !== "date" ? "Input unit" : "Detected unit";
      return { notes, text: f.map(([k, v]) => `${k.padEnd(20)} ${v}`).join("\n"), stats: [{ label, value: String(rows[0][1]) }, ...f.slice(0, 7).map(([label, value]) => ({ label, value }))] };
    }
    return { notes, table: { columns: ["Input", "Unit", "UTC (ISO)", `Local (${tz})`, "Unix s / relative"], rows }, text: rows.map((r) => `${r[0]}\t${r[2] || r[1]}`).join("\n") };
  },
  toTimestamp(i) {
    const v = i.values ?? {};
    const tz = String(v.timezone || "UTC");
    if (!validTz(tz)) throw new ToolError(`Unknown time zone \u201c${tz}\u201d.`);
    const { ms, notes } = zonedToInstant(String(v.datetime ?? ""), tz, v.occurrence);
    return { notes, stats: [{ label: "Unix seconds", value: String(Math.floor(ms / 1000)) }, { label: "Unix milliseconds", value: String(ms) }, { label: "UTC", value: new Date(ms).toISOString() }, { label: "Offset used", value: offStr(tzOffset(ms, tz)) }] };
  },
  diff(i) {
    const v = i.values ?? {};
    let a = ymd(v.from, "start date"),
      b = ymd(v.to, "end date");
    const inc = !!v.includeEnd;
    const sign = b < a ? -1 : 1;
    if (b < a) [a, b] = [b, a];
    const end = inc ? b + DAY : b;
    const { y, m, d } = ymdDiff(a, end);
    const days = Math.round((end - a) / DAY);
    const bd = businessDays(a, b, [0, 6], new Set(), inc).n;
    return {
      stats: [
        { label: "Difference", value: `${sign < 0 ? "-" : ""}${[y && plural(y, "year"), m && plural(m, "month"), plural(d, "day")].filter(Boolean).join(", ")}` },
        { label: "Total days", value: (sign * days).toLocaleString("en-US") },
        { label: "Weeks", value: `${Math.floor(days / 7)} weeks ${days % 7} days` },
        { label: "Business days (Mon\u2013Fri)", value: (sign * bd).toLocaleString("en-US") },
        { label: "Total hours", value: (sign * days * 24).toLocaleString("en-US") },
        { label: "Total minutes", value: (sign * days * 1440).toLocaleString("en-US") },
      ],
      notes: [`From ${longDate(a)} to ${longDate(b)}${inc ? ", counting the end date" : ""}.`],
    };
  },
  add(i) {
    const v = i.values ?? {};
    const a = ymd(v.date);
    const s = v.op === "subtract" ? -1 : 1;
    const amount = (unit: string) => {
      const n = Number(v[unit] ?? 0);
      if (!Number.isSafeInteger(n)) throw new ToolError(`Use a whole number of ${unit}.`);
      return n * s;
    };
    const Y = amount("years"), M = amount("months"), W = amount("weeks"), D = amount("days");
    const rangeError = () => new ToolError("Choose dates between the years 100 and 9999.");
    // Apply the combined calendar offset once. An end-of-month adjustment must
    // also happen when the remaining offset is in weekdays.
    const d = new Date(a);
    const monthIndex = d.getUTCMonth() + M;
    const yy = d.getUTCFullYear() + Y + Math.floor(monthIndex / 12);
    const mm = ((monthIndex % 12) + 12) % 12;
    if (yy < 100 || yy > 9999) throw rangeError();
    const anchor = Date.UTC(yy, mm, Math.min(d.getUTCDate(), dim(yy, mm)));
    const offset = D + W * (v.business ? 5 : 7);
    if (![D, W, offset].every(n => Math.abs(n) <= 3652500)) throw rangeError();
    const holidays = v.business ? parseHolidays(v.holidays) : new Set<number>();
    const skipped: string[] = [];
    let res = anchor;
    if (v.business && offset) {
      const dir = Math.sign(offset);
      let left = Math.abs(offset);
      // Count the first weekday explicitly so a Saturday start works in either direction.
      do { res += dir * DAY; } while ([0, 6].includes(new Date(res).getUTCDay()));
      left--;
      res += dir * Math.floor(left / 5) * 7 * DAY;
      left %= 5;
      while (left > 0) {
        res += dir * DAY;
        if (![0, 6].includes(new Date(res).getUTCDay())) left--;
      }
      // Extending the range by one working day can include another closure.
      for (const h of [...holidays].sort((a, b) => dir * (a - b))) {
        if ((h - res) * dir > 0) break;
        if ((h - anchor) * dir <= 0 || [0, 6].includes(new Date(h).getUTCDay())) continue;
        skipped.push(iso(h));
        do { res += dir * DAY; } while ([0, 6].includes(new Date(res).getUTCDay()));
      }
    } else {
      res += offset * DAY;
    }
    if (res < Date.UTC(100, 0, 1) || res >= Date.UTC(10000, 0, 1)) throw rangeError();
    const notes = skipped.length ? [`Holidays skipped after the calendar adjustment: ${skipped.join(", ")}.`] : undefined;
    return { text: iso(res), notes, stats: [{ label: "Result", value: longDate(res) }, { label: "ISO", value: iso(res) }, { label: "Days from start", value: Math.round((res - a) / DAY).toLocaleString("en-US") }, { label: "ISO week", value: `W${isoWeek(res).week}` }] };
  },
  business(i) {
    const v = i.values ?? {};
    const a = ymd(v.from, "start date"),
      b = ymd(v.to, "end date");
    const hol = parseHolidays(v.holidays);
    const wk = weekendSet(v.weekend);
    const r = businessDays(a, b, wk, hol, v.includeEnd !== false);
    const total = Math.round(Math.abs(b - a) / DAY) + (v.includeEnd !== false ? 1 : 0);
    return {
      stats: [
        { label: "Working days", value: String(Math.abs(r.n)) },
        { label: "Calendar days", value: String(total) },
        { label: "Weekend days", value: String(total - Math.abs(r.n) - r.skipped.length) },
        { label: "Holidays on working days", value: String(r.skipped.length) },
        { label: "Working hours (8 h/day)", value: String(Math.abs(r.n) * 8) },
      ],
      notes: r.skipped.length ? [`Holidays excluded: ${r.skipped.join(", ")}`] : undefined,
    };
  },
  week(i) {
    const v = i.values ?? {};
    const t = ymd(v.date);
    const d = new Date(t);
    const w = isoWeek(t);
    const jan1 = Date.UTC(d.getUTCFullYear(), 0, 1);
    const usWeek = Math.floor((dayOfYear(t) + new Date(jan1).getUTCDay() - 1) / 7) + 1;
    const monday = t - ((d.getUTCDay() + 6) % 7) * DAY;
    return {
      stats: [
        { label: "ISO week", value: `W${pad(w.week)} of ${w.year}` },
        { label: "ISO week date", value: `${w.year}-W${pad(w.week)}-${((d.getUTCDay() + 6) % 7) + 1}` },
        { label: "US week (starts Sunday)", value: String(usWeek) },
        { label: "Day of week", value: WD[d.getUTCDay()] },
        { label: "Day of year", value: `${dayOfYear(t)} of ${isLeap(d.getUTCFullYear()) ? 366 : 365}` },
        { label: "Quarter", value: `Q${Math.floor(d.getUTCMonth() / 3) + 1}` },
        { label: "Week runs", value: `${iso(monday)} \u2192 ${iso(monday + 6 * DAY)}` },
      ],
    };
  },
  weekday(i) {
    const v = i.values ?? {};
    const t = ymd(v.date);
    const d = new Date(t);
    const local = new Date();
    const now = Date.UTC(local.getFullYear(), local.getMonth(), local.getDate());
    const n = Math.round((t - now) / DAY);
    return { text: WD[d.getUTCDay()], stats: [{ label: "Day of the week", value: WD[d.getUTCDay()] }, { label: "Date", value: longDate(t) }, { label: "From today", value: n === 0 ? "today" : n > 0 ? `in ${plural(n, "day")}` : `${plural(-n, "day")} ago` }, { label: "Leap year", value: isLeap(d.getUTCFullYear()) ? "Yes" : "No" }] };
  },
  timezone(i) {
    const v = i.values ?? {};
    const from = String(v.from || "UTC");
    const targets = String(v.to || "UTC").split(/[\n,]+/).map((s) => s.trim()).filter(Boolean);
    for (const z of [from, ...targets]) if (!validTz(z)) throw new ToolError(`Unknown time zone \u201c${z}\u201d. Use IANA names like Europe/London or Asia/Kolkata.`);
    const { ms, notes } = zonedToInstant(String(v.datetime ?? ""), from, v.occurrence);
    const rows = [from, ...targets].map((z) => {
      const off = tzOffset(ms, z);
      return [z, fmtIn(ms, z), offStr(off), zoneAbbr(z, off)];
    });
    return { notes, table: { columns: ["Time zone", "Local time", "Offset", "Abbr."], rows }, text: rows.map((r) => `${r[0]}: ${r[1]} (${r[2]})`).join("\n") };
  },
  duration(i) {
    const raw = String(i.text ?? "").trim();
    if (!raw) throw new ToolError("Enter durations, one per line or joined with + and -, e.g. 1:30 + 45m - 0:10.");
    let total = 0;
    const tokens = raw.replace(/\n/g, " + ").split(/\s*([+-])\s*/);
    let sign = 1;
    const items: string[] = [];
    for (const t of tokens) {
      if (t === "+") sign = 1;
      else if (t === "-") sign = -1;
      else if (t.trim()) {
        const s = durSecs(t);
        total += sign * s;
        items.push(`${sign < 0 ? "-" : "+"} ${hms(s)}`);
        sign = 1;
      }
    }
    return {
      text: hms(total),
      stats: [
        { label: "Total (h:mm:ss)", value: hms(total) },
        { label: "Decimal hours", value: (total / 3600).toFixed(4).replace(/\.?0+$/, "") },
        { label: "Minutes", value: (total / 60).toFixed(2).replace(/\.?0+$/, "") },
        { label: "Seconds", value: String(Math.round(total)) },
        { label: "Days, hours, minutes", value: `${Math.floor(Math.abs(total) / 86400)}d ${Math.floor((Math.abs(total) % 86400) / 3600)}h ${Math.floor((Math.abs(total) % 3600) / 60)}m` },
      ],
    };
  },
  leap(i) {
    const v = i.values ?? {};
    const y = Math.trunc(Number(v.year));
    if (!Number.isFinite(y) || String(v.year ?? "").trim() === "") throw new ToolError("Enter a year.");
    const next: number[] = [];
    for (let k = y + 1; next.length < 5; k++) if (isLeap(k)) next.push(k);
    const prev = [...Array(400)].map((_, k) => y - 1 - k).find(isLeap);
    return {
      text: isLeap(y) ? `${y} is a leap year` : `${y} is not a leap year`,
      stats: [{ label: "Leap year?", value: isLeap(y) ? "Yes (366 days)" : "No (365 days)" }, { label: "Why", value: y % 400 === 0 ? "Divisible by 400" : y % 100 === 0 ? "Divisible by 100 but not 400" : y % 4 === 0 ? "Divisible by 4, not by 100" : "Not divisible by 4" }, { label: "Previous leap year", value: String(prev) }, { label: "Next leap years", value: next.join(", ") }],
    };
  },
  format(i, o) {
    const tz = String(o.timezone || "UTC");
    if (!validTz(tz)) throw new ToolError(`Unknown time zone \u201c${tz}\u201d.`);
    const t = String(i.text ?? "").trim();
    if (!t) throw new ToolError("Enter a date or timestamp.");
    const ms = /^-?\d{9,}(\.\d+)?$/.test(t) ? unixValue(t).ms : readDate(t);
    if (Number.isNaN(ms)) throw new ToolError(`\u201c${t}\u201d isn't a date I can read. Try ISO 8601 (2026-12-03T14:30:00Z), RFC 2822 or a Unix timestamp.`);
    if (Math.abs(ms) > 8.64e15) throw new ToolError("Timestamp out of range.");
    const f = allFormats(ms, tz);
    return { text: f.map(([k, v]) => `${k.padEnd(20)} ${v}`).join("\n"), table: { columns: ["Format", "Value"], rows: f } };
  },
  until(i) {
    const v = i.values ?? {};
    const t = ymd(v.date);
    const local = new Date();
    const now = Date.UTC(local.getFullYear(), local.getMonth(), local.getDate());
    const n = Math.round((t - now) / DAY);
    const [a, b] = n >= 0 ? [now, t] : [t, now];
    const c = ymdDiff(a, b);
    const bd = businessDays(a, b, [0, 6], new Set(), false).n;
    return {
      text: n === 0 ? "Today" : n > 0 ? `${plural(n, "day")} until ${iso(t)}` : `${plural(-n, "day")} since ${iso(t)}`,
      stats: [
        { label: n >= 0 ? "Days until" : "Days since", value: Math.abs(n).toLocaleString("en-US") },
        { label: "As calendar time", value: [c.y && plural(c.y, "year"), c.m && plural(c.m, "month"), plural(c.d, "day")].filter(Boolean).join(", ") },
        { label: "Weeks", value: `${Math.floor(Math.abs(n) / 7)} weeks ${Math.abs(n) % 7} days` },
        { label: "Business days", value: String(Math.abs(bd)) },
        { label: "Target", value: longDate(t) },
      ],
    };
  },
  excel(i) {
    const t = String(i.text ?? "").trim();
    if (!t) throw new ToolError("Enter an Excel serial number (e.g. 46359) or a date (2026-12-03).");
    if (/^-?\d+(\.\d+)?$/.test(t)) {
      const ms = fromExcel(+t);
      if (+t < 1) throw new ToolError("Excel serial numbers start at 1 (1900-01-01).");
      return { text: new Date(ms).toISOString().replace(".000Z", "Z").replace("T00:00:00Z", ""), stats: [{ label: "Date", value: longDate(Math.floor(ms / DAY) * DAY) }, { label: "ISO", value: new Date(ms).toISOString() }] };
    }
    const ms = ymd(t);
    return { text: String(toExcel(ms)), stats: [{ label: "Excel serial", value: String(toExcel(ms)) }, { label: "Date", value: longDate(ms) }], notes: ["Uses Excel's 1900 date system (Windows default). Mac files using the 1904 system are 1,462 lower."] };
  },
  julian(i) {
    const t = String(i.text ?? "").trim();
    if (!t) throw new ToolError("Enter a Julian day number (e.g. 2461378.5) or a date/time.");
    if (/^\d{6,8}(\.\d+)?$/.test(t)) {
      const ms = fromJD(+t);
      return { text: new Date(ms).toISOString(), stats: [{ label: "UTC", value: new Date(ms).toISOString() }, { label: "Modified JD", value: (+t - 2400000.5).toFixed(5) }] };
    }
    const ms = Date.parse(/T|:/.test(t) ? t : `${t}T00:00:00Z`);
    if (Number.isNaN(ms)) throw new ToolError(`\u201c${t}\u201d isn't a date I can read.`);
    const jd = toJD(ms);
    return { text: jd.toFixed(6), stats: [{ label: "Julian day", value: jd.toFixed(6) }, { label: "Modified JD", value: (jd - 2400000.5).toFixed(6) }, { label: "Day of year (ordinal date)", value: `${new Date(ms).getUTCFullYear()}-${pad(dayOfYear(Math.floor(ms / DAY) * DAY), 3)}` }] };
  },
};
