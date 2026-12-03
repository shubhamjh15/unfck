// Copies runtime assets that must be served as static files (workers, wasm) into public/vendor.
import fs from "node:fs";
const copies = [["node_modules/pdfjs-dist/build/pdf.worker.min.mjs", "public/vendor/pdf.worker.min.mjs"]];
fs.mkdirSync("public/vendor", { recursive: true });
for (const [from, to] of copies) {
  fs.copyFileSync(from, to);
  console.log("copied", to, (fs.statSync(to).size / 1024).toFixed(0) + " KB");
}
