"use client";
import { useEffect, useReducer, useRef } from "react";
import { games } from "@/content/copy";
import { DAYS, market, START, trade, without, worth, type Day, type Purse } from "@/lib/market";

const t = games.market, whole: Purse = { shares: START / 100, cash: 0 };
type State = { days: Day[]; n: number; me: Purse; deals: number[]; line: number[]; won: number; played: number };
const first: State = { days: [], n: 0, me: whole, deals: [], line: [], won: 0, played: 0 };
const next = (s: State, a: Day[] | "day" | "trade"): State => {
  // one trade a day, so a double tap does not sell and buy back at once
  if (a === "trade") return !s.n || s.n >= DAYS || s.deals.at(-1) === s.n - 1 ? s : { ...s, me: trade(s.me, s.days[s.n - 1].close), deals: [...s.deals, s.n - 1] };
  if (a !== "day") return { ...first, days: a, n: 1, line: [worth(whole, a[0].close)], won: s.won, played: s.played };
  if (s.n >= DAYS) return s;
  const line = [...s.line, worth(s.me, s.days[s.n].close)];
  if (s.n + 1 < DAYS) return { ...s, line, n: s.n + 1 };
  const end = s.days[DAYS - 1].close;
  return { ...s, line, n: DAYS, played: s.played + 1, won: s.won + Number(worth(s.me, end) > worth(whole, end)) };
};

// a quiet market behind the start button. The same numbers every time, so the server and the browser draw the same picture
const steady = () => { let a = 11; return () => (a = a * 16807 % 2147483647) / 2147483647; };
const poster = market(steady());
const money = (v: number) => `₹${Math.round(v).toLocaleString("en-IN")}`;
const W = 600, H = 300, step = W / DAYS;

/** Sell or hold: 120 made-up days against doing nothing. */
export default function Market() {
  const [s, act] = useReducer(next, first);
  const playing = s.n > 0 && s.n < DAYS, done = s.n === DAYS;
  useEffect(() => { if (playing) { const timer = setInterval(() => act("day"), 250); return () => clearInterval(timer); } }, [playing]);

  // a tap meant for the last day must not start a new market and wipe the result
  const ended = useRef(0);
  useEffect(() => { if (done) ended.current = performance.now(); }, [done]);
  const go = () => { if (!done || performance.now() - ended.current > 900) act(market()); };

  const days = s.n ? s.days.slice(0, s.n) : poster, money0 = s.line.map((v) => v / START * 100), low = Math.min(...days.map((d) => d.low), ...money0) * .98, high = Math.max(...days.map((d) => d.high), ...money0) * 1.02;
  const x = (i: number) => (i + .5) * step, y = (v: number) => (H - (v - low) / (high - low) * H).toFixed(1);
  const price = days[days.length - 1].close, mine = worth(s.me, price), hold = worth(whole, price), held = s.me.shares > 0;
  // an even number of trades so far means the shares were in hand on that day
  const inHand = (i: number) => s.deals.filter((d) => d < i).length % 2 === 0;
  const candles = (up: boolean, on: boolean) => days.map((d, i) => (d.close >= d.open === up && inHand(i) === on ? `M${x(i).toFixed(1)} ${y(d.high)}V${y(d.low)}M${(x(i) - 1.7).toFixed(1)} ${y(d.open)}H${(x(i) + 1.7).toFixed(1)}V${y(d.close)}H${(x(i) - 1.7).toFixed(1)}Z` : "")).join("");
  const say = !done ? "" : !s.deals.length ? t.same : mine > hold ? t.won : t.lost;

  return (
    <section className="game navy" id="market">
      <div className="words">
        <h2>{t.title}</h2>
        <p>{t.text}</p>
      </div>
      <div className="play">
        <svg className={playing ? "candles live" : s.n ? "candles" : "candles idle"} onPointerDown={playing ? () => act("trade") : undefined} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={s.n ? `${t.day} ${s.n}. ${t.you}: ${money(mine)}. ${t.hold}: ${money(hold)}.` : t.title}>
          {[true, false].flatMap((up) => [true, false].map((on) => <path key={`${up}${on}`} d={candles(up, on)} className={`${up ? "up" : "down"}${on ? "" : " out"}`} />))}
          {s.n > 1 && <path className="mine" d={`M${money0.map((v, i) => `${x(i).toFixed(1)} ${y(v)}`).join("L")}`} />}
          {s.deals.map((d, i) => <circle key={d + i / 100} cx={x(d)} cy={y(s.days[d].close)} r="5" className={i % 2 ? "bought" : "sold"} />)}
        </svg>
        <dl className="sums">
          <div><dt>{t.you}</dt><dd>{money(s.n ? mine : START)}</dd></div>
          <div><dt>{t.hold}</dt><dd>{money(s.n ? hold : START)}</dd></div>
          {done ? <div><dt>{t.miss}</dt><dd>{money(without(s.days, 5))}</dd></div> : <div><dt>{t.day}</dt><dd>{s.n} of {DAYS}</dd></div>}
          <div><dt>{t.score}</dt><dd>{s.won} of {s.played}</dd></div>
        </dl>
        <p className="tell" role="status">{say}</p>
        <p className="acts">
          {playing
            ? <button key="deal" type="button" className="btn" autoFocus onClick={() => act("trade")}>{held ? t.sell : t.buy}</button>
            : <button key="go" type="button" className="btn" onClick={go}>{done ? t.again : t.go}</button>}
        </p>
      </div>
      <div className="words">
        {done && <div className="why-so"><p>{t.why}</p></div>}
        <p>{t.note}</p>
      </div>
    </section>
  );
}
