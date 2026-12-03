import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { unzipSync } from "fflate";

/** n pages, each a distinct width so order can be verified: width = base + i. */
export async function makePdf(label, n, base) {
  const d = await PDFDocument.create();
  const f = await d.embedFont(StandardFonts.HelveticaBold);
  for (let i = 0; i < n; i++) {
    const p = d.addPage([base + i, 800]);
    p.drawText(`${label}${i + 1}`, { x: 60, y: 600, size: 120, font: f, color: rgb(0.1, 0.1, 0.1) });
  }
  return Buffer.from(await d.save());
}

async function openFiles(page, files, button = /^Open a file/) {
  const [chooser] = await Promise.all([page.waitForEvent("filechooser"), page.getByRole("button", { name: button }).first().click()]);
  await chooser.setFiles(files);
}

export default {
  async "pdf-organizer"(k) {
    const { page, check } = k;
    const a = await makePdf("A", 3, 500);
    const b = await makePdf("B", 2, 600);
    await openFiles(page, [
      { name: "a.pdf", mimeType: "application/pdf", buffer: a },
      { name: "b.pdf", mimeType: "application/pdf", buffer: b },
    ]);
    await page.waitForSelector(".pg-card");
    await page.waitForFunction(() => document.querySelectorAll(".pg-thumb img").length >= 5, null, { timeout: 30000 });
    check("5 pages from 2 files with rendered thumbnails", (await page.locator(".pg-card").count()) === 5);
    await k.shot("01-open");
    const cards = page.locator(".pg-card");
    // select page 5 (B2) and move it to the start via drag
    const src = await cards.nth(4).boundingBox();
    const dst = await cards.nth(0).boundingBox();
    await page.mouse.move(src.x + src.width / 2, src.y + src.height / 2);
    await page.mouse.down();
    for (let i = 1; i <= 12; i++) await page.mouse.move(src.x + src.width / 2 + ((dst.x + 4 - (src.x + src.width / 2)) * i) / 12, src.y + src.height / 2 + ((dst.y + dst.height / 2 - (src.y + src.height / 2)) * i) / 12);
    await page.mouse.up();
    await page.waitForTimeout(200);
    const first = await cards.nth(0).getAttribute("aria-label");
    check("drag moves B2 to the front", /b\.pdf, page 2/.test(first ?? ""), first);
    // rotate page 2 right via keyboard
    await cards.nth(1).click();
    await page.keyboard.press("r");
    // multi-select pages 3-4 and delete
    await cards.nth(2).click();
    await cards.nth(3).click({ modifiers: ["Shift"] });
    await page.keyboard.press("Delete");
    check("shift-range delete leaves 3 pages", (await cards.count()) === 3);
    await page.keyboard.press("Control+z");
    check("undo restores them", (await cards.count()) === 5);
    await page.keyboard.press("Control+Shift+z");
    check("redo deletes again", (await cards.count()) === 3);
    // insert blank after page 1
    await cards.nth(0).click();
    await page.getByRole("button", { name: "Insert blank" }).click();
    check("blank page inserted", (await cards.count()) === 4);
    // duplicate
    await cards.nth(0).click();
    await page.keyboard.press("Control+d");
    check("Ctrl+D duplicates", (await cards.count()) === 5);
    await k.shot("02-edited");
    // save and verify the real PDF
    const f = await k.exportFile();
    check("saves a real PDF", f.sig === "pdf", `${f.name} ${f.size}B`);
    const out = await PDFDocument.load(f.buf);
    const widths = out.getPages().map((p) => Math.round(p.getWidth()));
    const rots = out.getPages().map((p) => p.getRotation().angle);
    // expected: B2(601), B2(601), blank(match B2 = 601), A1(500) rotated 90, B1(600)
    check("page order + sizes are exact", JSON.stringify(widths) === JSON.stringify([601, 601, 601, 500, 600]), JSON.stringify(widths));
    check("rotation applied to the right page", JSON.stringify(rots) === JSON.stringify([0, 0, 0, 90, 0]), JSON.stringify(rots));
    // split every 2 -> zip with 3 pdfs
    await page.getByRole("slider", { name: "Pages per file" }).fill("2");
    const [dl] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: /Split into 3 PDFs/ }).click()]);
    const zip = unzipSync(new Uint8Array(await (await import("node:fs")).promises.readFile(await dl.path())));
    const names = Object.keys(zip);
    check("split produces 3 PDFs in a zip", names.length === 3 && names.every((n) => n.endsWith(".pdf")), names.join(","));
    // images export
    await page.getByRole("button", { name: "Pages as images" }).click();
    const [dl2] = await Promise.all([page.waitForEvent("download", { timeout: 60000 }), page.getByRole("button", { name: /Export 5 pages/ }).click()]);
    const zip2 = unzipSync(new Uint8Array(await (await import("node:fs")).promises.readFile(await dl2.path())));
    const jpgs = Object.values(zip2).filter((b) => b[0] === 0xff && b[1] === 0xd8);
    check("exports 5 real JPGs", jpgs.length === 5, `${Object.keys(zip2).length} files`);
  },
};
