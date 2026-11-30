"use client";

import { useEffect, useRef, useState } from "react";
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
  forecastMonth,
  marginalCost,
  supportLoad,
  DEFAULT_ALLOCATION,
  MONTHS,
  type Allocation,
  type BizState,
  type DecisionRecord,
  type LedgerLine,
  type MonthProjection,
  type Scenario,
} from "../../content/business";
import { FounderBadge, KeepAliveScene } from "./keep-alive/Scene";
import { FocusSliders } from "./keep-alive/FocusSliders";

/* ------------------------------------------------------------------ *
 * Keep It Alive - a founder's year on one street.
 *
 * The stage: the living scene stays pinned next to the controls, so
 * every dial and every choice is answered by the world while you can
 * still see both. The event arrives as the founder's speech bubble
 * (full brief behind a toggle); the month's focus is set on sliders
 * whose forecast is the exact month about to run; consequences play
 * out in the scene and the receipt waits behind a details toggle.
 * ------------------------------------------------------------------ */

type Stage = "idle" | "playing" | "over";
type Phase = "event" | "focus" | "receipt";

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

export function KeepItAlive() {
  const [stage, setStage] = useState<Stage>("idle");
  const [runId, setRunId] = useState(0);
  const [deck, setDeck] = useState<Scenario[]>([]);
  const [monthIdx, setMonthIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>("event");
  const [state, setState] = useState<BizState>(initialState());
  const [allocation, setAllocation] = useState<Allocation>({ ...DEFAULT_ALLOCATION });
  const [choiceIdx, setChoiceIdx] = useState<number | null>(null);
  const [appliedLines, setAppliedLines] = useState<LedgerLine[]>([]);
  const [ledger, setLedger] = useState<LedgerLine[]>([]);
  const [lastRun, setLastRun] = useState<MonthProjection | null>(null);
  const [decisions, setDecisions] = useState<DecisionRecord[]>([]);
  const [failed, setFailed] = useState<"cash" | "morale" | null>(null);
  const [best, setBest] = useState(0);
  const stageTopRef = useRef<HTMLDivElement | null>(null);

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
    setPhase("event");
    setAllocation({ ...DEFAULT_ALLOCATION });
    setChoiceIdx(null);
    setAppliedLines([]);
    setLedger([]);
    setLastRun(null);
    setDecisions([]);
    setFailed(null);
    setRunId((r) => r + 1);
    setStage("playing");
    requestAnimationFrame(() => stageTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const scenario = deck[monthIdx];

  // The event response: its effects move the world immediately (a price
  // cut's crowd walks in on the spot), then the month needs its focus.
  const choose = (i: number) => {
    if (phase !== "event" || !scenario) return;
    const applied = applyChoice(state, scenario.choices[i]);
    setState(applied.state);
    setChoiceIdx(i);
    setAppliedLines(applied.lines);
    setPhase("focus");
  };

  // Run the month exactly as the forecast showed it.
  const runMonth = () => {
    if (phase !== "focus" || !scenario || choiceIdx === null) return;
    const cashBefore = state.cash;
    const projection = forecastMonth(state, allocation);
    const ticked = tickMonth(state, allocation);
    setState(ticked.state);
    setLastRun(projection);
    setLedger([...appliedLines, ...ticked.lines]);
    setDecisions((d) => [
      ...d,
      {
        month: monthIdx + 1,
        scenarioTitle: scenario.title,
        choiceLabel: scenario.choices[choiceIdx].label,
        netCash: ticked.state.cash - cashBefore,
      },
    ]);
    if (ticked.failed) setFailed(ticked.failed);
    setPhase("receipt");
  };

  const nextMonth = () => {
    setChoiceIdx(null);
    setAppliedLines([]);
    setLedger([]);
    setLastRun(null);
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
      setPhase("event");
      requestAnimationFrame(() => stageTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  };

  const ending = stage === "over" ? endingFor(state, failed, decisions) : null;
  const lastMonth = failed !== null || monthIdx + 1 >= MONTHS;
  const mood = state.morale >= 60 ? "happy" : state.morale >= 35 ? "flat" : "sad";

  return (
    <div className="mx-auto w-full max-w-[880px] lg:max-w-[1080px]">
      <style>{`
        @keyframes kia-bubble-in { from { transform: translateY(10px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .kia-bubble { animation: kia-bubble-in 0.45s ease-out both; }
      `}</style>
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
              Open the street
            </button>
            <p className="max-w-[52ch] text-pretty text-xs" style={{ color: "var(--muted)" }}>
              {keepAliveCopy.assumptions}
            </p>
          </div>
        )}

        {stage === "playing" && scenario && (
          <div ref={stageTopRef} className="flex scroll-mt-20 flex-col gap-4 lg:grid lg:grid-cols-[1.08fr_1fr] lg:gap-6">
            {/* The world, pinned beside the controls: decide and watch in one view. */}
            <div
              className="sticky top-[70px] z-10 -mx-1 flex flex-col gap-2 self-start px-1 pb-2"
              style={{ background: "var(--sheet)" }}
            >
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--coral-ink)" }}>
                  Month {monthIdx + 1} of {MONTHS}
                </p>
                <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--muted)" }}>
                  {THEME_LABEL[scenario.theme]}
                </p>
              </div>
              <KeepAliveScene key={runId} state={state} monthIdx={monthIdx} overloaded={supportLoad(state) > 1} theme={scenario.theme} />
              <p className="font-mono text-[11px] leading-relaxed" style={{ color: "var(--muted)" }}>
                {`price $${state.price}/mo · fixed ${money(fixedMonthly(state))}/mo · marginal ${money(marginalCost())}/customer · contribution ${money(contributionPerCustomer(state))}/customer · break-even ${
                  breakEvenCustomers(state) === Infinity ? "never" : `${breakEvenCustomers(state)} customers`
                } · support load ${Math.round(supportLoad(state) * 100)}% · morale ${state.morale}`}
              </p>
            </div>

            {/* The controls: the founder speaks, you answer, the street answers back. */}
            <div className="flex min-w-0 flex-col gap-4">
              {/* The event, spoken short. The full brief is a toggle away. */}
              <div
                key={`${runId}-${monthIdx}`}
                className="kia-bubble flex items-start gap-3 rounded-2xl rounded-tl-sm border p-3.5"
                style={{ borderColor: "var(--rule-soft)", background: "var(--paper)" }}
              >
                <FounderBadge mood={mood} />
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--coral-ink)" }}>
                    {scenario.title}
                  </p>
                  <p className="mt-1 text-pretty text-[15px] leading-snug" style={{ color: "var(--ink)" }}>
                    {scenario.short}
                  </p>
                  <details className="mt-1.5">
                    <summary
                      className="cursor-pointer font-mono text-[11px] uppercase tracking-wider"
                      style={{ color: "var(--muted)" }}
                    >
                      Full brief
                    </summary>
                    <p className="mt-1.5 max-w-[56ch] text-pretty text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                      {scenario.situation}
                    </p>
                  </details>
                </div>
              </div>

              {/* The response. Unpicked options step away after the call. */}
              <div className="grid gap-2.5">
                {scenario.choices.map((c, i) => {
                  const isPicked = i === choiceIdx;
                  const revealed = phase !== "event";
                  if (revealed && !isPicked) return null;
                  return (
                    <button
                      key={c.id}
                      onClick={() => choose(i)}
                      disabled={revealed}
                      className="flex flex-col gap-0.5 rounded-xl border p-3.5 text-left transition-colors"
                      style={{
                        borderColor: isPicked ? "var(--coral-ink)" : "var(--rule-soft)",
                        background: isPicked
                          ? "color-mix(in srgb, var(--coral-ink) 8%, var(--sheet))"
                          : "var(--paper)",
                      }}
                    >
                      <span className="text-[15px] font-medium leading-snug" style={{ color: "var(--ink)" }}>
                        {c.label}
                      </span>
                      <span className="text-[13px] leading-snug" style={{ color: "var(--muted)" }}>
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

              {/* The month's focus: drag, watch the forecast, run it. */}
              {phase === "focus" && (
                <>
                  <FocusSliders state={state} value={allocation} onChange={setAllocation} />
                  <button onClick={runMonth} className="btn btn--primary self-end">
                    Run the month
                  </button>
                </>
              )}

              {/* The result: the street showed it; the receipt itemises it. */}
              {phase === "receipt" && lastRun && (
                <div
                  className="flex flex-col gap-3 rounded-xl border p-3.5"
                  style={{ borderColor: "var(--rule-soft)", background: "var(--paper)", borderTop: "3px dashed var(--rule-soft)" }}
                >
                  <p className="font-mono text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
                    month {monthIdx + 1} closed · focus {allocation.growth}/{allocation.care}/{allocation.craft}
                    {" · "}
                    <span style={{ color: "#2e6f4f" }}>+{lastRun.signups} in</span>
                    {" · "}
                    <span style={{ color: "#c0492b" }}>-{lastRun.churned} out</span>
                    {" · cash "}
                    <span style={{ color: state.cash < 0 ? "#c0492b" : "var(--ink)" }}>{money(state.cash)}</span>
                  </p>
                  <details>
                    <summary className="cursor-pointer font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--muted)" }}>
                      Receipt, every dollar
                    </summary>
                    <ul className="mt-2 flex flex-col gap-1 text-sm">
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
                  </details>
                  <button onClick={nextMonth} className="btn btn--primary btn--sm self-end">
                    {failed ? "See the post-mortem" : lastMonth ? "Close the year" : `On to month ${monthIdx + 2}`}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {stage === "over" && ending && (
          <div className="flex flex-col gap-6">
            {/* The year-end front page */}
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
                {ending.kind === "fail" ? "Post-mortem" : "The year-end front page"}
              </p>
              <p className="font-display text-2xl">{ending.title}</p>
              <p className="mt-2 max-w-[56ch] text-pretty leading-relaxed" style={{ color: "var(--ink)" }}>
                {ending.detail}
              </p>
            </div>

            <KeepAliveScene key={runId} state={state} monthIdx={monthIdx} overloaded={false} />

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
              <ol className="flex flex-col gap-1.5 text-sm sm:columns-2 sm:gap-x-8">
                {decisions.map((d) => (
                  <li key={d.month} className="flex flex-wrap items-baseline gap-x-3 break-inside-avoid">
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
