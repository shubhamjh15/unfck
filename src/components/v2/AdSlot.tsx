"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ADS, type AdSize } from "@/config/ads";
import { SITE, supportExternal, supportHref } from "@/config/site";
import { I } from "@/components/icons";
import "@/app/v2/ads.css";

const KEY = "unfck:ads";
type Choice = "on" | "off" | "ask" | "wait";

const listeners = new Set<() => void>();
const subscribe = (l: () => void) => {
  listeners.add(l);
  addEventListener("storage", l);
  return () => {
    listeners.delete(l);
    removeEventListener("storage", l);
  };
};

/** Europe needs a yes before anything that may set cookies loads. Judged by the device's time zone. */
function needsConsent() {
  try {
    return /^(Europe\/|Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)|Asia\/(Nicosia|Famagusta)|Arctic\/)/.test(Intl.DateTimeFormat().resolvedOptions().timeZone);
  } catch {
    return true;
  }
}
let memory: "on" | "off" | null = null; // the choice still holds for this visit when storage is blocked
function choice(): Choice {
  // our own test runs must never count as ad views; the network bans automated traffic
  if (navigator.webdriver && !ADS.preview) return "off";
  if (!needsConsent()) return "on"; // the choice is only offered, and only kept, where consent is required
  let v: string | null = memory;
  try {
    v = localStorage.getItem(KEY) ?? memory;
  } catch {
    /* storage blocked */
  }
  if (v === "on" || v === "off") return v;
  return "ask";
}
function choose(v: "on" | "off") {
  memory = v;
  try {
    localStorage.setItem(KEY, v);
  } catch {
    /* storage blocked */
  }
  listeners.forEach((l) => l());
}

function useAdChoice() {
  return useSyncExternalStore<Choice>(subscribe, choice, () => "wait");
}

interface SlotProps {
  kind: "banner" | "box";
  /** a further ad on the same page: the first one asks for consent and carries the note */
  more?: boolean;
  /** the page already pads its content */
  flush?: boolean;
}

/** One labelled ad, always outside the tool. The space is reserved, so nothing moves when it loads. */
export function AdSlot(props: SlotProps) {
  return ADS.live ? <Slot {...props} /> : null;
}

function Slot({ kind, more, flush }: SlotProps) {
  const state = useAdChoice();
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<AdSize | "none" | null>(null); // null until measured
  useEffect(() => {
    if (!box.current) return; // hidden while the banner asks: keep the size already measured
    const w = box.current.clientWidth;
    // ad sizes are fixed: pick the one that fits, never scale it
    setSize(kind === "box" ? (w >= 300 ? "300x250" : "none") : w >= 728 ? "728x90" : w >= 320 ? "320x50" : "none");
  }, [kind, state]);
  // the frame says "ready" as it opens and "blocked" if the ad code fails; an ad blocker leaves it silent
  const frame = useRef<HTMLIFrameElement>(null);
  const ready = useRef(false);
  const [blocked, setBlocked] = useState(false);
  useEffect(() => {
    const hear = (e: MessageEvent) => {
      if (!frame.current || e.source !== frame.current.contentWindow) return;
      if (e.data === "unfck-ad:ready") ready.current = true;
      if (e.data === "unfck-ad:blocked") setBlocked(true);
    };
    addEventListener("message", hear);
    return () => removeEventListener("message", hear);
  }, []);
  // no room for a real size, ads declined, or the banner above is already asking
  if (state === "off" || size === "none" || (state === "ask" && (more || kind === "box"))) return null;
  const [w, h] = (size ?? "0x0").split("x").map(Number);
  return (
    <aside className={`ad ad--${kind}${flush ? " ad--flush" : ""}`} aria-label={blocked ? "Support UNFCK" : "Advertisement"}>
      <div className="ad__top">
        <span>{blocked ? "Keep UNFCK free" : "Advertisement"}</span>
      </div>
      <div className="ad__box" ref={box}>
        {state === "ask" && (
          <div className="ad__ask">
            <p>Ads help keep UNFCK free. {ADS.network} shows them and may use cookies.</p>
            <div>
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => choose("on")}>
                Allow ads
              </button>
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => choose("off")}>
                No ads
              </button>
            </div>
          </div>
        )}
        {state === "on" && blocked && (
          <p className="ad__thanks">
            No ad here right now.{" "}
            <a href={supportHref()} {...(supportExternal() ? { target: "_blank", rel: "noopener" } : {})}>
              {SITE.supportLabel}
            </a>
          </p>
        )}
        {state === "on" && size && !blocked && (
          <iframe
            ref={frame}
            onLoad={() => setTimeout(() => !ready.current && setBlocked(true), 1500)}
            title="Advertisement"
            src={`${ADS.frame}/${size}`}
            width={w}
            height={h}
            loading="lazy"
            // the frame is another origin: scripts run there, but it cannot navigate this page or start downloads
            sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
          />
        )}
      </div>
      {state !== "ask" && !more && (
        <p className="ad__note" data-blank={blocked || undefined}>
          Shown by {ADS.network}, which may use cookies. It can&rsquo;t see your files. <a href="/privacy#ads">How ads work here</a>
        </p>
      )}
    </aside>
  );
}

