"use client";

import { useCallback, useEffect, useState } from "react";
import { detectiveCopy, detectiveProducts, type DetectiveProduct } from "@/content/detective";
import { GameShell, useBest, type GameStatus } from "./GameShell";

const BEST_KEY = "kj-detective-best";
const SEEN_KEY = "kj-detective-seen";
const FACT_POINTS = 50;

type Stage = "case" | "fact0" | "fact1" | "debate" | "reveal";
const FACT_STAGES: Stage[] = ["fact0", "fact1"];

function pickProduct(): DetectiveProduct {
  let seen: string[] = [];
  try {
    seen = JSON.parse(localStorage.getItem(SEEN_KEY) || "[]");
  } catch {}
  let pool = detectiveProducts.filter((p) => !seen.includes(p.id));
  if (pool.length === 0) {
    pool = detectiveProducts;
    seen = [];
  }
  const pick = pool[Math.floor(Math.random() * pool.length)];
  try {
    localStorage.setItem(SEEN_KEY, JSON.stringify([...seen, pick.id]));
  } catch {}
  return pick;
}

export function ProductDetective() {
  const best = useBest(BEST_KEY);
  const [status, setStatus] = useState<GameStatus>("idle");
  const [bestScore, setBestScore] = useState(0);
  const [score, setScore] = useState(0);
  const [stage, setStage] = useState<Stage>("case");
  const [product, setProduct] = useState<DetectiveProduct | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);

  useEffect(() => setBestScore(best.read()), []); // eslint-disable-line react-hooks/exhaustive-deps

  const start = useCallback(() => {
    setProduct(pickProduct());
    setStage("case");
    setPicked(null);
    setCorrect(0);
    setScore(0);
    setStatus("playing");
  }, []);

  const factIndex = stage === "fact0" ? 0 : stage === "fact1" ? 1 : -1;
  const fact = product && factIndex >= 0 ? product.facts[factIndex] : null;

  const answerFact = useCallback(
    (optionIndex: number) => {
      if (!fact || picked !== null) return;
      setPicked(optionIndex);
      if (optionIndex === fact.answer) {
        setCorrect((c) => c + 1);
        setScore((s) => s + FACT_POINTS);
      }
    },
    [fact, picked],
  );

  const next = useCallback(() => {
    if (stage === "case") {
      setStage("fact0");
      setPicked(null);
    } else if (stage === "fact0") {
      setStage("fact1");
      setPicked(null);
    } else if (stage === "fact1") {
      setStage("debate");
      setPicked(null);
    }
  }, [stage]);

  const answerDebate = useCallback(
    (positionIndex: number) => {
      if (stage !== "debate" || picked !== null) return;
      setPicked(positionIndex);
      setStage("reveal");
    },
    [stage, picked],
  );

  const closeCase = useCallback(() => {
    const finalScore = correct * FACT_POINTS;
    if (finalScore > best.read()) {
      best.write(finalScore);
      setBestScore(finalScore);
    }
    setStatus("over");
  }, [correct, best]);

  // Number keys answer the visible options.
  useEffect(() => {
    if (status !== "playing") return;
    const onKey = (e: KeyboardEvent) => {
      const n = parseInt(e.key, 10);
      if (Number.isNaN(n)) return;
      if (fact && picked === null && n >= 1 && n <= fact.options.length) {
        answerFact(n - 1);
      } else if (stage === "debate" && product && picked === null && n >= 1 && n <= product.debate.positions.length) {
        answerDebate(n - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [status, fact, picked, answerFact, answerDebate, stage, product]);

  const endMsg =
    correct === 2 ? detectiveCopy.end.good : correct === 1 ? detectiveCopy.end.mid : detectiveCopy.end.low;

  return (
    <GameShell
      title="Product Detective"
      intro={detectiveCopy.intro}
      coach={detectiveCopy.coach}
      status={status}
      score={score}
      best={bestScore}
      endTitle="Case closed"
      endMessage={endMsg}
      onStart={start}
    >
      {status === "playing" && product && (
        <div className="flex h-full flex-col overflow-y-auto p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-xs" style={{ color: "var(--coral-ink)" }}>
              {stage === "case"
                ? "case file"
                : factIndex >= 0
                  ? `fact check ${factIndex + 1}/2`
                  : stage === "debate"
                    ? "your call"
                    : "the other sides"}
            </span>
            <span className="font-mono text-xs" style={{ color: "var(--faint)" }}>
              facts {correct}/2
            </span>
          </div>

          {/* Case file */}
          {stage === "case" && (
            <div className="flex flex-1 flex-col items-center justify-center text-center">
              <p className="label mb-2" style={{ color: "var(--faint)" }}>
                today&apos;s product
              </p>
              <p className="font-display text-2xl leading-snug sm:text-3xl">{product.name}</p>
              <p className="mt-3 max-w-[36ch] text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {product.hint}
              </p>
              <button onClick={next} className="btn btn--primary mt-6">
                Open the case
              </button>
            </div>
          )}

          {/* Fact checks */}
          {fact && (
            <div className="flex flex-1 flex-col justify-center">
              <div
                className="w-full rounded-xl border p-5 rise"
                style={{
                  borderColor:
                    picked === null
                      ? "var(--rule-soft)"
                      : picked === fact.answer
                        ? "var(--live)"
                        : "var(--void)",
                  background: "var(--sheet)",
                }}
              >
                <p className="font-display text-lg leading-snug sm:text-xl">{fact.question}</p>
                <div className="mt-4 grid gap-2">
                  {fact.options.map((option, i) => {
                    const isAnswer = i === fact.answer;
                    const isPicked = i === picked;
                    return (
                      <button
                        key={option}
                        onClick={() => answerFact(i)}
                        disabled={picked !== null}
                        className="min-h-11 rounded-lg border px-3 py-2.5 text-left text-sm transition-colors disabled:opacity-90"
                        style={{
                          borderColor:
                            picked === null
                              ? "var(--rule-soft)"
                              : isAnswer
                                ? "var(--live)"
                                : isPicked
                                  ? "var(--void)"
                                  : "var(--rule-soft)",
                          color:
                            picked === null
                              ? "var(--ink)"
                              : isAnswer
                                ? "var(--live)"
                                : isPicked
                                  ? "var(--void)"
                                  : "var(--muted)",
                          background: "var(--paper-2)",
                        }}
                      >
                        <span className="mr-2 font-mono text-xs opacity-50">{i + 1}</span>
                        {option}
                      </button>
                    );
                  })}
                </div>
                <div aria-live="polite">
                  {picked !== null && (
                    <div className="mt-3">
                      <p className="text-sm" style={{ color: picked === fact.answer ? "var(--live)" : "var(--void)" }}>
                        {picked === fact.answer ? "Verified." : "Not this one."}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
                        {fact.why}
                      </p>
                      <a
                        href={fact.source}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 inline-block font-mono text-xs underline underline-offset-4"
                        style={{ color: "var(--coral-ink)" }}
                      >
                        source
                      </a>
                    </div>
                  )}
                </div>
              </div>
              {picked !== null && (
                <button onClick={next} className="btn btn--primary mt-4 self-center">
                  {factIndex === 0 ? "Next fact" : "Now the strategy"}
                </button>
              )}
            </div>
          )}

          {/* Debate: pick a position */}
          {(stage === "debate" || stage === "reveal") && (
            <div className="flex flex-1 flex-col justify-center">
              <div className="w-full rounded-xl border p-5 rise" style={{ borderColor: "var(--rule-soft)", background: "var(--sheet)" }}>
                <p className="label mb-2" style={{ color: "var(--faint)" }}>
                  no single right answer
                </p>
                <p className="font-display text-lg leading-snug sm:text-xl">{product.debate.question}</p>
                <div className="mt-4 grid gap-2">
                  {product.debate.positions.map((position, i) => {
                    const isPicked = i === picked;
                    return (
                      <button
                        key={position.title}
                        onClick={() => answerDebate(i)}
                        disabled={stage === "reveal"}
                        className="min-h-11 rounded-lg border px-3 py-2.5 text-left transition-colors disabled:opacity-100"
                        style={{
                          borderColor: isPicked ? "var(--coral-ink)" : "var(--rule-soft)",
                          background:
                            isPicked
                              ? "color-mix(in srgb, var(--coral-ink) 10%, var(--sheet))"
                              : "var(--paper-2)",
                        }}
                      >
                        <p className="text-sm font-medium" style={{ color: "var(--ink)" }}>
                          <span className="mr-2 font-mono text-xs opacity-50">{i + 1}</span>
                          {position.title}
                          {isPicked && (
                            <span className="ml-2 font-mono text-xs" style={{ color: "var(--coral-ink)" }}>
                              your call
                            </span>
                          )}
                        </p>
                        {stage === "reveal" && (
                          <>
                            <p className="mt-1.5 text-xs leading-relaxed" style={{ color: "var(--ink)" }}>
                              {position.reasoning}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
                              Trade-off: {position.tradeoff}
                            </p>
                          </>
                        )}
                      </button>
                    );
                  })}
                </div>
                {stage === "reveal" && (
                  <p className="mt-3 text-xs leading-relaxed" style={{ color: "var(--muted)" }} aria-live="polite">
                    Each of these is a defensible call. The skill is knowing which trade-off you are choosing.
                  </p>
                )}
              </div>
              {stage === "reveal" && (
                <button onClick={closeCase} className="btn btn--primary mt-4 self-center">
                  Close the case
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </GameShell>
  );
}
