"use client";

import { useEffect, useRef, useState } from "react";
import type { ToolDef } from "@/registry/types";
import { loadProcessor } from "@/processors";
import { runTool } from "@/runtime/run";
import { Chip, Note, Panel, Row } from "./kit";

const SIDES = [4, 6, 8, 10, 12, 20, 100];
const SHOWN = 30;
const PIPS: Record<number, number[]> = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
const SHAPE: Record<number, string> = {
  4: "50,6 96,88 4,88",
  8: "50,3 93,50 50,97 7,50",
  10: "50,3 95,42 82,72 50,97 18,72 5,42",
  12: "50,4 96,38 79,94 21,94 4,38",
  20: "50,3 92,26 92,74 50,97 8,74 8,26",
};

function Die({ sides, value }: { sides: number; value: number | null }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      {sides === 6 ? <rect x="5" y="5" width="90" height="90" rx="18" className="dr-body" /> : sides === 100 ? <circle cx="50" cy="50" r="46" className="dr-body" /> : <polygon points={SHAPE[sides]} className="dr-body" />}
      {value === null ? null : sides === 6 ? (
        PIPS[value]?.map((p) => <circle key={p} cx={27 + (p % 3) * 23} cy={27 + Math.floor(p / 3) * 23} r="8.5" className="dr-pip" />)
      ) : (
        <text x="50" y={sides === 4 ? 74 : 62} textAnchor="middle" className="dr-num" data-long={value > 99 || undefined}>
          {value}
        </text>
      )}
    </svg>
  );
}

