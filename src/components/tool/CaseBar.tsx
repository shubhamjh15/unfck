"use client";

import { useState } from "react";
import type { WorkedCase } from "@/registry/worked-cases";

interface Experiment<T> {
  item: WorkedCase;
  before: T;
  sample: T;
}

/** The caller owns the input. Editing it ends the explanation. Restore never
 * carries a user's values into a link, history entry or storage. */
export function CaseBar<T>({ items, current, build, apply, same = Object.is }: {
  items: WorkedCase[];
  current: T;
  build: (item: WorkedCase) => T;
  apply: (state: T) => void;
  same?: (left: T, right: T) => boolean;
}) {
  const [trial, setTrial] = useState<Experiment<T> | null>(null);
  const active = trial && same(current, trial.sample) ? trial : null;
  const select = (item: WorkedCase) => {
    const sample = build(item);
    setTrial({ item, before: active ? active.before : current, sample });
    apply(sample);
  };
  return (
    <div className="casebar">
      <div className="casebar__items" role="group" aria-label="Try a worked example">
        <span className="label">Try</span>
        {items.map(item => (
          <button type="button" key={item.label} aria-pressed={active?.item === item}
            className="casebar__pick" onClick={() => select(item)}>{item.label}</button>
        ))}
        {active && <button type="button" className="casebar__undo" onClick={() => {
          apply(active.before);
          setTrial(null);
        }}>Restore input</button>}
      </div>
      <div role="status">{active && <p>{active.item.why}</p>}</div>
    </div>
  );
}
