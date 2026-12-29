/** Search only the visible result set supplied by the processor. Keep
 * original cell values and input ordering, including blanks and zeros. */
export function previewRows(rows: (string | number)[][], query: string, page: number, pageSize = 250) {
  const needle = query.trim().toLowerCase();
  const matches = needle ? rows.filter(row => row.some(cell => String(cell).toLowerCase().includes(needle))) : rows;
  const pages = Math.max(1, Math.ceil(matches.length / pageSize));
  const current = Math.min(Math.max(page, 0), pages - 1);
  const start = current * pageSize;
  return {
    pages, current, count: matches.length,
    start: matches.length ? start + 1 : 0,
    end: Math.min(start + pageSize, matches.length),
    visible: matches.slice(start, start + pageSize),
  };
}
