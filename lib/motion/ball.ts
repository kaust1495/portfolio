import { $, $$, clamp, isPaused, mix, run } from "./loop";

/**
 * The run. Scroll decides how far the ball has got; the parts of the page decide where that is.
 * The page is cut into legs. A leg lasts from one scroll position to the next, says where the ball is on screen, and may move the thing the ball is passing.
 */
type Spot = [x: number, y: number, seen?: number];
type Leg = { from: number; to: number; at: (u: number) => Spot; act?: (u: number) => void; u?: number };
type Flat = { l: number; t: number; w: number; h: number };

const root = document.documentElement;
const flat = (el: Element, to: Element = document.body): Flat => {
  const a = el.getBoundingClientRect(), b = to.getBoundingClientRect();
  return { l: a.left - b.left, t: a.top - b.top, w: a.width, h: a.height };
};
const ease = (k: number) => 1 - (1 - clamp(k)) ** 3;
/** A thing and the middle of it. Rows go round by themselves, so where it is gets read when the ball asks. */
const mid = (el: HTMLElement) => ({ el, get x() { const q = flat(el); return q.l + q.w / 2; } });
const pinned = (el: Element) => getComputedStyle(el).position === "sticky";

export function ball(wake: (el: HTMLElement) => void) {
  const dot = $(".ball")!, main = $("main")!, home = $(".first"), btn = $(".end .btn"), proof = $$(".proof li");
  const rails = $<SVGSVGElement>(".rail.all")!;
  let r = 0, W = 0, V = 0, H = 0, left = 0, right = 0, legs: Leg[] = [], sm = scrollY, roll = home ? 0 : 1;
  // where the last leg ended: the scroll, the side of the page, the height on the page
  let s = 0, side = 1, y = 0;
  const gutter = () => (side > 0 ? right : left);

  /** Draws a rail in page coordinates. A rail that ends in a section that stands still hangs on that section, so both stand still together. */
  const rail = (d: string, host?: Element) => {
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", d);
    if (host) p.setAttribute("transform", `translate(0 ${-top(host.parentElement!)})`);
    (host ? $(".rail", host)! : rails).append(p);
    const long = p.getTotalLength();
    return (u: number): Spot => { const q = p.getPointAtLength(long * u); return [q.x, q.y - scrollY]; };
  };
  const leg = (to: number, at: Leg["at"], act?: Leg["act"]) => { to = Math.max(to, s + 30); legs.push({ from: s, to, at, act }); s = to; };
  /** Down the gutter to a height, with a bend into the row that starts there. */
  const down = (to: number, until: number, act?: Leg["act"]) => {
    const x = gutter(), bend = Math.min(26, Math.max(0, to - y));
    leg(until, rail(`M${x} ${y}L${x} ${to - bend}Q${x} ${to} ${x - side * bend} ${to}`), act); y = to;
  };
  /** Across the page at one height. Everything in the row wakes as the ball passes it. */
  const across = (until: number, row: { el: HTMLElement; x: number }[], seen: boolean, act?: Leg["act"]) => {
    const dir = -side, a = gutter() + dir * 26, b = dir > 0 ? right : left, h = y;
    if (seen) rail(`M${a} ${h}L${b} ${h}`);
    leg(until, (u) => [mix(a, b, u), h - scrollY], (u) => { row.forEach((i) => { if (u >= 1 || dir * (mix(a, b, u) - i.x) > -r) wake(i.el); }); act?.(u); });
    side = dir;
  };
  /** Along the top of a section to the other side of the page. */
  const cross = (at: number, until: number) => {
    const x = gutter(), to = side > 0 ? left : right, k = side * 24;
    leg(until, rail(`M${x} ${y}L${x} ${at - 24}Q${x} ${at} ${x - k} ${at}L${to + k} ${at}Q${to} ${at} ${to} ${at + 24}`)); side = -side; y = at + 24;
  };
  /** Rows of things that share a shelf or a rail, top to bottom, the ball going to and fro. */
  const rows = (things: HTMLElement[], hang: boolean, item: (t: HTMLElement) => HTMLElement) => {
    const list: { y: number; row: { el: HTMLElement; x: number }[] }[] = [];
    things.forEach((t) => {
      const b = flat(t), h = Math.round(hang ? b.t : b.t + b.h);
      let last = list[list.length - 1];
      if (!last || Math.abs(last.y - h) > 40) list.push(last = { y: h, row: [] });
      last.row.push(mid(item(t)));
    });
    list.forEach(({ y: h, row }) => { down(hang ? h + 3 : h + 4 - r, h - V * (hang ? .62 : .82)); across(h - V * (hang ? .28 : .46), row, false); });
  };
  const top = (el: Element) => flat(el).t;

  const build = () => {
    W = root.clientWidth; V = innerHeight; H = $(".top")!.offsetHeight; r = dot.offsetWidth / 2; legs = []; s = 0; side = 1; $$(".rail").forEach((svg) => svg.replaceChildren());
    const pad = flat($(".measure")!).l;
    // far enough in for the whole ball to be on the screen
    left = W > 900 ? Math.max(r + 4, pad / 2) : r; right = W - left;
    const max = root.scrollHeight - V;

    if (home) opening(home);
    else { y = H; side = 1; leg(1, () => [right, y - scrollY]); }

    for (const part of $$("[data-run]")) ({ rows: shelfPart, hung: hungPart, stand: standPart, deck: deckPart, climb: climbPart, campus: campusPart })[part.dataset.run as "rows"](part);

    if (btn) {
      // the quote stands on the right, so a ball that comes down that side goes over to the left first
      const end = top(btn.closest("section")!) + 44;
      if (side > 0 && W > 600) cross(end, Math.min(end - V * .7, max - 200));
      const b = flat(btn), by = b.t + b.h / 2, x = gutter(), k = Math.min(90, (by - y) * .5), edge = side > 0 ? b.l + b.w - r : b.l + r;
      btn.style.setProperty("--hit", side > 0 ? "100%" : "0%");
      const at = side > 0 || W > 900 ? rail(`M${x} ${y}L${x} ${by - k}Q${x} ${by} ${x - side * k} ${by}L${edge} ${by}`) : rail(`M${x} ${y}L${x} ${by}L${edge} ${by}`);
      leg(max - 2, at, (u) => btn.classList.toggle("full", u > .985));
    } else leg(max, rail(`M${gutter()} ${y}L${gutter()} ${main.offsetHeight + top(main)}`));
  };

  // the opening: along his desk, past the four proofs, and off its edge
  const opening = (first: HTMLElement) => {
    const scene = $(".scene")!, desk = $(".desk")!;
    root.style.setProperty("--scene", `${scene.offsetHeight}px`);
    const pin = Math.min(H, V - scene.offsetHeight), foot = top(first) + first.offsetHeight;
    root.style.setProperty("--pin", `${pin}px`);
    const deskY = () => desk.getBoundingClientRect().top + 5 - r;
    leg(foot - scene.offsetHeight - pin, (u) => [mix(mix(-60, Math.max(r + 4, left), ease(roll)), right, u), deskY()], (u) => proof.forEach((p, i) => p.classList.toggle("on", u > .02 && u < 1 && Math.floor(u * 4) === i)));
    y = foot - desk.offsetHeight + 5 - r;
  };
  const shelfPart = (part: HTMLElement) => rows($$(".thing", part), false, (t) => t);
  // boards hang from a rail that is part of the page
  const hungPart = (part: HTMLElement) => rows($$(".papers li", part), true, (t) => t);
  // the products stand side by side on one board. The ball rolls along it and starts whichever is in view
  const deckPart = (part: HTMLElement) => {
    const b = flat($(".track", part)!), h = b.t + b.h;
    down(h + 4 - r, h - V * .84); across(h - V * .5, $$("[data-wake]", part).map(mid), false);
  };
  const standPart = (part: HTMLElement) => {
    const st = $(".stand", part)!, b = flat(st), thing = $("[data-wake]", part)!, q = flat(thing), h = b.t + b.h;
    down(h + 4 - r, h - V * .86, (u) => { if (u > .45) wake(thing); }); across(h - V * .52, [{ el: thing, x: q.l + q.w / 2 }], false);
  };
  // the parts of the campus come up one by one, each with its line, and go again when the page is scrolled back
  const campusPart = (part: HTMLElement) => {
    const b = flat($(".site", part)!), x = gutter(), y0 = y, y1 = b.t + b.h, layers = [1, 2, 3, 4].map((n) => $$(`.s${n}, [data-step="${n}"]`, part));
    leg(b.t + b.h * .5 - V * .46, rail(`M${x} ${y0}L${x} ${y1}`), (u) => layers.forEach((l, i) => l.forEach((el) => el.classList.toggle("on", u > .42 + i * .13)))); y = y1;
  };
  // on a phone the chart is wider than the screen: the ball rolls along its ground, and he steps into each picture as it comes into view
  const flatPart = (part: HTMLElement) => {
    const h = flat($(".ground", part)!).t;
    down(h + 4 - r, h - V * .82); across(h - V * .46, $$("[data-wake]", part).map((el) => ({ el, x: flat(el).l })), false);
  };
  // the climb: five hops, then into the last bar, out at its foot and on to the edge
  const climbPart = (part: HTMLElement) => {
    const climb = $(".climb", part)!, steps = $$("li", climb), stuck = pinned(climb), HOP = .17;
    if (W <= 900) return flatPart(part);
    // the chart takes whatever height the words leave; on a laptop its height sets the width of the last column, so measure twice
    climb.style.removeProperty("--hm");
    const words = () => Math.max(...$$(".said", climb).map((p) => p.offsetHeight));
    if (stuck) for (let i = 0; i < 2; i++) climb.style.setProperty("--hm", `${clamp(V - H - parseFloat(getComputedStyle(climb).paddingTop) - 60 - words(), 280, 600)}px`);
    steps.forEach((l) => l.style.setProperty("--up", "1"));
    const start = top(part), g = flat($(".ground", climb)!, climb), gy = g.t + 4 - r, arc = clamp(gy * .09, r * 2, 56);
    const tops = steps.map((l, i) => { const q = flat($(".body", l)!, climb); return [q.l + (i < 4 ? q.w * .88 : r + 4), q.t + 2 - r, q.l + q.w]; });
    const last = start + part.offsetHeight - climb.offsetHeight, a = stuck ? start - H : start - V * .6, z = stuck ? last - H : start - 20;
    if (side > 0) cross(start + 28, a - 40);
    const xs = left;
    leg(a, rail(`M${xs} ${y}L${xs} ${start + gy - 24}Q${xs} ${start + gy} ${xs + 24} ${start + gy}`, climb));
    const stage = (u: number) => {
      const p = u / HOP;
      steps.forEach((l, i) => {
        if (i < 4) l.style.setProperty("--up", ease((p - i) / .55).toFixed(3));
        l.classList.toggle("on", i < 4 ? p > i + .72 : p > 5.02);
      });
    };
    leg(z, (u) => {
      const c = climb.getBoundingClientRect(), p = u / HOP;
      if (p < 5) {
        const i = Math.floor(p), k = clamp((p - i) / .7), [ax, ay] = i ? tops[i - 1] : [xs + 24, gy], [bx, by] = tops[i];
        return [c.left + mix(ax, bx, k), c.top + mix(ay, by, k) - 4 * k * (1 - k) * arc, i && k < .02 ? .999 : 1];
      }
      const q = (u - HOP * 5) / (1 - HOP * 5);
      return q < .35 ? [c.left + tops[4][0], c.top + tops[4][1] + q / .35 * r * 2, 1 - q / .35] : [c.left + mix(tops[4][2] - r, right, (q - .35) / .65), c.top + gy, clamp((q - .35) / .1)];
    }, stage);
    side = 1; y = last + gy;
  };

  const place = () => {
    if (isPaused()) return;
    legs.forEach((l) => { const u = clamp((sm - l.from) / (l.to - l.from)); if (l.act && u !== l.u) l.act(l.u = u); });
    const l = legs.find((q) => sm < q.to) ?? legs[legs.length - 1], u = clamp((sm - l.from) / (l.to - l.from)), [x, h, o = 1] = l.at(u);
    dot.style.opacity = String(btn?.classList.contains("full") ? 0 : o);
    dot.style.transform = `translate3d(${x.toFixed(1)}px,${h.toFixed(1)}px,0)`;
  };
  const move = (dt: number) => { sm += (scrollY - sm) * (1 - Math.exp(-dt * 9)); if (Math.abs(scrollY - sm) < .3) sm = scrollY; place(); return sm !== scrollY; };
  const fresh = () => { if (isPaused()) return; sm = scrollY; build(); place(); };
  root.classList.add("ready");
  fresh();
  if (home) setTimeout(() => run((dt) => { roll = Math.min(1, roll + dt / 1.1); place(); return roll < 1; }), 1100);
  addEventListener("scroll", () => run(move), { passive: true });
  new ResizeObserver(fresh).observe(document.body);
  addEventListener("resize", fresh);
  return fresh;
}
