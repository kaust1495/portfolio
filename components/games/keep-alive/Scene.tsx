"use client";

import { useEffect, useRef, useState } from "react";
import { START, type BizState, type Scenario } from "../../../content/business";

/* ------------------------------------------------------------------ *
 * The street: the living world of Keep It Alive.
 *
 * One figure per 50 customers walks the street; they walk in when the
 * company grows and leave when it churns. The tank fills and drains
 * with cash. One window per teammate; faces follow morale. The sun
 * arcs through the year; signal waves redden when support overloads.
 *
 * Personality layer: the sky is a cash forecast - clear while cash is
 * at or above the starting runway, clouds gather as it thins, and it
 * rains once the company is in the red. Each month's event theme
 * changes the street's mood: a rival stall shows up on competitor
 * months, customers make the crowd bounce, cash months put a cloud
 * over the tank, product months sparkle on the roof, team months add
 * a waving recruit, and pricing months set the price sign swinging.
 *
 * Sticker style in the site's own palette: ink outlines, paper fills,
 * coral accent. All motion is CSS, so the global reduced-motion rule
 * collapses it for users who ask for that.
 * ------------------------------------------------------------------ */

const MAX_FIGURES = 24;
const CUSTOMERS_PER_FIGURE = 50;
const LEAVE_MS = 700;

// Twelve sky tints, one per month, mixed into the site paper so both
// light and dark themes stay on-palette.
function skyTint(monthIdx: number): string {
  const hue = Math.round((monthIdx / 12) * 360);
  return `color-mix(in srgb, hsl(${hue} 55% 62%) 16%, var(--paper))`;
}

function figureCount(customers: number): number {
  return Math.max(1, Math.min(MAX_FIGURES, Math.round(customers / CUSTOMERS_PER_FIGURE)));
}

type Mood = "happy" | "flat" | "sad";
type Weather = "clear" | "cloud" | "grey" | "rain";

// The sky reads the runway: at or above the starting cash is clear,
// below it clouds drift in, under $20k the sky greys, and in the red
// it rains.
function weatherFor(cash: number): Weather {
  if (cash < 0) return "rain";
  if (cash < 20000) return "grey";
  if (cash < START.cash) return "cloud";
  return "clear";
}

function Face({ mood, r = 5.5 }: { mood: Mood; r?: number }) {
  const eye = r * 0.33;
  const mouth =
    mood === "happy"
      ? `M${-r * 0.45} ${r * 0.45} Q0 ${r * 0.82} ${r * 0.45} ${r * 0.45}`
      : mood === "sad"
        ? `M${-r * 0.45} ${r * 0.72} Q0 ${r * 0.36} ${r * 0.45} ${r * 0.72}`
        : `M${-r * 0.36} ${r * 0.58} L${r * 0.36} ${r * 0.58}`;
  return (
    <>
      <circle cx={-eye} cy={-r * 0.15} r={r * 0.13} fill="var(--ink)" />
      <circle cx={eye} cy={-r * 0.15} r={r * 0.13} fill="var(--ink)" />
      <path d={mouth} stroke="var(--ink)" strokeWidth={r * 0.18} fill="none" strokeLinecap="round" />
    </>
  );
}

// Five customer archetypes so the crowd reads as people, not tokens.
function Person({ x, y, tone, mood, variant }: { x: number; y: number; tone: string; mood: Mood; variant: number }) {
  const tall = variant === 4;
  return (
    <g transform={`translate(${x} ${y})${tall ? " scale(0.94 1.16)" : ""}`}>
      <rect x="-4.5" y="6" width="9" height="13" rx="4" fill={tone} stroke="var(--ink)" strokeWidth="1.6" />
      {variant === 2 && (
        <rect x="4" y="9" width="5" height="7" rx="1.5" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.3" />
      )}
      <circle cx="0" cy="0" r="5.5" fill="var(--sheet)" stroke="var(--ink)" strokeWidth="1.6" />
      {variant === 1 && (
        <g>
          <rect x="-6.5" y="-8.5" width="13" height="2.6" rx="1.3" fill="var(--ink)" />
          <rect x="-4" y="-12.5" width="8" height="5" rx="1.5" fill="var(--ink)" />
        </g>
      )}
      {variant === 3 && <path d="M-2 -5.4 Q0 -9.5 2.5 -5.6" stroke="var(--ink)" strokeWidth="1.6" fill="none" strokeLinecap="round" />}
      <Face mood={mood} />
    </g>
  );
}

