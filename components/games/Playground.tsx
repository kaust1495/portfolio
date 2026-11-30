"use client";

import { useState } from "react";
import { ShipIt } from "./ShipIt";
import { ProductDetective } from "./ProductDetective";
import { KeepItAlive } from "./KeepItAlive";

type Tab = "detective" | "keep-alive" | "ship-it";

const tabs: { id: Tab; label: string; blurb: string }[] = [
  { id: "detective", label: "Product Detective", blurb: "One real product. Check the facts, then take a position." },
  { id: "keep-alive", label: "Keep It Alive", blurb: "Twelve months on one street. Answer the month, set the team's focus, watch it play out." },
  { id: "ship-it", label: "Ship It", blurb: "Call features ship, defer, or cut. First three are practice." },
];

export function Playground() {
  const [tab, setTab] = useState<Tab>("detective");

  return (
    <div>
      {/* Game first. The slower reading deck stays below it. */}
      <div className="mb-4 flex flex-wrap gap-2" aria-label="Choose a game">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            aria-pressed={tab === t.id}
            className="min-h-11 rounded-lg border px-3.5 py-2 text-sm transition-colors"
            style={{
              borderColor: tab === t.id ? "var(--coral-ink)" : "var(--rule-soft)",
              background: tab === t.id ? "color-mix(in srgb, var(--coral-ink) 10%, var(--sheet))" : "var(--sheet)",
              color: tab === t.id ? "var(--ink)" : "var(--muted)",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <p className="mb-4 text-sm" style={{ color: "var(--muted)" }}>
        {tabs.find((t) => t.id === tab)?.blurb}
      </p>

      {tab === "detective" ? (
        <ProductDetective />
      ) : tab === "keep-alive" ? (
        <KeepItAlive />
      ) : (
        <ShipIt />
      )}

      {/* PLC Quest: a finished game on its own site */}
      <a
        href="https://plc-quest.lovable.app"
        target="_blank"
        rel="noreferrer"
        className="mt-6 flex flex-col items-start gap-2 rounded-2xl border p-5 transition-colors sm:flex-row sm:items-center sm:justify-between sm:gap-4"
        style={{ borderColor: "var(--rule-soft)", background: "var(--sheet)" }}
      >
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--coral-ink)" }}>
            A finished game, on its own site
          </p>
          <p className="mt-1 font-display text-xl leading-tight">PLC Quest</p>
          <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>
            A full product-life-cycle game - ideation to sunset.
          </p>
        </div>
        <span aria-hidden="true" className="shrink-0 font-mono text-sm" style={{ color: "var(--muted)" }}>
          plc-quest.lovable.app ↗
        </span>
      </a>
    </div>
  );
}
