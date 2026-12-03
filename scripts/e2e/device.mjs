const st = async (page, sel = ".tk-stats") => (await page.locator(sel).first().innerText()).replace(/\s+/g, " ");
const stat = async (page, label) => (await page.locator(".tk-stat", { has: page.locator(`span:text-is("${label}")`) }).first().locator("b").innerText()).trim();

export default {
  async "online-ruler"(k) {
    const { page, check } = k;
    await page.waitForSelector(".rl-svg");
    check("ruler renders cm + inch ticks", (await page.locator(".rl-ticks line").count()) > 200);
    // calibrate with card: set slider to 342 px => 342/85.6 px per mm
    await page.getByRole("slider", { name: "Card width on screen" }).fill("342");
    await page.getByRole("button", { name: "Save calibration" }).click();
    check("calibration saved", /Calibrated/.test(await page.locator(".rl-badge").innerText()));
    await page.getByRole("radiogroup", { name: "Mode" }).getByRole("radio", { name: "Measure" }).click();
    // draw exactly 399.5 px horizontally (=100 mm at 3.995 px/mm)
    const box = await page.locator(".rl-area").boundingBox();
    await page.mouse.move(box.x + 50, box.y + 100);
    await page.mouse.down();
    await page.mouse.move(box.x + 50 + 399.5, box.y + 100, { steps: 5 });
    await page.mouse.up();
    const cm = await stat(page, "Length");
    check("100 mm line reads 10.00 cm", /^10\.0[0-1]cm$|^9\.99cm$/.test(cm.replace(/\s/g, "")), cm);
    check("angle 0°", /^-?0\.0/.test(await stat(page, "Angle")));
    await page.getByRole("radiogroup", { name: "Mode" }).getByRole("radio", { name: "Protractor" }).click();
    check("protractor renders", (await page.locator(".rl-pro__tick").count()) === 181);
    await page.reload({ waitUntil: "networkidle" });
    check("calibration persists after reload", /Calibrated/.test(await page.locator(".rl-badge").innerText()));
  },
  async "online-protractor"(k) {
    await k.page.waitForSelector(".rl-pro");
    k.check("opens in protractor mode", (await k.page.locator(".rl-pro").count()) === 1);
  },
  async "keyboard-tester"(k) {
    const { page, check } = k;
    await page.waitForSelector(".kb-key");
    await page.locator("body").click({ position: { x: 5, y: 300 } });
    for (const key of ["KeyA", "KeyS", "Digit1", "ShiftLeft", "Space", "ArrowUp", "Numpad5", "F5"]) await page.keyboard.press(key === "KeyA" ? "a" : key === "KeyS" ? "s" : key === "Digit1" ? "1" : key === "ShiftLeft" ? "Shift" : key === "Space" ? " " : key === "ArrowUp" ? "ArrowUp" : key === "Numpad5" ? "Numpad5" : "F5");
    check("pressed keys marked tested", (await page.locator('.kb-key[data-tested="true"]').count()) >= 7, String(await page.locator('.kb-key[data-tested="true"]').count()));
    check("F5 captured (page not reloaded)", (await page.locator(".kb-log tbody tr").count()) >= 8);
    await page.keyboard.down("a");
    await page.keyboard.down("s");
    await page.keyboard.down("d");
    check("rollover counts 3 held keys", (await stat(page, "Held now")) === "3");
    await page.keyboard.up("a");
    await page.keyboard.up("s");
    await page.keyboard.up("d");
    check("max rollover recorded", /^3/.test(await stat(page, "Max rollover")));
    await k.shot("01");
  },
  async "mouse-tester"(k) {
    const { page, check } = k;
    const z = await page.locator(".ms-zone").boundingBox();
    await page.mouse.click(z.x + 100, z.y + 100);
    await page.mouse.click(z.x + 100, z.y + 100, { button: "right" });
    await page.mouse.click(z.x + 100, z.y + 100, { button: "middle" });
    await page.mouse.move(z.x + 200, z.y + 150);
    await page.mouse.wheel(0, -100);
    await page.mouse.wheel(0, 100);
    await page.waitForTimeout(100);
    check("left/right/middle counted", (await stat(page, "Left")).startsWith("1") && (await stat(page, "Right")).startsWith("1") && (await stat(page, "Middle")).startsWith("1"));
    check("wheel counted", /1 \/ 1/.test(await stat(page, "Wheel up / down")));
    await page.mouse.click(z.x + 100, z.y + 100);
    await page.mouse.click(z.x + 100, z.y + 100);
    check("double-click gap measured", /\d/.test(await stat(page, "Double-click gap")));
    const cps = page.locator(".ms-cps");
    await page.getByRole("radiogroup", { name: "Duration" }).getByRole("radio", { name: "1s" }).click();
    for (let i = 0; i < 6; i++) await cps.click();
    await page.waitForTimeout(1300);
    check("CPS result shown", /CPS/.test(await cps.innerText()), await cps.innerText());
  },
  async "dead-pixel-test"(k) {
    const { page, check } = k;
    await page.getByRole("button", { name: "Start fullscreen test" }).click();
    await page.waitForTimeout(300);
    check("stage goes fullscreen", (await page.locator(".sc-stage.is-full").count()) === 1);
    const bg1 = await page.locator(".sc-stage").evaluate((e) => getComputedStyle(e).backgroundColor);
    await page.keyboard.press("ArrowRight");
    const bg2 = await page.locator(".sc-stage").evaluate((e) => getComputedStyle(e).backgroundColor);
    check("arrow cycles colours", bg1 !== bg2, `${bg1} -> ${bg2}`);
    await page.keyboard.press("Escape");
    await page.waitForTimeout(200);
    check("escape exits", (await page.locator(".sc-stage.is-full").count()) === 0);
  },
  async "screen-info"(k) {
    await k.page.waitForSelector(".tk-stat");
    k.check("shows display info", /1440 × 900/.test(await st(k.page)), await st(k.page));
  },
  async "refresh-rate-test"(k) {
    await k.page.waitForTimeout(2500);
    const v = await k.page.locator(".rr-big b").innerText();
    k.check("measures a refresh rate", /^\d+$/.test(v) && +v >= 20, v);
  },
  async "mic-test"(k) {
    const { page, check } = k;
    await page.getByRole("button", { name: "Start microphone" }).click();
    await page.waitForTimeout(1500);
    const rms = await stat(page, "RMS level");
    check("fake mic produces a level", /-?\d/.test(rms), rms);
    check("verdict shown", (await page.locator(".tk-note--ok, .tk-note--warn").count()) >= 1);
    await page.getByRole("button", { name: "Record a test clip" }).click();
    await page.waitForTimeout(1200);
    await page.getByRole("button", { name: /Stop recording/ }).click();
    await page.waitForSelector("audio.mt-audio");
    check("recording available for playback", (await page.locator("audio.mt-audio").count()) === 1);
    await k.shot("01");
  },
  async "webcam-test"(k) {
    const { page, check } = k;
    await page.getByRole("button", { name: "Start camera" }).click();
    await page.waitForTimeout(2000);
    const res = await stat(page, "Resolution");
    check("fake camera resolution detected", /\d+×\d+/.test(res), res);
    check("fps measured", +(await stat(page, "Frame rate")).replace(/\D/g, "") > 0);
    await page.getByRole("button", { name: "Take snapshot" }).click();
    await page.waitForSelector(".wc-shots img");
    check("snapshot taken", (await page.locator(".wc-shots img").count()) === 1);
  },
  async "speaker-test"(k) {
    const { page, check } = k;
    await page.getByRole("button", { name: /^Left/ }).click();
    await page.waitForTimeout(200);
    check("left speaker lights", (await page.locator('.sp-spk[data-on="true"]').count()) === 1);
    await page.getByRole("button", { name: /^Sweep/ }).click();
    await page.waitForTimeout(200);
    check("sweep lights both", (await page.locator('.sp-spk[data-on="true"]').count()) === 2);
    await page.getByRole("button", { name: "Stop" }).click();
  },
  async "tone-generator"(k) {
    const { page, check } = k;
    await page.getByRole("spinbutton", { name: "Frequency in hertz" }).fill("1000");
    check("note name for 1 kHz", /B5/.test(await page.locator(".tg-freq em").innerText()));
    await page.locator(".tg-play").click();
    await page.waitForTimeout(300);
    check("plays", (await page.locator('.tg-play[aria-pressed="true"]').count()) === 1);
    for (const w of ["Square", "Pink noise", "Sine"]) await page.getByRole("radiogroup", { name: "Waveform" }).getByRole("radio", { name: w }).click();
    await page.getByRole("button", { name: "×2 octave" }).click();
    check("octave up doubles", (await page.getByRole("spinbutton", { name: "Frequency in hertz" }).inputValue()) === "2000");
    await page.locator(".tg-play").click();
  },
  async metronome(k) {
    const { page, check } = k;
    await page.getByRole("spinbutton", { name: "Beats per minute" }).fill("240");
    await page.locator(".tg-play").click();
    await page.waitForTimeout(1200);
    check("beats advance", (await page.locator('.mn-beats i[data-on="true"]').count()) === 1);
    await page.locator(".tg-play").click();
    for (let i = 0; i < 4; i++) {
      await page.getByRole("button", { name: /Tap tempo/ }).click();
      await page.waitForTimeout(500);
    }
    const bpm = +(await page.getByRole("spinbutton", { name: "Beats per minute" }).inputValue());
    check("tap tempo ~120 BPM", bpm > 100 && bpm < 135, String(bpm));
  },
  async "online-tuner"(k) {
    const { page, check } = k;
    await page.getByRole("button", { name: /Start tuner/ }).click();
    await page.waitForTimeout(2500);
    const f = await stat(page, "Frequency");
    // Chromium's fake audio device is a ~440 Hz beep
    check("detects pitch from the fake mic", /^\d+\.\d+/.test(f), f);
  },
  async "bpm-tapper"(k) {
    const { page, check } = k;
    await page.evaluate(() => new Promise((res) => { for (let i = 0; i < 8; i++) setTimeout(() => { dispatchEvent(new KeyboardEvent("keydown", { key: "a" })); if (i === 7) setTimeout(res, 50); }, i * 400); }));
    const avg = parseFloat(await stat(page, "Average"));
    check("~150 BPM from 400 ms taps", avg > 130 && avg < 165, String(avg));
  },
  async "reaction-time-test"(k) {
    const { page, check } = k;
    const pad = page.locator(".rt-pad");
    await pad.click();
    await page.waitForSelector('.rt-pad[data-state="go"]', { timeout: 8000 });
    await pad.click();
    check("records a reaction time", /\d+ ms/.test(await pad.innerText()), await pad.innerText());
    await pad.click();
    await pad.click(); // too early
    check("early click detected", (await page.locator('.rt-pad[data-state="early"]').count()) === 1);
  },
  async "typing-test"(k) {
    const { page, check } = k;
    await page.locator(".tt-box").click();
    const text = await page.locator(".tt-text").innerText();
    await page.keyboard.type(text.slice(0, 40), { delay: 15 });
    await page.waitForTimeout(400);
    check("WPM computed", +(await stat(page, "WPM")) > 0);
    check("100% accuracy for exact typing", /^100/.test(await stat(page, "Accuracy")), await stat(page, "Accuracy"));
  },
  async stopwatch(k) {
    const { page, check } = k;
    await page.locator(".tg-play").click();
    await page.waitForTimeout(700);
    await page.getByRole("button", { name: /Lap/ }).click();
    await page.waitForTimeout(300);
    await page.getByRole("button", { name: /Lap/ }).click();
    await page.locator(".tg-play").click();
    const t = await page.locator(".sw-time").innerText();
    check("time advanced ~1s", /^00:0[01]\.\d\d$/.test(t), t);
    check("two laps", (await page.locator(".sw-laps tbody tr").count()) === 2);
  },
  async "countdown-timer"(k) {
    const { page, check } = k;
    await page.getByRole("spinbutton", { name: "minutes" }).fill("0");
    await page.getByRole("spinbutton", { name: "seconds" }).fill("2");
    await page.locator(".tg-play").click();
    await page.waitForTimeout(2600);
    check("rings when done", (await page.locator('.ct-ring[data-ringing="true"]').count()) === 1);
    check("tab title shows alarm", /Time's up|⏰/.test(await page.title()), await page.title());
    await page.getByRole("button", { name: "Stop alarm" }).click();
  },
  async "pomodoro-timer"(k) {
    const { page, check } = k;
    check("starts at 25:00", (await page.locator(".ct-time").innerText()) === "25:00");
    await page.locator(".tg-play").click();
    await page.waitForTimeout(1300);
    check("counts down", /24:5\d/.test(await page.locator(".ct-time").innerText()));
    check("title updates", /Focus/.test(await page.title()));
    await page.getByRole("button", { name: "Skip" }).click();
    check("skip moves to a break", /break/i.test(await page.locator(".ct-ring span").innerText()));
  },
};