// The founder: the player's stand-in, by the office door. Coral, cap,
// and the mood every consequence lands on.
function Founder({ x, y, mood }: { x: number; y: number; mood: Mood }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-5.5" y="7" width="11" height="15" rx="4.5" fill="var(--coral-ink)" stroke="var(--ink)" strokeWidth="1.8" />
      <circle cx="0" cy="0" r="6.5" fill="var(--sheet)" stroke="var(--ink)" strokeWidth="1.8" />
      <path d="M-6.5 -2.5 Q0 -10 6.5 -2.5 L6.5 -4.5 Q0 -12 -6.5 -4.5 Z" fill="var(--ink)" />
      <Face mood={mood} r={6} />
    </g>
  );
}

// A recruit on team/hiring months: waves from the office door.
function Recruit({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-4.5" y="6" width="9" height="13" rx="4" fill="#a8c3e0" stroke="var(--ink)" strokeWidth="1.6" />
      <circle cx="0" cy="0" r="5.5" fill="var(--sheet)" stroke="var(--ink)" strokeWidth="1.6" />
      <Face mood="happy" />
      <g className="kia-wave" style={{ transformOrigin: "3px 8px" }}>
        <line x1="3" y1="8" x2="10" y2="-2" stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="10.5" cy="-3" r="2" fill="var(--sheet)" stroke="var(--ink)" strokeWidth="1.3" />
      </g>
    </g>
  );
}

// A soft cloud sticker; drifts across the sky on a loop.
function Cloud({ x, y, scale = 1, dark = false, drift = 26 }: { x: number; y: number; scale?: number; dark?: boolean; drift?: number }) {
  return (
    <g
      className="kia-cloud"
      style={{ animationDuration: `${drift}s` }}
      transform={`translate(${x} ${y}) scale(${scale})`}
      fill={dark ? "var(--muted)" : "var(--paper)"}
      stroke="var(--ink)"
      strokeWidth="1.5"
    >
      <ellipse cx="0" cy="0" rx="18" ry="8" />
      <ellipse cx="13" cy="-4" rx="13" ry="7" />
      <ellipse cx="-13" cy="-3" rx="11" ry="6" />
    </g>
  );
}

const FIGURE_TONES = ["#e8b4a0", "#a8c3e0", "#b7d3b0", "#e5cf8e", "#d3b8dd", "#a9d3cf"];

// Small founder avatar for the speech bubble in the control column.
export function FounderBadge({ mood, size = 30 }: { mood: Mood; size?: number }) {
  return (
    <svg viewBox="-10 -13 20 24" width={size} height={size * 1.2} aria-hidden="true" className="shrink-0">
      <circle cx="0" cy="0" r="7" fill="var(--sheet)" stroke="var(--ink)" strokeWidth="1.8" />
      <path d="M-7 -2.5 Q0 -11 7 -2.5 L7 -5 Q0 -13 -7 -5 Z" fill="var(--ink)" />
      <Face mood={mood} r={6.5} />
      <rect x="-5.5" y="6.5" width="11" height="6" rx="3" fill="var(--coral-ink)" stroke="var(--ink)" strokeWidth="1.5" />
    </svg>
  );
}

