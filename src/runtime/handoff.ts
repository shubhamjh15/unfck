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
