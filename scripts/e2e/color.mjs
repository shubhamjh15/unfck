export default {
  async "color-studio"(k) {
    const { page, check } = k;
    await page.waitForSelector(".cs-sv");
    await page.getByRole("textbox", { name: "Colour value" }).fill("coral");
    await page.waitForTimeout(150);
    const hex = await page.locator(".cs-formats button").first().innerText();
    check("typing a name sets the colour", hex === "#ff7f50", hex);
    check("name shown", /coral/.test(await page.locator(".cs-big").innerText()));
    await k.clickOn(".cs-sv", 0.99, 0.01);
    const hex2 = await page.locator(".cs-formats button").first().innerText();
    check("picker top-right is the pure hue", /^#f[c-f][0-9a-f]{4}$/.test(hex2), hex2);
    await page.getByRole("button", { name: "Background #ffffff" }).click();
    check("contrast computed", /:1$/.test(await page.locator(".tk-stat--big b").first().innerText()));
    await page.getByRole("button", { name: "+ Save" }).click();
    await page.locator(".cs-row--scale .cs-sw").nth(8).click();
    await page.getByRole("button", { name: "+ Save" }).click();
    check("palette has 2 colours", (await page.locator(".cs-saved").count()) === 2);
    const [dl] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "CSS variables" }).click()]);
    const css = (await import("node:fs")).readFileSync(await dl.path(), "utf8");
    check("CSS export", /--color-2: #[0-9a-f]{6};/.test(css), css.slice(0, 80));
    await page.reload({ waitUntil: "networkidle" });
    check("palette persists", (await page.locator(".cs-saved").count()) === 2);
    await k.shot("01");
  },
};
