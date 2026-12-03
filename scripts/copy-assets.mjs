// Copies runtime assets that must be served as static files (workers, wasm, canvas fonts) into public/.
import fs from "node:fs";
import path from "node:path";
const copies = [
  ["node_modules/pdfjs-dist/build/pdf.worker.min.mjs", "public/vendor/pdf.worker.min.mjs"],
  // fonts drawn onto <canvas> by studios (loaded on demand with the FontFace API)
  ["node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2", "public/fonts/anton-400.woff2"],
  ["node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2", "public/fonts/plex-mono-400.woff2"],
  ["node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2", "public/fonts/plex-mono-500.woff2"],
  ["node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2", "public/fonts/instrument-serif-400.woff2"],
];
for (const [from, to] of copies) {
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(from, to);
  console.log("copied", to, (fs.statSync(to).size / 1024).toFixed(0) + " KB");
}