/** Dice you can roll, keep and re-roll. The numbers come from the same engine as the API. */
export default function DiceRoller({ tool }: { tool: ToolDef }) {
  const [count, setCount] = useState(2);
  const [sides, setSides] = useState(6);
  const [mod, setMod] = useState(0);
  const [rolls, setRolls] = useState<number[] | null>(null);
  const [kept, setKept] = useState<Set<number>>(new Set());
  const [busy, setBusy] = useState(false);
  const [log, setLog] = useState<{ name: string; total: number; rolls: number[] }[]>([]);
  const lock = useRef(false);

  const clear = () => {
    setRolls(null);
    setKept(new Set());
  };
  const allKept = !!rolls && kept.size >= rolls.length;
  const roll = async () => {
    if (lock.current || allKept) return;
    lock.current = true;
    setBusy(true);
    const n = Math.max(1, count || 1);
    const need = rolls ? n - kept.size : n;
    const out = await runTool(tool, {}, { dice: need, sides: String(sides) });
    const fresh = (out.stats![1].value.match(/\d+/g) ?? []).map(Number);
    const next = Array.from({ length: n }, (_, k) => (rolls && kept.has(k) ? rolls[k] : fresh.shift()!));
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(
      () => {
        setRolls(next);
        setLog((l) => [{ name: `${n}d${sides}${mod ? (mod > 0 ? `+${mod}` : `−${-mod}`) : ""}`, total: next.reduce((a, b) => a + b, 0) + mod, rolls: next }, ...l].slice(0, 12));
        setBusy(false);
        lock.current = false;
      },
      still ? 0 : 450,
    );
  };

  // fetch the engine up front so the first roll is as quick as the rest
  useEffect(() => {
    void loadProcessor(tool).catch(() => {});
  }, [tool]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.code !== "Space" || e.repeat || /^(INPUT|TEXTAREA|BUTTON|A|SELECT|SUMMARY)$/.test((e.target as HTMLElement).tagName)) return;
      e.preventDefault();
      void roll();
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  });

  const sum = rolls ? rolls.reduce((a, b) => a + b, 0) : 0;
  const shown = Math.min(count || 1, SHOWN);
  const step = (d: number) => {
    setCount((c) => Math.max(1, Math.min(100, (c || 1) + d)));
    clear();
  };
  return (
    <div className="dr">
      <Panel label="Dice" className="dr-stage">
        <div className="dr-table" data-busy={busy || undefined} data-many={shown > 10 || undefined}>
          {Array.from({ length: shown }, (_, k) => (
            <button
              key={k}
              type="button"
              className="dr-die"
              data-kept={kept.has(k) || undefined}
              aria-pressed={kept.has(k)}
              disabled={!rolls || busy}
              aria-label={rolls ? `Die ${k + 1}: ${rolls[k]}. Keep it for the next roll` : `Die ${k + 1}, not rolled yet`}
              style={{ "--d": `${(k % 7) * 35}ms`, "--r": `${((k * 53) % 40) - 20}deg` } as React.CSSProperties}
              onClick={() =>
                setKept((s) => {
                  const n = new Set(s);
                  if (!n.delete(k)) n.add(k);
                  return n;
                })
              }
            >
              <Die sides={sides} value={rolls ? rolls[k] : null} />
            </button>
          ))}
        </div>
        <div className="dr-total" aria-live="polite">
          {rolls && !busy ? (
            <>
              <b>{(sum + mod).toLocaleString("en-US")}</b>
              <span>
                {rolls.length > 1 || mod ? `${rolls.slice(0, 20).join(" + ")}${rolls.length > 20 ? ` + ${rolls.length - 20} more` : ""}${mod ? (mod > 0 ? ` + ${mod}` : ` − ${-mod}`) : ""}` : `d${sides}`}
              </span>
            </>
          ) : (
            <>
              <b aria-hidden="true">{busy ? "\u00a0" : "–"}</b>
              <span>{busy ? "Rolling" : "Roll to see the total"}</span>
            </>
          )}
        </div>
        <Row>
          <button type="button" className="tg-play" onClick={roll} disabled={allKept}>
            {kept.size && rolls ? `Roll the other ${rolls.length - kept.size}` : rolls ? "Roll again" : (count || 1) > 1 ? `Roll ${count} dice` : "Roll the die"}
          </button>
          {kept.size > 0 && (
            <button type="button" className="btn btn--ghost" onClick={() => setKept(new Set())}>
              Keep none
            </button>
          )}
        </Row>
      </Panel>
      <Panel label="Which dice">
        <Row>
          <Chip label="Sides" value={sides} onChange={(v) => { setSides(v); clear(); }} options={SIDES.map((s) => ({ value: s, label: `d${s}` }))} />
          <div className="dr-count" role="group" aria-label="Number of dice">
            <button type="button" className="mn-step" onClick={() => step(-1)} aria-label="One die fewer" disabled={count <= 1}>
              −
            </button>
            <label>
              <input type="number" className="tk-input" min={1} max={100} value={count || ""} onChange={(e) => { setCount(Math.max(0, Math.min(100, Math.floor(+e.target.value)))); clear(); }} onBlur={() => setCount((c) => c || 1)} aria-label="Number of dice" />
              <span>{count === 1 ? "die" : "dice"}</span>
            </label>
            <button type="button" className="mn-step" onClick={() => step(1)} aria-label="One more die" disabled={count >= 100}>
              +
            </button>
          </div>
          <label className="cf-n">
            Add to total
            <input type="number" className="tk-input" min={-999} max={999} value={mod} onChange={(e) => setMod(Math.max(-999, Math.min(999, Math.trunc(+e.target.value))))} />
          </label>
        </Row>
      </Panel>
      {log.length > 0 && (
        <Panel label="Last rolls">
          <ol className="dr-log" aria-label="Last rolls, newest first">
            {log.map((r, k) => (
              <li key={log.length - k}>
                <span>{r.name}</span>
                <b>{r.total.toLocaleString("en-US")}</b>
                <span>{r.rolls.length > 1 ? r.rolls.slice(0, 12).join(", ") + (r.rolls.length > 12 ? "…" : "") : ""}</span>
              </li>
            ))}
          </ol>
        </Panel>
      )}
      <Note>Every side is equally likely: numbers come from your browser's cryptographic random generator. Tap a die to keep it and roll the rest. Press Space to roll.</Note>
    </div>
  );
}
