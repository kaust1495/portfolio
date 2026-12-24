"use client";

import { useState } from "react";

type Stage = {
  n: string;
  name: string;
  title: string;
  body: string;
  figure: string;
  figureLabel: string;
  ch: string;
};

const stages: Stage[] = [
  {
    n: "00",
    name: "Civil engineering",
    title: "Built bridges on paper first.",
    body:
      "Sinhgad Academy of Engineering, 2017–2021. A structural and energy assessment for retrofitting a campus into a green building, published in JETIR in 2021.",
    figure: "2021",
    figureLabel: "First published paper",
    ch: "var(--ch-3)",
  },
  {
    n: "01",
    name: "C-DAC",
    title: "Learned to build software, properly.",
    body:
      "Post Graduate Diploma in Advanced Computing. Full-stack work, a rental-marketplace project, and the switch from drawings to code.",
    figure: "PG-DAC",
    figureLabel: "Advanced computing, Pune",
    ch: "var(--ch-4)",
  },
  {
    n: "02",
    name: "Bank of America",
    title: "Four years keeping a bank shipping.",
    body:
      "Feb 2023 – Jun 2026, Senior Tech Associate to Software Developer IB, acting Product Owner. Core banking infrastructure, a 150-server upgrade, and Helix: an agentic-AI release prototype with a human in the loop.",
    figure: "2.5 hrs",
    figureLabel: "Given back per day, team of 11",
    ch: "var(--ch-2)",
  },
  {
    n: "03",
    name: "Masters' Union",
    title: "Moved from writing the code to choosing it.",
    body:
      "PGP in Technology and Business Management, Cohort 7, July 2026 – October 2027. Investing through the Masters' Union Investment Fund, competing in case competitions, building on the side.",
    figure: "Cohort 7",
    figureLabel: "PGP TBM, Gurugram",
    ch: "var(--ch-1)",
  },
  {
    n: "04",
    name: "Now",
    title: "Building products, looking for the next one.",
    body:
      "FirstStep Legal AI is live: plain-language answers to Indian legal questions, with the Act, the section, the official source and the next step.",
    figure: "Live",
    figureLabel: "FirstStep Legal AI",
    ch: "var(--ch-1)",
  },
];

export function Route() {
  const [i, setI] = useState(2);
  const active = stages[i];

  function onKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowRight") setI((v) => Math.min(stages.length - 1, v + 1));
    if (e.key === "ArrowLeft") setI((v) => Math.max(0, v - 1));
  }

  return (
    <div style={{ "--stage": active.ch } as React.CSSProperties}>
      <div
        className="ds-route-track"
        role="tablist"
        aria-label="Career route"
        onKeyDown={onKey}
      >
        <span
          className="ds-route-fill"
          style={{ width: `${(i / (stages.length - 1)) * 100}%` }}
          aria-hidden="true"
        />
        {stages.map((s, idx) => (
          <button
            key={s.n}
            role="tab"
            aria-selected={idx === i}
            className="ds-stop"
            onClick={() => setI(idx)}
            tabIndex={idx === i ? 0 : -1}
          >
            <span className="ds-stop-num">{s.n}</span>
            <span className="ds-stop-name">{s.name}</span>
          </button>
        ))}
      </div>

      <div className="ds-stage" role="tabpanel" aria-label={active.name}>
        <div>
          <p className="ds-label">{active.name}</p>
          <h3 className="ds-stage-title" style={{ marginTop: 10 }}>
            {active.title}
          </h3>
          <p className="ds-stage-body">{active.body}</p>
        </div>
        <div className="ds-stage-proof">
          <p className="ds-figure">{active.figure}</p>
          <p className="ds-figure-label">{active.figureLabel}</p>
        </div>
      </div>
    </div>
  );
}
