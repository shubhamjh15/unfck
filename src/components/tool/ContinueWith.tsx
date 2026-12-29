"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { I } from "@/components/icons";
import { handoffFiles, lastOutput, setHandoff } from "@/runtime/handoff";

export interface NextTool {
  id: string;
  name: string;
  description: string;
  accept?: string;
  maxFiles?: number;
}

/**
 * "Continue with" (DESIGN-PLAN §3b): the next tools for this result. Once a file tool has produced
 * output, a link to a tool that accepts it carries the files over (in memory, never uploaded).
 */
export function ContinueWith({ tools }: { tools: NextTool[] }) {
  const [ready, setReady] = useState<File[] | null>(null);
  useEffect(() => {
    const on = () => setReady(lastOutput());
    on();
    addEventListener("unfck:output", on);
    return () => removeEventListener("unfck:output", on);
  }, []);
  if (!tools.length) return null;
  const transferable = tools.some(t => handoffFiles(t, ready).length);
  return (
    <nav className="next" aria-labelledby="next-h">
      <div className="next__head">
        <h2 className="next__title" id="next-h">
          Continue with
        </h2>
        {transferable && <p className="next__hint">Links marked with a file open your result in this tab. The file stays on your device.</p>}
      </div>
      <ul className="next__list">
        {tools.map((t) => {
          const carry = handoffFiles(t, ready);
          return (
            <li key={t.id}>
              <Link href={`/tools/${t.id}`} prefetch={false} onNavigate={() => setHandoff(carry, t.id)} className="next__link">
                <span className="next__name">
                  {t.name}
                  {carry.length ? <span className="next__carry label">+ {carry.length === 1 ? "your file" : `${carry.length} files`}</span> : null}
                </span>
                <span className="next__desc">{t.description}</span>
                <I.arrow size={18} className="next__arrow" />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
