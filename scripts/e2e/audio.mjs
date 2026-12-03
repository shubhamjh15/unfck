/** 3 s stereo 44.1 kHz WAV: 440 Hz left, 660 Hz right, half amplitude, with 0.5 s of silence at each end. */
export function makeWav(secs = 3, sr = 44100) {
  const n = secs * sr;
  const buf = Buffer.alloc(44 + n * 4);
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + n * 4, 4);
  buf.write("WAVE", 8);
  buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(sr, 24);
  buf.writeUInt32LE(sr * 4, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    const on = t > 0.5 && t < secs - 0.5 ? 0.5 : 0;
    buf.writeInt16LE(Math.round(Math.sin(2 * Math.PI * 440 * t) * on * 32767), 44 + i * 4);
    buf.writeInt16LE(Math.round(Math.sin(2 * Math.PI * 660 * t) * on * 32767), 46 + i * 4);
  }
  return buf;
}

export default {
  async "audio-editor"(k) {
    const { page, check } = k;
    const [chooser] = await Promise.all([page.waitForEvent("filechooser"), page.getByRole("button", { name: /^Open a file/ }).click()]);
    await chooser.setFiles({ name: "tone.wav", mimeType: "audio/wav", buffer: makeWav() });
    await page.waitForSelector(".ae-wave canvas");
    await page.waitForTimeout(400);
    const st = async () => (await page.locator(".st-status").innerText()).replace(/\s+/g, " ");
    check("decodes 3 s stereo", /Length 0:03\.00/.test(await st()) && /44\.1 kHz · 2 ch/.test(await st()), await st());
    check("peak -6 dB", /Peak -6\.0 dB/.test(await st()), await st());
    check("waveform drawn", await k.canvasNonBlank(".ae-wave canvas"));
    // select the middle third and cut it
    await k.dragOn(".ae-wave", 0.3333, 0.5, 0.6667, 0.5, { steps: 6 });
    check("selection made (~1 s)", /Selection 0:0[01]\.\d\d/.test(await st()), await st());
    const selSecs = parseFloat((await st()).match(/Selection 0:(\d\d\.\d\d)/)[1]);
    await page.keyboard.press("Control+x");
    const after = parseFloat((await st()).match(/Length 0:(\d\d\.\d\d)/)[1]);
    check("cut removes exactly the selection", Math.abs(after - (3 - selSecs)) < 0.011, `${after} vs ${3 - selSecs}`);
    await page.keyboard.press("Control+z");
    check("undo restores 3 s", /Length 0:03\.00/.test(await st()));
    // normalize whole file
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "Normalize" }).click();
    await page.waitForTimeout(300);
    check("normalize to -1 dB", /Peak -1\.0 dB/.test(await st()), await st());
    await page.getByRole("button", { name: "Trim silence at start/end" }).click();
    await page.waitForTimeout(300);
    check("silence trimmed (~2.1 s)", /Length 0:02\.[01]\d/.test(await st()), await st());
    await page.getByRole("button", { name: "To mono" }).click();
    await page.waitForTimeout(200);
    check("mono", /mono/.test(await st()));
    await page.getByRole("slider", { name: /Speed/ }).fill("2");
    await page.getByRole("button", { name: "Apply speed" }).click();
    await page.waitForTimeout(800);
    check("2x speed halves length (~1.05 s)", /Length 0:01\.0\d/.test(await st()), await st());
    await k.shot("01");
    // export mp3
    let [dl] = await Promise.all([page.waitForEvent("download", { timeout: 60000 }), page.getByRole("button", { name: /Download MP3/ }).click()]);
    let buf = (await import("node:fs")).readFileSync(await dl.path());
    const b = [...buf.subarray(0, 3)];
    check("MP3 export", (b[0] === 0x49 && b[1] === 0x44) || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0), `${buf.length}B`);
    await page.getByRole("radiogroup", { name: "Audio format" }).getByRole("radio", { name: "WAV" }).click();
    [dl] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: /Download WAV/ }).click()]);
    buf = (await import("node:fs")).readFileSync(await dl.path());
    check("WAV export header", buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WAVE" && buf.readUInt16LE(22) === 1, `${buf.length}B ch=${buf.readUInt16LE(22)}`);
  },
};
