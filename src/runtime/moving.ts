/**
 * Date defaults that move with the calendar. The site is prerendered, so a default worked out while
 * building ("today") would stay on the deploy date. Fields that need a live date name a rule here;
 * the page swaps it in when it opens, and the npm package leaves such defaults out.
 *   today               the visitor's own date
 *   todayT09:00         the same, with a time
 *   next:12-25          that day this year, or next year once it has passed (today counts)
 *   newyear             1 January of next year
 *   year                the current year, as a number
 */
export type MovingDefault = "today" | `todayT${string}` | `next:${string}` | "newyear" | "year";

const pad = (n: number) => String(n).padStart(2, "0");

export function movingDefault(rule: MovingDefault, now = new Date()): string | number {
  const y = now.getFullYear();
  const today = `${y}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  if (rule === "year") return y;
  if (rule === "newyear") return `${y + 1}-01-01`;
  if (rule.startsWith("next:")) {
    const day = rule.slice(5);
    return `${y}-${day}` >= today ? `${y}-${day}` : `${y + 1}-${day}`;
  }
  return today + rule.slice(5);
}
