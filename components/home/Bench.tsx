"use client";

import { useRef, useState } from "react";

/**
 * SIM 01 · The trade-off bench.
 * A hands-on panel in the spirit of a lab simulation: three dials share one
 * fixed budget, like the exposure triangle on a camera. Push one up and the
 * dial you touched longest ago gives way. The picture and the readouts
 * react live. It is a toy model, labelled as one, built to show how I think
 * about scope, speed and polish, not to predict real timelines.
 */

type Key = "scope" | "speed" | "polish";
type Dials = Record<Key, number>;

const BUDGET = 12;
const MIN = 1;
const MAX = 8;
const KEYS: Key[] = ["scope", "speed", "polish"];

const META: Record<Key, { label: string; low: string; high: string }> = {
  scope: { label: "Scope", low: "one thing", high: "everything" },
  speed: { label: "Speed", low: "slow", high: "fast" },
  polish: { label: "Polish", low: "rough", high: "crisp" },
};

const PRESETS: { name: string; v: Dials }[] = [
  { name: "Demo by Friday", v: { scope: 3, speed: 6, polish: 3 } },
  { name: "Balanced", v: { scope: 4, speed: 4, polish: 4 } },
  { name: "Bank-grade", v: { scope: 3, speed: 2, polish: 7 } },
];

function rebalance(d: Dials, changed: Key, value: number, order: Key[]): Dials {
  const next = { ...d, [changed]: value };
  let excess = next.scope + next.speed + next.polish - BUDGET;
  // Give way in order of least recently touched (front of `order`).
  for (const k of order) {
    if (excess <= 0) break;
    if (k === changed) continue;
    const take = Math.min(excess, next[k] - MIN);
    next[k] -= take;
    excess -= take;
  }
  return next;
}

export function Bench() {
  const [d, setD] = useState<Dials>({ scope: 4, speed: 4, polish: 4 });
  const order = useRef<Key[]>(["scope", "speed", "polish"]);

  function touch(k: Key, v: number) {
    window.dispatchEvent(new CustomEvent("kj-quest", { detail: "bench" }));
    order.current = [...order.current.filter((x) => x !== k), k];
    setD((cur) => rebalance(cur, k, v, order.current));
  }

  const rough = (MAX - d.polish) / (MAX - MIN); // 1 = rough, 0 = crisp
  const weeks = Math.max(2, Math.round(2 + (d.scope * d.polish) / (d.speed * 1.5)));
  const risk = d.polish >= 6 ? "low" : d.polish >= 4 ? "medium" : "high";
  const verdict =
    d.scope >= 6 && d.polish <= 3
      ? "Lots of surface, thin underneath. Fine for a probe, not for users."
      : d.scope <= 3 && d.polish >= 6
        ? "Narrow and solid. This is how a trusted v1 usually starts."
        : d.speed >= 6
          ? "Fast loop. Learn first, tidy later."
          : d.speed <= 2
            ? "Slow and careful. Expect to ship late."
            : d.scope >= 6
              ? "Wide build on a tight budget. Something has to give."
              : "Balanced. Nothing is free, so choose on purpose.";

  const slots = Array.from({ length: MAX }, (_, i) => i);
  const used = d.scope + d.speed + d.polish;

  return (
    <div className="sim" role="group" aria-label="Trade-off bench simulation">
      <div className="sim-head">
        <span className="sim-tag">SIM 01</span>
        <span className="sim-title">The trade-off bench</span>
        <span className="sim-toy">toy model</span>
      </div>

      <div className="sim-body">
        <div className="sim-view" aria-hidden="true">
          <svg viewBox="0 0 360 230" className="sim-svg">
            <defs>
              <pattern id="bench-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M20 0H0V20" fill="none" stroke="var(--rule-soft)" strokeWidth="1" />
              </pattern>
              <filter id="bench-blur" x="-10%" y="-10%" width="120%" height="120%">
                <feGaussianBlur stdDeviation={rough * 0.9} />
              </filter>
            </defs>
            <rect width="360" height="230" fill="url(#bench-grid)" />
            {/* viewfinder corners */}
            {[
              "M14 34V14H34",
              "M326 14H346V34",
              "M14 196V216H34",
              "M346 196V216H326",
            ].map((p) => (
              <path key={p} d={p} fill="none" stroke="var(--amber)" strokeWidth="2" />
            ))}
            <g filter="url(#bench-blur)">
              {slots.map((i) => {
                const col = i % 4;
                const row = Math.floor(i / 4);
                const x = 34 + col * 76;
                const y = 52 + row * 68;
                const on = i < d.scope;
                const jitter = (((i * 37) % 7) - 3) * rough * 1.6;
                return (
                  <g
                    key={i}
                    style={{
                      transform: `translate(${x}px, ${y}px) rotate(${on ? jitter : 0}deg) scale(${on ? 1 : 0.6})`,
                      transformOrigin: "33px 24px",
                      opacity: on ? 1 : 0,
                      transition: "transform .35s var(--ease), opacity .3s",
                    }}
                  >
                    <rect
                      width="66"
                      height="48"
                      rx={2 + d.polish * 1.2}
                      fill="var(--amber)"
                      fillOpacity={0.08 + (d.polish / MAX) * 0.5}
                      stroke="var(--amber)"
                      strokeWidth={1.5}
                      strokeDasharray={rough > 0.55 ? "5 4" : undefined}
                    />
                    <rect x="8" y="9" width={26 + ((i * 5) % 20)} height="5" rx="2" fill="var(--amber-ink)" fillOpacity={0.35 + d.polish * 0.07} />
                    <rect x="8" y="21" width="44" height="4" rx="2" fill="var(--ink)" fillOpacity={0.12 + d.polish * 0.04} />
                    <rect x="8" y="31" width="30" height="4" rx="2" fill="var(--ink)" fillOpacity={0.12 + d.polish * 0.04} />
                  </g>
                );
              })}
            </g>
          </svg>
        </div>

        <div className="sim-panel">
          {KEYS.map((k) => (
            <label key={k} className="dial">
              <span className="dial-row">
                <span className="dial-name">{META[k].label}</span>
                <span className="dial-val">{d[k]}</span>
              </span>
              <input
                type="range"
                min={MIN}
                max={MAX}
                step={1}
                value={d[k]}
                onChange={(e) => touch(k, Number(e.target.value))}
                aria-valuetext={`${META[k].label} ${d[k]} of ${MAX}`}
              />
              <span className="dial-ends">
                <span>{META[k].low}</span>
                <span>{META[k].high}</span>
              </span>
            </label>
          ))}

          <div className="budget" aria-label={`Budget used ${used} of ${BUDGET}`}>
            <span>Budget</span>
            <span className="budget-bar">
              {Array.from({ length: BUDGET }, (_, i) => (
                <i key={i} className={i < used ? "on" : ""} />
              ))}
            </span>
            <span>{used}/{BUDGET}</span>
          </div>

          <div className="readouts" aria-live="polite">
            <div><span>Features</span><b>{d.scope}</b></div>
            <div><span>Ships in</span><b>{weeks} wk</b></div>
            <div><span>Break risk</span><b>{risk}</b></div>
          </div>
          <p className="sim-verdict">{verdict}</p>

          <div className="presets">
            {PRESETS.map((p) => (
              <button
                key={p.name}
                type="button"
                className="chip"
                onClick={() => {
                  order.current = ["scope", "speed", "polish"];
                  setD(p.v);
                }}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
