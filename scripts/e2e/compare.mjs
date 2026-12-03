import fs from "node:fs";
import { makePhoto } from "./photo.mjs";

export default {
  async "image-compare"(k) {
    const { page, check } = k;
    const a = await makePhoto(page, 400, 300);
    // B = A with a white square painted in
    const b = Buffer.from(
      (await page.evaluate(async (arr) => {
        const bmp = await createImageBitmap(new Blob([new Uint8Array(arr)]));
        const c = document.createElement("canvas");
        c.width = bmp.width;
        c.height = bmp.height;
        const x = c.getContext("2d");
        x.drawImage(bmp, 0, 0);
        x.fillStyle = "#fff";
        x.fillRect(0, 0, 40, 30); // 1% of 400x300
        return c.toDataURL("image/png");
      }, [...a])).split(",")[1],
      "base64",
    );
    await page.getByLabel("Before (A) image").setInputFiles({ name: "a.png", mimeType: "image/png", buffer: a });
    await page.getByLabel("After (B) image").setInputFiles({ name: "b.png", mimeType: "image/png", buffer: b });
    await page.waitForSelector(".ic-stage");
    check("slider stage shown", true);
    await k.dragOn(".ic-stage", 0.5, 0.5, 0.2, 0.5);
    for (const m of ["Side by side", "Blink"]) await page.getByRole("radiogroup", { name: "Mode" }).getByRole("radio", { name: m }).click();
    await page.getByRole("radiogroup", { name: "Mode" }).getByRole("radio", { name: "Difference" }).click();
    await page.waitForSelector(".ic-diff canvas");
    const pct = await page.locator(".tk-stat--big b").innerText();
    check("difference = 1.00% changed", /^1\.00/.test(pct), pct);
    await k.shot("01");
  },
  async "signature-maker"(k) {
    const { page, check } = k;
    await page.waitForSelector(".sig__pad");
    await k.dragOn(".sig__pad", 0.1, 0.6, 0.5, 0.3, { steps: 10 });
    await k.dragOn(".sig__pad", 0.5, 0.3, 0.9, 0.7, { steps: 10 });
    await page.getByRole("button", { name: "Use signature" }).click();
    await page.waitForSelector(".sm-preview img");
    const [dl] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Download PNG" }).click()]);
    const buf = fs.readFileSync(await dl.path());
    check("transparent PNG (RGBA)", buf[0] === 0x89 && buf[25] === 6, `color type ${buf[25]}`);
    // typed signature
    await page.getByRole("button", { name: "Make another" }).click();
    await page.getByRole("radiogroup", { name: "Signature method" }).getByRole("radio", { name: "Type" }).click();
    await page.getByRole("textbox", { name: "Your name" }).fill("Ada Lovelace");
    await page.getByRole("button", { name: "Use signature" }).click();
    check("typed signature works", (await page.locator(".sm-preview img").count()) === 1);
  },
};
