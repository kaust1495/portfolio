"use client";

import { useEffect, useRef } from "react";
import { initWorld } from "./walk-engine";
import "./walk.css";

/**
 * The walk: a figure strolls the road through the projects by itself,
 * pausing at each building while its mini-demo plays. Back / Next / dots
 * and the pause button let a visitor take over. Reduced motion: no autoplay.
 */
export function WalkTour() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    return initWorld(ref.current);
  }, []);
  return (
    <div className="wr" ref={ref} id="walk-app">
      <div className="sw">
        <div
          className="stage"
          id="stage"
          tabIndex={0}
          aria-label="Interactive walk through projects. It plays by itself; use the left and right arrow keys to go back or forward."
        >
          <svg className="sc" id="sc" role="img" aria-label="Isometric landscape with one building per project" />
        </div>
        <div className="ctl">
          <button className="nav" id="prev" type="button">← Back</button>
          <div className="dots" id="dots" />
          <button className="nav" id="play" type="button" aria-label="Pause the walk">❚❚</button>
          <button className="nav" id="next" type="button">Next →</button>
        </div>
        <button id="mode" className="nav" type="button" style={{ position: "absolute", top: 10, right: 10, padding: "6px 12px", fontSize: 13 }} aria-label="Time of day: follows the walk, day, or night">
          Time: walk
        </button>
      </div>
      <div className="info" id="info" aria-live="polite" />
    </div>
  );
}
