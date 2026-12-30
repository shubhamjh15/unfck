"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ADS, type AdSize } from "@/config/ads";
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
  let v: string | null = memory;
  try {
    v = localStorage.getItem(KEY) ?? memory;
  } catch {
    /* storage blocked */
  }
  if (v === "on" || v === "off") return v;
  return needsConsent() ? "ask" : "on";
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

/** One labelled ad, always outside the tool. The space is reserved, so nothing moves when it loads. */
export function AdSlot({ kind }: { kind: "banner" | "box" }) {
  return ADS.live ? <Slot kind={kind} /> : null;
}

function Slot({ kind }: { kind: "banner" | "box" }) {
  const state = useAdChoice();
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<AdSize | "none" | null>(null); // null until measured
  useEffect(() => {
    if (!box.current) return; // hidden while the banner asks: keep the size already measured
    const w = box.current.clientWidth;
    // ad sizes are fixed: pick the one that fits, never scale it
    setSize(kind === "box" ? (w >= 300 ? "300x250" : "none") : w >= 728 ? "728x90" : w >= 320 ? "320x50" : "none");
  }, [kind, state]);
  // no room for a real size, ads turned off, or the banner above is already asking
  if (state === "off" || size === "none" || (state === "ask" && kind === "box")) return null;
  const [w, h] = (size ?? "0x0").split("x").map(Number);
  return (
    <aside className={`ad ad--${kind}`} aria-label="Advertisement">
      <div className="ad__top">
        <span>Advertisement</span>
        {state === "on" && (
          <button type="button" onClick={() => choose("off")}>
            Turn ads off
          </button>
        )}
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
        {state === "on" && size && (
          <iframe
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
      {state !== "ask" && (
        <p className="ad__note">
          Shown by {ADS.network}, which may use cookies. It can&rsquo;t see your files. <a href="/privacy#ads">How ads work here</a>
        </p>
      )}
    </aside>
  );
}

/** The same choice on the privacy page, so it can be changed later. */
export function AdChoice() {
  const state = useAdChoice();
  if (!ADS.live || state === "wait") return null;
  return (
    <div className="info__clear">
      <button type="button" className="btn btn--ghost" onClick={() => choose(state === "on" ? "off" : "on")}>
        {state === "on" ? "Turn ads off in this browser" : "Allow ads in this browser"}
      </button>
      <span role="status">{state === "on" ? "Ads are on." : "Ads are off."}</span>
    </div>
  );
}
