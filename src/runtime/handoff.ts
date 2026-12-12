/**
 * In-memory file hand-off between pages (client-side navigation only).
 * Drop a file on the dashboard, pick a tool, and it arrives pre-loaded.
 * Never persisted anywhere; cleared as soon as a tool takes it.
 */
let pending: File[] | null = null;
export const setHandoff = (files: File[]) => {
  pending = files;
};
export const takeHandoff = (): File[] | null => {
  const f = pending;
  pending = null;
  return f;
};
export const peekHandoff = () => pending;

/** The last tool's output files on this page, so "Continue with" can carry them to the next tool. */
let last: File[] | null = null;
export const setLastOutput = (files: File[] | null) => {
  last = files;
  if (typeof window !== "undefined") window.dispatchEvent(new Event("unfck:output"));
};
export const lastOutput = () => last;

/** Does a file satisfy an <input accept> string? */
export function accepts(accept: string | undefined, f: File) {
  if (!accept || accept === "*/*") return true;
  const name = f.name.toLowerCase();
  return accept.split(",").some((raw) => {
    const a = raw.trim().toLowerCase();
    if (!a) return false;
    if (a.startsWith(".")) return name.endsWith(a);
    if (a.endsWith("/*")) return f.type.startsWith(a.slice(0, -1));
    return f.type === a;
  });
}
