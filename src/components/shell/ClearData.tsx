"use client";

import { useState } from "react";
import { clearLocal } from "@/runtime/local";

/** Removes every UNFCK key from this browser's local storage. */
export function ClearData() {
  const [done, setDone] = useState<number | null>(null);
  return (
    <div className="info__clear">
      <button
        type="button"
        className="btn btn--ghost"
        onClick={() => {
          let n = 0;
          try {
            for (const k of Object.keys(localStorage)) if (k.startsWith("unfck:")) {
              localStorage.removeItem(k);
              n++;
            }
          } catch {
            /* storage blocked */
          }
          clearLocal();
          setDone(n);
        }}
      >
        Clear everything UNFCK stored in this browser
      </button>
      {done !== null && <span role="status">{done ? `Removed ${done} item${done === 1 ? "" : "s"}.` : "Nothing was stored."}</span>}
    </div>
  );
}
