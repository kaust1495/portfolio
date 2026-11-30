"use client";

import {
  forecastMonth,
  normalizeAllocation,
  supportLoad,
  type Allocation,
  type BizState,
} from "../../../content/business";

/* ------------------------------------------------------------------ *
 * The month's focus: three sliders that split the team's attention
 * across growth, care and craft (always summing to 100). Dragging is
 * the game's direct manipulation; the forecast under the sliders is
 * the exact month that will run, so the consequences of a dial are
 * visible before they are committed. Native range inputs: touch and
 * arrow keys both work.
 * ------------------------------------------------------------------ */

const AXES: { key: keyof Allocation; label: string }[] = [
  { key: "growth", label: "Growth" },
  { key: "care", label: "Care" },
  { key: "craft", label: "Craft" },
];

function money(n: number): string {
  const sign = n < 0 ? "-" : "";
  return `${sign}$${Math.abs(Math.round(n)).toLocaleString()}`;
}

// Move one axis; the other two give up (or take) the difference in
// proportion to their current values. The sum never leaves 100.
function rebalance(current: Allocation, axis: keyof Allocation, value: number): Allocation {
  const v = Math.min(100, Math.max(0, Math.round(value)));
  const others = AXES.map((a) => a.key).filter((k) => k !== axis);
  const rest = 100 - v;
  const otherSum = current[others[0]] + current[others[1]];
  let o1: number;
  let o2: number;
  if (otherSum <= 0) {
    o1 = Math.floor(rest / 2);
    o2 = rest - o1;
  } else {
    o1 = Math.round((current[others[0]] / otherSum) * rest);
    o2 = rest - o1;
  }
  return normalizeAllocation({ ...current, [axis]: v, [others[0]]: o1, [others[1]]: o2 });
}

export function FocusSliders({
  state,
  value,
  onChange,
}: {
  state: BizState;
  value: Allocation;
  onChange: (a: Allocation) => void;
}) {
  const p = forecastMonth(state, value);
  const load = supportLoad(state);
  return (
    <div
      className="flex flex-col gap-4 rounded-xl border p-4"
      style={{ borderColor: "var(--rule-soft)", background: "var(--paper)" }}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--coral-ink)" }}>
          Set the month&apos;s focus
        </p>
        <p className="font-mono text-[11px]" style={{ color: "var(--muted)" }}>
          100 points · growth = signups · care = queue · craft = churn
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {AXES.map((axis) => (
          <label
            key={axis.key}
            className="flex min-h-11 flex-col justify-center gap-1 rounded-lg border px-3 py-2"
            style={{ borderColor: "var(--rule-soft)", background: "var(--sheet)" }}
          >
            <span className="flex items-baseline justify-between gap-2 font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--muted)" }}>
              <span className="min-w-0 truncate">{axis.label}</span>
              <span className="shrink-0" style={{ color: "var(--ink)" }}>{value[axis.key]}</span>
            </span>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={value[axis.key]}
              onChange={(e) => onChange(rebalance(value, axis.key, Number(e.target.value)))}
              className="w-full"
              style={{ accentColor: "var(--coral-ink)" }}
              aria-label={`${axis.label} focus`}
            />
          </label>
        ))}
      </div>

      {/* The exact month this focus will run. */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs" style={{ color: "var(--muted)" }}>
        <span>
          then: <span style={{ color: "#2e6f4f" }}>+{p.signups} signups</span>
        </span>
        <span>
          <span style={{ color: "#c0492b" }}>-{p.churned} churned</span> ({p.churnPct.toFixed(1)}%)
        </span>
        <span>
          cash <span style={{ color: p.cashDelta >= 0 ? "#2e6f4f" : "#c0492b" }}>{p.cashDelta >= 0 ? "+" : ""}{money(p.cashDelta)}</span>
        </span>
        {p.overloaded ? (
          <span style={{ color: "#c0492b" }}>queue overloaded - add care</span>
        ) : load > 0.85 ? (
          <span style={{ color: "#d98a2b" }}>queue near capacity</span>
        ) : null}
        {p.failed === "cash" && <span style={{ color: "#c0492b" }}>this month ends the company</span>}
      </div>
    </div>
  );
}
