import { $, $$, clamp, live, run, running, watch } from "./loop";

/** The row of hanging balls. A real pendulum: gravity, a small loss at every hit, a small push to keep it going, and you can pull either end. */
export function cradle() {
  const box = $(".cradle")!, ends = $$(".end-ball", box), root = document.documentElement;
  const G = 17.5, X = [.2556, .7444], TOP = .0507, a = [0, 0], v = [0, 0];
  let held = -1, grab = 0, pull = 0, first = true, track: [number, number][] = [];
  const draw = () => ends.forEach((n, i) => { n.style.transform = `rotate(${(i ? -1 : 1) * a[i]}rad)`; });
  const swing = (dt: number) => {
    const on = live(box);
    for (let n = 0; n < 4; n++) for (const i of [0, 1]) {
      if (i === held) continue;
      if (a[i] > 0 || v[i] > 0) { v[i] -= G * Math.sin(a[i]) * dt / 4; a[i] += v[i] * dt / 4; }
      if (a[i] <= 0 && v[i] < 0) {
        const o = 1 - i;
        let hit = -v[i] * (on ? .9 : .35);
        if (on) hit = Math.max(hit, 1.3);
        a[i] = 0;
        v[i] = o !== held && a[o] > 0 ? Math.max(0, -v[o]) : 0;
        if (o !== held) v[o] = hit > .12 ? hit : 0;
        // the first hit knocks the second half of the headline into place
        if (first) { first = false; root.classList.remove("start"); }
      }
    }
    draw();
    return held >= 0 || a[0] + a[1] > 0 || v[0] + v[1] > 0;
  };
  const lift = (dt: number) => {
    if (held >= 0) return false;
    pull += dt;
    a[0] = .46 * (1 - (1 - clamp(pull / .5)) ** 3);
    draw();
    if (pull > .56) { run(swing); return false; }
  };
  setTimeout(() => watch(box, () => {
    if (live(box) && held < 0 && a[0] + a[1] + v[0] + v[1] === 0 && !running(lift)) { pull = 0; run(lift); }
  }), 380);

  const at = (e: PointerEvent) => {
    const r = box.getBoundingClientRect(), i = e.clientX < r.left + r.width / 2 ? 0 : 1;
    return { i, x: e.clientX - r.left - X[i] * r.width, y: e.clientY - r.top - TOP * r.height, L: r.width * .302 };
  };
  type Point = ReturnType<typeof at>;
  const near = (p: Point) => Math.hypot(p.x - (p.i ? 1 : -1) * Math.sin(a[p.i]) * p.L, p.y - Math.cos(a[p.i]) * p.L) < Math.max(28, p.L * .36);
  const lean = (p: Point, i: number) => Math.atan2((i ? 1 : -1) * p.x, Math.max(8, p.y));
  box.addEventListener("pointermove", (e) => {
    const p = at(e);
    if (held < 0) { box.classList.toggle("near", near(p)); return; }
    p.x += (X[p.i] - X[held]) * box.offsetWidth;
    a[held] = clamp(lean(p, held) - grab, 0, 1.1);
    track = [...track, [e.timeStamp, a[held]] as [number, number]].slice(-5);
  });
  box.addEventListener("pointerdown", (e) => {
    const p = at(e);
    if (!near(p)) return;
    held = p.i; v[held] = 0; grab = lean(p, held) - a[held]; track = [[e.timeStamp, a[held]]];
    box.setPointerCapture(e.pointerId); box.classList.add("held"); run(swing);
  });
  const drop = () => {
    if (held < 0) return;
    const [t0, a0] = track[0], [t1, a1] = track[track.length - 1];
    v[held] = t1 > t0 ? clamp((a1 - a0) / (t1 - t0) * 1000, -6, 6) : 0;
    held = -1; box.classList.remove("held"); run(swing);
  };
  box.addEventListener("pointerup", drop);
  box.addEventListener("pointercancel", drop);
}
