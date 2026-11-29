"use client";

import { useEffect, useState } from "react";

const APP_URL = "https://firststeplegalai.lovable.app/";

/**
 * The real product, running in the page. A browser-chrome frame around a
 * live iframe of FirstStep Legal AI. Not a screenshot, not a mockup: the
 * deployed app, usable in place. Falls back to a link if the embed stalls.
 */
export function LiveWindow() {
  const [loaded, setLoaded] = useState(false);
  // The embedded app captures wheel and touch scrolling, which traps visitors
  // inside it. Keep it inert until they click it; leave it again with the
  // pointer, Escape, or the "scroll the page" button.
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(false);
    const onDown = (e: Event) => {
      if (!(e.target as Element | null)?.closest?.(".livewindow")) setActive(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [active]);

  return (
    <div className="livewindow mt-6" onMouseLeave={() => setActive(false)}>
      <div className="livewindow-chrome">
        <span className="livewindow-dots" aria-hidden="true">
          <i /><i /><i />
        </span>
        <span className="livewindow-url">
          <span className="livewindow-lock" aria-hidden="true">●</span>
          firststeplegalai.lovable.app
        </span>
        {active && (
          <button type="button" className="livewindow-release" onClick={() => setActive(false)}>
            scroll the page
          </button>
        )}
        <a
          className="livewindow-open"
          href={APP_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          open full app ↗
        </a>
      </div>
      <div className="livewindow-body">
        {!loaded && (
          <div className="livewindow-skeleton" aria-hidden="true">
            <span>loading the live app…</span>
          </div>
        )}
        {!active && (
          <button
            type="button"
            className="livewindow-shield"
            onClick={() => setActive(true)}
            aria-label="Use the live app"
          >
            <span>click to use the app</span>
          </button>
        )}
        <iframe
          src={APP_URL}
          title="FirstStep Legal AI, live"
          className="livewindow-frame"
          loading="eager"
          onLoad={() => setLoaded(true)}
          allow="clipboard-write"
        />
      </div>
      <p className="livewindow-caption">
        The deployed app, running in this page. Click it to use it. Anything you do here is the
        real product, not a replay.
      </p>
    </div>
  );
}
