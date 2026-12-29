"use client";

import * as Slider from "@radix-ui/react-slider";
import * as ToggleGroup from "@radix-ui/react-toggle-group";
import { useEffect, useState } from "react";
import type { OptionSpec } from "@/registry/types";

interface Props {
  specs: OptionSpec[];
  values: Record<string, unknown>;
  onChange: (id: string, v: unknown) => void;
  idPrefix: string;
  /** "panel": stacked instrument panel (file, generate, form). "row": slim row above text panes. */
  layout?: "panel" | "row";
}

/** A select reads better as a segmented control when its choices are few and short. */
const segmentable = (s: OptionSpec) => !!s.options && s.options.length >= 2 && s.options.length <= 4 && s.options.reduce((n, o) => n + o.label.length, 0) <= 44;

function visible(s: OptionSpec, specs: OptionSpec[], values: Record<string, unknown>) {
  if (!s.showIf) return true;
  const want = Array.isArray(s.showIf.is) ? s.showIf.is : [s.showIf.is];
  return want.includes(String(values[s.showIf.id] ?? specs.find((o) => o.id === s.showIf!.id)?.default ?? ""));
}

/** Slider readout: shows the value, and takes a typed value when clicked (DESIGN-PLAN §11). */
function Readout({ id, value, min, max, step, unit, onCommit }: { id: string; value: number; min: number; max: number; step: number; unit?: string; onCommit: (v: number) => void }) {
  const [draft, setDraft] = useState<string | null>(null);
  useEffect(() => setDraft(null), [value]);
  const commit = () => {
    if (draft === null) return;
    const n = Number(draft);
    if (Number.isFinite(n)) onCommit(Math.min(max, Math.max(min, Math.round(n / step) * step)));
    setDraft(null);
  };
  return (
    <span className="slider__out">
      <input
        className="slider__readout"
        id={`${id}-v`}
        inputMode="decimal"
        aria-label="Value"
        value={draft ?? String(+value.toFixed(6))}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            commit();
          }
          if (e.key === "Escape") setDraft(null);
        }}
      />
      {unit ? <span className="slider__unit">{unit}</span> : null}
    </span>
  );
}

/**
 * Option and field specs rendered as the V2 instrument panel: segmented controls for short choices,
 * sliders with a typed readout, switches, and fields with unit suffixes. Every control keeps its
 * label, help text and keyboard behaviour.
 */
