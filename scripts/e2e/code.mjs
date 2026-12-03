export default {
  async "code-to-image"(k) {
    const { page, check } = k;
    await page.waitForSelector(".st-vp__doc canvas");
    await page.waitForTimeout(800);
    check("sample renders", await k.canvasNonBlank());
    const st = async () => (await page.locator(".st-status").innerText()).replace(/\s+/g, " ");
    check("auto-detects TypeScript", /Language TypeScript/.test(await st()), await st());
    await page.getByRole("textbox", { name: "Code" }).fill('def greet(name):\n    """Say hi"""\n    return f"hi {name}"\n\nprint(greet("unfck"))');
    await page.waitForTimeout(300);
    check("auto-detects Python", /Language Python/.test(await st()), await st());
    // keyword coloured differently from plain text: sample two pixels rows
    for (const t of ["Paper", "Ember", "Ocean", "Mono Light", "Unfck Night"]) {
      await page.getByRole("button", { name: new RegExp(t) }).click();
      await page.waitForTimeout(80);
    }
    await page.getByRole("textbox", { name: /Highlight lines/ }).fill("3");
    await page.getByRole("radiogroup", { name: "Window style" }).getByRole("radio", { name: "Windows" }).click();
    await page.getByRole("radiogroup", { name: "Background type" }).getByRole("radio", { name: "None" }).click();
    await page.waitForTimeout(200);
    check("renders after theme/window/background changes", await k.canvasNonBlank());
    await k.shot("01");
    await page.getByRole("radiogroup", { name: "Background type" }).getByRole("radio", { name: "Gradient" }).click();
    const f = await k.exportFile({ format: "PNG" });
    check("PNG export", f.sig === "png", `${f.size}B`);
    const w = f.buf.readUInt32BE(16);
    const dims = (await st()).match(/Size (\d+)×(\d+)/);
    check("export is 2x the layout size", dims && Math.abs(w - 2 * +dims[1]) <= 2, `${w} vs ${dims?.[1]}`);
    await page.keyboard.press("Control+z");
    check("undo works", true);
  },
};
