export default {
  async "online-whiteboard"(k) {
    const { page, check } = k;
    await page.evaluate(() => localStorage.removeItem("unfck:whiteboard"));
    await page.reload({ waitUntil: "networkidle" });
    await page.waitForSelector(".wb-svg");
    const st = async () => (await page.locator(".st-status").innerText()).replace(/\s+/g, " ");
    // pen stroke
    await k.dragOn(".wb-svg", 0.2, 0.3, 0.4, 0.45, { steps: 14 });
    await page.keyboard.press("r");
    await k.dragOn(".wb-svg", 0.5, 0.2, 0.7, 0.4);
    await page.keyboard.press("a");
    await k.dragOn(".wb-svg", 0.45, 0.6, 0.65, 0.7);
    await page.keyboard.press("n");
    await k.clickOn(".wb-svg", 0.8, 0.6);
    await page.keyboard.type("Ship the studios");
    await page.keyboard.press("Escape");
    await page.keyboard.press("t");
    await k.clickOn(".wb-svg", 0.15, 0.75);
    await page.keyboard.type("Hello board");
    await page.keyboard.press("Escape");
    check("5 elements drawn", /Elements 5/.test(await st()), await st());
    // marquee select everything, duplicate, undo
    await page.keyboard.press("v");
    await page.keyboard.press("Control+a");
    check("select all", /Selected 5/.test(await st()));
    await page.keyboard.press("Control+d");
    check("duplicate", /Elements 10/.test(await st()));
    await page.keyboard.press("Control+z");
    check("undo", /Elements 5/.test(await st()), await st());
    // move with marquee-selected rect
    await page.keyboard.press("Escape");
    await k.dragOn(".wb-svg", 0.47, 0.17, 0.73, 0.43);
    check("marquee selects the rectangle", /Selected 1/.test(await st()), await st());
    await page.keyboard.press("Delete");
    check("delete", /Elements 4/.test(await st()));
    // eraser on the arrow
    await page.keyboard.press("e");
    await k.dragOn(".wb-svg", 0.55, 0.6, 0.55, 0.72, { steps: 10 });
    check("eraser removes the arrow", /Elements 3/.test(await st()), await st());
    await k.shot("01");
    // persists
    await page.waitForTimeout(800);
    await page.reload({ waitUntil: "networkidle" });
    await page.waitForSelector(".wb-svg");
    check("autosaved board restores", /Elements 3/.test(await st()), await st());
    const f = await k.exportFile({ format: "PNG" });
    check("PNG export", f.sig === "png", `${f.size}B`);
    const s = await k.exportFile({ format: "SVG" });
    check("SVG export contains the note text", s.buf.toString().includes("Ship the studios") && s.buf.toString().includes("Hello board"), `${s.size}B`);
  },
};
