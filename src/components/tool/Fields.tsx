"use client";

import type { OptionSpec } from "@/registry/types";

interface Props {
  specs: OptionSpec[];
  values: Record<string, unknown>;
  onChange: (id: string, v: unknown) => void;
  idPrefix: string;
}

/** Renders option/field specs as accessible native controls. */
export function Fields({ specs, values, onChange, idPrefix }: Props) {
  return (
    <>
      {specs.map((s) => {
        if (s.showIf) {
          const want = Array.isArray(s.showIf.is) ? s.showIf.is : [s.showIf.is];
          if (!want.includes(String(values[s.showIf.id] ?? specs.find((o) => o.id === s.showIf!.id)?.default ?? ""))) return null;
        }
        const id = `${idPrefix}-${s.id}`;
        const v = values[s.id];
        if (s.type === "checkbox")
          return (
            <label key={s.id} className="check">
              <input type="checkbox" id={id} checked={!!v} onChange={(e) => onChange(s.id, e.target.checked)} />
              {s.label}
            </label>
          );
        if (s.type === "select")
          return (
            <label key={s.id} className="field" htmlFor={id}>
              <span>{s.label}</span>
              <select id={id} className="select" value={String(v ?? "")} onChange={(e) => onChange(s.id, e.target.value)}>
                {s.options!.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
          );
        if (s.type === "range")
          return (
            <label key={s.id} className="field" htmlFor={id}>
              <span>{s.label}</span>
              <span className="range">
                <input type="range" id={id} min={s.min} max={s.max} step={s.step ?? 1} value={Number(v ?? s.default ?? 0)} onChange={(e) => onChange(s.id, Number(e.target.value))} />
                <output htmlFor={id}>
                  {String(v ?? s.default)}
                  {s.unit ?? ""}
                </output>
              </span>
            </label>
          );
        if (s.type === "color")
          return (
            <label key={s.id} className="field" htmlFor={id}>
              <span>{s.label}</span>
              <span className="colorfield">
                <input type="color" id={id} value={String(v ?? "#000000")} onChange={(e) => onChange(s.id, e.target.value)} />
                <input className="input" style={{ width: 110 }} value={String(v ?? "")} onChange={(e) => onChange(s.id, e.target.value)} aria-label={`${s.label} hex`} spellCheck={false} />
              </span>
            </label>
          );
        if (s.type === "textarea")
          return (
            <label key={s.id} className="field field--wide" htmlFor={id}>
              <span>{s.label}</span>
              <textarea id={id} className="textarea" rows={4} value={String(v ?? "")} placeholder={s.placeholder} onChange={(e) => onChange(s.id, e.target.value)} spellCheck={false} />
            </label>
          );
        const type = s.type === "number" ? "text" : s.type === "datetime" ? "datetime-local" : s.type;
        return (
          <label key={s.id} className={`field ${s.type === "text" && !s.unit ? "field--wide" : ""}`} htmlFor={id}>
            <span>
              {s.label}
              {s.unit ? ` (${s.unit})` : ""}
            </span>
            <input
              id={id}
              className="input"
              type={type}
              inputMode={s.type === "number" ? "decimal" : undefined}
              value={String(v ?? "")}
              placeholder={s.placeholder}
              onChange={(e) => onChange(s.id, s.type === "number" && e.target.value.trim() !== "" && !isNaN(Number(e.target.value)) ? Number(e.target.value) : e.target.value)}
              spellCheck={false}
              autoComplete="off"
            />
            {s.help ? <small style={{ color: "var(--bone-3)", fontSize: "0.75rem" }}>{s.help}</small> : null}
          </label>
        );
      })}
    </>
  );
}
