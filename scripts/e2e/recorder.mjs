import fs from "node:fs";

async function recordOnce(k, ms) {
  const { page } = k;
  await page.getByRole("button", { name: /Record/ }).first().click();
  await page.waitForSelector('.rc-dot[data-state="rec"]', { timeout: 15000 });
  await page.waitForTimeout(ms);
  await page.getByRole("button", { name: "Pause" }).click();
  await page.waitForTimeout(400);
  const t1 = await page.locator(".rc-time").innerText();
  await page.waitForTimeout(600);
  const t2 = await page.locator(".rc-time").innerText();
  k.check("pause freezes the timer", t1 === t2, `${t1} vs ${t2}`);
  await page.getByRole("button", { name: "Resume" }).click();
  await page.waitForTimeout(500);
  await page.getByRole("button", { name: /Stop/ }).click();
  await page.waitForSelector(".rc-takes li", { timeout: 15000 });
}

export default {
  async "voice-recorder"(k) {
    const { page, check } = k;
    await recordOnce(k, 1200);
    const head = await page.locator(".rc-take__head span").first().innerText();
    check("take listed with length", /00:0[12]/.test(head), head);
    const [dl] = await Promise.all([page.waitForEvent("download", { timeout: 60000 }), page.getByRole("button", { name: "As MP3" }).click()]);
    const b = fs.readFileSync(await dl.path());
    check("converts recording to MP3", (b[0] === 0x49 && b[1] === 0x44) || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0), `${b.length}B`);
    const [dl2] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: /^Download \./ }).click()]);
    check("original download non-empty", fs.statSync(await dl2.path()).size > 1000);
  },
  async "webcam-recorder"(k) {
    const { page, check } = k;
    await recordOnce(k, 1500);
    check("video take with player", (await page.locator("video.rc-player").count()) === 1);
    const [dl] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: /^Download \./ }).click()]);
    const b = fs.readFileSync(await dl.path());
    const sig = b[4] === 0x66 && b[5] === 0x74 ? "mp4" : b[0] === 0x1a && b[1] === 0x45 ? "webm" : "?";
    check("downloads a real MP4/WebM video", sig !== "?", `${sig} ${b.length}B`);
  },
  async "screen-recorder"(k) {
    const { page, check } = k;
    await page.getByRole("button", { name: /Record/ }).first().click();
    const ok = await page.waitForSelector('.rc-dot[data-state="rec"]', { timeout: 8000 }).then(() => true).catch(() => false);
    if (!ok) {
      const note = await page.locator(".tk-note--warn").innerText().catch(() => "");
      check("screen capture blocked in headless shows a clear message", /Permission|share|denied|couldn/i.test(note), note);
      return;
    }
    await page.waitForTimeout(1500);
    await page.getByRole("button", { name: /Stop/ }).click();
    await page.waitForSelector(".rc-takes li", { timeout: 15000 });
    check("screen recording produced a take", true);
  },
};
