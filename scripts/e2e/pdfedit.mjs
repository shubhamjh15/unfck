import { PDFDocument, StandardFonts, degrees } from "pdf-lib";

async function fixture() {
  const d = await PDFDocument.create();
  const f = await d.embedFont(StandardFonts.Helvetica);
  const p1 = d.addPage([612, 792]);
  p1.drawText("Contract between the parties", { x: 72, y: 720, size: 18, font: f });
  const form = d.getForm();
  const name = form.createTextField("name");
  name.addToPage(p1, { x: 72, y: 600, width: 220, height: 24 });
  const ok = form.createCheckBox("agree");
  ok.addToPage(p1, { x: 72, y: 560, width: 16, height: 16 });
  const p2 = d.addPage([612, 792]);
  p2.drawText("SECRET 123-45-6789", { x: 72, y: 700, size: 24, font: f });
  p2.drawText("Public line stays", { x: 72, y: 300, size: 18, font: f });
  p2.setRotation(degrees(90));
  return Buffer.from(await d.save());
}

async function pdfText(buf) {
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
  const doc = await pdfjs.getDocument({ data: new Uint8Array(buf), useSystemFonts: true }).promise;
  const out = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const tc = await (await doc.getPage(i)).getTextContent();
    out.push(tc.items.map((x) => x.str).join(" "));
  }
  return out;
}

export default {
  async "pdf-editor"(k) {
    const { page, check } = k;
    const [chooser] = await Promise.all([page.waitForEvent("filechooser"), page.getByRole("button", { name: /^Open a file/ }).click()]);
    await chooser.setFiles({ name: "contract.pdf", mimeType: "application/pdf", buffer: await fixture() });
    await page.waitForSelector('.pe-page[data-page="1"]');
    await page.waitForTimeout(800);
    check("2 pages shown", (await page.locator(".pe-page").count()) === 2);
    check("form fields detected", (await page.getByText("Form fields · 2").count()) === 1);
    for (let i = 0; i < 4; i++) await page.getByRole("button", { name: "Zoom out" }).click();
    await page.waitForTimeout(300);
    await page.locator('.pe-page[data-page="0"]').scrollIntoViewIfNeeded();
    const ov = '.pe-page[data-page="0"] .pe-page__ov';
    // text
    await page.keyboard.press("t");
    await k.clickOn(ov, 0.2, 0.3);
    await page.waitForSelector(".pe-text--edit");
    await page.keyboard.press("Control+a");
    await page.keyboard.type("Hello UNFCK");
    await page.keyboard.press("Escape");
    // rect + arrow + highlight + check
    await page.keyboard.press("r");
    await k.dragOn(ov, 0.1, 0.5, 0.4, 0.6);
    await page.keyboard.press("a");
    await k.dragOn(ov, 0.5, 0.5, 0.8, 0.6);
    await page.keyboard.press("h");
    await k.dragOn(ov, 0.1, 0.07, 0.6, 0.1);
    await page.keyboard.press("Escape");
    await page.keyboard.press("k");
    await k.clickOn(ov, 0.8, 0.8);
    // signature: draw
    await page.keyboard.press("Escape");
    await page.keyboard.press("s");
    await page.waitForSelector(".sig__pad");
    await k.dragOn(".sig__pad", 0.1, 0.6, 0.3, 0.3, { steps: 10 });
    await k.dragOn(".sig__pad", 0.3, 0.3, 0.6, 0.7, { steps: 10 });
    await k.dragOn(".sig__pad", 0.6, 0.7, 0.9, 0.4, { steps: 10 });
    await page.getByRole("button", { name: "Use signature" }).click();
    await k.clickOn(ov, 0.6, 0.85);
    let st = (await page.locator(".st-status").innerText()).replace(/\s+/g, " ");
    check("6 objects placed (text, rect, arrow, highlight, check, signature)", /Objects 6/.test(st), st);
    await k.shot("01-page1");
    // redact on the rotated page: the SECRET line is near the displayed left edge (rotated 90)
    await page.locator('.pe-page[data-page="1"]').scrollIntoViewIfNeeded();
    await page.keyboard.press("b");
    const ov2 = '.pe-page[data-page="1"] .pe-page__ov';
    // rotated 90 cw: original (x 72..360, y ~700) -> displayed x = y_user = ~700/792, y = x_user = 72/612..
    await k.dragOn(ov2, 0.83, 0.05, 0.98, 0.7);
    await k.shot("02-redact");
    // form
    await page.getByRole("textbox", { name: "name" }).fill("Ada Lovelace");
    await page.locator("label.stoggle", { hasText: "agree" }).click();
    // undo/redo sanity
    await page.locator(".st-insp").click({ position: { x: 5, y: 5 } });
    await page.keyboard.press("Control+z");
    st = (await page.locator(".st-status").innerText()).replace(/\s+/g, " ");
    check("undo removes the redaction", /Objects 6/.test(st), st);
    await page.keyboard.press("Control+Shift+z");
    st = (await page.locator(".st-status").innerText()).replace(/\s+/g, " ");
    check("redo restores it", /Objects 7/.test(st), st);
    // eraser: draw on page 1, cut the drawing, undo
    const objs = async () => Number(/Objects\s*(\d+)/.exec(await page.locator(".st-status").innerText())?.[1] ?? 0);
    await page.locator(".pe-page__ov").first().scrollIntoViewIfNeeded();
    await page.keyboard.press("p");
    await k.dragOn(".pe-page__ov", 0.1, 0.95, 0.9, 0.95);
    check("pdf: drawing added", (await objs()) === 8, String(await objs()));
    await page.keyboard.press("e");
    await k.dragOn(".pe-page__ov", 0.5, 0.92, 0.5, 0.99);
    check("pdf: eraser cuts the drawing in two", (await objs()) === 9, String(await objs()));
    await page.keyboard.press("Control+z");
    await page.keyboard.press("Control+z");
    check("pdf: undo restores, then removes the drawing", (await objs()) === 7, String(await objs()));
    await page.keyboard.press("v");
    // save
    const f = await k.exportFile();
    check("saves a real PDF", f.sig === "pdf", `${f.size}B`);
    const doc = await PDFDocument.load(f.buf);
    check("still 2 pages", doc.getPageCount() === 2);
    const form = doc.getForm();
    check("form text filled", form.getTextField("name").getText() === "Ada Lovelace", form.getTextField("name").getText());
    check("checkbox ticked", form.getCheckBox("agree").isChecked());
    const text = await pdfText(f.buf);
    check("added text is real PDF text", /Hello UNFCK/.test(text[0]), text[0].slice(0, 120));
    check("redacted page no longer contains the secret", !/SECRET|6789/.test(text[1]), JSON.stringify(text[1].slice(0, 80)));
    check("redacted page is flattened (no live text left)", text[1].trim() === "", JSON.stringify(text[1].slice(0, 80)));
  },
};
