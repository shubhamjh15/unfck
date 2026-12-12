"use client";

import { useEffect, useRef, useState } from "react";
import { Chip, Note, Panel, Row, Stat, Stats } from "./kit";

type K = [code: string, label: string, w?: number];
const MAIN: K[][] = [
  [["Escape", "Esc", 1.25], ["F1", "F1"], ["F2", "F2"], ["F3", "F3"], ["F4", "F4"], ["F5", "F5"], ["F6", "F6"], ["F7", "F7"], ["F8", "F8"], ["F9", "F9"], ["F10", "F10"], ["F11", "F11"], ["F12", "F12"]],
  [["Backquote", "`"], ["Digit1", "1"], ["Digit2", "2"], ["Digit3", "3"], ["Digit4", "4"], ["Digit5", "5"], ["Digit6", "6"], ["Digit7", "7"], ["Digit8", "8"], ["Digit9", "9"], ["Digit0", "0"], ["Minus", "-"], ["Equal", "="], ["Backspace", "Backspace", 2]],
  [["Tab", "Tab", 1.5], ["KeyQ", "Q"], ["KeyW", "W"], ["KeyE", "E"], ["KeyR", "R"], ["KeyT", "T"], ["KeyY", "Y"], ["KeyU", "U"], ["KeyI", "I"], ["KeyO", "O"], ["KeyP", "P"], ["BracketLeft", "["], ["BracketRight", "]"], ["Backslash", "\\", 1.5]],
  [["CapsLock", "Caps", 1.75], ["KeyA", "A"], ["KeyS", "S"], ["KeyD", "D"], ["KeyF", "F"], ["KeyG", "G"], ["KeyH", "H"], ["KeyJ", "J"], ["KeyK", "K"], ["KeyL", "L"], ["Semicolon", ";"], ["Quote", "'"], ["Enter", "Enter", 2.25]],
  [["ShiftLeft", "Shift", 2.25], ["KeyZ", "Z"], ["KeyX", "X"], ["KeyC", "C"], ["KeyV", "V"], ["KeyB", "B"], ["KeyN", "N"], ["KeyM", "M"], ["Comma", ","], ["Period", "."], ["Slash", "/"], ["ShiftRight", "Shift", 2.75]],
  [["ControlLeft", "Ctrl", 1.25], ["MetaLeft", "Win", 1.25], ["AltLeft", "Alt", 1.25], ["Space", "", 6.25], ["AltRight", "Alt", 1.25], ["MetaRight", "Win", 1.25], ["ContextMenu", "Menu", 1.25], ["ControlRight", "Ctrl", 1.25]],
];
const NAV: K[][] = [
  [["PrintScreen", "PrtSc"], ["ScrollLock", "ScrLk"], ["Pause", "Pause"]],
  [["Insert", "Ins"], ["Home", "Home"], ["PageUp", "PgUp"]],
  [["Delete", "Del"], ["End", "End"], ["PageDown", "PgDn"]],
  [],
  [["", ""], ["ArrowUp", "↑"], ["", ""]],
  [["ArrowLeft", "←"], ["ArrowDown", "↓"], ["ArrowRight", "→"]],
];
const PAD: K[][] = [
  [],
  [["NumLock", "Num"], ["NumpadDivide", "/"], ["NumpadMultiply", "*"], ["NumpadSubtract", "-"]],
  [["Numpad7", "7"], ["Numpad8", "8"], ["Numpad9", "9"], ["NumpadAdd", "+"]],
  [["Numpad4", "4"], ["Numpad5", "5"], ["Numpad6", "6"], ["", ""]],
  [["Numpad1", "1"], ["Numpad2", "2"], ["Numpad3", "3"], ["NumpadEnter", "Ent"]],
  [["Numpad0", "0", 2], ["NumpadDecimal", "."], ["", ""]],
];
const ALL = [...MAIN, ...NAV, ...PAD].flat().map((k) => k[0]).filter(Boolean);
const LOC = ["standard", "left", "right", "numpad"];

interface Ev {
  t: number;
  key: string;
  code: string;
  loc: number;
  repeat: boolean;
  type: "down" | "up";
  dt?: number;
}

