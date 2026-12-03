import { makePhoto } from "./photo.mjs";

export default {
  async "meme-generator"(k) {
    const { page, check } = k;
    await page.waitForSelector(".st-vp__doc canvas");
    await page.waitForTimeout(600);
    const st = async () => (await page.locator(".st-status").innerText()).replace(/\s+/g, " ");
    check("starts with 2 classic text layers", /Text layers 2/.test(await st()));
    // add image via panel click -> file chooser
    const [chooser] = await Promise.all([page.waitForEvent("filechooser"), k.clickOn(".st-overlay", 0.5, 0.5)]);
    await chooser.setFiles({ name: "cat.png", mimeType: "image/png", buffer: await makePhoto(page, 1000, 750) });
    await page.waitForTimeout(500);
    check("canvas sized to the image (1000x750)", /Canvas 1000×750/.test(await st()), await st());
    // drag the top text down
    await k.dragOn(".st-overlay", 0.5, 0.1, 0.5, 0.35);
    check("dragging selects the text layer", (await page.getByText("Selected text").count()) === 1);
    await page.getByRole("textbox", { name: "Text" }).fill("free tools hit different");
    await page.getByRole("button", { name: "Add text" }).first().click();
    check("add text -> 3 layers", /Text layers 3/.test(await st()));
    await page.keyboard.press("Escape");
    await page.keyboard.press("Control+z");
    check("undo removes it", /Text layers 2/.test(await st()));
    for (const l of ["Caption", "Stacked", "Side by side", "2 × 2", "Blank", "Classic"]) {
      await page.getByRole("radiogroup", { name: "Layout" }).getByRole("radio", { name: l }).click();
      await page.waitForTimeout(120);
    }
    check("all layouts render", await k.canvasNonBlank());
    check("image kept across layouts", /Canvas 1000×750/.test(await st()), await st());
    await k.shot("01");
    const f = await k.exportFile({ format: "JPG" });
    check("JPG export", f.sig === "jpg", `${f.size}B`);
  },
};
