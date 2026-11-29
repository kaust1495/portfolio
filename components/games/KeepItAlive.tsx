"use client";

import { useEffect, useState } from "react";
import {
  dealDeck,
  applyChoice,
  tickMonth,
  endingFor,
  initialState,
  keepAliveCopy,
  breakEvenCustomers,
  contributionPerCustomer,
  fixedMonthly,
  forecastChoice,
  marginalCost,
  supportLoad,
  MONTHS,
  START,
  type BizState,
  type DecisionRecord,
  type LedgerLine,
  type Scenario,
} from "../../content/business";

/* ------------------------------------------------------------------ *
 * Keep It Alive - a founder's year on one board.
 * Same shell pattern as Product Detective: natural page flow, visible
 * progress, identity strip up front, choices as cards, and a ledger
 * that shows every dollar moving.
 * ------------------------------------------------------------------ */

type Stage = "idle" | "playing" | "over";

const BEST_KEY = "kia-best";
const THEME_LABEL: Record<Scenario["theme"], string> = {
  pricing: "Pricing",
  hiring: "Hiring",
  customers: "Customers",
  cash: "Cash",
  competitor: "Competitor",
  product: "Product",
  team: "Team",
};

function money(n: number): string {
  const sign = n < 0 ? "-" : "";
  return `${sign}$${Math.abs(Math.round(n)).toLocaleString()}`;
}

function Meter({ label, value, max, tone }: { label: string; value: string; max: number; tone: string }) {
  const pct = Math.max(0, Math.min(100, max));
  return (
    <div className="min-w-[110px] flex-1">
      <div className="flex items-baseline justify-between gap-2 font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--muted)" }}>
        <span>{label}</span>
        <span style={{ color: "var(--ink)" }}>{value}</span>
      </div>
      <div className="mt-1 h-1.5 overflow-hidden rounded-full" style={{ background: "var(--paper)" }}>
        <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: tone }} />
      </div>
    </div>
  );
}

