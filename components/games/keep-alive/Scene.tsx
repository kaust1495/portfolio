"use client";

import { useEffect, useRef, useState } from "react";
import { START, type BizState } from "../../../content/business";

/* ------------------------------------------------------------------ *
 * The street: the living world of Keep It Alive.
 *
 * One figure per 50 customers walks the street; they walk in when the
 * company grows and leave when it churns. The tank fills and drains
 * with cash. One window per teammate; faces follow morale. The sun
 * arcs through the year; signal waves redden when support overloads.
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
}: {
  state: BizState;
  monthIdx: number;
  overloaded: boolean;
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
  const mood = state.morale >= 60 ? "happy" : state.morale >= 35 ? "flat" : "sad";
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
        .kia-figure { animation: kia-walk-in 0.6s ease-out both; }
        .kia-figure--leaving { animation: kia-walk-out 0.65s ease-in both; }
        .kia-waves--hot { animation: kia-pulse 0.9s ease-in-out infinite; }
        .kia-liquid { transition: transform 0.9s ease, fill 0.4s ease; }
        .kia-sun { transition: transform 0.8s ease; }
      `}</style>
      <svg viewBox="0 0 600 210" className="block h-auto w-full" role="img">
        {/* sky + ground */}
        <rect x="0" y="0" width="600" height="210" fill={skyTint(monthIdx)} style={{ transition: "fill 0.8s ease" }} />
        <rect x="0" y="176" width="600" height="34" fill="var(--sheet)" />
        <line x1="0" y1="176" x2="600" y2="176" stroke="var(--ink)" strokeWidth="2" />

        {/* the sun arcing through the year */}
        <g className="kia-sun" style={{ transform: `translate(${sunX}px, ${sunY}px)` }}>
          <circle r="14" fill="var(--coral-ink)" stroke="var(--ink)" strokeWidth="2" />
          {state.morale < 35 && (
            <g transform="translate(34 -6)" fill="var(--muted)" stroke="var(--ink)" strokeWidth="1.5">
              <ellipse cx="0" cy="0" rx="16" ry="8" />
              <ellipse cx="12" cy="-4" rx="12" ry="7" />
            </g>
          )}
        </g>

        {/* the office */}
        <g transform="translate(60 96)">
          <rect x="0" y="20" width="104" height="60" fill="var(--sheet)" stroke="var(--ink)" strokeWidth="2.5" />
          <path d="M-6 20 L52 -6 L110 20 Z" fill="var(--coral-ink)" stroke="var(--ink)" strokeWidth="2.5" />
          {/* price sign */}
          <g transform="translate(104 -14)">
            <line x1="0" y1="0" x2="0" y2="20" stroke="var(--ink)" strokeWidth="2" />
            <rect x="-30" y="-16" width="74" height="17" rx="3" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.6" />
            <text x="7" y="-4" textAnchor="middle" fontSize="10" fontFamily="var(--mono)" fill="var(--ink)">
              ${state.price}/mo
            </text>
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
        <Founder x={188} y={148} mood={mood} />

        {/* the crowd: one figure per 50 customers */}
        {figures.map((f) => {
          const { x, y } = spot(f.id);
          return (
            <g key={f.id} className={f.leaving ? "kia-figure--leaving" : "kia-figure"}>
              <Person x={x} y={y - 14} tone={FIGURE_TONES[f.id % FIGURE_TONES.length]} mood={mood} variant={f.id % 5} />
            </g>
          );
        })}

        {/* the cash tank */}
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
        </g>
      </svg>
    </div>
  );
}
