"use client";

import { useState } from "react";
import Link from "next/link";
import { ShipIt } from "./ShipIt";
import { PipelinePanic } from "./PipelinePanic";
import { BugSquash } from "./BugSquash";
import { OrbitFit } from "./OrbitFit";
import { PricePoint, RunwayRun, RoadmapSqueeze } from "./FounderGames";
import "@/components/home/bench.css";
import "@/components/home/palette.css";

type Tab = "orbit" | "price" | "runway" | "roadmap" | "bug-squash" | "ship-it" | "pipeline-panic";

const tabs: { id: Tab; label: string; blurb: string }[] = [
  { id: "orbit", label: "Orbit Fit · start here", blurb: "The easiest one. One dial, no timer, three short missions." },
  { id: "price", label: "Price Point", blurb: "Find the price that earns the most. One dial, three products." },
  { id: "runway", label: "Runway Run", blurb: "Pick a monthly spend. Reach the goal before the cash runs out." },
  { id: "roadmap", label: "Roadmap Squeeze", blurb: "Sort six ideas into four boxes: payoff against effort." },
  { id: "bug-squash", label: "Bug Squash", blurb: "Thirty seconds. Tap the bugs before they escape." },
  { id: "ship-it", label: "Ship It", blurb: "Call features ship, defer, or cut. First three are practice." },
  { id: "pipeline-panic", label: "Pipeline Panic", blurb: "Route each deploy. The first three teach the rules." },
];

export function Playground() {
  const [tab, setTab] = useState<Tab>("orbit");

  return (
    <div className={`pg pg--${tab}`}>
      {/* Game first. The slower reading deck stays below it. */}
      <div className="mb-4 flex flex-wrap gap-2" aria-label="Choose a game">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            aria-pressed={tab === t.id}
            className="min-h-11 rounded-lg border px-3.5 py-2 text-sm transition-colors"
            style={{
              borderColor: tab === t.id ? "var(--sec)" : "var(--rule-soft)",
              background: tab === t.id ? "color-mix(in srgb, var(--sec) 14%, var(--sheet))" : "var(--sheet)",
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

      {tab === "orbit" ? <OrbitFit /> : tab === "price" ? <PricePoint /> : tab === "runway" ? <RunwayRun /> : tab === "roadmap" ? <RoadmapSqueeze /> : tab === "bug-squash" ? <BugSquash /> : tab === "ship-it" ? <ShipIt /> : <PipelinePanic />}
    </div>
  );
}
