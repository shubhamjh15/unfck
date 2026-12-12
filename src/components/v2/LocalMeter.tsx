"use client";

import * as Popover from "@radix-ui/react-popover";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { egressBytes, installEgressMeter, onEgress } from "@/runtime/egress";

function fmt(n: number) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(n < 10240 ? 1 : 0)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}

/**
 * The LOCAL meter (DESIGN-PLAN §8.1). A live instrument reading, not a claim: it counts the bytes
 * this tab has sent to any server since it opened. It pulses when a tool starts working, and opens
 * a short note on exactly what it measures.
 */
export function LocalMeter({ variant = "bar" }: { variant?: "bar" | "line" }) {
  const [bytes, setBytes] = useState(0);
  const dot = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    installEgressMeter();
    setBytes(egressBytes());
    const off = onEgress(setBytes);
    const pulse = () => {
      const d = dot.current;
      if (!d) return;
      d.removeAttribute("data-pulse");
      void d.offsetWidth; // restart the animation
      d.setAttribute("data-pulse", "");
    };
    addEventListener("unfck:local-run", pulse);
    return () => {
      off();
      removeEventListener("unfck:local-run", pulse);
    };
  }, []);

  const reading = fmt(bytes);
  return (
    <Popover.Root>
      <Popover.Trigger className={`meter meter--${variant}`} data-sent={bytes > 0 || undefined} aria-label={`Local meter: ${reading} sent from this tab. What this measures`}>
        <span className="meter__dot" ref={dot} aria-hidden="true" />
        <span className="meter__word" aria-hidden="true">
          Local
        </span>
        <span className="meter__sep" aria-hidden="true">
          ·
        </span>
        <span className="meter__val num" aria-hidden="true">
          {reading}
        </span>
        <span className="meter__unit" aria-hidden="true">
          uploaded
        </span>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content className="pop meter-pop" sideOffset={10} align="end" collisionPadding={12}>
          <p className="meter-pop__big num">{reading}</p>
          <p className="meter-pop__lead">sent from this tab since it opened.</p>
          <p>
            This meter wraps the browser’s own <code>fetch</code>, <code>XMLHttpRequest</code> and <code>sendBeacon</code> and adds up every byte any of them sends. Tools read your files in this tab, so the reading stays at 0&nbsp;B however much you process.
          </p>
          <p>Check it yourself: open your browser’s developer tools, choose the Network tab and run any tool.</p>
          <Link href="/privacy" className="ulink">
            How UNFCK handles your data
          </Link>
          <Popover.Arrow className="pop__arrow" width={12} height={6} />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
