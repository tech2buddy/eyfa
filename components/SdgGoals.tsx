"use client";

import { useState } from "react";

type Goal = { n: number; t: string; c: string; d: string };

// Official UN goal colours. The text says how GEYFSP connects to each goal, in plain words.
const GOALS: Goal[] = [
  { n: 1, t: "No poverty", c: "#E5243B", d: "People buy eggs every week. A laying flock gives a young farmer a way to earn their own income instead of waiting for a job." },
  { n: 2, t: "Zero hunger", c: "#DDA63A", d: "More eggs produced close to home means more fresh protein on family tables in Gauteng." },
  { n: 4, t: "Quality education", c: "#C5192D", d: "Hands-on training in poultry care, biosecurity and running a business, so new farmers learn the trade properly from day one." },
  { n: 5, t: "Gender equality", c: "#FF3A21", d: "Young women and young men apply on the same terms, and every application is judged against the same criteria." },
  { n: 8, t: "Decent work", c: "#A21942", d: "Every farm the programme helps start is a small business. As those businesses grow, they create work for others too." },
  { n: 10, t: "Reduced inequalities", c: "#DD1367", d: "Birds, training and support for young people who don’t have the money or connections to start on their own. Applicants living with a disability are welcome." },
  { n: 17, t: "Partnerships", c: "#19486A", d: "A working poultry business and a youth farmers’ association, side by side, connecting new farmers with funders, buyers and support programmes." },
];

export function SdgGoals() {
  const [active, setActive] = useState<Goal | null>(null);

  return (
    <div className="sdg-strip rv">
      <div className="sdg-head">
        <h3>Part of something bigger</h3>
        <p>GEYFSP supports seven of the UN Sustainable Development Goals. Point at a goal, or tap it, to see how.</p>
      </div>
      <div className="sdg-body">
        <ul className={`sdg-row${active ? " has-on" : ""}`} aria-label="UN Sustainable Development Goals">
          {GOALS.map((g) => (
            <li key={g.n}>
              <button
                type="button"
                className={`sdg${active?.n === g.n ? " on" : ""}`}
                style={{ background: g.c }}
                aria-pressed={active?.n === g.n}
                aria-controls="sdg-say"
                onMouseEnter={() => setActive(g)}
                onFocus={() => setActive(g)}
                onClick={() => setActive(g)}
              >
                <b>{g.n}</b>
                <span>{g.t}</span>
              </button>
            </li>
          ))}
        </ul>
        <p id="sdg-say" className="sdg-say" aria-live="polite">
          {active ? (
            <span key={active.n} className="sdg-say-in">
              <i style={{ background: active.c }} aria-hidden="true" />
              <b>Goal {active.n}: {active.t}.</b> {active.d}
            </span>
          ) : (
            <span className="sdg-hint">Seven goals, one flock at a time.</span>
          )}
        </p>
      </div>
    </div>
  );
}