export default function KeyboardTester() {
  const [down, setDown] = useState<Set<string>>(new Set());
  const [tested, setTested] = useState<Set<string>>(new Set());
  const [log, setLog] = useState<Ev[]>([]);
  const [maxRoll, setMaxRoll] = useState(0);
  const [layout, setLayout] = useState<"full" | "tkl" | "compact">("full");
  const [capture, setCapture] = useState(true);
  const t0 = useRef(new Map<string, number>());
  const [last, setLast] = useState<Ev | null>(null);

  useEffect(() => {
    if (!capture) return;
    const onDown = (e: KeyboardEvent) => {
      // keep the page usable: let Ctrl/Cmd shortcuts through except for the tester's own keys
      if (!(e.ctrlKey && ["KeyR", "KeyL", "KeyT", "KeyW"].includes(e.code))) e.preventDefault();
      const code = e.code || e.key;
      if (!e.repeat) t0.current.set(code, performance.now());
      setDown((s) => {
        const n = new Set(s).add(code);
        setMaxRoll((m) => Math.max(m, n.size));
        return n;
      });
      setTested((s) => (s.has(code) ? s : new Set(s).add(code)));
      const ev: Ev = { t: performance.now(), key: e.key, code, loc: e.location, repeat: e.repeat, type: "down" };
      setLast(ev);
      setLog((l) => [ev, ...l].slice(0, 60));
    };
    const onUp = (e: KeyboardEvent) => {
      e.preventDefault();
      const code = e.code || e.key;
      setDown((s) => {
        const n = new Set(s);
        n.delete(code);
        return n;
      });
      const st = t0.current.get(code);
      const ev: Ev = { t: performance.now(), key: e.key, code, loc: e.location, repeat: false, type: "up", dt: st ? performance.now() - st : undefined };
      setLog((l) => [ev, ...l].slice(0, 60));
      // PrintScreen fires keyup only on Windows
      if (code === "PrintScreen") setTested((s) => new Set(s).add(code));
    };
    const blur = () => setDown(new Set());
    addEventListener("keydown", onDown);
    addEventListener("keyup", onUp);
    addEventListener("blur", blur);
    return () => {
      removeEventListener("keydown", onDown);
      removeEventListener("keyup", onUp);
      removeEventListener("blur", blur);
    };
  }, [capture]);

  const keyEl = (k: K, i: number) => {
    if (!k[0]) return <span key={`e${i}`} className="kb-key kb-key--gap" style={{ flexGrow: k[2] ?? 1 }} />;
    return (
      <span key={k[0]} className="kb-key" data-down={down.has(k[0])} data-tested={tested.has(k[0])} style={{ flexGrow: k[2] ?? 1 }} title={k[0]}>
        {k[1]}
      </span>
    );
  };
  const block = (rows: K[][], cls: string) => (
    <div className={`kb-block ${cls}`}>
      {rows.map((r, i) => (
        <div key={i} className="kb-row">
          {r.map(keyEl)}
        </div>
      ))}
    </div>
  );
  const visible = layout === "full" ? ALL : layout === "tkl" ? [...MAIN, ...NAV].flat().map((k) => k[0]).filter(Boolean) : MAIN.flat().map((k) => k[0]).filter(Boolean);
  const coverage = visible.filter((c) => tested.has(c)).length;

  return (
    <div className="kb">
      <Panel label="Keyboard">
        <Row>
          <Chip label="Layout" value={layout} onChange={setLayout} options={[{ value: "full", label: "Full size" }, { value: "tkl", label: "Tenkeyless" }, { value: "compact", label: "Compact" }]} />
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => { setTested(new Set()); setLog([]); setMaxRoll(0); setLast(null); }}>
            Reset
          </button>
          <label className="kb-cap">
            <input type="checkbox" checked={capture} onChange={(e) => setCapture(e.target.checked)} /> Capture keys
          </label>
        </Row>
        <div className="kb-board" data-layout={layout} tabIndex={0} role="region" aria-label="Keyboard layout">
          {block(MAIN, "kb-main")}
          {layout !== "compact" && block(NAV, "kb-nav")}
          {layout === "full" && block(PAD, "kb-pad")}
        </div>
        <Stats>
          <Stat big label="Last key" value={last ? (last.key === " " ? "Space" : last.key) : "–"} />
          <Stat label="code" value={last?.code ?? "–"} />
          <Stat label="Location" value={last ? LOC[last.loc] : "–"} />
          <Stat label="Held now" value={down.size} />
          <Stat label="Max rollover" value={maxRoll} unit="keys" />
          <Stat label="Tested" value={`${coverage}/${visible.length}`} />
        </Stats>
        <Note>
          Press every key: it turns mint once it has registered. Keys that never light up may be broken or remapped. Hold several keys at once to test rollover (anti-ghosting). Some keys (Fn, media, Windows PrtSc) are handled by the OS and may not reach the browser.
        </Note>
      </Panel>
      <Panel label="Event log">
        <table className="kb-log">
          <thead>
            <tr>
              <th>Event</th>
              <th>key</th>
              <th>code</th>
              <th>Location</th>
              <th>Repeat</th>
              <th>Held</th>
            </tr>
          </thead>
          <tbody>
            {log.length ? (
              log.map((e, i) => (
                <tr key={i} data-type={e.type}>
                  <td>{e.type}</td>
                  <td>{e.key === " " ? "Space" : e.key}</td>
                  <td>{e.code}</td>
                  <td>{LOC[e.loc]}</td>
                  <td>{e.repeat ? "yes" : ""}</td>
                  <td>{e.dt !== undefined ? `${e.dt.toFixed(0)} ms` : ""}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="kb-empty">
                  Start typing…
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}
