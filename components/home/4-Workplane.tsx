"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { caseStudies } from "@/content/profile";

/**
 * SIM 02 · The workplane.
 * Four real projects as parts on an isometric grid, in the spirit of a 3D
 * modelling bench. Drag a part to move it (snaps to the grid), or focus it and
 * use the arrow keys. Click a part to read its properties. Parts live in four
 * lifecycle slots, Define to Grow, the same reading the old map used.
 */

type Id = "helix" | "subpoena-migration" | "firststep" | "platform-automation";
type Cell = { c: number; r: number };

const GRID = 6;
const TW = 80; // tile width
const TH = 40; // tile height
const H = 40; // cube height
const OX = 260;
const OY = 70;

const PARTS: { id: Id; short: string; stage: string; start: Cell }[] = [
  { id: "helix", short: "Helix", stage: "Define", start: { c: 1, r: 1 } },
  { id: "subpoena-migration", short: "Migration", stage: "Build", start: { c: 4, r: 1 } },
  { id: "firststep", short: "FirstStep", stage: "Launch", start: { c: 4, r: 4 } },
  { id: "platform-automation", short: "Platform", stage: "Grow", start: { c: 1, r: 4 } },
];

const toXY = (c: number, r: number) => ({
  x: OX + (c - r) * (TW / 2),
  y: OY + (c + r) * (TH / 2),
});

function tilePath(c: number, r: number) {
  const { x, y } = toXY(c, r);
  return `M${x} ${y} L${x + TW / 2} ${y + TH / 2} L${x} ${y + TH} L${x - TW / 2} ${y + TH / 2}Z`;
}

function Cube({ c, r, selected }: { c: number; r: number; selected: boolean }) {
  const { x, y } = toXY(c, r);
  const t = y - H;
  const top = `M${x} ${t} L${x + TW / 2} ${t + TH / 2} L${x} ${t + TH} L${x - TW / 2} ${t + TH / 2}Z`;
  const left = `M${x - TW / 2} ${t + TH / 2} L${x} ${t + TH} L${x} ${y + TH} L${x - TW / 2} ${y + TH / 2}Z`;
  const right = `M${x + TW / 2} ${t + TH / 2} L${x} ${t + TH} L${x} ${y + TH} L${x + TW / 2} ${y + TH / 2}Z`;
  return (
    <g>
      <path d={left} fill="var(--cube-left)" />
      <path d={right} fill="var(--cube-right)" />
      <path d={top} fill="var(--cube-top)" stroke={selected ? "var(--ink)" : "none"} strokeWidth="2" />
    </g>
  );
}

