"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SearchResults } from "@/components/app/SearchResults";
import { useCatalog, useSearchBox } from "@/components/app/useSearch";
import { DIAGRAMS } from "./Diagrams";

/**
 * A command bar that types real queries on its own; each one assembles its
 * blueprint below. Click into it and it becomes a real search.
 */
export function CommandHero() {
  const router = useRouter();
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState("");
  const [user, setUser] = useState(false);
  const [drawKey, setDrawKey] = useState(0);
  const { engine, want } = useCatalog();
  const box = useSearchBox(engine, { limit: 6, onPick: (it) => router.push(`/tools/${it.id}`) });
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (user) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const q = DIAGRAMS[idx].q;
    if (reduce) {
      setTyped(q);
      return;
    }
    let k = 0;
    setTyped("");
    const t = setInterval(() => {
      k++;
      setTyped(q.slice(0, k));
      if (k >= q.length) {
        clearInterval(t);
        setDrawKey((n) => n + 1);
      }
    }, 70);
    const next = setTimeout(() => setIdx((i) => (i + 1) % DIAGRAMS.length), q.length * 70 + 4200);
    return () => {
      clearInterval(t);
      clearTimeout(next);
    };
  }, [idx, user]);

  const D = DIAGRAMS[idx];
  return (
    <div className="b-cmd">
      <form
        className="b-bar"
        onSubmit={(e) => {
          e.preventDefault();
          if (user && box.list[box.active]) router.push(`/tools/${box.list[box.active].id}`);
          else if (!user) router.push(`/tools/${D.id}`);
        }}
      >
        <span className="b-bar__prompt" aria-hidden="true">
          unfck ›
        </span>
        <input
          ref={input}
          value={user ? box.q : typed}
          onFocus={() => {
            want();
            if (!user) {
              setUser(true);
              box.setQ("");
            }
          }}
          onChange={(e) => box.setQ(e.target.value)}
          onKeyDown={box.onKeyDown}
          aria-label="Search tools"
          className={user ? "" : "is-auto"}
          size={user ? undefined : Math.max(1, typed.length)}
          placeholder="what do you need?"
          autoComplete="off"
          spellCheck={false}
        />
        {!user && <span className="b-bar__caret" aria-hidden="true" />}
        {!user && <span className="b-bar__spacer" />}
        <button type="submit" className="b-bar__go">
          ↵
        </button>
        {user && box.q.trim() && (
          <div className="b-bar__results">
            <SearchResults id="b-results" q={box.q} results={box.results} suggestions={box.suggestions} active={box.active} setActive={box.setActive} loading={!engine} />
          </div>
        )}
      </form>
      <div className="b-stage" key={drawKey} aria-live="polite">
        <D.C />
        <Link href={`/tools/${D.id}`} className="b-open">
          Open {D.q} →
        </Link>
      </div>
      <div className="b-dots" role="tablist" aria-label="Examples">
        {DIAGRAMS.map((x, k) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={k === idx}
            onClick={() => {
              setUser(false);
              setIdx(k);
            }}
          >
            {x.q}
          </button>
        ))}
      </div>
    </div>
  );
}
