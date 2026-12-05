"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Orbit Fit: the easiest game on the site. One dial, no timer, no lives.
 * Park the satellite in the glowing band, then lock it. The band is who the
 * product serves: close orbit = one person's job, far orbit = a whole team.
 * It is a toy about fit, not a model of anything real.
 */

const MISSIONS = [
  { who: "A solo tutor", band: [2, 3], tip: "One person, one clear job. Stay close to the user." },
  { who: "A small team", band: [5, 6], tip: "More people, more needs. Go a little wider." },
  { who: "A whole organisation", band: [8, 9], tip: "Many roles and rules. Far out, and it takes longer." },
] as const;

const CX = 180;
const CY = 130;
const R0 = 26;
const STEP = 10.5;
const radius = (alt: number) => R0 + alt * STEP;

export function OrbitFit() {
  const [m, setM] = useState(0);
  const [alt, setAlt] = useState(1);
  const [msg, setMsg] = useState("");
  const [done, setDone] = useState(false);
  const [locked, setLocked] = useState(false);
  const satRef = useRef<SVGGElement>(null);
  const angle = useRef(0);
  const altRef = useRef(alt);
  useEffect(() => {
    altRef.current = alt;
  }, [alt]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      satRef.current?.setAttribute("transform", `translate(${CX + radius(altRef.current)} ${CY})`);
      return;
    }
    let raf = 0;
    let last = performance.now();
    const tick = (t: number) => {
      const dt = (t - last) / 1000;
      last = t;
      const r = radius(altRef.current);
      angle.current += (2.4 / (1 + altRef.current * 0.35)) * dt;
      satRef.current?.setAttribute(
        "transform",
        `translate(${CX + r * Math.cos(angle.current)} ${CY + r * Math.sin(angle.current) * 0.62})`,
      );
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const mission = MISSIONS[Math.min(m, MISSIONS.length - 1)];
  const [lo, hi] = mission.band;
  const inBand = alt >= lo && alt <= hi;

  function lock() {
    if (locked || done) return;
    if (inBand) {
      setLocked(true);
      setMsg("Locked in. That orbit fits.");
    } else {
      setMsg(alt < lo ? "Too close. Move the dial up a little." : "Too far. Move the dial down a little.");
    }
  }
  function next() {
    if (m + 1 >= MISSIONS.length) {
      setDone(true);
      setLocked(false);
      window.dispatchEvent(new CustomEvent("kj-quest", { detail: "orbit" }));
      return;
    }
    setM(m + 1);
    setAlt(1);
    setLocked(false);
    setMsg("");
  }
  function replay() {
    setM(0);
    setAlt(1);
    setDone(false);
    setLocked(false);
    setMsg("");
  }

  return (
    <div className="sim" role="group" aria-label="Orbit Fit game">
      <div className="sim-head">
        <span className="sim-tag">GAME</span>
        <span className="sim-title">Orbit Fit</span>
        <span className="sim-toy">easiest one · no timer</span>
      </div>
      <div className="sim-body">
        <div className="sim-view">
          <svg viewBox="0 0 360 260" className="sim-svg" aria-hidden="true">
            <defs>
              <pattern id="orbit-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M20 0H0V20" fill="none" stroke="var(--rule-soft)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="360" height="260" fill="url(#orbit-grid)" />
            {/* target band */}
            {!done && (
              <ellipse
                cx={CX}
                cy={CY}
                rx={(radius(lo) + radius(hi)) / 2}
                ry={((radius(lo) + radius(hi)) / 2) * 0.62}
                fill="none"
                stroke="var(--amber)"
                strokeOpacity={locked ? 0.95 : 0.4}
                strokeWidth={(radius(hi) - radius(lo)) * 0.9 + 10}
              />
            )}
            {/* current orbit guide */}
            <ellipse cx={CX} cy={CY} rx={radius(alt)} ry={radius(alt) * 0.62} fill="none" stroke="var(--ink)" strokeOpacity="0.35" strokeDasharray="4 5" />
            {/* the users */}
            <circle cx={CX} cy={CY} r="18" fill="var(--cube-top)" />
            <circle cx={CX} cy={CY} r="18" fill="none" stroke="var(--ink)" strokeOpacity="0.4" />
            <text x={CX} y={CY + 4} textAnchor="middle" fontSize="9" fontFamily="var(--mono)" fill="#2a1500" fontWeight="600">users</text>
            <g ref={satRef} transform={`translate(${CX + radius(alt)} ${CY})`}>
              <rect x="-6" y="-4" width="12" height="8" rx="2" fill="var(--ink)" />
              <rect x="-14" y="-2" width="7" height="4" fill="var(--amber)" />
              <rect x="7" y="-2" width="7" height="4" fill="var(--amber)" />
            </g>
          </svg>
        </div>
        <div className="sim-panel">
          {done ? (
            <>
              <p className="props-tag">All three done</p>
              <h3 className="props-title">You fit the orbit to the user.</h3>
              <p className="props-kicker">
                That is most of product work: pick who you serve first, and the size of the build follows.
              </p>
              <button type="button" className="chip" onClick={replay}>Play again</button>
            </>
          ) : (
            <>
              <p className="props-tag">Mission {m + 1} of {MISSIONS.length}</p>
              <h3 className="props-title">Serve {mission.who.toLowerCase()}</h3>
              <p className="props-kicker">{mission.tip}</p>
              <label className="dial">
                <span className="dial-row"><span className="dial-name">Orbit height</span><span className="dial-val">{alt}</span></span>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={alt}
                  disabled={locked}
                  onChange={(e) => { setAlt(Number(e.target.value)); setMsg(""); }}
                  aria-valuetext={`Orbit height ${alt} of 10`}
                />
                <span className="dial-ends"><span>close, narrow</span><span>far, wide</span></span>
              </label>
              <p className="sim-verdict" aria-live="polite">
                {msg || (inBand ? "You are in the glowing band. Lock it." : "Slide until the satellite sits in the glowing band.")}
              </p>
              {locked ? (
                <button type="button" className="btn btn--primary" onClick={next}>
                  {m + 1 >= MISSIONS.length ? "Finish" : "Next mission"} <span className="arr" aria-hidden="true">→</span>
                </button>
              ) : (
                <button type="button" className="btn btn--primary" onClick={lock}>Lock orbit</button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
