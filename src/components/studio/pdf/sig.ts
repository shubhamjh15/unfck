/**
 * Signature helpers shared by the signature pad (PDF Editor, Signature Maker) and the unfck-tools
 * package: the script styles, typed rendering and the crop-to-ink step.
 */
export interface Sig {
  url: string;
  w: number;
  h: number;
}

export const INKS = ["#111111", "#1a3fb8", "#0b6e4f", "#b3261e"];
export const SCRIPTS = [
  { id: "a", css: '"Segoe Script", "Brush Script MT", "Snell Roundhand", cursive', label: "Script" },
  { id: "b", css: '"Lucida Handwriting", "Apple Chancery", "URW Chancery L", cursive', label: "Chancery" },
  { id: "c", css: '"Ink Free", "Bradley Hand", "Comic Sans MS", cursive', label: "Hand" },
  { id: "d", css: 'Georgia, "Times New Roman", serif', label: "Formal", italic: true },
];

/** Crop to the inked area and return a transparent PNG. */
export function trim(c: HTMLCanvasElement): Sig | null {
  const x = c.getContext("2d", { willReadFrequently: true })!;
  const d = x.getImageData(0, 0, c.width, c.height).data;
  let x0 = c.width,
    y0 = c.height,
    x1 = -1,
    y1 = -1;
  for (let y = 0; y < c.height; y++)
    for (let xx = 0; xx < c.width; xx++)
      if (d[(y * c.width + xx) * 4 + 3] > 10) {
        if (xx < x0) x0 = xx;
        if (xx > x1) x1 = xx;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
  if (x1 < 0) return null;
  const pad = 6;
  x0 = Math.max(0, x0 - pad);
  y0 = Math.max(0, y0 - pad);
  x1 = Math.min(c.width - 1, x1 + pad);
  y1 = Math.min(c.height - 1, y1 + pad);
  const o = document.createElement("canvas");
  o.width = x1 - x0 + 1;
  o.height = y1 - y0 + 1;
  o.getContext("2d")!.drawImage(c, x0, y0, o.width, o.height, 0, 0, o.width, o.height);
  return { url: o.toDataURL("image/png"), w: o.width, h: o.height };
}

/** A typed signature on a transparent canvas, exactly as the pad's "Type" tab draws it. */
export function typedCanvas(name: string, scriptId: string, ink: string): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 1400;
  c.height = 360;
  const x = c.getContext("2d")!;
  const sc = SCRIPTS.find((s) => s.id === scriptId) ?? SCRIPTS[0];
  x.font = `${sc.italic ? "italic " : ""}400 150px ${sc.css}`;
  x.fillStyle = ink;
  x.textBaseline = "middle";
  x.fillText(name || " ", 30, 190, 1340);
  return c;
}
