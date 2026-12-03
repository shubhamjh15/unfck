export default {
  async "screenshot-studio"(k) {
    const { page, check } = k;
    await page.getByRole("button", { name: "Try a sample" }).click();
    await page.waitForSelector(".st-vp__doc canvas");
    await page.waitForTimeout(300);
    check("sample renders", await k.canvasNonBlank());
    await k.shot("01-sample");
    // looks
    for (const look of ["Sunset tilt", "Isometric", "Brutal", "Phone", "Blood mesh"]) {
      await page.getByRole("button", { name: look, exact: true }).click();
      await page.waitForTimeout(150);
    }
    check("looks apply without errors", await k.canvasNonBlank());
    // eraser: cut a pen stroke in two, then undo back to nothing
    const ann = async () => Number(/Annotations\s*(\d+)/.exec(await page.locator(".st-status").innerText())?.[1] ?? 0);
    await page.keyboard.press("p");
    await k.dragOn(".st-overlay", 0.2, 0.5, 0.8, 0.5);
    check("pen stroke drawn", (await ann()) === 1, String(await ann()));
    await page.keyboard.press("e");
    await k.dragOn(".st-overlay", 0.5, 0.38, 0.5, 0.62);
    check("eraser cuts the stroke into two", (await ann()) === 2, String(await ann()));
    await k.dragOn(".st-overlay", 0.1, 0.5, 0.9, 0.5, { steps: 30 });
    check("erasing along the stroke removes it", (await ann()) === 0, String(await ann()));
    await page.keyboard.press("Control+z");
    check("undo brings the erased pieces back", (await ann()) === 2, String(await ann()));
    await page.keyboard.press("Control+z");
    await page.keyboard.press("Control+z");
    await page.keyboard.press("Control+z");
    check("undo all the way removes the stroke", (await ann()) === 0, String(await ann()));
    // draw an arrow
    await page.keyboard.press("a");
    await k.dragOn(".st-overlay", 0.3, 0.3, 0.6, 0.55);
    // rect + redact
    await page.keyboard.press("r");
    await k.dragOn(".st-overlay", 0.35, 0.6, 0.55, 0.75);
    await page.keyboard.press("b");
    await k.dragOn(".st-overlay", 0.6, 0.6, 0.8, 0.75);
    await page.keyboard.press("n");
    await k.clickOn(".st-overlay", 0.3, 0.42);
    await k.clickOn(".st-overlay", 0.7, 0.42);
    await page.keyboard.press("t");
    await k.clickOn(".st-overlay", 0.4, 0.2);
    const status = await page.locator(".st-status").innerText();
    check("6 annotations created", /Annotations\s*6/.test(status), status.replace(/\s+/g, " "));
    await k.shot("02-annotated");
    // undo / redo
    await page.keyboard.press("Escape");
    await page.keyboard.press("Control+z");
    let s2 = await page.locator(".st-status").innerText();
    check("undo removes the last annotation", /Annotations\s*5/.test(s2), s2.replace(/\s+/g, " "));
    await page.keyboard.press("Control+Shift+z");
    s2 = await page.locator(".st-status").innerText();
    check("redo restores it", /Annotations\s*6/.test(s2));
    // select + delete with keyboard
    await page.keyboard.press("v");
    await k.clickOn(".st-overlay", 0.7, 0.42);
    await page.keyboard.press("Delete");
    s2 = await page.locator(".st-status").innerText();
    check("select + Delete removes a step", /Annotations\s*5/.test(s2), s2.replace(/\s+/g, " "));
    // perspective with annotations still maps
    await page.getByRole("button", { name: "Hero", exact: true }).click();
    await page.waitForTimeout(200);
    await page.keyboard.press("a");
    await k.dragOn(".st-overlay", 0.4, 0.4, 0.5, 0.5);
    s2 = await page.locator(".st-status").innerText();
    check("drawing works under 3D perspective", /Annotations\s*6/.test(s2));
    await k.shot("03-perspective");
    // canvas size preset
    await page.getByLabel("Canvas size").selectOption("og");
    await page.waitForTimeout(150);
    s2 = await page.locator(".st-status").innerText();
    check("OG preset outputs 1200x630", /Output\s*1200×630/.test(s2), s2.replace(/\s+/g, " "));
    // export png at 1x -> exact size
    let f = await k.exportFile({ format: "PNG" });
    check("PNG export is a real PNG", f.sig === "png", `${f.name} ${f.size}B`);
    const w = f.buf.readUInt32BE(16);
    const h = f.buf.readUInt32BE(20);
    check("PNG export at preset size (1200x630 @1x or 2x)", (w === 1200 && h === 630) || (w === 2400 && h === 1260), `${w}x${h}`);
    f = await k.exportFile({ format: "JPG" });
    check("JPG export is a real JPEG", f.sig === "jpg", `${f.size}B`);
    f = await k.exportFile({ format: "WEBP" });
    check("WebP export is a real WebP", f.sig === "webp", `${f.size}B`);
    // backgrounds
    for (const bg of ["Gradient", "Solid", "Blur", "None", "Mesh"]) {
      await page.getByRole("radiogroup", { name: "Background type" }).getByRole("radio", { name: bg, exact: true }).click();
      await page.waitForTimeout(120);
    }
    check("all background types render", await k.canvasNonBlank());
    // frames
    for (const fr of ["Windows", "Browser", "Border", "Glass", "Phone", "None", "macOS"]) {
      await page.getByRole("radiogroup", { name: "Frame type" }).getByRole("radio", { name: fr, exact: true }).click();
      await page.waitForTimeout(100);
    }
    check("all frames render", await k.canvasNonBlank());
    await k.shot("04-final");
  },
};