export function KeepItAlive() {
  const [stage, setStage] = useState<Stage>("idle");
  const [deck, setDeck] = useState<Scenario[]>([]);
  const [monthIdx, setMonthIdx] = useState(0);
  const [state, setState] = useState<BizState>(initialState());
  const [picked, setPicked] = useState<number | null>(null);
  const [ledger, setLedger] = useState<LedgerLine[]>([]);
  const [decisions, setDecisions] = useState<DecisionRecord[]>([]);
  const [failed, setFailed] = useState<"cash" | "morale" | null>(null);
  const [best, setBest] = useState(0);

  useEffect(() => {
    try {
      setBest(Number(window.localStorage.getItem(BEST_KEY) ?? 0));
    } catch {
      /* private mode */
    }
  }, []);

  const start = () => {
    setDeck(dealDeck((Date.now() % 100000) + 1));
    setState(initialState());
    setMonthIdx(0);
    setPicked(null);
    setLedger([]);
    setDecisions([]);
    setFailed(null);
    setStage("playing");
  };

  const scenario = deck[monthIdx];

  const choose = (i: number) => {
    if (picked !== null || !scenario) return;
    const cashBefore = state.cash;
    const applied = applyChoice(state, scenario.choices[i]);
    const ticked = tickMonth(applied.state);
    setState(ticked.state);
    setLedger([...applied.lines, ...ticked.lines]);
    setDecisions((d) => [
      ...d,
      {
        month: monthIdx + 1,
        scenarioTitle: scenario.title,
        choiceLabel: scenario.choices[i].label,
        netCash: ticked.state.cash - cashBefore,
      },
    ]);
    setPicked(i);
    if (ticked.failed) setFailed(ticked.failed);
  };

  const nextMonth = () => {
    setPicked(null);
    setLedger([]);
    if (failed || monthIdx + 1 >= MONTHS) {
      setStage("over");
      if (!failed) {
        setBest((b) => {
          const nb = Math.max(b, Math.round(state.cash));
          try {
            window.localStorage.setItem(BEST_KEY, String(nb));
          } catch {
            /* private mode */
          }
          return nb;
        });
      }
    } else {
      setMonthIdx((m) => m + 1);
    }
  };

  const ending = stage === "over" ? endingFor(state, failed, decisions) : null;
  const done = failed !== null || monthIdx + 1 >= MONTHS;

  return (
    <div className="mx-auto w-full max-w-[880px]">
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {stage === "over" && ending
          ? `${ending.title}. ${ending.detail}`
          : stage === "playing"
            ? `Month ${monthIdx + 1} of ${MONTHS}. Cash ${money(state.cash)}, ${state.customers} customers, morale ${state.morale}.`
            : ""}
      </p>

      <div className="mb-3 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
        <h2 className="font-display text-2xl">Keep It Alive</h2>
        <div className="flex shrink-0 items-center gap-4">
          <div className="flex items-center gap-4 font-mono text-xs" style={{ color: "var(--muted)" }}>
            <span>
              best <span style={{ color: "var(--ink)" }}>{best ? money(best) : "-"}</span>
            </span>
          </div>
          {(stage === "idle" || stage === "over") && (
            <button onClick={start} className="btn btn--primary btn--sm">
              {stage === "over" ? "Run it back" : "Start"}
            </button>
          )}
        </div>
      </div>

      <div
        className="rounded-2xl border p-5 sm:p-7"
        style={{ borderColor: "var(--rule-soft)", background: "var(--sheet)" }}
      >
        {stage === "idle" && (
          <div className="flex flex-col items-center gap-6 py-6 text-center sm:py-10">
            <p className="max-w-[52ch] text-pretty" style={{ color: "var(--muted)" }}>
              {keepAliveCopy.intro}
            </p>
            <ol className="grid w-full max-w-[640px] gap-3 sm:grid-cols-3">
              {keepAliveCopy.coach.map((c, i) => (
                <li
                  key={c}
                  className="rounded-lg p-3 text-left text-sm"
                  style={{ background: "var(--paper)", color: "var(--ink)" }}
                >
                  <span className="mb-1 block font-mono text-xs" style={{ color: "var(--coral-ink)" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {c}
                </li>
              ))}
            </ol>
            <button onClick={start} className="btn btn--primary">
              Open the books
            </button>
            <p className="max-w-[52ch] text-pretty text-xs" style={{ color: "var(--muted)" }}>
              {keepAliveCopy.assumptions}
            </p>
          </div>
        )}

        {stage === "playing" && scenario && (
          <>
            {/* Identity strip: the company and its vital signs */}
            <div
              className="mb-6 flex flex-col gap-4 rounded-xl border p-4"
              style={{ borderColor: "var(--rule-soft)", background: "var(--paper)" }}
            >
              <div className="flex items-center gap-4">
                <div
                  aria-hidden="true"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl font-display text-2xl"
                  style={{ background: "#2e6f4f", color: "#fff", lineHeight: 1 }}
                >
                  $
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--coral-ink)" }}>
                    Month {monthIdx + 1} of {MONTHS}
                  </p>
                  <p className="font-display text-xl leading-tight">Your SaaS</p>
                  <p className="text-sm" style={{ color: "var(--muted)" }}>
                    {state.staff} people · ${state.price}/month
                  </p>
                </div>
                <p className="ml-auto hidden shrink-0 font-mono text-xs sm:block" style={{ color: "var(--muted)" }}>
                  {THEME_LABEL[scenario.theme]}
                </p>
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-3">
                <Meter
                  label="Cash"
                  value={money(state.cash)}
                  max={(state.cash / (START.cash * 1.6)) * 100}
                  tone={state.cash < 15000 ? "#c0492b" : "#2e6f4f"}
                />
                <Meter
                  label="Customers"
                  value={String(state.customers)}
                  max={(state.customers / 1500) * 100}
                  tone="#3a6ea5"
                />
                <Meter
                  label="Morale"
                  value={String(state.morale)}
                  max={state.morale}
                  tone={state.morale < 35 ? "#c0492b" : "#b98a2f"}
                />
              </div>
              {/* Live unit economics, recomputed from current state every month */}
              <p className="font-mono text-[11px] leading-relaxed" style={{ color: "var(--muted)" }}>
                {`price $${state.price}/mo · marginal ${money(marginalCost())}/customer · fixed ${money(fixedMonthly(state))}/mo · contribution ${money(contributionPerCustomer(state))}/customer · break-even ${
                  breakEvenCustomers(state) === Infinity ? "never" : `${breakEvenCustomers(state)} customers`
                } · support load ${Math.round(supportLoad(state) * 100)}%`}
              </p>
            </div>

            {/* The month and its decision */}
            <div className="flex flex-col gap-5">
              <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--coral-ink)" }}>
                {scenario.title}
              </p>
              <p className="max-w-[60ch] text-pretty text-lg leading-relaxed">{scenario.situation}</p>

              <div className="grid gap-3">
                {scenario.choices.map((c, i) => {
                  const isPicked = i === picked;
                  const revealed = picked !== null;
                  return (
                    <button
                      key={c.id}
                      onClick={() => choose(i)}
                      disabled={revealed}
                      className="flex min-h-14 flex-col gap-1 rounded-xl border p-4 text-left transition-colors"
                      style={{
                        borderColor: isPicked ? "var(--coral-ink)" : "var(--rule-soft)",
                        background: isPicked
                          ? "color-mix(in srgb, var(--coral-ink) 8%, var(--sheet))"
                          : "var(--paper)",
                        opacity: revealed && !isPicked ? 0.55 : 1,
                      }}
                    >
                      <span className="text-[15px] font-medium leading-snug" style={{ color: "var(--ink)" }}>
                        {c.label}
                      </span>
                      <span className="text-sm leading-snug" style={{ color: "var(--muted)" }}>
                        {c.pitch}
                      </span>
                      <span className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 font-mono text-[11px]" style={{ color: "var(--coral-ink)" }}>
                        {forecastChoice(c).map((f) => (
                          <span key={f}>{f}</span>
                        ))}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* The ledger: every dollar, named */}
              {picked !== null && (
                <div
                  className="flex flex-col gap-3 rounded-xl border p-4"
                  style={{ borderColor: "var(--rule-soft)", background: "var(--paper)" }}
                >
                  <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--muted)" }}>
                    The ledger - month {monthIdx + 1}
                  </p>
                  <ul className="flex flex-col gap-1 text-sm">
                    {ledger.map((l, i) => (
                      <li key={i} className="flex items-baseline justify-between gap-3">
                        <span style={{ color: "var(--ink)" }}>{l.text}</span>
                        {typeof l.cash === "number" && l.cash !== 0 && (
                          <span
                            className="shrink-0 font-mono text-xs"
                            style={{ color: l.cash > 0 ? "#2e6f4f" : "#c0492b" }}
                          >
                            {l.cash > 0 ? "+" : ""}
                            {money(l.cash)}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between gap-3 border-t pt-3" style={{ borderColor: "var(--rule-soft)" }}>
                    <span className="font-mono text-xs uppercase tracking-wider" style={{ color: "var(--muted)" }}>
                      Cash now
                    </span>
                    <span className="font-display text-lg" style={{ color: state.cash < 0 ? "#c0492b" : "var(--ink)" }}>
                      {money(state.cash)}
                    </span>
                  </div>
                  <button onClick={nextMonth} className="btn btn--primary btn--sm self-end">
                    {failed ? "See the post-mortem" : done ? "Close the year" : `On to month ${monthIdx + 2}`}
                  </button>
                </div>
              )}
            </div>
          </>
        )}

        {stage === "over" && ending && (
          <div className="flex flex-col gap-6">
            <div
              className="rounded-xl border p-5"
              style={{
                borderColor: ending.kind === "fail" ? "#c0492b" : ending.kind === "pivot" ? "#b98a2f" : "#2e6f4f",
                background: "var(--paper)",
              }}
            >
              <p
                className="mb-1 font-mono text-[11px] uppercase tracking-wider"
                style={{ color: ending.kind === "fail" ? "#c0492b" : ending.kind === "pivot" ? "#b98a2f" : "#2e6f4f" }}
              >
                {ending.kind === "fail" ? "Post-mortem" : "Year one, closed"}
              </p>
              <p className="font-display text-2xl">{ending.title}</p>
              <p className="mt-2 max-w-[56ch] text-pretty leading-relaxed" style={{ color: "var(--ink)" }}>
                {ending.detail}
              </p>
            </div>

            <div className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-sm" style={{ color: "var(--muted)" }}>
              <span>
                cash <span style={{ color: "var(--ink)" }}>{money(state.cash)}</span>
              </span>
              <span>
                customers <span style={{ color: "var(--ink)" }}>{state.customers}</span>
              </span>
              <span>
                morale <span style={{ color: "var(--ink)" }}>{state.morale}</span>
              </span>
              <span>
                months <span style={{ color: "var(--ink)" }}>{decisions.length}/{MONTHS}</span>
              </span>
            </div>

            <div>
              <p className="mb-2 font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--muted)" }}>
                The year, month by month
              </p>
              <ol className="flex flex-col gap-1.5 text-sm">
                {decisions.map((d) => (
                  <li key={d.month} className="flex flex-wrap items-baseline gap-x-3">
                    <span className="font-mono text-xs" style={{ color: "var(--coral-ink)" }}>
                      M{String(d.month).padStart(2, "0")}
                    </span>
                    <span style={{ color: "var(--ink)" }}>{d.choiceLabel}</span>
                    <span className="font-mono text-xs" style={{ color: d.netCash >= 0 ? "#2e6f4f" : "#c0492b" }}>
                      {d.netCash >= 0 ? "+" : ""}
                      {money(d.netCash)}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <button onClick={start} className="btn btn--primary self-start">
              Run it back
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
