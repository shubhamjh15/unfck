/**
 * Fonts that studios draw onto <canvas>. Loaded once, on demand, from /fonts
 * (self-hosted, OFL-licensed). `canvasFont(id)` resolves when the face is usable.
 */
export const CANVAS_FONTS = {
  anton: { family: "UNFCK Anton", src: "/fonts/anton-400.woff2", weight: "400" },
  mono: { family: "UNFCK Plex Mono", src: "/fonts/plex-mono-400.woff2", weight: "400" },
  mono5: { family: "UNFCK Plex Mono", src: "/fonts/plex-mono-500.woff2", weight: "500" },
  serif: { family: "UNFCK Instrument Serif", src: "/fonts/instrument-serif-400.woff2", weight: "400" },
} as const;
export type CanvasFontId = keyof typeof CANVAS_FONTS;

const loaded = new Map<string, Promise<string>>();
export function canvasFont(id: CanvasFontId): Promise<string> {
  const f = CANVAS_FONTS[id];
  const key = `${f.family}:${f.weight}`;
  if (!loaded.has(key)) {
    loaded.set(
      key,
      (async () => {
        try {
          const face = new FontFace(f.family, `url(${f.src}) format("woff2")`, { weight: f.weight });
          await face.load();
          document.fonts.add(face);
        } catch {
          /* fall back to the system stack below */
        }
        return f.family;
      })(),
    );
  }
  return loaded.get(key)!;
}

/** The text font used by the UI (Satoshi), for canvas text that should match the site. */
export function uiFont() {
  return typeof document !== "undefined" ? getComputedStyle(document.documentElement).getPropertyValue("--font-schibsted").trim() || "system-ui" : "system-ui";
}