export function Fields({ specs, values, onChange, idPrefix, layout = "panel" }: Props) {
  return (
    <div className={`fields fields--${layout}`}>
      {specs.map((s) => {
        if (!visible(s, specs, values)) return null;
        const id = `${idPrefix}-${s.id}`;
        const v = values[s.id];
        const help = s.help ? (
          <span className="field__help" id={`${id}-help`}>
            {s.help}
          </span>
        ) : null;
        const described = s.help ? `${id}-help` : undefined;

        if (s.type === "checkbox")
          return (
            <div key={s.id} className="field field--switch">
              <label className="switch" htmlFor={id}>
                <input type="checkbox" role="switch" id={id} checked={!!v} onChange={(e) => onChange(s.id, e.target.checked)} aria-describedby={described} />
                <span>{s.label}</span>
              </label>
              {help}
            </div>
          );

        if (s.type === "select" && segmentable(s))
          return (
            <div key={s.id} className="field" role="group" aria-labelledby={`${id}-l`}>
              <span className="field__label" id={`${id}-l`}>
                {s.label}
              </span>
              <ToggleGroup.Root
                type="single"
                className="seg"
                value={String(v ?? "")}
                onValueChange={(nv) => nv && onChange(s.id, nv)}
                aria-labelledby={`${id}-l`}
                aria-describedby={described}
              >
                {s.options!.map((o) => (
                  <ToggleGroup.Item key={o.value} value={o.value} className="seg__opt">
                    {o.label}
                  </ToggleGroup.Item>
                ))}
              </ToggleGroup.Root>
              {help}
            </div>
          );

        if (s.type === "select" && layout === "panel" && s.options!.length <= 5)
          return (
            <fieldset key={s.id} className="field choices" aria-describedby={described}>
              <legend className="field__label">{s.label}</legend>
              {s.options!.map((o) => (
                <label key={o.value} className="choice">
                  <input type="radio" name={id} value={o.value} checked={String(v ?? "") === o.value} onChange={() => onChange(s.id, o.value)} />
                  <span>{o.label}</span>
                </label>
              ))}
              {help}
            </fieldset>
          );

        if (s.type === "select")
          return (
            <div key={s.id} className="field">
              <label className="field__label" htmlFor={id}>
                {s.label}
              </label>
              <select id={id} className="select" value={String(v ?? "")} onChange={(e) => onChange(s.id, e.target.value)} aria-describedby={described}>
                {s.options!.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              {help}
            </div>
          );

        if (s.type === "range") {
          const min = s.min ?? 0,
            max = s.max ?? 100,
            step = s.step ?? 1;
          const n = Number(v ?? s.default ?? min);
          return (
            <div key={s.id} className="field">
              <span className="field__label" id={`${id}-l`}>
                {s.label}
              </span>
              <div className="slider">
                <Slider.Root className="slider__root" min={min} max={max} step={step} value={[n]} onValueChange={([x]) => onChange(s.id, x)} aria-labelledby={`${id}-l`}>
                  <Slider.Track className="slider__track">
                    <Slider.Range className="slider__range" />
                  </Slider.Track>
                  <Slider.Thumb className="slider__thumb" id={id} aria-labelledby={`${id}-l`} aria-describedby={described} />
                </Slider.Root>
                <Readout id={id} value={n} min={min} max={max} step={step} unit={s.unit} onCommit={(x) => onChange(s.id, x)} />
              </div>
              {help}
            </div>
          );
        }

        if (s.type === "color")
          return (
            <div key={s.id} className="field">
              <label className="field__label" htmlFor={id}>
                {s.label}
              </label>
              <span className="colorfield">
                <input type="color" id={id} value={/^#[0-9a-f]{6}$/i.test(String(v)) ? String(v) : "#000000"} onChange={(e) => onChange(s.id, e.target.value)} />
                <input className="input" value={String(v ?? "")} onChange={(e) => onChange(s.id, e.target.value)} aria-label={`${s.label}, hex value`} spellCheck={false} />
              </span>
              {help}
            </div>
          );

        if (s.type === "textarea")
          return (
            <div key={s.id} className="field field--wide">
              <label className="field__label" htmlFor={id}>
                {s.label}
              </label>
              <textarea id={id} className="textarea" rows={4} value={String(v ?? "")} placeholder={s.placeholder} onChange={(e) => onChange(s.id, e.target.value)} spellCheck={false} aria-describedby={described} />
              {help}
            </div>
          );

        const isNum = s.type === "number";
        const type = isNum ? "text" : s.type === "datetime" ? "datetime-local" : s.type;
        return (
          <div key={s.id} className={`field ${s.type === "text" && !s.unit ? "field--wide" : ""}`}>
            <label className="field__label" htmlFor={id}>
              <span>
                {s.label}
                {s.unit ? <span className="sr-only"> ({s.unit})</span> : null}
              </span>
            </label>
            <span className={`inputwrap${s.unit ? " inputwrap--unit" : ""}`}>
              <input
                id={id}
                className="input"
                data-num={isNum || undefined}
                aria-required={s.required || undefined}
                type={type}
                step={s.type === "datetime" ? s.step : undefined}
                inputMode={isNum ? "decimal" : undefined}
                value={String(v ?? "")}
                placeholder={s.placeholder}
                onChange={(e) => onChange(s.id, isNum && e.target.value.trim() !== "" && !isNaN(Number(e.target.value)) ? Number(e.target.value) : e.target.value)}
                spellCheck={false}
                autoComplete="off"
                aria-describedby={described}
              />
              {s.unit ? (
                <span className="inputwrap__unit" aria-hidden="true">
                  {s.unit}
                </span>
              ) : null}
            </span>
            {help}
          </div>
        );
      })}
    </div>
  );
}
