"use client";

import { useEffect } from "react";

/**
 * Hero entrance. Content is visible by default; an inline script sets
 * html[data-anim="on"] only when motion is allowed, and a 2.5 s failsafe
 * removes it if this script never runs.
 */
export function IntroMotion() {
  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.anim !== "on") return;
    const ease = "cubic-bezier(.16,1,.3,1)";
    const all: Animation[] = [];
    const go = (sel: string, k: Keyframe[], base: number, stagger: number, dur: number) =>
      document.querySelectorAll(sel).forEach((el, i) => all.push(el.animate(k, { duration: dur, delay: base + i * stagger, easing: ease, fill: "both" })));
    const start = () => {
      go(".hero .js-rise", [{ transform: "translateY(105%)" }, { transform: "translateY(0)" }], 0, 90, 950);
      go(".hero .fstrike__bar, .lnav .wordmark__bar", [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], 650, 0, 520);
      go(".hero .js-fade", [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "translateY(0)" }], 420, 70, 650);
      Promise.all(all.map((a) => a.finished)).then(() => {
        delete html.dataset.anim;
        (window as unknown as { __introDone?: boolean }).__introDone = true;
        all.forEach((a) => a.cancel());
      });
    };
    (document.fonts?.ready ?? Promise.resolve()).then(start);
  }, []);
  return null;
}

/** Inline, render-blocking: decide about motion before first paint. */
export const INTRO_SCRIPT = `(function(){try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var h=document.documentElement;h.dataset.anim='on';setTimeout(function(){if(!window.__introDone){delete h.dataset.anim}},2500)}}catch(e){}})();`;