export function Workplane() {
  const [cells, setCells] = useState<Record<Id, Cell | null>>(() =>
    Object.fromEntries(PARTS.map((p) => [p.id, p.start])) as Record<Id, Cell | null>,
  );
  const [sel, setSel] = useState<Id>("firststep");
  const svgRef = useRef<SVGSVGElement>(null);
  const drag = useRef<{ id: Id; px: number; py: number; from: Cell } | null>(null);

  const study = useMemo(() => caseStudies.find((s) => s.id === sel)!, [sel]);
  const placed = PARTS.filter((p) => cells[p.id]);
  const complete = placed.length === PARTS.length;

  function occupied(cell: Cell, except: Id) {
    return PARTS.some((p) => p.id !== except && cells[p.id]?.c === cell.c && cells[p.id]?.r === cell.r);
  }
  function move(id: Id, cell: Cell) {
    if (cell.c < 0 || cell.r < 0 || cell.c >= GRID || cell.r >= GRID) return;
    if (occupied(cell, id)) return;
    setCells((cur) => ({ ...cur, [id]: cell }));
    window.dispatchEvent(new CustomEvent("kj-quest", { detail: "plane" }));
  }
  function freeCell(): Cell | null {
    for (let r = 0; r < GRID; r++)
      for (let c = 0; c < GRID; c++) if (!PARTS.some((p) => cells[p.id]?.c === c && cells[p.id]?.r === r)) return { c, r };
    return null;
  }
  function svgPoint(e: React.PointerEvent) {
    const svg = svgRef.current!;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const m = svg.getScreenCTM()!.inverse();
    const p = pt.matrixTransform(m);
    return { x: p.x, y: p.y };
  }
  function onDown(e: React.PointerEvent, id: Id) {
    const cell = cells[id]!;
    const p = svgPoint(e);
    drag.current = { id, px: p.x, py: p.y, from: cell };
    setSel(id);
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
  }
  function onMove(e: React.PointerEvent) {
    const d = drag.current;
    if (!d) return;
    const p = svgPoint(e);
    const dx = (p.x - d.px) / (TW / 2);
    const dy = (p.y - d.py) / (TH / 2);
    const dc = Math.round((dx + dy) / 2);
    const dr = Math.round((dy - dx) / 2);
    move(d.id, { c: d.from.c + dc, r: d.from.r + dr });
  }
  function onKey(e: React.KeyboardEvent, id: Id) {
    const cell = cells[id]!;
    const map: Record<string, Cell> = {
      ArrowRight: { c: cell.c + 1, r: cell.r },
      ArrowLeft: { c: cell.c - 1, r: cell.r },
      ArrowDown: { c: cell.c, r: cell.r + 1 },
      ArrowUp: { c: cell.c, r: cell.r - 1 },
    };
    if (map[e.key]) {
      e.preventDefault();
      move(id, map[e.key]);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setSel(id);
    }
  }

  const tiles = [];
  for (let r = 0; r < GRID; r++) for (let c = 0; c < GRID; c++) tiles.push({ c, r });
  const sorted = [...placed].sort((a, b) => cells[a.id]!.c + cells[a.id]!.r - (cells[b.id]!.c + cells[b.id]!.r));

  return (
    <div className="sim" role="group" aria-label="Workplane simulation">
      <div className="sim-head">
        <span className="sim-tag">SIM 02</span>
        <span className="sim-title">The workplane</span>
        <span className="sim-toy">drag parts · arrow keys work too</span>
      </div>

      <div className="sim-body sim-body--plane">
        <div className="sim-view sim-view--plane">
          <div className="bin" aria-label="Parts bin">
            <span className="bin-label">Parts</span>
            {PARTS.map((p) => {
              const on = !!cells[p.id];
              return (
                <button
                  key={p.id}
                  type="button"
                  className={`chip ${on ? "chip--on" : ""}`}
                  aria-pressed={on}
                  onClick={() => {
                    if (on) setCells((cur) => ({ ...cur, [p.id]: null }));
                    else {
                      const f = freeCell();
                      if (f) {
                        setCells((cur) => ({ ...cur, [p.id]: f }));
                        setSel(p.id);
                      }
                    }
                  }}
                >
                  {on ? "✓" : "+"} {p.short}
                </button>
              );
            })}
            <button
              type="button"
              className="chip"
              onClick={() => setCells(Object.fromEntries(PARTS.map((p) => [p.id, p.start])) as Record<Id, Cell | null>)}
            >
              Reset
            </button>
          </div>

          <svg
            ref={svgRef}
            viewBox="0 0 520 340"
            className="sim-svg plane-svg"
            onPointerMove={onMove}
            onPointerUp={() => (drag.current = null)}
            onPointerCancel={() => (drag.current = null)}
          >
            {tiles.map((t) => (
              <path key={`${t.c}-${t.r}`} d={tilePath(t.c, t.r)} fill="var(--tile)" stroke="var(--rule)" strokeWidth="1" />
            ))}
            {sorted.map((p) => {
              const cell = cells[p.id]!;
              const { x, y } = toXY(cell.c, cell.r);
              const active = sel === p.id;
              return (
                <g
                  key={p.id}
                  tabIndex={0}
                  role="button"
                  aria-label={`${p.short}, ${p.stage}. Arrow keys move it.`}
                  className="part"
                  onPointerDown={(e) => onDown(e, p.id)}
                  onKeyDown={(e) => onKey(e, p.id)}
                  onFocus={() => setSel(p.id)}
                >
                  <Cube c={cell.c} r={cell.r} selected={active} />
                  <text x={x} y={y - H - 8} textAnchor="middle" className="part-label">
                    {p.short}
                  </text>
                  <text x={x} y={y - H + TH / 2 + 4} textAnchor="middle" className="part-stage">
                    {p.stage}
                  </text>
                </g>
              );
            })}
          </svg>
          <p className="plane-note" aria-live="polite">
            {complete ? "All four parts placed: Define, Build, Launch, Grow." : `${placed.length} of 4 parts placed.`}
          </p>
        </div>

        <div className="sim-panel props">
          <p className="props-tag">Properties</p>
          <h3 className="props-title">{study.title}</h3>
          <p className="props-kicker">{study.kicker}</p>
          <dl className="props-list">
            <div><dt>Stage</dt><dd>{PARTS.find((p) => p.id === sel)!.stage}</dd></div>
            <div><dt>When</dt><dd>{study.timeframe}</dd></div>
          </dl>
          <ul className="props-out">
            {study.outcome.slice(0, 3).map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
          <Link href={`/work/${study.id}`} className="btn btn--primary props-btn">
            Open the case <span className="arr" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
