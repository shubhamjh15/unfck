"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { I } from "@/components/icons";

/**
 * The enemy: generic dark-pattern dialogs every "free" tool site throws at you.
 * They drop in, the acid bar strikes each one out, they fall away, and what's
 * left is the file you wanted. Generic on purpose: no real brand is imitated.
 */
const EASE_OUT = "cubic-bezier(.16,1,.3,1)";
const EASE_IN = "cubic-bezier(.55,0,.85,.3)";
const ROT = [-4, 3, -2, 2.5];

export function BullshitStack() {
  const stage = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const running = useRef<Animation[]>([]);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const play = useCallback((instant = false) => {
    const root = stage.current;
    if (!root) return;
    running.current.forEach((a) => a.cancel());
    timers.current.forEach(clearTimeout);
    running.current = [];
    timers.current = [];
    setReady(false);
    const cards = Array.from(root.querySelectorAll<HTMLElement>(".dp"));
    const done = root.querySelector<HTMLElement>(".done")!;
    const reduce = instant || matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce) {
      // Static final frame: every dialog struck, the file on top.
      cards.forEach((c, k) => {
        c.style.opacity = "0.35";
        c.style.transform = `rotate(${ROT[k]}deg)`;
        c.querySelector<HTMLElement>(".dp__strike")!.style.transform = "scaleX(1) rotate(-3deg)";
      });
      done.style.opacity = "1";
      done.style.transform = "none";
      setReady(true);
      return;
    }
    cards.forEach((c) => {
      c.style.opacity = "0";
      c.querySelector<HTMLElement>(".dp__strike")!.style.transform = "scaleX(0) rotate(-3deg)";
    });
    done.style.opacity = "0";
    const anim = (el: Element, k: Keyframe[], o: KeyframeAnimationOptions) => {
      const a = el.animate(k, { fill: "forwards", ...o });
      running.current.push(a);
      return a;
    };
    // 1. dialogs drop in
    cards.forEach((c, k) => anim(c, [{ opacity: 0, transform: `translateY(-28px) rotate(${ROT[k] * 2}deg)` }, { opacity: 1, transform: `translateY(0) rotate(${ROT[k]}deg)` }], { duration: 520, delay: 250 + k * 130, easing: EASE_OUT }));
    // 2. struck out top-down (last dropped = top of the pile), then each falls away
    const order = [...cards].reverse();
    let t = 250 + cards.length * 130 + 650;
    order.forEach((c, j) => {
      const k = cards.indexOf(c);
      const bar = c.querySelector(".dp__strike")!;
      anim(bar, [{ transform: "scaleX(0) rotate(-3deg)" }, { transform: "scaleX(1) rotate(-3deg)" }], { duration: 300, delay: t, easing: "cubic-bezier(.3,.7,.4,1)" });
      anim(c, [{ opacity: 1, transform: `translateY(0) rotate(${ROT[k]}deg)` }, { opacity: 0, transform: `translateY(150px) rotate(${ROT[k] + (j % 2 ? 9 : -9)}deg)` }], { duration: 460, delay: t + 380, easing: EASE_IN });
      t += 420;
    });
    // 3. what you actually wanted
    anim(done, [{ opacity: 0, transform: "scale(.96)" }, { opacity: 1, transform: "scale(1)" }], { duration: 480, delay: t + 300, easing: EASE_OUT });
    timers.current.push(setTimeout(() => setReady(true), t + 800));
  }, []);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    // start when visible (on load for desktop, on scroll-in for mobile)
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          play();
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    const t = timers.current;
    const r = running.current;
    return () => {
      io.disconnect();
      t.forEach(clearTimeout);
      r.forEach((a) => a.cancel());
    };
  }, [play]);

  return (
    <div className="bs" aria-label="Illustration: sign-up walls, upgrade prompts and countdowns get crossed out, leaving just your finished file.">
      <div className="bs__stage" ref={stage} aria-hidden="true">
        <div className="dp dp--1">
          <span className="dp__x">✕</span>
          <p className="dp__title">Create an account to download</p>
          <p className="dp__body">Sign up free to access your converted file.</p>
          <div className="dp__row">
            <span className="dp__btn">Sign up</span>
            <span className="dp__btn dp__btn--ghost">Log in</span>
          </div>
          <span className="dp__strike" />
        </div>
        <div className="dp dp--2">
          <span className="dp__x">✕</span>
          <p className="dp__title">You've reached your daily limit</p>
          <p className="dp__body">Free plan: 2 files per day. Come back tomorrow, or upgrade.</p>
          <div className="dp__row">
            <span className="dp__btn">See plans</span>
          </div>
          <span className="dp__strike" />
        </div>
        <div className="dp dp--3">
          <span className="dp__x">✕</span>
          <p className="dp__title">Your file will be ready in 0:59</p>
          <p className="dp__body">Skip the queue with Premium.</p>
          <div className="dp__bar">
            <span />
          </div>
          <span className="dp__strike" />
        </div>
        <div className="dp dp--4">
          <span className="dp__x">✕</span>
          <p className="dp__title">Remove the watermark?</p>
          <p className="dp__price">
            $12<small> / month, billed yearly</small>
          </p>
          <div className="dp__row">
            <span className="dp__btn">Upgrade to Pro</span>
          </div>
          <span className="dp__strike" />
        </div>
        <div className="done">
          <p className="done__gone">
            <s>Sign-up wall</s>
            <s>Daily limit</s>
            <s>59 s queue</s>
            <s>$12 / month</s>
          </p>
          <div className="done__file">
            <span className="done__icon">PDF</span>
            <span>
              <span className="done__name" style={{ display: "block" }}>
                merged.pdf
              </span>
              <span className="done__meta">12 pages · 1.2 MB</span>
            </span>
            <span className="done__dl">
              <I.download size={20} />
            </span>
          </div>
          <div className="done__foot">
            <span>Done in 0.8 s</span>
            <b>On your device</b>
          </div>
        </div>
      </div>
      <button type="button" className="bs__replay" data-ready={ready} onClick={() => play()} tabIndex={ready ? 0 : -1}>
        ↻ Do it again
      </button>
    </div>
  );
}
