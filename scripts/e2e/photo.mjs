/** Make a photo-like gradient PNG in the page and return it as a Buffer. */
export async function makePhoto(page, w = 2400, h = 1600) {
  const url = await page.evaluate(
    ([w, h]) => {
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      const x = c.getContext("2d");
      const g = x.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#5b8fd6");
      g.addColorStop(0.55, "#f4c58a");
      g.addColorStop(0.56, "#3d6b35");
      g.addColorStop(1, "#1f3a1b");
      x.fillStyle = g;
      x.fillRect(0, 0, w, h);
      x.fillStyle = "#fff3c4";
      x.beginPath();
      x.arc(w * 0.7, h * 0.35, h * 0.12, 0, Math.PI * 2);
      x.fill();
      for (let i = 0; i < 60; i++) {
        x.fillStyle = `hsl(${(i * 47) % 360},55%,${30 + (i % 5) * 8}%)`;
        x.fillRect((i * 97) % w, h * 0.6 + ((i * 53) % (h * 0.35)), 40, 40);
      }
      return c.toDataURL("image/png");
    },
    [w, h],
  );
  return Buffer.from(url.split(",")[1], "base64");
}

export async function openWith(page, buffer, name = "photo.png", mime = "image/png", button = /^Open a file/) {
  const [chooser] = await Promise.all([page.waitForEvent("filechooser"), page.getByRole("button", { name: button }).first().click()]);
  await chooser.setFiles({ name, mimeType: mime, buffer });
}

export default {
  async "photo-editor"(k) {
    const { page, check } = k;
    await openWith(page, await makePhoto(page));
    await page.waitForSelector(".st-vp__doc canvas");
    await page.waitForTimeout(500);
    check("photo opens and renders", await k.canvasNonBlank());
    const st = async () => (await page.locator(".st-status").innerText()).replace(/\s+/g, " ");
    check("status shows original size", /Original 2400×1600/.test(await st()), await st());
    // filters with thumbnails
    await page.waitForSelector(".pfilters img");
    check("14 filter thumbnails", (await page.locator(".pfilters img").count()) === 14);
    const before = await k.pixel(0.2, 0.2);
    await page.getByRole("button", { name: "Noir", exact: true }).click();
    await page.waitForTimeout(400);
    const after = await k.pixel(0.2, 0.2);
    check("Noir filter makes the sky grey", Math.abs(after[0] - after[2]) < 12 && Math.abs(before[0] - before[2]) > 25, `${before} -> ${after}`);
    // auto enhance
    await page.getByRole("button", { name: "Auto enhance", exact: true }).click();
    await page.waitForTimeout(300);
    check("auto enhance counts as edits", /Edits [1-9]/.test(await st()), await st());
    // slider via keyboard
    await page.getByRole("slider", { name: "Exposure" }).focus();
    for (let i = 0; i < 10; i++) await page.keyboard.press("ArrowRight");
    check("exposure slider moves", (await page.getByRole("slider", { name: "Exposure" }).inputValue()) !== "0");
    // crop to 1:1
    await page.keyboard.press("Escape");
    await page.locator("body").click({ position: { x: 5, y: 5 } }).catch(() => {});
    await page.getByRole("button", { name: "Crop & rotate" }).click();
    await page.getByRole("radiogroup", { name: "Aspect ratio" }).getByRole("radio", { name: "1:1" }).click();
    await page.getByRole("button", { name: "Done" }).click();
    await page.waitForTimeout(300);
    check("1:1 crop -> 1600×1600 output", /Output 1600×1600/.test(await st()), await st());
    // rotate right -> still square; straighten
    await page.getByRole("button", { name: "Crop & rotate" }).click();
    await page.getByRole("button", { name: "Rotate right" }).click();
    await page.getByRole("slider", { name: "Straighten" }).focus();
    for (let i = 0; i < 20; i++) await page.keyboard.press("ArrowRight");
    await page.getByRole("button", { name: "Done" }).click();
    await page.waitForTimeout(300);
    await k.shot("01-edited");
    // annotate: text + arrow
    await page.keyboard.press("a");
    await k.dragOn(".st-overlay", 0.2, 0.2, 0.6, 0.6);
    await page.keyboard.press("t");
    await k.clickOn(".st-overlay", 0.3, 0.7);
    check("annotations counted", /Edits \d+/.test(await st()));
    // undo all the way works without crashing
    for (let i = 0; i < 4; i++) await page.keyboard.press("Control+z");
    await page.keyboard.press("Control+Shift+z");
    // compare
    await page.keyboard.press("Escape");
    await page.locator(".st-insp").click({ position: { x: 5, y: 5 } }).catch(() => {});
    // export jpg full size
    const f = await k.exportFile({ format: "JPG" });
    check("JPG export is a real JPEG", f.sig === "jpg", `${f.name} ${f.size}B`);
    // read jpeg dimensions (SOF0/SOF2)
    let i = 2,
      dims = "";
    while (i < f.buf.length) {
      if (f.buf[i] !== 0xff) break;
      const m = f.buf[i + 1];
      const len = f.buf.readUInt16BE(i + 2);
      if (m >= 0xc0 && m <= 0xc2) {
        dims = `${f.buf.readUInt16BE(i + 7)}x${f.buf.readUInt16BE(i + 5)}`;
        break;
      }
      i += 2 + len;
    }
    check("export keeps full-res crop (1600x1600)", dims === "1600x1600", dims);
    const p = await k.exportFile({ format: "PNG" });
    check("PNG export is a real PNG", p.sig === "png");
    await k.shot("02-final");
  },
};
