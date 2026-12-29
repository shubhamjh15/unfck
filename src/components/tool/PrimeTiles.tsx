"use client";

import { useState } from "react";

/** A fixed classroom example. Whole columns are solid. The last partial
 * group has outlined tiles and a caption with the exact remainder. */
const rounds = [
  { totals: [91, 97], answer: "91 fills 13 tables of 7. With 97, the same tables leave six people standing. None of the four sizes divides 97 evenly." },
  { totals: [47, 49], answer: "49 fills seven tables of 7. If you skip the square arrangement, you miss the only way to split 49 into equal groups larger than one. The prime here is 47." },
  { totals: [25, 35], answer: "Both are composite. Five seats work for both groups. The 25 people need five tables and the 35 need seven. Can you swap the number of tables and seats for 35?" },
] as const;

export function PrimeTiles() {
  const [round, setRound] = useState(0);
  return (
    <section aria-labelledby="prime-activity">
      <h2 id="prime-activity">Prime or composite? The seating challenge</h2>
      <p>Each group needs at least two full tables with the same number of seats, and at least two people at each table. Predict which groups can do it. Both, one or neither?</p>
      <div className="tiles__choices" role="group" aria-label="Choose two groups">
        {rounds.map(({ totals }, i) => (
          <button type="button" key={i} aria-pressed={round === i} onClick={() => setRound(i)}>
            {totals.join(" & ")}
          </button>
        ))}
      </div>
      <Seating key={round} {...rounds[round]} />
      <p>Why stop at 7? If both sides of a rectangle were at least 10, it would hold at least 100 people. For a smaller group, the short side must be between 2 and 9. Trying 2 covers 4, 6 and 8, and trying 3 covers 9. That leaves 5 and 7.</p>
      <p>One last puzzle. Would the same four sizes settle the question for 121?</p>
      <details><summary>Check the last puzzle</summary><p>No. Eleven tables of eleven fit exactly. The smaller side can now reach 11.</p></details>
    </section>
  );
}

function Seating({ totals, answer }: (typeof rounds)[number]) {
  const [size, setSize] = useState(2);
  return (
    <div className="tiles">
      <h3>Can you seat {totals[0]} or {totals[1]} people at full tables?</h3>
      <p>Choose the seats per table. Each column is a table. Outlined seats show the people left over.</p>
      <div className="tiles__choices" role="group" aria-label="Seats per table">
        {[2, 3, 5, 7].map(n => (
          <button type="button" key={n} aria-pressed={n === size} onClick={() => setSize(n)}>
            {n} seats
          </button>
        ))}
      </div>
      <div role="status" aria-atomic="true">
        {totals.map(total => {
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
      <details><summary>Show the answer for {totals.join(" and ")}</summary><p>{answer}</p></details>
    </div>
  );
}
