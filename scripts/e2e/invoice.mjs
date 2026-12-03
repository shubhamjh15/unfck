import { PDFDocument } from "pdf-lib";

async function pdfText(buf) {
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
  const doc = await pdfjs.getDocument({ data: new Uint8Array(buf) }).promise;
  let s = "";
  for (let i = 1; i <= doc.numPages; i++) s += (await (await doc.getPage(i)).getTextContent()).items.map((x) => x.str).join(" ") + "\n";
  return s;
}

export default {
  async "invoice-generator"(k) {
    const { page, check } = k;
    await page.evaluate(() => { localStorage.removeItem("unfck:invoice:draft"); localStorage.removeItem("unfck:invoice:me"); });
    await page.reload({ waitUntil: "networkidle" });
    await page.waitForSelector(".iv-page:not(.iv-page--loading)", { timeout: 30000 });
    check("live PDF preview renders", (await page.locator("img.iv-page").count()) >= 1);
    const st = async () => (await page.locator(".st-status").innerText()).replace(/\s+/g, " ");
    // default: 3200 + 6*95 = 3770
    check("sample total = $3,770.00", /Total \$3,770\.00/.test(await st()), await st());
    await page.getByRole("spinbutton", { name: "Item 2 tax" }).fill("10");
    await page.locator(".srow input[type=number]").first().fill("10"); // discount 10%
    await page.waitForTimeout(200);
    // subtotal 3770, discount 377, item2 570*0.9*10% = 51.30 -> total 3444.30
    check("discount + per-line tax math", /Total \$3,444\.30/.test(await st()), await st());
    // many items -> multi page
    for (let i = 0; i < 28; i++) await page.getByRole("button", { name: "Add item" }).click();
    await page.getByRole("textbox", { name: "Item 3 description" }).fill("Consulting hours with a long description that needs wrapping across more than one line in the PDF table");
    await page.getByRole("spinbutton", { name: "Item 3 price" }).fill("120");
    await page.waitForFunction(() => document.querySelectorAll("img.iv-page").length >= 2, null, { timeout: 15000 }).catch(() => {});
    check("long invoices flow onto page 2", (await page.locator("img.iv-page").count()) >= 2, `${await page.locator("img.iv-page").count()} pages`);
    // currency INR (symbol not in WinAnsi -> ISO code)
    await page.getByLabel("Currency").selectOption("INR");
    await page.getByRole("radiogroup", { name: "Document type" }).getByRole("radio", { name: "Quote" }).click();
    await page.getByRole("radiogroup", { name: "Template" }).getByRole("radio", { name: "Bold" }).click();
    await page.waitForTimeout(800);
    await k.shot("01");
    const f = await k.exportFile();
    check("downloads a real PDF", f.sig === "pdf", `${f.name} ${f.size}B`);
    const doc = await PDFDocument.load(f.buf);
    check("multi-page PDF", doc.getPageCount() >= 2, String(doc.getPageCount()));
    const text = await pdfText(f.buf);
    check("text is selectable and labelled as a quote", /QUOTE/.test(text) && /QUO-0001/.test(text), text.slice(0, 120));
    check("INR shown as ISO code", /INR/.test(text), text.match(/INR[^\n]{0,20}/)?.[0] ?? "");
    check("totals present", /Total/.test(text) && /Discount \(10%\)/.test(text) && /Tax 10%/.test(text));
  },
};
