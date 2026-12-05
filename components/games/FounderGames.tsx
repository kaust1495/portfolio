"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import "./founder.css";

/* Three founder and product games. All easy first: one or two controls, no
 * timers, no lives, instant hints. Toy models, labelled as such. */

function Head({ title, note }: { title: string; note: string }) {
  return (
    <div className="sim-head">
      <span className="sim-tag">GAME</span>
      <span className="sim-title">{title}</span>
      <span className="sim-toy">{note}</span>
    </div>
  );
}

/* ───────────── 1. Price Point ───────────── */

const PRODUCTS = [
  { name: "A fee tracker for tutors", unit: "per month", peak: 150, max: 450, tip: "Solo tutors watch every rupee." },
  { name: "A quote tool for freelancers", unit: "per month", peak: 400, max: 1200, tip: "It saves them paid hours, so it can cost more." },
  { name: "A tool for a whole team", unit: "per seat per month", peak: 900, max: 2700, tip: "A company budget stretches further." },
];
const demand = (p: number, peak: number) => 100 * Math.exp(-p / peak);

export function PricePoint() {
  const [i, setI] = useState(0);
  const [t, setT] = useState(15);
  const [msg, setMsg] = useState("");
  const [locked, setLocked] = useState(false);
  const [done, setDone] = useState(false);
  const pr = PRODUCTS[Math.min(i, PRODUCTS.length - 1)];
  const price = Math.round(((t / 100) * pr.max) / 10) * 10;
  const rev = (p: number) => p * demand(p, pr.peak);
  const peakRev = rev(pr.peak);

  const path = useMemo(() => {
    const pts: string[] = [];
    for (let k = 0; k <= 60; k++) {
      const p = (k / 60) * pr.max;
      const x = 20 + (k / 60) * 320;
      const y = 200 - (rev(p) / (peakRev * 1.15)) * 170;
      pts.push(`${k === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(" ");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i]);
  const cx = 20 + (price / pr.max) * 320;
  const cy = 200 - (rev(price) / (peakRev * 1.15)) * 170;

  function lock() {
    if (locked) return;
    if (rev(price) >= peakRev * 0.93) {
      setLocked(true);
      setMsg("Near the top of the hill. Charge too little and you leave money behind; too much and buyers walk.");
    } else if (price < pr.peak) {
      setMsg("Revenue is still climbing here. Try a higher price.");
    } else {
      setMsg("Past the top. Fewer buyers now cost you more than the price gains. Try lower.");
    }
  }
  function next() {
    if (i + 1 >= PRODUCTS.length) return setDone(true);
    setI(i + 1);
    setT(15);
    setLocked(false);
    setMsg("");
  }

  return (
    <div className="sim" role="group" aria-label="Price Point game">
      <Head title="Price Point" note="find the best price · no timer" />
      <div className="sim-body">
        <div className="sim-view">
          <svg viewBox="0 0 360 230" className="sim-svg" aria-hidden="true">
            <rect width="360" height="230" fill="var(--deep-2)" />
            <path d="M20 200H340M20 30V200" stroke="var(--rule)" fill="none" />
            <text x="20" y="218" className="axis">price →</text>
            <text x="24" y="24" className="axis">revenue</text>
            <path d={path} fill="none" stroke="var(--amber)" strokeWidth="2.5" />
            <line x1={cx} y1={cy} x2={cx} y2="200" stroke="var(--ink)" strokeOpacity=".3" strokeDasharray="3 4" />
            <circle cx={cx} cy={cy} r="7" fill="var(--cube-top)" stroke="var(--ink)" />
          </svg>
        </div>
        <div className="sim-panel">
          {done ? (
            <>
              <p className="props-tag">All three done</p>
              <h3 className="props-title">You found the hill each time.</h3>
              <p className="props-kicker">Pricing is mostly this: a higher price loses buyers, a lower one loses margin. The best price sits in between.</p>
              <button type="button" className="chip" onClick={() => { setDone(false); setI(0); setT(15); setLocked(false); setMsg(""); }}>Play again</button>
            </>
          ) : (
            <>
              <p className="props-tag">Product {i + 1} of {PRODUCTS.length}</p>
              <h3 className="props-title">{pr.name}</h3>
              <p className="props-kicker">{pr.tip} Slide to the price that earns the most.</p>
              <label className="dial">
                <span className="dial-row"><span className="dial-name">Price ({pr.unit})</span><span className="dial-val">₹{price}</span></span>
                <input type="range" min={1} max={100} value={t} disabled={locked} onChange={(e) => { setT(Number(e.target.value)); setMsg(""); }} aria-valuetext={`Price ${price} rupees`} />
                <span className="dial-ends"><span>cheap</span><span>pricey</span></span>
              </label>
              <div className="readouts">
                <div><span>Buyers of 100</span><b>{Math.round(demand(price, pr.peak))}</b></div>
                <div><span>Revenue</span><b>₹{Math.round(rev(price))}</b></div>
              </div>
              <p className="sim-verdict" aria-live="polite">{msg || "Move the dot to the top of the curve, then lock."}</p>
              {locked ? (
                <button type="button" className="btn btn--primary" onClick={next}>{i + 1 >= PRODUCTS.length ? "Finish" : "Next product"} <span className="arr" aria-hidden="true">→</span></button>
              ) : (
                <button type="button" className="btn btn--primary" onClick={lock}>Lock price</button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ───────────── 2. Runway Run ───────────── */

const START_CASH = 100;
const START_USERS = 20;
const TARGET = 100;
const MONTHS = 12;
const growth = (s: number) => 0.03 * s;

export function RunwayRun() {
  const [spend, setSpend] = useState(2);
  const [month, setMonth] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const series = useMemo(() => {
    const cash: number[] = [START_CASH];
    const users: number[] = [START_USERS];
    for (let m = 1; m <= MONTHS; m++) {
      cash.push(cash[m - 1] - spend);
      users.push(users[m - 1] * (1 + growth(spend)));
    }
    return { cash, users };
  }, [spend]);

  const brokeAt = series.cash.findIndex((c) => c < 0);
  const endUsers = Math.round(series.users[MONTHS]);
  const outcome =
    brokeAt > 0
      ? { ok: false, text: `Out of cash in month ${brokeAt}. Spending that fast ends the story early. Try a lower burn.` }
      : endUsers >= TARGET
        ? { ok: true, text: `Made it. ${endUsers} users and cash left. That is real runway.` }
        : { ok: false, text: `Safe, but only ${endUsers} users by month 12. Too cautious to grow. Spend a bit more.` };

  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);
  function run() {
    if (timer.current) clearInterval(timer.current);
    setMonth(0);
    let m = 0;
    timer.current = setInterval(() => {
      m += 1;
      setMonth(m);
      if (m >= MONTHS && timer.current) clearInterval(timer.current);
    }, 160);
  }
  const shown = month === null ? MONTHS : month;
  const finished = month !== null && month >= MONTHS;
  const X = (m: number) => 28 + (m / MONTHS) * 310;
  const cashY = (c: number) => 200 - (Math.max(c, -10) / START_CASH) * 150 - 10;
  const usrY = (u: number) => 200 - (Math.min(u, 400) / 220) * 150 - 10;
  const line = (arr: number[], f: (v: number) => number) =>
    arr.slice(0, shown + 1).map((v, k) => `${k ? "L" : "M"}${X(k).toFixed(1)} ${f(v).toFixed(1)}`).join(" ");

  return (
    <div className="sim" role="group" aria-label="Runway Run game">
      <Head title="Runway Run" note="one dial · watch 12 months" />
      <div className="sim-body">
        <div className="sim-view">
          <svg viewBox="0 0 360 230" className="sim-svg" aria-hidden="true">
            <rect width="360" height="230" fill="var(--deep-2)" />
            <path d="M28 200H340M28 30V200" stroke="var(--rule)" fill="none" />
            <line x1="28" x2="340" y1={usrY(TARGET)} y2={usrY(TARGET)} stroke="var(--ink)" strokeOpacity=".35" strokeDasharray="4 5" />
            <text x="32" y={usrY(TARGET) - 4} className="axis">goal: {TARGET} users</text>
            <path d={line(series.cash, cashY)} fill="none" stroke="var(--ink)" strokeWidth="2.5" />
            <path d={line(series.users, usrY)} fill="none" stroke="var(--amber)" strokeWidth="2.5" />
            <text x="28" y="218" className="axis">month 0</text>
            <text x="300" y="218" className="axis">month 12</text>
            <text x="250" y="24" className="axis" fill="var(--ink)">— cash</text>
            <text x="300" y="24" className="axis" style={{ fill: "var(--amber-ink)" }}>— users</text>
          </svg>
        </div>
        <div className="sim-panel">
          <p className="props-tag">Your startup</p>
          <h3 className="props-title">Reach {TARGET} users without running out of cash</h3>
          <p className="props-kicker">You start with {START_CASH} cash and {START_USERS} users. Pick how much you spend each month.</p>
          <label className="dial">
            <span className="dial-row"><span className="dial-name">Monthly spend</span><span className="dial-val">{spend}</span></span>
            <input type="range" min={1} max={10} value={spend} onChange={(e) => { setSpend(Number(e.target.value)); setMonth(null); }} aria-valuetext={`Spend ${spend} per month`} />
            <span className="dial-ends"><span>careful</span><span>aggressive</span></span>
          </label>
          <div className="readouts">
            <div><span>Cash left</span><b>{Math.max(0, Math.round(series.cash[shown]))}</b></div>
            <div><span>Users</span><b>{Math.round(series.users[shown])}</b></div>
            <div><span>Month</span><b>{shown}</b></div>
          </div>
          <p className="sim-verdict" aria-live="polite">
            {finished ? outcome.text : "The chart previews your plan. Press Run to play it out."}
          </p>
          <button type="button" className="btn btn--primary" onClick={run}>{finished ? "Run again" : "Run 12 months"}</button>
        </div>
      </div>
    </div>
  );
}

/* ───────────── 3. Roadmap Squeeze ───────────── */

type Q = "quick" | "big" | "fill" | "skip";
const QUADS: { id: Q; label: string; sub: string }[] = [
  { id: "quick", label: "Do now", sub: "big payoff, small effort" },
  { id: "big", label: "Plan it", sub: "big payoff, big effort" },
  { id: "fill", label: "Squeeze in", sub: "small payoff, small effort" },
  { id: "skip", label: "Skip", sub: "small payoff, big effort" },
];
const CARDS: { text: string; q: Q; why: string }[] = [
  { text: "Fix the signup bug that blocks 1 in 8 new people", q: "quick", why: "A broken door costs you every visitor. Small fix, big gain." },
  { text: "Rebuild the whole app in a new framework", q: "skip", why: "Months of work and no user notices." },
  { text: "Add a pay link to the invoice email", q: "quick", why: "One small change that gets people paid faster." },
  { text: "Launch a mobile app", q: "big", why: "Real value, real work. Worth planning properly." },
  { text: "Change the button colour", q: "fill", why: "Cheap, tiny gain. Do it when there is a spare hour." },
  { text: "Add an animated mascot to every page", q: "skip", why: "Slow to build, and nobody asked." },
];

export function RoadmapSqueeze() {
  const [idx, setIdx] = useState(0);
  const [placed, setPlaced] = useState<Record<Q, string[]>>({ quick: [], big: [], fill: [], skip: [] });
  const [msg, setMsg] = useState("");
  const [firstTry, setFirstTry] = useState(0);
  const [missed, setMissed] = useState(false);
  const done = idx >= CARDS.length;
  const card = CARDS[Math.min(idx, CARDS.length - 1)];

  function pick(q: Q) {
    if (done) return;
    if (q === card.q) {
      setPlaced((p) => ({ ...p, [q]: [...p[q], card.text] }));
      setMsg(card.why);
      if (!missed) setFirstTry((n) => n + 1);
      setMissed(false);
      setIdx((n) => n + 1);
    } else {
      setMissed(true);
      setMsg("Not quite. Ask: how many people gain, and how long does it take? Try another box.");
    }
  }
  function reset() {
    setIdx(0);
    setPlaced({ quick: [], big: [], fill: [], skip: [] });
    setMsg("");
    setFirstTry(0);
    setMissed(false);
  }

  return (
    <div className="sim" role="group" aria-label="Roadmap Squeeze game">
      <Head title="Roadmap Squeeze" note="sort the ideas · no lives" />
      <div className="sim-body">
        <div className="sim-view">
          <div className="quad" role="group" aria-label="Boxes">
            {QUADS.map((q) => (
              <button key={q.id} type="button" className="quad-cell" onClick={() => pick(q.id)} disabled={done} aria-label={`${q.label}: ${q.sub}`}>
                <b>{q.label}</b>
                <small>{q.sub}</small>
                <ul>{placed[q.id].map((t) => <li key={t}>{t}</li>)}</ul>
              </button>
            ))}
          </div>
        </div>
        <div className="sim-panel">
          {done ? (
            <>
              <p className="props-tag">Sorted</p>
              <h3 className="props-title">{firstTry} of {CARDS.length} right first time.</h3>
              <p className="props-kicker">A roadmap is mostly this question asked again and again: who gains, and what does it cost?</p>
              <button type="button" className="chip" onClick={reset}>Play again</button>
            </>
          ) : (
            <>
              <p className="props-tag">Idea {idx + 1} of {CARDS.length}</p>
              <h3 className="props-title">{card.text}</h3>
              <p className="props-kicker">Tap the box where it belongs.</p>
              <p className="sim-verdict" aria-live="polite">{msg || "Think payoff first, then effort."}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
