"use client";

import { useEffect, useRef, useState } from "react";
import {
  MONTHS,
  START,
  monthlyBurn,
  type Allocation,
  type BizState,
  type MonthProjection,
  type Scenario,
} from "../../../content/business";
import {
  Cloud,
  Coin,
  Founder,
  OUTLINE,
  Person,
  Recruit,
  SpeechBubble,
  Teammate,
  TokenIcon,
  wrapWords,
  type Mood,
} from "./actors";

/* ------------------------------------------------------------------ *
 * The street: the hero stage of Keep It Alive.
 *
 * A 600x600 world that fills its column: big filled shapes, a bold
 * palette of its own, and people large enough to read. Customers mill
 * on the street with walk cycles; signups walk in, churn walks out
 * (toward the rival stall on competitor months). Coins fly into the
 * tank when the month makes money and out of it when it burns. The
 * sky is the cash forecast, the event theme sets the street's mood.
 *
 * Direct play: tap any person to hear what they think, and during the
 * focus phase drag a focus token onto the office to send the team
 * there (or press the token for the same nudge).
 *
 * All motion is CSS, so the global reduced-motion rule stills it.
 * ------------------------------------------------------------------ */

const MAX_FIGURES = 24;
const CUSTOMERS_PER_FIGURE = 50;
const LEAVE_MS = 750;

const TONES = ["#e76f51", "#2a9d8f", "#e9c46a", "#7b61a8", "#4d96ff", "#f4a261"];

function figureCount(customers: number): number {
  return Math.max(1, Math.min(MAX_FIGURES, Math.round(customers / CUSTOMERS_PER_FIGURE)));
}

type Weather = "clear" | "cloud" | "grey" | "rain";

// The sky reads the runway: at or above the starting cash is clear,
// below it clouds drift in, under $20k the sky greys, in the red it rains.
function weatherFor(cash: number): Weather {
  if (cash < 0) return "rain";
  if (cash < 20000) return "grey";
  if (cash < START.cash) return "cloud";
  return "clear";
}

/* What a tapped customer says: chosen from live state, never scripted. */
function customerLine(s: BizState, theme: Scenario["theme"] | undefined, overloaded: boolean, id: number): string {
  if (overloaded) return ["Been on hold since Tuesday.", "The queue just never moves.", "Three tickets. No reply yet."][id % 3];
  if (theme === "competitor") return ["The new stall is half the price.", "Why should I stay? Convince me.", "Everyone is talking about the rival."][id % 3];
  if (s.price >= 30) return ["Good product. The price stings.", "I pay more than my last tool."][id % 2];
  if (s.morale >= 60) return ["Support fixed it the same day.", "The new build is solid.", "Tell the team: this works."][id % 3];
  return ["It works. Most days.", "Hanging in. For now."][id % 2];
}

function staffLine(overloaded: boolean): string {
  return overloaded ? "We are buried. Care focus or more hands." : "Queue is clear. Send more in.";
}

function founderLine(s: BizState): string {
  if (s.cash < 0) return "We are burning. Fix the cash.";
  if (s.cash < monthlyBurn(s)) return "Runway is thin. This month matters.";
  return "Keep it alive. That is the whole job.";
}