export function KeepAliveScene({
  state,
  monthIdx,
  overloaded,
  theme,
}: {
  state: BizState;
  monthIdx: number;
  overloaded: boolean;
  theme?: Scenario["theme"];
}) {
  const target = figureCount(state.customers);
  const [figures, setFigures] = useState<{ id: number; leaving: boolean }[]>(() =>
    Array.from({ length: target }, (_, i) => ({ id: i, leaving: false })),
  );
  const nextId = useRef(target);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setFigures((prev) => {
      const alive = prev.filter((f) => !f.leaving);
      if (target > alive.length) {
        const added = Array.from({ length: target - alive.length }, () => ({ id: nextId.current++, leaving: false }));
        return [...prev, ...added];
      }
      if (target < alive.length) {
        // The most recent figures leave first; remove them after the walk-off.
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

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const cashFrac = Math.max(0, Math.min(1, state.cash / (START.cash * 1.6)));
  const cashTone = state.cash < 0 ? "#c0492b" : state.cash < 15000 ? "#d98a2b" : "#2e6f4f";
  const weather = weatherFor(state.cash);
  const moraleMood: Mood = state.morale >= 60 ? "happy" : state.morale >= 35 ? "flat" : "sad";
  // Competitor months make the crowd uneasy; cash months worry the founder.
  const mood: Mood = theme === "competitor" && moraleMood === "happy" ? "flat" : moraleMood;
  const founderMood: Mood = theme === "cash" && moraleMood === "happy" ? "flat" : moraleMood;
  const windows = Math.max(1, Math.min(6, state.staff));
  const sunX = 70 + (monthIdx / 11) * 460;
  const sunY = 68 - Math.sin((Math.PI * monthIdx) / 11) * 38;

  // Loose crowd grid between the office and the tank. Spots are keyed by
  // figure id, so nobody shuffles when a neighbour leaves.
  const spot = (id: number) => {
    const slot = id % MAX_FIGURES;
    const row = Math.floor(slot / 8);
    const col = slot % 8;
    return { x: 218 + col * 32 + (row % 2) * 14, y: 168 - row * 26 };
  };

  return (
    <div
      className="overflow-hidden rounded-xl border"
      style={{ borderColor: "var(--rule-soft)", background: "var(--paper)" }}
      aria-hidden="true"
    >
      <style>{`
        @keyframes kia-walk-in { from { transform: translateX(-46px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes kia-walk-out { from { transform: translateX(0); opacity: 1; } to { transform: translateX(52px); opacity: 0; } }
        @keyframes kia-pulse { 0%, 100% { opacity: 0.9; } 50% { opacity: 0.25; } }
        @keyframes kia-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-2.5px); } }
        @keyframes kia-hop { 0%, 100% { transform: translateY(0); } 40% { transform: translateY(-7px); } }
        @keyframes kia-drift { from { transform: translateX(-70px); } to { transform: translateX(660px); } }
        @keyframes kia-fall { from { transform: translateY(-4px); opacity: 0; } 25% { opacity: 0.9; } to { transform: translateY(42px); opacity: 0; } }
        @keyframes kia-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes kia-sway { 0%, 100% { transform: rotate(-4deg); } 50% { transform: rotate(4deg); } }
        @keyframes kia-twinkle { 0%, 100% { opacity: 0.15; transform: scale(0.8); } 50% { opacity: 1; transform: scale(1.15); } }
        @keyframes kia-wave { 0%, 100% { transform: rotate(-8deg); } 50% { transform: rotate(18deg); } }
        @keyframes kia-stroll { from { transform: translateX(-50px); } to { transform: translateX(660px); } }
        @keyframes kia-flag { 0%, 100% { transform: skewY(-4deg); } 50% { transform: skewY(5deg); } }
        .kia-figure { animation: kia-walk-in 0.6s ease-out both; }
        .kia-figure--leaving { animation: kia-walk-out 0.65s ease-in both; }
        .kia-waves--hot { animation: kia-pulse 0.9s ease-in-out infinite; }
        .kia-liquid { transition: transform 0.9s ease, fill 0.4s ease; }
        .kia-sun { transition: transform 0.8s ease; }
        .kia-bob { animation: kia-bob 2.6s ease-in-out infinite; }
        .kia-hop { animation: kia-hop 1.1s ease-in-out infinite; }
        .kia-cloud { animation: kia-drift 26s linear infinite; }
        .kia-rain line { animation: kia-fall 1s linear infinite; }
        .kia-rays { animation: kia-spin 32s linear infinite; }
        .kia-sway { animation: kia-sway 2.4s ease-in-out infinite; }
        .kia-twinkle { animation: kia-twinkle 1.6s ease-in-out infinite; }
        .kia-wave { animation: kia-wave 1.2s ease-in-out infinite; }
        .kia-stroll { animation: kia-stroll 18s linear infinite; }
        .kia-flag { animation: kia-flag 1.8s ease-in-out infinite; }
      `}</style>
      <svg viewBox="0 0 600 210" className="block h-auto w-full" role="img">
        {/* sky + ground; the sky dims as the weather turns */}
        <rect x="0" y="0" width="600" height="210" fill={skyTint(monthIdx)} style={{ transition: "fill 0.8s ease" }} />
        {(weather === "grey" || weather === "rain") && (
          <rect x="0" y="0" width="600" height="210" fill="var(--ink)" opacity={weather === "rain" ? 0.14 : 0.07} style={{ transition: "opacity 0.8s ease" }} />
        )}
        <rect x="0" y="176" width="600" height="34" fill="var(--sheet)" />
        <line x1="0" y1="176" x2="600" y2="176" stroke="var(--ink)" strokeWidth="2" />

        {/* the sun arcing through the year; rays spin while the sky is clear */}
        <g className="kia-sun" style={{ transform: `translate(${sunX}px, ${sunY}px)` }}>
          {weather === "clear" && (
            <g className="kia-rays" stroke="var(--coral-ink)" strokeWidth="2" strokeLinecap="round" opacity="0.85">
              {Array.from({ length: 8 }, (_, i) => {
                const a = (i * Math.PI) / 4;
                return <line key={i} x1={Math.cos(a) * 19} y1={Math.sin(a) * 19} x2={Math.cos(a) * 25} y2={Math.sin(a) * 25} />;
              })}
            </g>
          )}
          <circle r="14" fill="var(--coral-ink)" stroke="var(--ink)" strokeWidth="2" />
          {state.morale < 35 && (
            <g transform="translate(34 -6)" fill="var(--muted)" stroke="var(--ink)" strokeWidth="1.5">
              <ellipse cx="0" cy="0" rx="16" ry="8" />
              <ellipse cx="12" cy="-4" rx="12" ry="7" />
            </g>
          )}
        </g>

        {/* weather by cash health */}
        {weather === "cloud" && <Cloud x={150} y={34} />}
        {(weather === "grey" || weather === "rain") && (
          <>
            <Cloud x={120} y={30} dark drift={34} />
            <Cloud x={340} y={22} scale={0.8} dark={weather === "rain"} drift={28} />
          </>
        )}
        {weather === "rain" && (
          <g className="kia-rain" stroke="var(--muted)" strokeWidth="2" strokeLinecap="round">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <line key={i} x1={90 + i * 76} y1={52} x2={86 + i * 76} y2={64} style={{ animationDelay: `${i * 0.17}s` }} />
            ))}
          </g>
        )}

        {/* two birds drifting across the year */}
        <g className="kia-cloud" style={{ animationDuration: "44s" }} transform="translate(0 46)" stroke="var(--ink)" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.7">
          <path d="M0 0 Q4 -4 8 0 Q12 -4 16 0" transform="translate(40 0)" />
          <path d="M0 0 Q3 -3 6 0 Q9 -3 12 0" transform="translate(90 12)" />
        </g>

        {/* the office */}
        <g transform="translate(60 96)">
          <rect x="0" y="20" width="104" height="60" fill="var(--sheet)" stroke="var(--ink)" strokeWidth="2.5" />
          <path d="M-6 20 L52 -6 L110 20 Z" fill="var(--coral-ink)" stroke="var(--ink)" strokeWidth="2.5" />
          {/* product months: the roof sparkles */}
          {theme === "product" && (
            <g fill="var(--coral-ink)" stroke="var(--ink)" strokeWidth="1">
              <path className="kia-twinkle" d="M20 2 l2.2 4.6 4.6 2.2 -4.6 2.2 -2.2 4.6 -2.2 -4.6 -4.6 -2.2 4.6 -2.2 Z" transform="translate(0 -12)" />
              <path className="kia-twinkle" style={{ animationDelay: "0.5s" }} d="M20 2 l2.2 4.6 4.6 2.2 -4.6 2.2 -2.2 4.6 -2.2 -4.6 -4.6 -2.2 4.6 -2.2 Z" transform="translate(52 -20) scale(0.8)" />
              <path className="kia-twinkle" style={{ animationDelay: "1s" }} d="M20 2 l2.2 4.6 4.6 2.2 -4.6 2.2 -2.2 4.6 -2.2 -4.6 -4.6 -2.2 4.6 -2.2 Z" transform="translate(84 -10) scale(0.65)" />
            </g>
          )}
          {/* price sign; pricing months set it swinging */}
          <g transform="translate(104 -14)">
            <line x1="0" y1="0" x2="0" y2="20" stroke="var(--ink)" strokeWidth="2" />
            <g className={theme === "pricing" ? "kia-sway" : undefined} style={{ transformOrigin: "0px -14px" }}>
              <rect x="-30" y="-16" width="74" height="17" rx="3" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.6" />
              <text x="7" y="-4" textAnchor="middle" fontSize="10" fontFamily="var(--mono)" fill="var(--ink)">
                ${state.price}/mo
              </text>
            </g>
          </g>
          {/* one lit window per teammate, faces follow morale */}
          {Array.from({ length: windows }, (_, i) => {
            const wx = 12 + (i % 3) * 30;
            const wy = 32 + Math.floor(i / 3) * 26;
            return (
              <g key={i} transform={`translate(${wx} ${wy})`}>
                <rect x="-8" y="-8" width="18" height="20" rx="2" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.6" />
                <circle cx="1" cy="-1" r="4.5" fill="var(--sheet)" stroke="var(--ink)" strokeWidth="1.2" />
                <circle cx="-0.6" cy="-2" r="0.6" fill="var(--ink)" />
                <circle cx="2.6" cy="-2" r="0.6" fill="var(--ink)" />
                <path
                  d={mood === "happy" ? "M-0.8 1.6 Q1 3.4 2.8 1.6" : mood === "sad" ? "M-0.8 3 Q1 1.2 2.8 3" : "M-0.5 2.2 L2.5 2.2"}
                  stroke="var(--ink)"
                  strokeWidth="0.9"
                  fill="none"
                  strokeLinecap="round"
                />
              </g>
            );
          })}
          {/* door */}
          <rect x="44" y="56" width="16" height="24" rx="2" fill="var(--ink)" />
        </g>

        {/* competitor months: a rival stall sets up at the end of the street */}
        {theme === "competitor" && (
          <g transform="translate(14 128)">
            <rect x="0" y="16" width="36" height="32" fill="var(--sheet)" stroke="var(--ink)" strokeWidth="2" />
            <path d="M-4 16 L18 2 L40 16 Z" fill="var(--muted)" stroke="var(--ink)" strokeWidth="2" />
            <line x1="18" y1="2" x2="18" y2="-12" stroke="var(--ink)" strokeWidth="1.8" />
            <path className="kia-flag" style={{ transformOrigin: "18px -12px" }} d="M18 -12 L32 -8 L18 -4 Z" fill="var(--muted)" stroke="var(--ink)" strokeWidth="1.3" />
            <text x="18" y="38" textAnchor="middle" fontSize="7.5" fontFamily="var(--mono)" fill="var(--ink)">
              $6/mo
            </text>
          </g>
        )}

        {/* support signal waves: red and pulsing when overloaded */}
        <g
          className={overloaded ? "kia-waves--hot" : undefined}
          transform="translate(128 72)"
          stroke={overloaded ? "#c0492b" : "var(--muted)"}
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          style={{ transition: "stroke 0.4s ease" }}
        >
          <path d="M0 0 Q8 -10 16 0" />
          <path d="M-4 -6 Q8 -20 20 -6" />
          <path d="M-8 -12 Q8 -30 24 -12" />
        </g>

        {/* the founder, by the office door */}
        <Founder x={188} y={148} mood={founderMood} />

        {/* team months: a recruit waves from the door */}
        {(theme === "hiring" || theme === "team") && <Recruit x={172} y={152} />}

        {/* the crowd: one figure per 50 customers; everyone bobs, and
            customer-theme months make the whole street bounce */}
        {figures.map((f) => {
          const { x, y } = spot(f.id);
          return (
            <g key={f.id} className={f.leaving ? "kia-figure--leaving" : "kia-figure"}>
              <g
                className={theme === "customers" ? "kia-hop" : "kia-bob"}
                style={{ animationDelay: `${(f.id % 6) * 0.22}s` }}
              >
                <Person x={x} y={y - 14} tone={FIGURE_TONES[f.id % FIGURE_TONES.length]} mood={mood} variant={f.id % 5} />
              </g>
            </g>
          );
        })}

        {/* a neighbour strolls the street front, whatever the month */}
        <g className="kia-stroll">
          <Person x={0} y={186} tone="#d3b8dd" mood="flat" variant={0} />
        </g>

        {/* the cash tank; cash months park a cloud over it */}
        <g transform="translate(505 78)">
          <rect x="0" y="0" width="52" height="98" rx="6" fill="var(--sheet)" stroke="var(--ink)" strokeWidth="2.5" />
          {/* nested svg clips to its viewport: the liquid never escapes */}
          <svg x="3" y="3" width="46" height="92">
            <rect
              className="kia-liquid"
              x="0"
              y="0"
              width="46"
              height="92"
              fill={cashTone}
              style={{ transform: `translateY(${92 * (1 - cashFrac)}px)` }}
            />
          </svg>
          <text x="26" y="112" textAnchor="middle" fontSize="11" fontFamily="var(--mono)" fill="var(--ink)">
            {`${state.cash < 0 ? "-" : ""}$${Math.abs(Math.round(state.cash / 1000))}k`}
          </text>
          {theme === "cash" && (
            <g transform="translate(26 -18)">
              <ellipse cx="0" cy="0" rx="16" ry="7" fill="var(--muted)" stroke="var(--ink)" strokeWidth="1.5" />
              <ellipse cx="10" cy="-3" rx="10" ry="6" fill="var(--muted)" stroke="var(--ink)" strokeWidth="1.5" />
            </g>
          )}
        </g>
      </svg>
    </div>
  );
}
