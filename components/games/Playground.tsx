"use client";

import { useState } from "react";
import Link from "next/link";
import { ShipIt } from "./ShipIt";
import { PipelinePanic } from "./PipelinePanic";
import { BugSquash } from "./BugSquash";
import { ProductDetective } from "./ProductDetective";
import { KeepItAlive } from "./KeepItAlive";

type Tab = "detective" | "keep-alive" | "bug-squash" | "ship-it" | "pipeline-panic";

const tabs: { id: Tab; label: string; blurb: string }[] = [
  { id: "detective", label: "Product Detective", blurb: "One real product. Check the facts, then take a position." },
  { id: "keep-alive", label: "Keep It Alive", blurb: "Twelve months, one decision a month. Keep the company alive." },
  { id: "bug-squash", label: "Bug Squash", blurb: "Thirty seconds. Tap the bugs before they escape." },
  { id: "ship-it", label: "Ship It", blurb: "Call features ship, defer, or cut. First three are practice." },
  { id: "pipeline-panic", label: "Pipeline Panic", blurb: "Route each deploy. The first three teach the rules." },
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
      ) : tab === "bug-squash" ? (
        <BugSquash />
      ) : tab === "ship-it" ? (
        <ShipIt />
      ) : (
        <PipelinePanic />
      )}
    </div>
  );
}
