/** SVG of the UNFCK dot-matrix "U" from src/config/logo-grid.json (same source as <LogoMark>). */
import fs from "node:fs";
import path from "node:path";

const grid = JSON.parse(fs.readFileSync(path.resolve("src/config/logo-grid.json"), "utf8"));

/**
 * @param {object} o
 * @param {"small"|"medium"|"full"} [o.level]
 * @param {number} [o.size] pixel size of the square
 * @param {string} [o.bg] background fill (omit for transparent)
 * @param {number} [o.pad] padding around the U, in dot pitches
 * @param {number} [o.radius] corner radius of the background, as a fraction of the size
 */
export function logoSvg({ level = "full", size = 512, bg, pad = 1, radius = 0.22 } = {}) {
  const g = grid[level];
  const P = 10;
  const w = (g.cols - 1) * P,
    h = (g.rows - 1) * P;
  const side = Math.max(w, h) + 2 * pad * P;
  const ox = (side - w) / 2,
    oy = (side - h) / 2;
  const r = level === "small" ? 4.1 : level === "medium" ? 3.9 : 3.5;
  const dots = g.cells.map(([i, j]) => `<circle cx="${ox + i * P}" cy="${oy + j * P}" r="${r}" fill="${g.rowColors[j]}"/>`).join("");
  const back = bg ? `<rect width="${side}" height="${side}" rx="${side * radius}" fill="${bg}"/>` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${side} ${side}" width="${size}" height="${size}">${back}${dots}</svg>`;
}
