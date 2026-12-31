"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import { motion } from "@/content/copy";

const flip = () => import("@/lib/motion/start").then((m) => m.toggle());
const moving = () => !document.documentElement.classList.contains("still");
const follow = (tell: () => void) => { const eye = new MutationObserver(tell); eye.observe(document.documentElement, { attributeFilter: ["class"] }); return () => eye.disconnect(); };

/**
 * One switch between the page that moves and a plain page that scrolls like any other. Shown only where motion is welcome.
 * On a small screen the switch has no room for its words, so a first visitor is asked once, and the question goes away when they read on.
 */
export default function Pause() {
  const on = useSyncExternalStore(follow, moving, () => true), [ask, setAsk] = useState(false);
  useEffect(() => {
    let asked: string | null = null, from = 0;
    try { asked = localStorage.getItem("asked"); } catch { /* private windows may refuse; then they are asked again */ }
    if (asked || !document.documentElement.classList.contains("moves") || !matchMedia("(max-width: 1180px)").matches) return;
    const past = () => { if (Math.abs(scrollY - from) > innerHeight * 1.5) setAsk(false); };
    const wait = setTimeout(() => {
      from = scrollY; setAsk(true); addEventListener("scroll", past, { passive: true });
      try { localStorage.setItem("asked", "1"); } catch { /* as above */ }
    }, 1800);
    return () => { clearTimeout(wait); removeEventListener("scroll", past); };
  }, []);
  return (
    <>
      <button className="pause" type="button" role="switch" aria-checked={on} onClick={() => { setAsk(false); flip(); }}><span>{motion.name}</span></button>
      {ask && on && (
        <div className="ask" role="group" aria-label={motion.name}>
          <p>{motion.name}.</p>
          <button type="button" className="btn" onClick={() => setAsk(false)}>{motion.keep}</button>
          <button type="button" className="btn plain" onClick={() => { setAsk(false); flip(); }}>{motion.still}</button>
        </div>
      )}
    </>
  );
}
