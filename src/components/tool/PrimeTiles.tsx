"use client";

import { useState } from "react";

/** A fixed classroom example. Whole columns are solid. The last partial
 * group has outlined tiles and a caption with the exact remainder. */
export function PrimeTiles() {
  const [size, setSize] = useState(7);
  return (
    <div className="tiles">
      <h3>Can you seat 91 or 97 people at full tables?</h3>
      <p>Choose the seats per table. Each column is a table. Outlined seats show the people left over.</p>
      <div className="tiles__choices" role="group" aria-label="Seats per table">
        {[2, 3, 5, 7].map(n => (
          <button type="button" key={n} aria-pressed={n === size} onClick={() => setSize(n)}>
            {n} seats
          </button>
        ))}
      </div>
      <div role="status" aria-atomic="true">
        {[91, 97].map(total => {
          const full = Math.floor(total / size);
          const left = total % size;
          return (
            <div className="tiles__row" key={total}>
              <strong>{total} people</strong>
              <svg viewBox={`0 0 ${(full + 1) * 12} ${size * 10}`} aria-hidden="true">
                {Array.from({ length: total }, (_, i) => (
                  <rect key={i} x={Math.floor(i / size) * 12 + 1} y={i % size * 10 + 1.5}
                    width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.2"
                    fill={i < full * size ? "currentColor" : "none"} />
                ))}
              </svg>
              <span>{full} full tables × {size} seats · {left ? `${left} left over` : "Everyone fits"}</span>
            </div>
          );
        })}
      </div>
      <p>With 7 seats per table, 91 people fill exactly 13 tables. With 97 people, six are left standing. Try the other sizes. None fits 97 exactly.</p>
      <p>Why stop at 7? If both sides of a rectangle were at least 10, it would hold at least 100 people. Any smaller rectangle with two or more rows and columns has a side divisible by 2, 3, 5 or 7. That rules out a full rectangle for 97.</p>
    </div>
  );
}