const POP = "unfck:adpop"; // this visit only: how many times it opened, or "closed"
const POP_WAIT = 2500;
const POP_MAX = 3;

function popSize(): AdSize | null {
  if (innerHeight < 600 || innerWidth < 320) return null;
  return innerWidth >= 1100 ? "300x250" : innerWidth >= 760 ? "728x90" : "320x50";
}

/**
 * The one ad that opens by itself: a card in the corner, or a slim bar on small screens.
 * It never covers the page (Google marks down pop-ups that do). It appears only once an ad has really loaded and its corner is free,
 * leaves as soon as someone starts using the tool or scrolls another ad under it, and once closed stays closed for the visit.
 */
export function AdPop() {
  return ADS.live ? <Pop /> : null;
}

function Pop() {
  const state = useAdChoice();
  const frame = useRef<HTMLIFrameElement>(null);
  const [size, setSize] = useState<AdSize | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (state !== "on") return;
    let opened = 0;
    try {
      const v = sessionStorage.getItem(POP);
      if (v === "closed") return;
      opened = Number(v) || 0;
    } catch {
      return; // it could not remember being closed, so it never opens
    }
    if (opened >= POP_MAX) return;
    const wait = setTimeout(() => setSize(popSize()), POP_WAIT);
    let loaded = false;
    let up = false;
    const leave = () => {
      clearTimeout(wait);
      loaded = up = false;
      setSize(null);
      setShown(false);
    };
    const working = (e: Event) => {
      if (e.target instanceof Element && e.target.closest(".tp__work")) leave();
    };
    // one ad must never sit on top of another
    const overlaps = () => {
      const a = frame.current?.parentElement?.getBoundingClientRect();
      return !!a && [...document.querySelectorAll(".ad__box")].some((x) => {
        const r = x.getBoundingClientRect();
        return r.bottom > a.top && r.top < a.bottom && r.right > a.left && r.left < a.right;
      });
    };
    // loaded while another ad sits in its corner: it waits, and opens once that ad has scrolled away
    const moved = () => {
      if (!loaded) return;
      if (overlaps()) {
        if (up) leave();
        return;
      }
      if (up) return;
      up = true;
      setShown(true);
      try {
        sessionStorage.setItem(POP, String(opened + 1));
      } catch {
        /* storage full */
      }
    };
    const hear = (e: MessageEvent) => {
      if (!frame.current || e.source !== frame.current.contentWindow) return;
      if (e.data === "unfck-ad:blocked") leave();
      if (e.data === "unfck-ad:loaded") {
        loaded = true;
        moved();
      }
    };
    const events = ["pointerdown", "keydown", "drop", "paste"] as const;
    events.forEach((n) => document.addEventListener(n, working, true));
    addEventListener("message", hear);
    addEventListener("scroll", moved, { passive: true });
    addEventListener("resize", moved);
    return () => {
      leave();
      removeEventListener("scroll", moved);
      removeEventListener("resize", moved);
      events.forEach((n) => document.removeEventListener(n, working, true));
      removeEventListener("message", hear);
    };
  }, [state]);
  if (!size) return null;
  const [w, h] = size.split("x").map(Number);
  return (
    <aside className="adpop" data-size={size} data-shown={shown || undefined} aria-label="Advertisement" inert={!shown}>
      <div className="adpop__top">
        <span>Advertisement</span>
        <button
          type="button"
          onClick={() => {
            setSize(null);
            setShown(false);
            try {
              sessionStorage.setItem(POP, "closed");
            } catch {
              /* storage blocked */
            }
          }}
        >
          Close
          <I.close size={16} />
        </button>
      </div>
      <iframe ref={frame} title="Advertisement" src={`${ADS.frame}/${size}`} width={w} height={h} sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox" />
    </aside>
  );
}

/** The same choice on the privacy page: consent has to be as easy to take back as to give. */
export function AdChoice() {
  const state = useAdChoice();
  if (!ADS.live || state === "wait" || !needsConsent()) return null;
  return (
    <div className="info__clear">
      <button type="button" className="btn btn--ghost" onClick={() => choose(state === "on" ? "off" : "on")}>
        {state === "on" ? "Turn ads off in this browser" : "Allow ads in this browser"}
      </button>
      <span role="status">{state === "on" ? "Ads are on." : "Ads are off."}</span>
    </div>
  );
}
