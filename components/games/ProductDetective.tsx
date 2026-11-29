"use client";

import { useEffect, useState } from "react";
import {
  detectiveCopy,
  detectiveProducts,
  type DetectiveProduct,
} from "../../content/detective";

/* ------------------------------------------------------------------ *
 * Product Detective - a case board, not a quiz box.
 * Natural page flow (no fixed-height nested scroll), visible stage
 * progress, product identity up front, options and positions as cards.
 * ------------------------------------------------------------------ */

type Stage = "idle" | "case" | "fact" | "debate" | "over";

const BEST_KEY = "pd-best";
const LAST_KEY = "pd-last";
const LETTERS = ["A", "B", "C", "D"];
const STAGES = ["Case file", "Fact checks", "Your call", "Verdict"];

function dealProduct(): DetectiveProduct {
  let last: string | null = null;
  try {
    last = window.localStorage.getItem(LAST_KEY);
  } catch {
    last = null;
  }
  const pool = detectiveProducts.filter((p) => p.id !== last);
  const pick = pool[Math.floor(Math.random() * pool.length)] ?? detectiveProducts[0];
  try {
    window.localStorage.setItem(LAST_KEY, pick.id);
  } catch {
    /* private mode */
  }
  return pick;
}

function Monogram({ product, size }: { product: DetectiveProduct; size: number }) {
  return (
    <div
      aria-hidden="true"
      className="flex shrink-0 items-center justify-center rounded-xl font-display"
      style={{
        width: size,
        height: size,
        background: product.color,
        color: "#fff",
        fontSize: size * 0.44,
        lineHeight: 1,
      }}
    >
      {product.name[0]}
    </div>
  );
}