// Small founder avatar for the speech bubble in the control column.
export function FounderBadge({ mood, size = 30 }: { mood: Mood; size?: number }) {
  return (
    <svg viewBox="-14 -62 28 66" width={size} height={size * 2.1} aria-hidden="true" className="shrink-0">
      <rect x="-7.5" y="-17" width="6" height="17" rx="3" fill="#274156" stroke={OUTLINE} strokeWidth="1.4" />
      <rect x="1.5" y="-17" width="6" height="17" rx="3" fill="#274156" stroke={OUTLINE} strokeWidth="1.4" />
      <rect x="-11.5" y="-38" width="23" height="25" rx="8" fill="#e76f51" stroke={OUTLINE} strokeWidth="2.2" />
      <circle cx="0" cy="-47" r="12" fill="#ffd9a8" stroke={OUTLINE} strokeWidth="2.2" />
      <path d="M-12 -49 Q0 -62 12 -49 L12 -52 Q0 -65 -12 -52 Z" fill="#274156" />
      <g transform="translate(0 -47)">
        {mood === "happy" ? (
          <path d="M-4.5 3 Q0 8 4.5 3 Z" fill={OUTLINE} />
        ) : mood === "sad" ? (
          <path d="M-4 6 Q0 2 4 6" stroke={OUTLINE} strokeWidth="1.7" fill="none" strokeLinecap="round" />
        ) : (
          <path d="M-3.5 4.5 L3.5 4.5" stroke={OUTLINE} strokeWidth="1.7" strokeLinecap="round" />
        )}
        <circle cx="-4" cy="-2" r="1.7" fill={OUTLINE} />
        <circle cx="4" cy="-2" r="1.7" fill={OUTLINE} />
      </g>
    </svg>
  );
}

type Phase = "event" | "focus" | "receipt";

