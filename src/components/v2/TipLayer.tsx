"use client";

import { useEffect, useRef, useState } from "react";

type Tip = { text: string; kbd?: string; x: number; y: number; below: boolean };

/** Elements that get a hover label: anything with data-tip, and icon-only buttons by their aria-label. */
const SEL = "[data-tip], button[aria-label], a.iconbtn[aria-label]";

function label(el: HTMLElement): { text: string; kbd?: string } | null {
  const text = el.dataset.tip || el.getAttribute("aria-label") || "";
  if (!text.trim()) return null;
  // icon-only buttons only: a button that already shows its words needs no label
  if (!el.dataset.tip && (el.textContent ?? "").replace(/\s+/g, "").length > 2) return null;
  return { text: text.replace(/\s*\([^)]{1,12}\)$/, ""), kbd: el.dataset.kbd };
}

/**
 * One tooltip for the whole site, drawn in a fixed layer so no toolbar or scroller can clip it.
 * Shows after a short intent delay on hover, at once on keyboard focus, hides on leave, press,
 * scroll or Escape. Works for every studio button (data-tip, data-kbd) and every icon-only button.
 */
export function TipLayer() {
  const [tip, setTip] = useState<Tip | null>(null);
  const timer = useRef(0);
  const cur = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const show = (el: HTMLElement, delay: number) => {
      const l = label(el);
      if (!l) return;
      cur.current = el;
      clearTimeout(timer.current);
      timer.current = window.setTimeout(() => {
        if (cur.current !== el || !el.isConnected) return;
        const r = el.getBoundingClientRect();
        // below by default (toolbars sit at the top); above for bottom docks or when there is no room
        const below = !el.closest(".st-dock") && r.bottom + 48 < innerHeight;
        setTip({ ...l, x: r.left + r.width / 2, y: below ? r.bottom + 8 : r.top - 8, below });
      }, delay);
    };
    const hide = () => {
      clearTimeout(timer.current);
      cur.current = null;
      setTip(null);
    };
    const over = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const el = (e.target as Element | null)?.closest<HTMLElement>(SEL);
      if (el && el !== cur.current) show(el, 350);
      else if (!el && cur.current) hide();
    };
    const focus = (e: FocusEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>(SEL);
      if (el && (e.target as HTMLElement).matches(":focus-visible")) show(el, 0);
    };
    const key = (e: KeyboardEvent) => e.key === "Escape" && hide();
    addEventListener("pointerover", over);
    addEventListener("pointerdown", hide);
    addEventListener("focusin", focus);
    addEventListener("focusout", hide);
    addEventListener("scroll", hide, true);
    addEventListener("keydown", key);
    return () => {
      removeEventListener("pointerover", over);
      removeEventListener("pointerdown", hide);
      removeEventListener("focusin", focus);
      removeEventListener("focusout", hide);
      removeEventListener("scroll", hide, true);
      removeEventListener("keydown", key);
    };
  }, []);

  if (!tip) return null;
  const left = Math.max(8, Math.min(innerWidth - 8, tip.x));
  return (
    <div className="tiplayer" role="presentation" data-below={tip.below || undefined} style={{ left, top: tip.y }}>
      <span>{tip.text}</span>
      {tip.kbd ? <kbd>{tip.kbd}</kbd> : null}
    </div>
  );
}
