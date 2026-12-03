"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Chip, Note, Panel, Row, Stat, Stats } from "./kit";

const COMMON = (
  "the be to of and a in that have it for not on with he as you do at this but his by from they we say her she or an will my one all would there their what so up out if about who get which go me when make can like time no just him know take people into year your good some could them see other than then now look only come its over think also back after use two how our work first well way even new want because any these give day most us is was are been has had were said did made find long down day get may part number sound place years thing tell little very after through help line right too means old same move world below last never under kind house again point home read hand port large spell add land here must big high such follow act why ask men change went light off need try ask small end put does another must well large"
).split(" ");
const QUOTES = [
  "The best way to get started is to quit talking and begin doing.",
  "Simplicity is prerequisite for reliability, and reliability is what people remember long after they forget the features.",
  "Make it work, make it right, make it fast. In that order, and only as far as you need to.",
  "A good tool disappears in your hand. You think about the job, not the tool, and the job gets done.",
  "Every program has at least one bug and can be shortened by at least one instruction, therefore every program can be reduced to one instruction which does not work.",
];

function words(n: number, seed: number, punct: boolean, nums: boolean) {
  let s = seed;
  const r = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const out: string[] = [];
  for (let i = 0; i < n; i++) {
    let w = COMMON[Math.floor(r() * COMMON.length)];
    if (nums && r() < 0.1) w = String(Math.floor(r() * 1000));
    if (punct) {
      if (r() < 0.12) w = w[0].toUpperCase() + w.slice(1);
      if (r() < 0.1) w += [",", ".", "?", ";"][Math.floor(r() * 4)];
    }
    out.push(w);
  }
  return out.join(" ");
}

export default function TypingTest() {
  const [mode, setMode] = useState<"time" | "quote">("time");
  const [secs, setSecs] = useState(30);
  const [punct, setPunct] = useState(false);
  const [nums, setNums] = useState(false);
  const [seed, setSeed] = useState(1);
  const [typed, setTyped] = useState("");
  const [start, setStart] = useState(0);
  const [now, setNow] = useState(0);
  const [errors, setErrors] = useState(0);
  const [hist, setHist] = useState<number[]>([]);
  const input = useRef<HTMLInputElement>(null);
  const text = useMemo(() => (mode === "quote" ? QUOTES[seed % QUOTES.length] : words(220, seed, punct, nums)), [mode, seed, punct, nums]);
  useEffect(() => setSeed(Math.floor(Math.random() * 1e9)), []);

  const elapsed = start ? (now - start) / 1000 : 0;
  const finished = (mode === "time" && start && elapsed >= secs) || (mode === "quote" && typed.length >= text.length);
  useEffect(() => {
    if (!start || finished) return;
    const id = setInterval(() => {
      const t = performance.now();
      setNow(t);
      setHist((h) => {
        const sec = Math.floor((t - start) / 1000);
        if (sec > h.length && sec > 0) {
          let ok = 0;
          for (let i = 0; i < typed.length; i++) if (typed[i] === text[i]) ok++;
          return [...h, (ok / 5) / (sec / 60)];
        }
        return h;
      });
    }, 100);
    return () => clearInterval(id);
  }, [start, finished, typed, text]);

  const reset = (newText = true) => {
    setTyped("");
    setStart(0);
    setNow(0);
    setErrors(0);
    setHist([]);
    if (newText) setSeed(Math.floor(Math.random() * 1e9));
    setTimeout(() => input.current?.focus(), 0);
  };

  let correct = 0;
  for (let i = 0; i < typed.length; i++) if (typed[i] === text[i]) correct++;
  const mins = Math.max(1 / 60, (finished && mode === "time" ? secs : elapsed) / 60);
  const wpm = start ? correct / 5 / mins : 0;
  const raw = start ? typed.length / 5 / mins : 0;
  const acc = typed.length + errors ? (correct / (typed.length + Math.max(0, errors - (typed.length - correct)))) * 100 : 100;

  // render window of text around the caret
  const lineStart = Math.max(0, text.lastIndexOf(" ", Math.max(0, typed.length - 60)) + 1);
  const view = text.slice(lineStart, lineStart + 200);
  return (
    <div className="tt">
      <Panel label="Typing test">
        <Row>
          <Chip label="Mode" value={mode} onChange={(m) => { setMode(m); reset(); }} options={[{ value: "time", label: "Timed" }, { value: "quote", label: "Quote" }]} />
          {mode === "time" && <Chip label="Duration" value={secs} onChange={(s) => { setSecs(s); reset(false); }} options={[15, 30, 60, 120].map((s) => ({ value: s, label: `${s}s` }))} />}
          {mode === "time" && (
            <>
              <label className="kb-cap">
                <input type="checkbox" checked={punct} onChange={(e) => { setPunct(e.target.checked); reset(); }} /> Punctuation
              </label>
              <label className="kb-cap">
                <input type="checkbox" checked={nums} onChange={(e) => { setNums(e.target.checked); reset(); }} /> Numbers
              </label>
            </>
          )}
        </Row>
        <div className="tt-box" onClick={() => input.current?.focus()}>
          <div className="tt-time">{mode === "time" ? Math.max(0, Math.ceil(secs - elapsed)) : `${typed.length}/${text.length}`}</div>
          <p className="tt-text" aria-hidden="true">
            {[...view].map((ch, j) => {
              const i = lineStart + j;
              const st = i < typed.length ? (typed[i] === ch ? "ok" : "bad") : i === typed.length ? "cur" : "";
              return (
                <span key={i} data-s={st}>
                  {ch}
                </span>
              );
            })}
          </p>
          <input
            ref={input}
            className="tt-input"
            value={typed}
            disabled={!!finished}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            aria-label="Type the text shown"
            onChange={(e) => {
              const v = e.target.value;
              if (!start) {
                const t = performance.now();
                setStart(t);
                setNow(t);
              }
              if (v.length > typed.length && v[v.length - 1] !== text[v.length - 1]) setErrors((n) => n + 1);
              setTyped(v.slice(0, text.length));
            }}
            onKeyDown={(e) => {
              if (e.key === "Tab") {
                e.preventDefault();
                reset();
              }
            }}
          />
          {!start && <span className="tt-hint">Click here and start typing · Tab restarts</span>}
        </div>
        <Stats>
          <Stat big label="WPM" value={Math.round(wpm)} />
          <Stat label="Accuracy" value={acc.toFixed(1)} unit="%" />
          <Stat label="Raw WPM" value={Math.round(raw)} />
          <Stat label="Characters" value={`${correct}/${typed.length}`} />
          <Stat label="Mistakes" value={errors} />
        </Stats>
        {finished && hist.length > 1 && (
          <div className="rt-bars tt-chart">
            {hist.map((v, i) => (
              <span key={i} style={{ height: `${Math.min(100, (v / Math.max(...hist)) * 100)}%` }} title={`${i + 1}s: ${Math.round(v)} wpm`} />
            ))}
          </div>
        )}
        <Row>
          <button type="button" className="btn btn--primary btn--sm" onClick={() => reset()}>
            New test
          </button>
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => reset(false)}>
            Retry same text
          </button>
        </Row>
        <Note>WPM counts every 5 correctly typed characters as one word. Accuracy counts every mistake you made, even ones you fixed.</Note>
      </Panel>
    </div>
  );
}
