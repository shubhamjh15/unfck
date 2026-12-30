import type { CSSProperties } from "react";

/**
 * Tools with their own interface load a moment after the page. These are their measured heights
 * on a phone, a tablet and a desktop, held open until then so the page below doesn't jump.
 */
const HEIGHT: Record<string, [number, number, number]> = {
  "webcam-test": [888, 804, 926],
  "tone-generator": [1234, 722, 706],
  "speaker-test": [1081, 553, 526],
  "refresh-rate-test": [1025, 813, 860],
  "pomodoro-timer": [1156, 928, 900],
  "online-protractor": [1382, 1337, 1332],
  "mouse-tester": [1373, 1091, 1055],
  "mic-test": [907, 758, 722],
  metronome: [1033, 721, 772],
  "keyboard-tester": [958, 808, 770],
  "color-studio": [2155, 1489, 1414],
  "online-ruler": [1019, 903, 866],
  "online-tuner": [771, 704, 666],
  "typing-test": [728, 508, 543],
  "countdown-timer": [793, 662, 674],
  "dice-roller": [681, 585, 557],
  "reaction-time-test": [670, 524, 555],
  "bpm-tapper": [655, 561, 530],
  "dead-pixel-test": [613, 537, 550],
  "coin-flip": [519, 511, 526],
  "webcam-recorder": [494, 672, 859],
  "screen-recorder": [446, 672, 859],
  "screen-info": [459, 245, 258],
  stopwatch: [334, 282, 314],
  "voice-recorder": [244, 251, 264],
  "image-compare": [204, 211, 224],
  "signature-maker": [196, 164, 158],
};

export function holdStyle(id: string): CSSProperties | undefined {
  const h = HEIGHT[id];
  return h && ({ "--hold-s": `${h[0]}px`, "--hold-m": `${h[1]}px`, "--hold-l": `${h[2]}px` } as CSSProperties);
}
