"use client";

import { useEffect, useState } from "react";

const STEPS = [
  { id: "bench", label: "Turn the dials" },
  { id: "plane", label: "Move a project" },
  { id: "orbit", label: "Park the satellite" },
];

/** A quiet progress strip: three small things to try. Fires on real use only. */
export function Quest() {
  const [done, setDone] = useState<string[]>([]);
  useEffect(() => {
    const h = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      setDone((d) => (d.includes(id) ? d : [...d, id]));
    };
    window.addEventListener("kj-quest", h);
    return () => window.removeEventListener("kj-quest", h);
  }, []);
  const all = done.length === STEPS.length;
  return (
    <div className="quest" role="status" aria-live="polite">
      <span className="quest-lead">{all ? "All three tried. Now you have seen how I think." : "New here? Three things to try"}</span>
      <ol className="quest-list">
        {STEPS.map((s) => (
          <li key={s.id} className={done.includes(s.id) ? "is-done" : ""}>
            <span className="quest-dot" aria-hidden="true">{done.includes(s.id) ? "✓" : ""}</span>
            {s.label}
          </li>
        ))}
      </ol>
      <span className="quest-count">{done.length}/{STEPS.length}</span>
    </div>
  );
}
