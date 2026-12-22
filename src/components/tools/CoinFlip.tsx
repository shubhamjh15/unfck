"use client";

import { useEffect, useRef, useState } from "react";
import type { ToolDef } from "@/registry/types";
import { loadProcessor } from "@/processors";
import { runTool } from "@/runtime/run";
import { CopyButton } from "../tool/Output";
import { Chip, Note, Panel, Row, Stat, Stats } from "./kit";

type Side = "Heads" | "Tails";
const MAX = 1000;

const Face = ({ side }: { side: Side }) => (
  <svg viewBox="0 0 200 200" className="cf-face" data-side={side} aria-hidden="true">
    <circle cx="100" cy="100" r="98" className="cf-rim" />
    <circle cx="100" cy="100" r="86" className="cf-disc" />
    <circle cx="100" cy="100" r="79" className="cf-beads" />
    {side === "Heads" ? (
      <path className="cf-mark" d="M100 44c-17 0-29 13-29 30 0 11 5 20 12 26v8c-17 4-31 14-36 30h106c-5-16-19-26-36-30v-8c7-6 12-15 12-26 0-17-12-30-29-30Z" />
    ) : (
      <path className="cf-mark" d="M100 42l9 21 23 2-17 15 5 22-20-12-20 12 5-22-17-15 23-2zM60 112h80v7H60zM66 125h68v7H66z" />
    )}
    <text x="100" y="161" textAnchor="middle" className="cf-word">
      {side.toUpperCase()}
    </text>
  </svg>
);

/** The engine does the drawing of lots; this turns it into a coin you can actually flip. */
export default function CoinFlip({ tool }: { tool: ToolDef }) {
  const [n, setN] = useState(1);
  const [turn, setTurn] = useState(0); // half-turns so far: even shows heads
  const [flips, setFlips] = useState(0);
  const [busy, setBusy] = useState(false);
  const [last, setLast] = useState<{ side?: Side; heads: number; tails: number; text?: string } | null>(null);
  const [log, setLog] = useState<Side[]>([]);
  const lock = useRef(false);

  const flip = async () => {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    const count = Math.max(1, Math.min(MAX, Math.floor(n) || 1));
    const out = await runTool(tool, {}, { flips: count });
    const sides = (count === 1 ? [out.stats![0].value] : out.text!.split(", ")) as Side[];
    const heads = sides.filter((s) => s === "Heads").length;
    const end = sides[sides.length - 1];
    setTurn((t) => {
      const next = t + 6;
      return (next % 2 === 0) === (end === "Heads") ? next : next + 1;
    });
    setFlips((f) => f + 1);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(
      () => {
        setLast({ side: count === 1 ? end : undefined, heads, tails: count - heads, text: out.text });
        setLog((l) => (count === 1 ? [end, ...l].slice(0, 500) : l));
        setBusy(false);
        lock.current = false;
      },
      still ? 0 : 900,
    );
  };

  // fetch the engine up front so the first flip is as quick as the rest
  useEffect(() => {
    void loadProcessor(tool).catch(() => {});
  }, [tool]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.code !== "Space" || e.repeat || /^(INPUT|TEXTAREA|BUTTON|A|SELECT|SUMMARY)$/.test((e.target as HTMLElement).tagName)) return;
      e.preventDefault();
      void flip();
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  });

  const h = log.filter((s) => s === "Heads").length;
  let streak = 0;
  while (streak < log.length && log[streak] === log[0]) streak++;
  const total = last ? last.heads + last.tails : 0;
  return (
    <div className="cf">
      <Panel label="Coin flip" className="cf-stage">
        <button type="button" className="cf-coin" onClick={flip} aria-label="Flip the coin">
          <span key={flips} className="cf-hop" data-go={flips > 0 || undefined}>
            <span className="cf-turn" style={{ transform: `rotateX(${turn * 180}deg)` }}>
              <Face side="Heads" />
              <Face side="Tails" />
            </span>
          </span>
        </button>
        <p className="cf-result" aria-live="polite">
          {busy ? "\u00a0" : last ? last.side ?? `${last.heads} heads, ${last.tails} tails` : "Heads or tails?"}
        </p>
        <Row>
          <button type="button" className="tg-play" onClick={flip}>
            {n > 1 ? `Flip ${n.toLocaleString("en-US")} coins` : last ? "Flip again" : "Flip the coin"}
          </button>
        </Row>
        <Row>
          <Chip label="How many coins" value={n} onChange={setN} options={[1, 10, 100, 1000].map((v) => ({ value: v, label: v.toLocaleString("en-US") }))} />
          <label className="cf-n">
            or
            <input type="number" className="tk-input" min={1} max={MAX} value={n || ""} onChange={(e) => setN(Math.max(0, Math.min(MAX, Math.floor(+e.target.value))))} onBlur={() => setN((v) => v || 1)} aria-label="Number of coins, up to 1,000" />
            coins
          </label>
        </Row>
      </Panel>
      {last && last.side === undefined && (
        <Panel label="Result of all flips">
          <div className="cf-bar" role="img" aria-label={`${((last.heads / total) * 100).toFixed(1)}% heads`}>
            <i style={{ width: `${(last.heads / total) * 100}%` }} />
          </div>
          <Stats>
            <Stat label="Heads" value={last.heads.toLocaleString("en-US")} unit={`${((last.heads / total) * 100).toFixed(1)}%`} />
            <Stat label="Tails" value={last.tails.toLocaleString("en-US")} unit={`${((last.tails / total) * 100).toFixed(1)}%`} />
          </Stats>
          <Row>
            <CopyButton text={last.text ?? ""} label="Copy every flip" className="btn btn--ghost btn--sm" />
          </Row>
        </Panel>
      )}
      {log.length > 1 && (
        <Panel label="Your flips">
          <ol className="cf-log" aria-label="Your flips, newest first">
            {log.slice(0, 40).map((s, k) => (
              <li key={log.length - k} data-side={s}>
                {s[0]}
              </li>
            ))}
          </ol>
          <Stats>
            <Stat label="Heads" value={h} unit={`${Math.round((h / log.length) * 100)}%`} />
            <Stat label="Tails" value={log.length - h} unit={`${100 - Math.round((h / log.length) * 100)}%`} />
            <Stat label="Current run" value={streak} unit={log[0].toLowerCase()} />
          </Stats>
          <Row>
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => setLog([])}>
              Clear
            </button>
          </Row>
        </Panel>
      )}
      <Note>Each flip is an even 50/50 from your browser's cryptographic random generator. Earlier flips never change the next one. Press Space to flip.</Note>
    </div>
  );
}
