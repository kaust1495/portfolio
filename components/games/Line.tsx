"use client";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import Art from "@/components/Art";
import { games } from "@/content/copy";
import { automate, DAY, failed, help, open, over, pull, robot, ROW, speed, START, step, STEPS, WALK, type Floor } from "@/lib/line";
import { clamp, live, look, mix, run } from "@/lib/motion/loop";

const t = games.line, SLOTS = 60, DT = 1 / 60;
type Mode = "demo" | "play" | "done";
const still = { mode: "demo" as Mode, left: DAY, you: 0, idle: 0, robot: 0, tools: 0, bad: 0, stop: false };

/** One working day in a minute. Balls of work roll through four steps; the pile shows which step is slow. Until somebody starts, the robot plays. */
export default function Line() {
  const board = useRef<HTMLDivElement>(null), game = useRef<ReturnType<typeof play>>(null);
  const [hud, setHud] = useState(still), [armed, setArmed] = useState(false);
  useEffect(() => { const g = game.current = play(board.current!, setHud); return g.end; }, []);
  const playing = hud.mode === "play", done = hud.mode === "done", ready = playing && hud.tools > 0;
  // a tap meant for the last second must not start the next day and wipe the result
  const ended = useRef(0);
  useEffect(() => { if (done) ended.current = performance.now(); }, [done]);
  const start = () => { if (done && performance.now() - ended.current < 900) return; setArmed(false); game.current!.start(); };
  const tap = (i: number) => { if (game.current!.tap(i, armed && ready)) setArmed(false); };
  const say = done ? (hud.you > hud.robot ? t.won : hud.you < hud.robot ? t.lost : t.same) : hud.stop && playing ? t.stop : armed && ready ? t.pick : "";

  return (
    <section className="game floor" id="line">
      <div className="words">
        <h2>{t.title}</h2>
        <p>{t.text}</p>
      </div>
      <div className="play">
        <dl className="sums">{([[t.left, Math.ceil(hud.left)], [t.you, hud.you], [t.robot, hud.robot], [t.idle, hud.idle]] as const).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <div ref={board} className={`board${armed && ready ? " armed" : ""}${hud.stop ? " halt" : ""}`} onPointerDown={(e: PointerEvent) => { if (playing && game.current!.grab(e.nativeEvent)) e.preventDefault(); }}>
          <svg aria-hidden="true"><path /></svg>
          {t.steps.map((s, i) => <button key={s} type="button" className="row" disabled={!playing} aria-label={`${t.help} ${s}`} onClick={() => tap(i)}><b>{s}</b></button>)}
          <div className="gears" aria-hidden="true">
            {t.steps.map((s) => <span key={s} className="gear"><Art n="gear-big" /><Art n="gear-copper" className="cop" /></span>)}
            <Art n="gear-small" className="hand" /><Art n="gear-small" className="hand" />
          </div>
          <div aria-hidden="true">{Array.from({ length: SLOTS }, (_, i) => <i key={i} className="bead" />)}</div>
          {!playing && <button type="button" className="btn" autoFocus={done} onClick={start}>{done ? t.again : t.go}</button>}
        </div>
        <p className="tell" role="status">{say}</p>
        <p className="acts">
          <button type="button" className={ready ? "btn" : "btn line"} disabled={!ready} aria-pressed={armed && ready} onClick={() => setArmed(!armed)}>{t.automate}{ready && hud.tools > 1 ? ` (${hud.tools})` : ""}</button>
          <button type="button" className="btn line" disabled={!playing || !hud.bad} onClick={() => game.current!.pullOne()}>{t.pull}</button>
        </p>
      </div>
      <div className="words">
        {done && <div className="why-so"><p>{t.why}</p></div>}
        <p>{t.bad}</p>
        <p>{t.tool} {t.note}</p>
      </div>
    </section>
  );
}

/** Runs the day and draws it. The same day also runs twice unseen: once with the robot, once with nobody. */
function play(el: HTMLElement, show: (h: typeof still) => void) {
  const beads = [...el.querySelectorAll<HTMLElement>(".bead")], gears = [...el.querySelectorAll<HTMLElement>(".gear")], hands = [...el.querySelectorAll<HTMLElement>(".hand")], rows = [...el.querySelectorAll<HTMLElement>(".row")];
  let me: Floor, bot: Floor, idle: Floor, mode: Mode = "demo", day = 0, spare = 0, gone = false, last = "";
  let W = 0, R = 0, size = 0, high = 0, top = 0, turn = [0, 0, 0, 0];
  const where = new Map<number, [number, number]>();
  const deal = (seed: number, n: number) => { me = open(seed, n); bot = open(seed, n); idle = open(seed, n); spare = 0; };
  deal(7, 1);

  // even rows run to the right, odd rows back to the left
  const dir = (i: number) => (i % 2 ? -1 : 1), gear = (i: number): [number, number] => [i % 2 ? R + 6 : W - R - 6, top + i * high];
  const slope = .03, onRail = (i: number, far: number): [number, number] => [gear(i)[0] - dir(i) * (R * 1.04 + far), gear(i)[1] - far * slope];
  const spot = (i: number, d: number, done: number): [number, number] => {
    const g = gear(i), near = onRail(i, (clamp(d, 0, ROW) + .5) * size);
    if (done >= 0) { const k = clamp(done / .14); return [mix(near[0], g[0], k), mix(near[1], g[1], k)]; }
    if (d <= ROW) return near;
    // off the gear above, down on to this rail
    const k = (START - d) / (START - ROW), a: [number, number] = i ? gear(i - 1) : [gear(1)[0], top - high * .8], x = mix(a[0], near[0], k);
    return [x, mix(a[1], gear(i)[1] - Math.abs(gear(i)[0] - x) * slope, clamp(k * 1.7) ** 2)];
  };
  const seat = (at: number, k: number): [number, number, number] => {
    if (at < 0) return [W / 2 + (k - .5) * R * 1.7, top - high * .62, 0];
    const [x, y] = gear(at), a = -90 + (k - .5) * 72, r = a * Math.PI / 180;
    return [x + Math.cos(r) * R * 1.47, y + Math.sin(r) * R * 1.47, a + 121.9 + 1.5 * (a - 30.4 - turn[at])];
  };
  const put = (n: HTMLElement, x: number, y: number, more = "") => { n.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)${more}`; };
  const draw = () => {
    where.clear();
    const used = new Set<number>();
    me.rows.forEach((row, i) => row.forEach((b) => {
      const n = beads[b.id % SLOTS], p = spot(i, b.d, b.done);
      used.add(b.id % SLOTS); where.set(b.id, p);
      n.className = b.bad ? "bead in bad" : "bead in"; put(n, ...p);
    }));
    beads.forEach((n, i) => { if (!used.has(i)) n.classList.remove("in"); });
    gears.forEach((g, i) => { put(g, ...gear(i), ` rotate(${turn[i].toFixed(1)}deg)`); g.classList.toggle("auto", me.auto[i]); });
    me.help.forEach((h, k) => {
      const a = seat(h.from, k), b = seat(h.at, k), q = clamp(1 - (h.there - me.t) / WALK), e = q * q * (3 - 2 * q);
      put(hands[k], mix(a[0], b[0], e), mix(a[1], b[1], e) - 4 * e * (1 - e) * 26, ` rotate(${(e < 1 ? b[2] - 200 * (1 - e) : b[2]).toFixed(1)}deg)`);
    });
  };
  const measure = () => {
    const s = getComputedStyle(el);
    W = el.clientWidth; high = parseFloat(s.getPropertyValue("--high")); top = parseFloat(s.getPropertyValue("--top")); R = parseFloat(s.getPropertyValue("--r"));
    size = Math.min(40, (W - 3.3 * R) / (ROW + .8));
    el.style.setProperty("--bead", `${(size * .96).toFixed(1)}px`);
    const line = (i: number) => { const [x0, y0] = onRail(i, 0), far = Math.abs(gear(i)[0] - gear(i + 1)[0]) - R * 1.04 - (i ? 0 : -R), [x1, y1] = onRail(i, far); return `M${x0} ${y0 + size / 2 + 1}L${x1} ${y1 + size / 2 + 1}`; };
    el.querySelector("path")!.setAttribute("d", Array.from({ length: STEPS }, (_, i) => line(i)).join(""));
    draw();
  };
  /** A ball that leaves the line is let go by its picture. */
  const leave = (id: number, up: boolean) => {
    const n = beads[id % SLOTS], [x, y] = where.get(id) ?? gear(STEPS - 1), at = (dx: number, dy: number) => `translate(${x + dx}px,${y + dy}px) translate(-50%,-50%)`, c = n.cloneNode() as HTMLElement;
    n.after(c); c.classList.add("in");
    c.animate(up ? [{ transform: at(0, 0) }, { transform: at(0, -46), opacity: 1, offset: .6 }, { transform: at(0, -56), opacity: 0 }] : [{ transform: at(0, 0) }, { transform: at(0, high * .8), easing: "ease-in" }], { duration: up ? 380 : 420, easing: up ? "ease-out" : "ease-in" }).finished.then(() => c.remove(), () => c.remove());
  };
  const tell = () => {
    const h = { mode, left: Math.max(0, DAY - me.t), you: me.out, idle: idle.out, robot: bot.out, tools: me.tools, bad: failed(me).length, stop: me.stop > 0 }, now = JSON.stringify({ ...h, left: Math.ceil(h.left) });
    if (now !== last) { last = now; show(h); }
  };
  const job = (dt: number) => {
    if (gone || mode === "done" || mode === "demo" && !live(el)) return false;
    for (spare += dt; spare >= DT; spare -= DT) {
      if (mode === "demo") robot(me, DT); else { robot(bot, DT); step(bot, DT); step(idle, DT); }
      step(me, DT).forEach(({ ball }) => leave(ball.id, false));
      if (me.stop <= 0) me.rows.forEach((r, i) => { if (r[0]?.done >= 0 && r[0].done < 1) turn[i] += DT * 70 * speed(me, i); });
    }
    if (over(me)) { if (mode === "demo") deal(me.seed + 1, 1); else mode = "done"; }
    draw();
    if (mode !== "demo") tell();
    if (mode === "done") return false;
  };
  look(el);
  const wait = new IntersectionObserver((l) => { if (l[0].isIntersecting && mode === "demo" && document.documentElement.classList.contains("moves")) setTimeout(() => run(job), 60); }, { threshold: .3 });
  wait.observe(el);
  const size0 = new ResizeObserver(measure); size0.observe(el);
  return {
    start: () => { turn = [0, 0, 0, 0]; deal(Math.floor(Math.random() * 1e9), ++day); mode = "play"; el.parentElement!.scrollIntoView({ block: el.parentElement!.offsetHeight < innerHeight * .8 && innerWidth > 900 ? "nearest" : "start" }); tell(); run(job); requestAnimationFrame(() => rows[0].focus({ preventScroll: true })); },
    /** true when a step was automated */
    tap: (i: number, tool: boolean) => { if (tool) return automate(me, i); help(me, i); return false; },
    grab: (e: globalThis.PointerEvent) => {
      const r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      const near = failed(me).map((b) => ({ id: b.id, far: Math.hypot(where.get(b.id)![0] - x, where.get(b.id)![1] - y) })).sort((a, b) => a.far - b.far)[0];
      if (!near || near.far > Math.max(26, size * .8)) return false;
      leave(near.id, true); pull(me, near.id);
      // the same press must not also send help
      const eat = (c: Event) => { c.stopPropagation(); c.preventDefault(); }, once = () => setTimeout(() => el.removeEventListener("click", eat, true), 60);
      el.addEventListener("click", eat, true);
      addEventListener("pointerup", once, { once: true }); addEventListener("pointercancel", once, { once: true });
      return true;
    },
    // the one closest to going out
    pullOne: () => { const b = [...me.rows].reverse().flat().find((n) => n.bad); if (b) { leave(b.id, true); pull(me, b.id); } },
    end: () => { gone = true; size0.disconnect(); wait.disconnect(); },
  };
}