export function KeepAliveScene({
  state,
  monthIdx,
  overloaded,
  theme,
  phase = "event",
  run = null,
  allocation,
  onNudgeFocus,
}: {
  state: BizState;
  monthIdx: number;
  overloaded: boolean;
  theme?: Scenario["theme"];
  phase?: Phase;
  run?: MonthProjection | null;
  allocation?: Allocation;
  onNudgeFocus?: (bucket: keyof Allocation) => void;
}) {
  const target = figureCount(state.customers);
  const [figures, setFigures] = useState<{ id: number; leaving: boolean }[]>(() =>
    Array.from({ length: target }, (_, i) => ({ id: i, leaving: false })),
  );
  const nextId = useRef(target);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [bubble, setBubble] = useState<{ x: number; y: number; lines: string[] } | null>(null);
  const [drag, setDrag] = useState<{ bucket: keyof Allocation; x: number; y: number } | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    setFigures((prev) => {
      const alive = prev.filter((f) => !f.leaving);
      if (target > alive.length) {
        const added = Array.from({ length: target - alive.length }, () => ({ id: nextId.current++, leaving: false }));
        return [...prev, ...added];
      }
      if (target < alive.length) {
        const leavingCount = alive.length - target;
        const updated = prev.map((f, i) =>
          !f.leaving && i >= prev.filter((x) => !x.leaving).length - leavingCount ? { ...f, leaving: true } : f,
        );
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => setFigures((cur) => cur.filter((f) => !f.leaving)), LEAVE_MS);
        return updated;
      }
      return prev;
    });
  }, [target]);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  // Tapped-person bubble auto-dismisses.
  useEffect(() => {
    if (!bubble) return;
    const t = setTimeout(() => setBubble(null), 4200);
    return () => clearTimeout(t);
  }, [bubble]);

  const cashFrac = Math.max(0, Math.min(1, state.cash / (START.cash * 1.6)));
  const cashTone = state.cash < 0 ? "#e5654e" : state.cash < 15000 ? "#f4a259" : "#43aa8b";
  const weather = weatherFor(state.cash);
  const moraleMood: Mood = state.morale >= 60 ? "happy" : state.morale >= 35 ? "flat" : "sad";
  const crowdMood: Mood = theme === "competitor" && moraleMood === "happy" ? "flat" : moraleMood;
  const founderMood: Mood = theme === "cash" && moraleMood === "happy" ? "flat" : moraleMood;
  const worried = theme === "competitor";
  const windows = Math.max(1, Math.min(6, state.staff));
  const hue = (192 + monthIdx * 6) % 360;
  const sunX = 70 + (monthIdx / 11) * 470;
  const sunY = 112 - Math.sin((Math.PI * monthIdx) / 11) * 58;

  const spot = (id: number) => {
    const slot = id % MAX_FIGURES;
    const row = Math.floor(slot / 8);
    const col = slot % 8;
    return { x: 292 + col * 24 + (row % 2) * 12, y: 492 + row * 32 };
  };

  const toLocal = (e: React.PointerEvent) => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const ctm = svg.getScreenCTM();
    if (!ctm) return { x: 0, y: 0 };
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
    return { x: pt.x, y: pt.y };
  };

  const dropOnOffice = (p: { x: number; y: number }) => p.x >= 20 && p.x <= 250 && p.y >= 280 && p.y <= 485;

  const say = (x: number, y: number, line: string) => setBubble({ x, y, lines: wrapWords(line) });

  // Receipt-phase consequences: coins and crowd surges keyed to the month.
  const fx = phase === "receipt" && run ? run : null;
  const coinCount = fx ? Math.max(3, Math.min(9, Math.round(Math.abs(fx.cashDelta) / 1200))) : 0;
  const defectors = fx && theme === "competitor" && fx.churned > 0 ? Math.min(3, Math.max(1, Math.round(fx.churned / 40))) : 0;

  const tokens: { bucket: keyof Allocation; label: string; x: number }[] = [
    { bucket: "growth", label: "GROWTH", x: 96 },
    { bucket: "care", label: "CARE", x: 258 },
    { bucket: "craft", label: "CRAFT", x: 420 },
  ];

  return (
    <div
      className="overflow-hidden rounded-xl border"
      style={{ borderColor: "var(--rule-soft)", background: "#f6ead2" }}
    >
      <style>{`
        @keyframes kia-walk-in { from { transform: translateX(-60px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes kia-walk-out { from { transform: translateX(0); opacity: 1; } to { transform: translateX(70px); opacity: 0; } }
        @keyframes kia-pulse { 0%, 100% { opacity: 0.9; } 50% { opacity: 0.25; } }
        @keyframes kia-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
        @keyframes kia-hop { 0%, 100% { transform: translateY(0); } 40% { transform: translateY(-12px); } }
        @keyframes kia-mill { from { transform: translateX(-6px); } to { transform: translateX(6px); } }
        @keyframes kia-swing { 0%, 100% { transform: rotate(22deg); } 50% { transform: rotate(-22deg); } }
        @keyframes kia-drift { from { transform: translateX(-110px); } to { transform: translateX(680px); } }
        @keyframes kia-fall { from { transform: translateY(-6px); opacity: 0; } 20% { opacity: 0.9; } to { transform: translateY(64px); opacity: 0; } }
        @keyframes kia-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes kia-sway { 0%, 100% { transform: rotate(-5deg); } 50% { transform: rotate(5deg); } }
        @keyframes kia-twinkle { 0%, 100% { opacity: 0.15; transform: scale(0.8); } 50% { opacity: 1; transform: scale(1.2); } }
        @keyframes kia-wave { 0%, 100% { transform: rotate(-8deg); } 50% { transform: rotate(20deg); } }
        @keyframes kia-stroll { from { transform: translateX(-70px); } to { transform: translateX(690px); } }
        @keyframes kia-flag { 0%, 100% { transform: skewY(-5deg); } 50% { transform: skewY(6deg); } }
        @keyframes kia-pop { from { transform: scale(0.6); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        @keyframes kia-burst { 0% { transform: translateY(10px); opacity: 0; } 20% { opacity: 1; } 100% { transform: translateY(-38px); opacity: 0; } }
        @keyframes kia-coinfly { 0% { transform: translate(var(--sx), var(--sy)) scale(0.5); opacity: 0; } 15% { opacity: 1; } 100% { transform: translate(var(--tx), var(--ty)) scale(1); opacity: 1; } }
        @keyframes kia-coinout { 0% { transform: translate(var(--sx), var(--sy)) scale(1); opacity: 1; } 100% { transform: translate(var(--tx), var(--ty)) scale(0.4); opacity: 0; } }
        @keyframes kia-to-stall { from { transform: translate(0 0); opacity: 1; } to { transform: translate(var(--dx) 0); opacity: 1; } }
        .kia-figure { animation: kia-walk-in 0.7s ease-out both; }
        .kia-figure--leaving { animation: kia-walk-out 0.7s ease-in both; }
        .kia-waves--hot { animation: kia-pulse 0.9s ease-in-out infinite; }
        .kia-liquid { transition: transform 1s ease, fill 0.4s ease; }
        .kia-sun { transition: transform 0.8s ease; }
        .kia-bob { animation: kia-bob 2.6s ease-in-out infinite; }
        .kia-hop { animation: kia-hop 1.1s ease-in-out infinite; }
        .kia-mill { animation: kia-mill 3.4s ease-in-out infinite alternate; }
        .kia-leg-a, .kia-leg-b { transform-box: fill-box; transform-origin: 50% 12%; }
        .kia-arm-a, .kia-arm-b { transform-box: fill-box; transform-origin: 50% 10%; }
        .kia-legs-on .kia-leg-a { animation: kia-swing 0.48s ease-in-out infinite; }
        .kia-legs-on .kia-leg-b { animation: kia-swing 0.48s ease-in-out infinite reverse; }
        .kia-arms-on .kia-arm-a { animation: kia-swing 0.48s ease-in-out infinite reverse; }
        .kia-arms-on .kia-arm-b { animation: kia-swing 0.48s ease-in-out infinite; }
        .kia-cloud { animation: kia-drift 30s linear infinite; }
        .kia-rain line { animation: kia-fall 0.9s linear infinite; }
        .kia-rays { animation: kia-spin 36s linear infinite; }
        .kia-sway { animation: kia-sway 2.4s ease-in-out infinite; }
        .kia-twinkle { animation: kia-twinkle 1.6s ease-in-out infinite; }
        .kia-wave { animation: kia-wave 1.2s ease-in-out infinite; }
        .kia-stroll { animation: kia-stroll 20s linear infinite; }
        .kia-flag { animation: kia-flag 1.8s ease-in-out infinite; }
        .kia-bubble-pop { animation: kia-pop 0.25s ease-out both; }
        .kia-burst { animation: kia-burst 1.7s ease-out both; }
        .kia-coinfly { animation: kia-coinfly 1.2s cubic-bezier(0.3, 0.6, 0.4, 1) both; }
        .kia-coinout { animation: kia-coinout 1.1s ease-in both; }
        .kia-defect { animation: kia-to-stall 1.6s ease-in-out both; }
      `}</style>
      <svg
        ref={svgRef}
        viewBox="0 0 600 600"
        className="block h-auto w-full"
        role="img"
        aria-label="The street your company lives on: the office, your customers, the cash tank, and the weather your runway makes."
        onPointerMove={(e) => {
          if (drag) setDrag({ ...drag, ...toLocal(e) });
        }}
        onPointerUp={(e) => {
          if (!drag) return;
          const p = toLocal(e);
          if (dropOnOffice(p)) onNudgeFocus?.(drag.bucket);
          setDrag(null);
        }}
      >
        <defs>
          <linearGradient id="kia-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={`hsl(${hue} 60% 68%)`} />
            <stop offset="1" stopColor={`hsl(${hue} 72% 88%)`} />
          </linearGradient>
        </defs>

        {/* sky + ground; the sky dims as the weather turns */}
        <rect x="0" y="0" width="600" height="480" fill="url(#kia-sky)" />
        {(weather === "grey" || weather === "rain") && (
          <rect x="0" y="0" width="600" height="480" fill="#5b6670" opacity={weather === "rain" ? 0.24 : 0.12} style={{ transition: "opacity 0.8s ease" }} />
        )}
        <rect x="0" y="480" width="600" height="120" fill="#e9dcbe" />
        <rect x="0" y="536" width="600" height="64" fill="#ddcda6" />
        <line x1="0" y1="480" x2="600" y2="480" stroke={OUTLINE} strokeWidth="3" />

        {/* month + theme chip */}
        <g>
          <rect x="12" y="12" rx="13" width="224" height="26" fill={OUTLINE} opacity="0.88" />
          <text x="124" y="29" textAnchor="middle" fontSize="12" fontFamily="var(--mono)" letterSpacing="1.5" fill="#fffdf5">
            {`MONTH ${monthIdx + 1}/${MONTHS}${theme ? ` · ${theme.toUpperCase()}` : ""}`}
          </text>
        </g>

        {/* the sun arcing through the year */}
        <g className="kia-sun" style={{ transform: `translate(${sunX}px, ${sunY}px)` }}>
          {weather === "clear" && (
            <g className="kia-rays" stroke="#f4a259" strokeWidth="4" strokeLinecap="round" opacity="0.9">
              {Array.from({ length: 8 }, (_, i) => {
                const a = (i * Math.PI) / 4;
                return <line key={i} x1={Math.cos(a) * 40} y1={Math.sin(a) * 40} x2={Math.cos(a) * 54} y2={Math.sin(a) * 54} />;
              })}
            </g>
          )}
          <circle r="32" fill="#f4c542" stroke={OUTLINE} strokeWidth="3" />
        </g>

        {/* weather by cash health */}
        {weather === "cloud" && <Cloud x={170} y={70} />}
        {(weather === "grey" || weather === "rain") && (
          <>
            <Cloud x={150} y={64} dark drift={38} />
            <Cloud x={400} y={46} scale={0.85} dark={weather === "rain"} drift={30} />
          </>
        )}
        {weather === "rain" && (
          <>
            <g className="kia-rain" stroke="#7d8ea0" strokeWidth="3.5" strokeLinecap="round">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <line key={i} x1={100 + i * 84} y1={96} x2={94 + i * 84} y2={116} style={{ animationDelay: `${i * 0.16}s` }} />
              ))}
            </g>
            <ellipse cx="180" cy="506" rx="34" ry="6" fill="#a8b8c4" opacity="0.7" />
            <ellipse cx="420" cy="520" rx="26" ry="5" fill="#a8b8c4" opacity="0.6" />
          </>
        )}

        {/* two birds drifting across the year */}
        <g className="kia-cloud" style={{ animationDuration: "46s" }} transform="translate(0 120)" stroke={OUTLINE} strokeWidth="2.6" fill="none" strokeLinecap="round" opacity="0.75">
          <path d="M0 0 Q6 -6 12 0 Q18 -6 24 0" transform="translate(40 0)" />
          <path d="M0 0 Q5 -5 10 0 Q15 -5 20 0" transform="translate(110 22)" />
        </g>

        {/* the office */}
        <g transform="translate(26 300)">
          <rect x="0" y="30" width="218" height="150" fill="#f6ead2" stroke={OUTLINE} strokeWidth="3.5" />
          <path d="M-12 30 L109 -22 L230 30 Z" fill="#d95d39" stroke={OUTLINE} strokeWidth="3.5" />
          {theme === "product" && (
            <g fill="#f4c542" stroke={OUTLINE} strokeWidth="1.6">
              <path className="kia-twinkle" d="M0 -10 L3 -3 L10 0 L3 3 L0 10 L-3 3 L-10 0 L-3 -3 Z" transform="translate(20 -16)" />
              <path className="kia-twinkle" style={{ animationDelay: "0.5s" }} d="M0 -10 L3 -3 L10 0 L3 3 L0 10 L-3 3 L-10 0 L-3 -3 Z" transform="translate(112 -32) scale(0.8)" />
              <path className="kia-twinkle" style={{ animationDelay: "1s" }} d="M0 -10 L3 -3 L10 0 L3 3 L0 10 L-3 3 L-10 0 L-3 -3 Z" transform="translate(196 -12) scale(0.7)" />
            </g>
          )}
          {/* one lit window per teammate */}
          {Array.from({ length: windows }, (_, i) => {
            const wx = 86 + (i % 3) * 48;
            const wy = 92 + Math.floor(i / 3) * 52;
            return (
              <g key={i} transform={`translate(${wx} ${wy})`} className="cursor-pointer" onClick={() => say(26 + wx, 300 + wy - 34, staffLine(overloaded))}>
                <rect x="-20" y="-22" width="40" height="44" rx="6" fill="#bfe3ea" stroke={OUTLINE} strokeWidth="2.5" />
                <Teammate x={0} y={8} mood={moraleMood} />
              </g>
            );
          })}
          {/* door */}
          <rect x="20" y="96" width="36" height="54" rx="5" fill="#2a9d8f" stroke={OUTLINE} strokeWidth="2.5" />
          <circle cx="48" cy="124" r="2.6" fill="#fffdf5" />
        </g>

        {/* price sign on a post; swings on pricing months */}
        <g transform="translate(258 282)">
          <line x1="0" y1="24" x2="0" y2="198" stroke={OUTLINE} strokeWidth="4" />
          <g className={theme === "pricing" ? "kia-sway" : undefined} style={{ transformOrigin: "0px 0px" }}>
            <rect x="-46" y="-2" width="92" height="34" rx="7" fill="#fffdf5" stroke={OUTLINE} strokeWidth="2.6" />
            <text x="0" y="21" textAnchor="middle" fontSize="17" fontFamily="var(--mono)" fontWeight="700" fill={OUTLINE}>
              {`$${state.price}/mo`}
            </text>
          </g>
        </g>

        {/* competitor months: the rival stall sets up at the far end */}
        {theme === "competitor" && (
          <g transform="translate(8 366)">
            <rect x="10" y="34" width="82" height="76" fill="#b39ddb" stroke={OUTLINE} strokeWidth="3" />
            <path d="M0 34 L51 0 L102 34 L92 34 Q87 46 77 34 Q72 46 62 34 Q57 46 47 34 Q42 46 32 34 Q27 46 17 34 Q12 46 2 34 Z" fill="#8d6ba8" stroke={OUTLINE} strokeWidth="2.6" />
            <rect x="24" y="58" width="30" height="34" rx="4" fill="#e6ddf0" stroke={OUTLINE} strokeWidth="2.2" />
            <line x1="92" y1="10" x2="92" y2="-34" stroke={OUTLINE} strokeWidth="3" />
            <path className="kia-flag" style={{ transformOrigin: "92px -34px" }} d="M92 -34 L130 -25 L92 -16 Z" fill="#8d6ba8" stroke={OUTLINE} strokeWidth="2.2" />
            <rect x="30" y="96" width="44" height="22" rx="5" fill="#fffdf5" stroke={OUTLINE} strokeWidth="2.2" />
            <text x="52" y="111" textAnchor="middle" fontSize="13" fontFamily="var(--mono)" fontWeight="700" fill={OUTLINE}>
              $6/mo
            </text>
          </g>
        )}

        {/* support signal waves over the office: red when overloaded */}
        <g
          className={overloaded ? "kia-waves--hot" : undefined}
          transform="translate(218 268)"
          stroke={overloaded ? "#c0492b" : "#9aa7ad"}
          strokeWidth="3.4"
          fill="none"
          strokeLinecap="round"
          style={{ transition: "stroke 0.4s ease" }}
        >
          <path d="M0 0 Q9 -11 18 0" />
          <path d="M-5 -8 Q9 -24 23 -8" />
          <path d="M-10 -16 Q9 -38 28 -16" />
        </g>

        {/* the founder, beside the price post; tap for the state of mind */}
        <g className="cursor-pointer" onClick={() => say(276, 512 - 92, founderLine(state))}>
          <Founder x={276} y={512} mood={founderMood} />
        </g>

        {/* team and hiring months: a recruit waves from the doorway */}
        {(theme === "hiring" || theme === "team") && <Recruit x={64} y={514} />}

        {/* the crowd: one figure per 50 customers, milling; tap to talk */}
        {figures.map((f) => {
          const { x, y } = spot(f.id);
          return (
            <g key={f.id} className={f.leaving ? "kia-figure--leaving" : "kia-figure"}>
              <g
                className={theme === "customers" ? "kia-hop" : "kia-mill"}
                style={{ animationDelay: `${(f.id % 7) * 0.31}s`, animationDuration: theme === "customers" ? undefined : `${3 + (f.id % 4) * 0.7}s` }}
              >
                <g className="cursor-pointer" onClick={() => say(x, y - 78, customerLine(state, theme, overloaded, f.id))}>
                  <Person
                    x={x}
                    y={y}
                    tone={TONES[f.id % TONES.length]}
                    mood={crowdMood}
                    variant={f.id % 5}
                    walking
                    worried={worried}
                    scale={0.85}
                  />
                </g>
              </g>
            </g>
          );
        })}

        {/* defectors: on competitor months churn walks to the rival stall */}
        {fx && defectors > 0 &&
          Array.from({ length: defectors }, (_, i) => (
            <g
              key={`defector-${monthIdx}-${i}`}
              className="kia-defect"
              style={{ "--dx": `${-250 - i * 34}px`, animationDelay: `${0.3 + i * 0.25}s`, opacity: 0 } as React.CSSProperties}
            >
              <Person x={330 + i * 30} y={508 + (i % 2) * 36} tone={TONES[(i + 2) % TONES.length]} mood="sad" variant={(i + 1) % 5} walking worried scale={0.85} />
            </g>
          ))}

        {/* a neighbour strolls the street front (steps aside during focus) */}
        {phase !== "focus" && (
          <g className="kia-stroll">
            <Person x={0} y={592} tone="#7b61a8" mood="flat" variant={1} walking scale={0.8} />
          </g>
        )}

        {/* the cash tank; cash months park a cloud over it */}
        <g transform="translate(478 296)">
          <ellipse cx="53" cy="186" rx="62" ry="8" fill={OUTLINE} opacity="0.12" />
          <rect x="0" y="0" width="106" height="184" rx="12" fill="#eaf4f6" stroke={OUTLINE} strokeWidth="3.5" />
          <svg x="9" y="9" width="88" height="166">
            <rect className="kia-liquid" x="0" y="0" width="88" height="166" fill={cashTone} style={{ transform: `translateY(${166 * (1 - cashFrac)}px)` }} />
          </svg>
          <text x="53" y="204" textAnchor="middle" fontSize="18" fontFamily="var(--mono)" fontWeight="700" fill={OUTLINE}>
            {`${state.cash < 0 ? "-" : ""}$${Math.abs(Math.round(state.cash / 1000))}k`}
          </text>
          {theme === "cash" && (
            <g transform="translate(53 -24)">
              <ellipse cx="0" cy="0" rx="26" ry="12" fill="#8d99a5" stroke={OUTLINE} strokeWidth="2.4" />
              <ellipse cx="16" cy="-6" rx="17" ry="10" fill="#8d99a5" stroke={OUTLINE} strokeWidth="2.4" />
            </g>
          )}
        </g>

        {/* receipt-phase consequences: coins fly with the month's cash */}
        {fx && coinCount > 0 && (
          <g key={`coins-${monthIdx}`}>
            {Array.from({ length: coinCount }, (_, i) => {
              const gain = fx.cashDelta >= 0;
              const sx = gain ? 310 + (i % 5) * 42 : 532;
              const sy = gain ? 486 - (i % 2) * 30 : 320 + (i % 3) * 24;
              const tx = gain ? 522 + (i % 3) * 9 : 560 - (i % 3) * 26;
              const ty = gain ? 316 + (i % 2) * 12 : 70 - (i % 2) * 26;
              return (
                <g
                  key={i}
                  className={gain ? "kia-coinfly" : "kia-coinout"}
                  style={{ "--sx": `${sx}px`, "--sy": `${sy}px`, "--tx": `${tx}px`, "--ty": `${ty}px`, animationDelay: `${i * 0.11}s`, opacity: 0 } as React.CSSProperties}
                >
                  <Coin x={0} y={0} r={10} />
                </g>
              );
            })}
            <g className="kia-burst" style={{ animationDelay: "0.5s", opacity: 0 }}>
              <text x="390" y="196" textAnchor="middle" fontSize="24" fontFamily="var(--mono)" fontWeight="700" fill={fx.cashDelta >= 0 ? "#2e6f4f" : "#c0492b"} stroke="#fffdf5" strokeWidth="4" paintOrder="stroke">
                {`${fx.cashDelta >= 0 ? "+" : "-"}$${Math.abs(Math.round(fx.cashDelta / 100) / 10)}k this month`}
              </text>
            </g>
            <g className="kia-burst" style={{ opacity: 0 }}>
              <text x="330" y="246" textAnchor="middle" fontSize="20" fontFamily="var(--mono)" fontWeight="700" fill="#2e6f4f" stroke="#fffdf5" strokeWidth="4" paintOrder="stroke">
                {`+${fx.signups} in`}
              </text>
            </g>
            <g className="kia-burst" style={{ animationDelay: "0.2s", opacity: 0 }}>
              <text x="560" y="452" textAnchor="end" fontSize="20" fontFamily="var(--mono)" fontWeight="700" fill="#c0492b" stroke="#fffdf5" strokeWidth="4" paintOrder="stroke">
                {`-${fx.churned} out`}
              </text>
            </g>
          </g>
        )}

        {/* the tapped person's line */}
        {bubble && <SpeechBubble x={bubble.x} y={bubble.y} lines={bubble.lines} />}

        {/* focus phase: drag a token onto the office to send the team */}
        {phase === "focus" && allocation && onNudgeFocus && (
          <g>
            <rect x="0" y="548" width="600" height="52" fill="#fffdf5" opacity="0.92" />
            <line x1="0" y1="548" x2="600" y2="548" stroke={OUTLINE} strokeWidth="2.5" />
            {drag && <rect x="24" y="292" width="224" height="192" rx="12" fill="none" stroke={OUTLINE} strokeWidth="3" strokeDasharray="10 8" opacity="0.7" />}
            {tokens.map((t) => {
              const active = drag?.bucket === t.bucket;
              const tx = active ? drag.x : t.x;
              const ty = active ? drag.y : 574;
              return (
                <g
                  key={t.bucket}
                  role="button"
                  tabIndex={0}
                  aria-label={`Send more focus to ${t.label.toLowerCase()}`}
                  className="cursor-grab"
                  style={{ opacity: drag && !active ? 0.35 : 1, touchAction: "none" }}
                  onPointerDown={(e) => {
                    e.preventDefault();
                    svgRef.current?.setPointerCapture(e.pointerId);
                    const p = toLocal(e);
                    setDrag({ bucket: t.bucket, x: p.x, y: p.y });
                  }}
                  onClick={() => onNudgeFocus(t.bucket)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onNudgeFocus(t.bucket);
                    }
                  }}
                >
                  <circle cx={tx} cy={ty} r="21" fill={active ? "#ffe9b8" : "#fffdf5"} stroke={OUTLINE} strokeWidth="2.6" />
                  <g transform={`translate(${tx} ${ty})`}>
                    <TokenIcon bucket={t.bucket} />
                  </g>
                  {!active && (
                    <>
                      <text x={t.x + 30} y={570} fontSize="11" fontFamily="var(--mono)" letterSpacing="1.5" fill={OUTLINE}>
                        {t.label}
                      </text>
                      <text x={t.x + 30} y={588} fontSize="15" fontFamily="var(--mono)" fontWeight="700" fill={OUTLINE}>
                        {allocation[t.bucket]}
                      </text>
                    </>
                  )}
                </g>
              );
            })}
          </g>
        )}
      </svg>
    </div>
  );
}
