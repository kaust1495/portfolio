"use client";
import { useEffect, useRef, useState } from "react";

/** Moves a sideways row: two arrows, and between them a button for each name. After the last item comes the first again. The row can also be swiped, and works without this. */
export default function Go({ of, names }: { of: string; names?: readonly string[] }) {
  const [at, setAt] = useState(0), own = useRef<HTMLElement[]>([]);
  useEffect(() => {
    const row = document.getElementById(of)!;
    own.current = [...row.children] as HTMLElement[];
    const see = () => {
      const left = row.getBoundingClientRect().left, i = names ? own.current.findIndex((el) => Math.abs(el.getBoundingClientRect().left - left) <= row.clientWidth / 2) : 0;
      if (i >= 0) setAt(i);
    };
    row.addEventListener("scroll", see, { passive: true });
    const size = new ResizeObserver(see); size.observe(row);
    return () => { row.removeEventListener("scroll", see); size.disconnect(); };
  }, [of, names]);
  const go = (to: number | HTMLElement) => {
    const row = document.getElementById(of)!;
    // while the row goes round by itself, lib/motion/rows.ts moves it
    if (!row.dispatchEvent(new CustomEvent("go", { detail: to, cancelable: true }))) return;
    const start = (el: HTMLElement) => el.offsetLeft - own.current[0].offsetLeft, left = row.scrollLeft, max = row.scrollWidth - row.clientWidth;
    if (typeof to !== "number") return row.scrollTo({ left: start(to) });
    const aim = left + to * row.clientWidth * (names ? 1 : .7);
    // about a screenful on, and always to where an item starts
    row.scrollTo({ left: to > 0 && left > max - 8 ? 0 : to < 0 && left < 8 ? max : own.current.map(start).reduce((a, b) => (Math.abs(b - aim) < Math.abs(a - aim) ? b : a)) });
  };
  return (
    <div className="go-to">
      <button type="button" className="arrow back" aria-label="Back" onClick={() => go(-1)} />
      {names?.map((n, i) => <button key={n} type="button" className="name-to" aria-current={at === i ? "true" : undefined} onClick={() => go(own.current[i])}>{n}</button>)}
      <button type="button" className="arrow" aria-label="More" onClick={() => go(1)} />
    </div>
  );
}
