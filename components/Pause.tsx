"use client";

/** Turns the site into a plain, still page that scrolls like any other, and back. Shown only where motion is welcome. */
export default function Pause() {
  return (
    <button className="pause" type="button" onClick={() => import("@/lib/motion/start").then((m) => m.toggle())}>
      <span className="to-still">Pause motion</span><span className="to-play">Play motion</span>
    </button>
  );
}
