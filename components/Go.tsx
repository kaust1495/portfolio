"use client";
import { useEffect, useState } from "react";

/** Moves a sideways row: one button for each name, or two arrows. The row can also be swiped, and works without this. */
export default function Go({ of, names }: { of: string; names?: readonly string[] }) {
  const [at, setAt] = useState({ i: 0, end: false });
  useEffect(() => {
    const row = document.getElementById(of)!;
    const see = () => {
      const i = Math.round(row.scrollLeft / row.clientWidth * 2) / 2, end = row.scrollLeft > row.scrollWidth - row.clientWidth - 8;
      row.dataset.at = end ? "end" : row.scrollLeft > 8 ? "mid" : "start";
      setAt((was) => (was.i === i && was.end === end ? was : { i, end }));
    };
    row.addEventListener("scroll", see, { passive: true });
    const size = new ResizeObserver(see); size.observe(row);
    return () => { row.removeEventListener("scroll", see); size.disconnect(); };
  }, [of]);
  const go = (left: number) => document.getElementById(of)!.scrollTo({ left });
  // about a screenful on, and always to where an item starts
  const step = (dir: number) => {
    const row = document.getElementById(of)!, items = [...row.children] as HTMLElement[], to = row.scrollLeft + dir * row.clientWidth * (names ? 1 : .7);
    go(items.map((i) => i.offsetLeft - items[0].offsetLeft).reduce((a, b) => (Math.abs(b - to) < Math.abs(a - to) ? b : a)));
  };
  return (
    <div className="go-to">
      {names?.map((n, i) => <button key={n} type="button" className="name-to" aria-current={Math.round(at.i) === i ? "true" : undefined} onClick={() => go(i * document.getElementById(of)!.clientWidth)}>{n}</button>)}
      <button type="button" className="arrow back" aria-label="Back" disabled={at.i <= 0} onClick={() => step(-1)} />
      <button type="button" className="arrow" aria-label="More" disabled={at.end} onClick={() => step(1)} />
    </div>
  );
}