export function ProductDetective() {
  const [stage, setStage] = useState<Stage>("idle");
  const [product, setProduct] = useState<DetectiveProduct | null>(null);
  const [factIdx, setFactIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [position, setPosition] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);

  useEffect(() => {
    try {
      setBest(Number(window.localStorage.getItem(BEST_KEY) ?? 0));
    } catch {
      /* private mode */
    }
  }, []);

  const start = () => {
    setProduct(dealProduct());
    setFactIdx(0);
    setPicked(null);
    setPosition(null);
    setScore(0);
    setStage("case");
  };

  const pickFact = (i: number) => {
    if (picked !== null || !product) return;
    setPicked(i);
    if (i === product.facts[factIdx].answer) setScore((s) => s + 50);
  };

  const nextFact = () => {
    if (!product) return;
    setPicked(null);
    if (factIdx + 1 < product.facts.length) {
      setFactIdx((i) => i + 1);
    } else {
      setStage("debate");
    }
  };

  const closeCase = () => {
    setStage("over");
    setBest((b) => {
      const nb = Math.max(b, score);
      try {
        window.localStorage.setItem(BEST_KEY, String(nb));
      } catch {
        /* private mode */
      }
      return nb;
    });
  };

  const stageIndex =
    stage === "case" ? 0 : stage === "fact" ? 1 : stage === "debate" ? 2 : stage === "over" ? 3 : -1;

  const fact = product?.facts[factIdx];
  const factsTotal = product?.facts.length ?? 2;
  const factsRight = score / 50;

  return (
    <div className="mx-auto w-full max-w-[880px]">
      {/* Score and the verdict are announced; intermediate clicks are not. */}
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {stage === "over"
          ? `Case closed. Final score ${score}. Best ${best}.`
          : stage === "fact" && picked !== null
            ? picked === fact?.answer
              ? `Verified. Score ${score}.`
              : `Not this one. ${fact?.why ?? ""}`
            : ""}
      </p>

      <div className="mb-3 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
        <h2 className="font-display text-2xl">Product Detective</h2>
        <div className="flex shrink-0 items-center gap-4">
          <div className="flex items-center gap-4 font-mono text-xs" style={{ color: "var(--muted)" }}>
            <span>
              score <span style={{ color: "var(--ink)" }}>{score}</span>
            </span>
            <span>best {best}</span>
          </div>
          {(stage === "idle" || stage === "over") && (
            <button onClick={start} className="btn btn--primary btn--sm">
              {stage === "over" ? "Play again" : "Start"}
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
              {detectiveCopy.intro}
            </p>
            <ol className="grid w-full max-w-[640px] gap-3 sm:grid-cols-3">
              {detectiveCopy.coach.map((c, i) => (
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
              Open a case
            </button>
          </div>
        )}

        {stage !== "idle" && product && (
          <>
            {/* Stage progress */}
            <ol
              aria-label="Case progress"
              className="mb-6 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] uppercase tracking-wider"
            >
              {STAGES.map((s, i) => (
                <li key={s} className="flex items-center gap-2">
                  <span
                    className="rounded-full px-2.5 py-1"
                    style={{
                      background:
                        i === stageIndex
                          ? "color-mix(in srgb, var(--coral-ink) 14%, var(--sheet))"
                          : "var(--paper)",
                      color: i <= stageIndex ? "var(--ink)" : "var(--muted)",
                      fontWeight: i === stageIndex ? 600 : 400,
                    }}
                  >
                    {s}
                  </span>
                  {i < STAGES.length - 1 && (
                    <span aria-hidden="true" style={{ color: "var(--rule-soft)" }}>
                      &rarr;
                    </span>
                  )}
                </li>
              ))}
            </ol>

            {/* Product identity strip - visible through the whole case */}
            <div
              className="mb-6 flex items-center gap-4 rounded-xl border p-4"
              style={{ borderColor: "var(--rule-soft)", background: "var(--paper)" }}
            >
              <Monogram product={product} size={56} />
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--coral-ink)" }}>
                  Today&apos;s product
                </p>
                <p className="font-display text-xl leading-tight">{product.name}</p>
                <p className="text-sm" style={{ color: "var(--muted)" }}>
                  {product.category}
                </p>
              </div>
              {stage === "fact" && (
                <p className="ml-auto shrink-0 font-mono text-xs" style={{ color: "var(--muted)" }}>
                  facts {factsRight}/{factsTotal}
                </p>
              )}
            </div>

            {stage === "case" && (
              <div className="flex flex-col items-start gap-5">
                <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--muted)" }}>
                  Case file
                </p>
                <p className="max-w-[56ch] text-pretty text-lg leading-relaxed">{product.hint}</p>
                <p className="max-w-[56ch] text-sm" style={{ color: "var(--muted)" }}>
                  Two fact checks first - every answer cites a public source. Then the strategy
                  question, where there is no single right answer.
                </p>
                <button onClick={() => setStage("fact")} className="btn btn--primary">
                  Open the case
                </button>
              </div>
            )}

            {stage === "fact" && fact && (
              <div className="flex flex-col gap-5">
                <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--coral-ink)" }}>
                  Fact check {factIdx + 1}/{factsTotal}
                </p>
                <p className="font-display text-xl leading-snug sm:text-2xl">{fact.question}</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {fact.options.map((opt, i) => {
                    const isAnswer = i === fact.answer;
                    const isPicked = i === picked;
                    const revealed = picked !== null;
                    return (
                      <button
                        key={opt}
                        onClick={() => pickFact(i)}
                        disabled={revealed}
                        className="flex min-h-14 items-center gap-3 rounded-xl border p-4 text-left text-[15px] leading-snug transition-colors"
                        style={{
                          borderColor: revealed
                            ? isAnswer
                              ? "#3a9b5c"
                              : isPicked
                                ? "var(--coral-ink)"
                                : "var(--rule-soft)"
                            : "var(--rule-soft)",
                          background: revealed
                            ? isAnswer
                              ? "color-mix(in srgb, #3a9b5c 10%, var(--sheet))"
                              : isPicked
                                ? "color-mix(in srgb, var(--coral-ink) 8%, var(--sheet))"
                                : "var(--sheet)"
                            : "var(--paper)",
                          color: revealed && !isAnswer && !isPicked ? "var(--muted)" : "var(--ink)",
                          opacity: revealed && !isAnswer && !isPicked ? 0.65 : 1,
                        }}
                      >
                        <span
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs"
                          style={{
                            background: "var(--sheet)",
                            color: "var(--muted)",
                            border: "1px solid var(--rule-soft)",
                          }}
                        >
                          {LETTERS[i]}
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {picked !== null && (
                  <div
                    className="flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center"
                    style={{
                      borderColor: picked === fact.answer ? "#3a9b5c" : "var(--coral-ink)",
                      background: "var(--paper)",
                    }}
                  >
                    <div className="min-w-0 flex-1">
                      <p
                        className="mb-1 font-mono text-[11px] uppercase tracking-wider"
                        style={{ color: picked === fact.answer ? "#3a9b5c" : "var(--coral-ink)" }}
                      >
                        {picked === fact.answer ? "Verified" : "Not this one"}
                      </p>
                      <p className="text-sm leading-relaxed" style={{ color: "var(--ink)" }}>
                        {fact.why}
                      </p>
                      <a
                        href={fact.source}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 inline-block font-mono text-xs underline underline-offset-4"
                        style={{ color: "var(--muted)" }}
                      >
                        source &nearr;
                      </a>
                    </div>
                    <button onClick={nextFact} className="btn btn--primary btn--sm shrink-0">
                      {factIdx + 1 < factsTotal ? "Next fact" : "Now the strategy"}
                    </button>
                  </div>
                )}
              </div>
            )}

            {stage === "debate" && (
              <div className="flex flex-col gap-5">
                <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--coral-ink)" }}>
                  No single right answer
                </p>
                <p className="font-display text-xl leading-snug sm:text-2xl">{product.debate.question}</p>
                <div className={`grid gap-3 ${position === null ? "" : "lg:grid-cols-3"}`}>
                  {product.debate.positions.map((pos, i) => {
                    const isPicked = i === position;
                    const revealed = position !== null;
                    return (
                      <button
                        key={pos.title}
                        onClick={() => setPosition(i)}
                        disabled={revealed}
                        className="flex min-h-14 flex-col gap-2 rounded-xl border p-4 text-left transition-colors"
                        style={{
                          borderColor: revealed && isPicked ? "var(--coral-ink)" : "var(--rule-soft)",
                          background:
                            revealed && isPicked
                              ? "color-mix(in srgb, var(--coral-ink) 8%, var(--sheet))"
                              : "var(--paper)",
                        }}
                      >
                        <span className="flex flex-wrap items-baseline gap-2 text-[15px] font-semibold leading-snug">
                          <span className="font-mono text-xs" style={{ color: "var(--muted)" }}>
                            {i + 1}
                          </span>
                          {pos.title}
                          {isPicked && (
                            <span
                              className="rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider"
                              style={{ background: "var(--coral-ink)", color: "var(--sheet)" }}
                            >
                              your call
                            </span>
                          )}
                        </span>
                        {revealed && (
                          <>
                            <span className="text-sm leading-relaxed" style={{ color: "var(--ink)" }}>
                              {pos.reasoning}
                            </span>
                            <span className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                              <strong style={{ color: "var(--ink)" }}>Trade-off: </strong>
                              {pos.tradeoff}
                            </span>
                          </>
                        )}
                      </button>
                    );
                  })}
                </div>
                {position !== null && (
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="max-w-[56ch] text-sm" style={{ color: "var(--muted)" }}>
                      Each of these is a defensible call. The skill is knowing which trade-off you
                      are choosing.
                    </p>
                    <button onClick={closeCase} className="btn btn--primary btn--sm shrink-0">
                      Close the case
                    </button>
                  </div>
                )}
              </div>
            )}

            {stage === "over" && (
              <div className="flex flex-col gap-6">
                <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--coral-ink)" }}>
                    Case closed
                  </p>
                  <p className="font-display text-5xl leading-none">{score}</p>
                  {score >= best && score > 0 && (
                    <p className="font-display text-lg italic" style={{ color: "var(--coral-ink)" }}>
                      new best!
                    </p>
                  )}
                </div>
                <p className="max-w-[56ch]" style={{ color: "var(--muted)" }}>
                  {score === factsTotal * 50
                    ? detectiveCopy.end.good
                    : score > 0
                      ? detectiveCopy.end.mid
                      : detectiveCopy.end.low}
                </p>
                <div className="grid gap-3 md:grid-cols-2">
                  <div
                    className="rounded-xl border p-4"
                    style={{ borderColor: "var(--rule-soft)", background: "var(--paper)" }}
                  >
                    <p className="mb-3 font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--muted)" }}>
                      The evidence
                    </p>
                    <ul className="flex flex-col gap-3">
                      {product.facts.map((f) => (
                        <li key={f.question} className="text-sm leading-relaxed">
                          <span style={{ color: "var(--ink)" }}>{f.options[f.answer]}</span>{" "}
                          <a
                            href={f.source}
                            target="_blank"
                            rel="noreferrer"
                            className="font-mono text-xs underline underline-offset-4"
                            style={{ color: "var(--muted)" }}
                          >
                            source &nearr;
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div
                    className="rounded-xl border p-4"
                    style={{ borderColor: "var(--rule-soft)", background: "var(--paper)" }}
                  >
                    <p className="mb-3 font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--muted)" }}>
                      Your call
                    </p>
                    {position !== null && (
                      <p className="text-sm leading-relaxed" style={{ color: "var(--ink)" }}>
                        {product.debate.positions[position].title}
                        <span className="block mt-1" style={{ color: "var(--muted)" }}>
                          Trade-off: {product.debate.positions[position].tradeoff}
                        </span>
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <button onClick={start} className="btn btn--primary">
                    Play again
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
