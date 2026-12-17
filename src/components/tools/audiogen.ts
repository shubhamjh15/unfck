/**
 * Sound synthesis shared by the Tone Generator, the Metronome and the unfck-tools package (which
 * renders the same graphs offline to WAV).
 */

/** Build a looping noise buffer (white, pink via Voss-McCartney filter, brown via integration). */
export function noiseBuffer(ctx: BaseAudioContext, kind: "white" | "pink" | "brown") {
  const len = ctx.sampleRate * 4;
  const b = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch);
    let b0 = 0,
      b1 = 0,
      b2 = 0,
      b3 = 0,
      b4 = 0,
      b5 = 0,
      b6 = 0,
      last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      if (kind === "white") d[i] = w * 0.5;
      else if (kind === "pink") {
        b0 = 0.99886 * b0 + w * 0.0555179;
        b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.969 * b2 + w * 0.153852;
        b3 = 0.8665 * b3 + w * 0.3104856;
        b4 = 0.55 * b4 + w * 0.5329522;
        b5 = -0.7616 * b5 - w * 0.016898;
        d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11;
        b6 = w * 0.115926;
      } else {
        last = (last + 0.02 * w) / 1.02;
        d[i] = last * 3.5;
      }
    }
  }
  return b;
}

export type ClickKind = "accent" | "beat" | "sub";
export type ClickSound = "click" | "wood" | "beep";

/** One metronome click at time t, into dest (the live speakers or an offline render). */
export function metronomeClick(ctx: BaseAudioContext, dest: AudioNode, t: number, kind: ClickKind, sound: ClickSound, vol: number) {
      const g = ctx.createGain();
  const lvl = ((vol / 100) ** 2) * (kind === "sub" ? 0.45 : 1);
  g.connect(dest);
  if (sound === "wood") {
    const s = ctx.createBufferSource();
    const len = Math.floor(ctx.sampleRate * 0.04);
    const b = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.12));
    s.buffer = b;
    const f = ctx.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.value = kind === "accent" ? 2400 : 1700;
    f.Q.value = 6;
    g.gain.value = lvl * 3;
    s.connect(f).connect(g);
    s.start(t);
    return;
  }
  const o = ctx.createOscillator();
  o.type = sound === "beep" ? "sine" : "square";
  o.frequency.value = kind === "accent" ? 1600 : kind === "beat" ? 1000 : 800;
  const len = sound === "beep" ? 0.08 : 0.03;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(lvl * (sound === "beep" ? 0.6 : 0.35), t + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(g);
  o.start(t);
  o.stop(t + len + 0.01);
}
