import { $, $$, clamp, isPaused, live, look, run, watch } from "./loop";

/** The campus film starts here on each visit, and goes round from night to morning after that. */
const MORNING = 1.1;

/** A silent film that goes round. It loads when the page comes near it, after its still picture, and not at all where data is slow or saved. */
const film = (el: HTMLElement, files: string[]) => {
  const v = document.createElement("video");
  Object.assign(v, { muted: true, playsInline: true, loop: true, preload: "none" });
  v.setAttribute("aria-hidden", "true");
  for (const f of files) { const s = document.createElement("source"); s.type = `video/${f.split(".")[1]}`; s.src = `/art/${f}`; v.append(s); }
  const net = (navigator as { connection?: { saveData?: boolean; effectiveType?: string } }).connection, img = $<HTMLImageElement>("img", el)!;
  if (net?.saveData || /[23]g/.test(net?.effectiveType ?? "")) { v.replaceChildren(); return v; }
  const load = () => { v.preload = "auto"; v.load(); };
  const near = new IntersectionObserver((l) => { if (l.some((e) => e.isIntersecting)) { near.disconnect(); if (img.complete) load(); else img.addEventListener("load", load, { once: true }); } }, { rootMargin: "1200px" });
  near.observe(el);
  return v;
};

/** What a thing does each time it comes on. Everything else only gets the class "on" and moves in CSS. */
const own: Record<string, (el: HTMLElement) => () => void> = {
  // the still cup is swapped for a film of it turning, once that has loaded
  quiz: (el) => {
    const img = $(".cup", el)!, v = film(el, ["cup.mp4", "cup.webm"]);
    let on = false;
    Object.assign(v, { className: "cup", width: 720, height: 760 });
    v.defaultPlaybackRate = v.playbackRate = .7;
    const go = () => { if (!on || !v.isConnected) return; if (live(el)) v.play().catch(() => {}); else v.pause(); };
    v.addEventListener("canplay", () => { if (on && img.isConnected) { img.replaceWith(v); go(); } });
    watch(el, go);
    return () => { on = true; if (v.readyState > 2) { img.replaceWith(v); go(); } };
  },

  // one day on the campus plays over its picture. When the engineer gets to a part, its label comes up there and its number lights up in the list. Paused, the picture, the numbers and the whole list stay
  campus: (el) => {
    const part = el.closest("section")!, nums = $$("[data-step]", part), img = $<HTMLImageElement>("img", el)!, v = film(el, [innerWidth <= 600 ? "campus-s.mp4" : "campus.mp4"]);
    const go = () => { if (live(el) && el.classList.contains("on") && img.complete) v.play().catch(() => {}); else v.pause(); };
    let stuck = 0;
    v.addEventListener("playing", () => { clearTimeout(stuck); part.classList.add("plays"); });
    // when the connection drops in the middle, the still picture comes back
    v.addEventListener("waiting", () => { clearTimeout(stuck); stuck = window.setTimeout(() => part.classList.remove("plays"), 1500); });
    // on a slow connection it is asked to play before it can
    v.addEventListener("canplay", go);
    v.addEventListener("timeupdate", () => { const n = [.11, .285, .56, .8].filter((k) => v.currentTime >= k * v.duration).length; nums.forEach((i) => i.classList.toggle("on", i.dataset.step === String(n))); });
    watch(el, () => { go(); if (isPaused()) part.classList.remove("plays"); });
    img.after(v);
    return () => { v.currentTime = MORNING; go(); };
  },

  silver: (el) => swings(el, .75, 3900),
  bronze: (el) => swings(el, -.75, 4300),
  badge: (el) => swings(el, .75, 5200),
  // a board in the wind: it swings on its wires, tips towards you and back, lags behind when the rail is pulled, and settles while the pointer is on it
  paper: (el) => {
    const leaf = $(".hang", el)!, rail = el.closest(".track")!;
    let a = 0, va = 0, b = 0, vb = 0, t = Math.random() * 20, was = rail.scrollLeft, read = false;
    const sway = (dt: number) => {
      t += dt;
      const on = live(el), wind = on && !read ? 1 : 0, drag = read ? 5 : 1.4;
      va += (-16 * Math.sin(a) - drag * va + wind * (.26 * Math.sin(t * 1.7) + .16 * Math.sin(t * 2.9))) * dt; a += va * dt;
      vb += (-22 * b - drag * vb + wind * (1.5 * Math.sin(t * 1.3) + Math.sin(t * 2.3))) * dt; b += vb * dt;
      leaf.style.transform = `perspective(900px) rotateX(${b.toFixed(4)}rad) rotate(${a.toFixed(4)}rad)`;
      return on || Math.abs(a) + Math.abs(va) + Math.abs(b) + Math.abs(vb) > .002;
    };
    rail.addEventListener("scroll", () => { const d = rail.scrollLeft - was; was += d; if (Math.abs(d) < 120) va = clamp(va + d * .004, -.6, .6); }, { passive: true });
    el.addEventListener("pointerenter", () => { read = true; });
    el.addEventListener("pointerleave", () => { read = false; });
    watch(el, () => { if (live(el)) run(sway); });
    return () => { va += .35; vb -= .9; run(sway); };
  },

  // the gears turn one step and the next piece of work comes out. Pointing at a pair calls it up
  pairs: (el) => {
    const pairs = $$("li", el), made = $$(".made", el), box = $(".gearbox", el)!;
    let at = 0, turn = 0, timer = 0, mine = false;
    const go = (i: number) => { at = i; box.style.setProperty("--turn", String(++turn)); [pairs, made].forEach((l) => l.forEach((n, k) => n.classList.toggle("on", k === i))); };
    pairs.forEach((p, i) => p.addEventListener("pointerenter", () => { mine = true; if (i !== at) go(i); }));
    el.addEventListener("pointerleave", () => { mine = false; });
    look(el);
    return () => { go(0); timer ||= window.setInterval(() => { if (live(el) && !mine) go((at + 1) % pairs.length); }, 2800); };
  },

  // the loupe follows the line of the chart and stops at the points worth reading
  fund: (el) => {
    const box = $(".fund", el)!, xs = [-37.3, -24.86, -12.43, 0, 12.43, 24.86, 37.3], ys = [22.7, 15.1, 8.6, 6.1, -1.9, -10, -20.5], stops = [5, 5, 0, 3, 5, 1, 4];
    let x = xs[0], vx = 0, to = x, w = 9, mine = false, n = 0, beat = 0;
    const lineY = (q: number) => { let i = 0; while (i < 5 && q > xs[i + 1]) i++; const k = clamp((q - xs[i]) / 12.43); return ys[i] + (ys[i + 1] - ys[i]) * k * k * (3 - 2 * k); };
    const slide = (dt: number) => {
      vx += (w * w * (to - x) - 2 * w * vx) * dt; x += vx * dt;
      if (Math.abs(to - x) < .02 && Math.abs(vx) < .05) { x = to; vx = 0; }
      box.style.setProperty("--lx", x.toFixed(3)); box.style.setProperty("--ly", lineY(x).toFixed(3));
      return x !== to;
    };
    const go = (t: number, speed: number) => { to = t; w = speed; run(slide); };
    slide(0);
    box.addEventListener("pointermove", (e) => { mine = true; const r = box.getBoundingClientRect(); go(clamp((e.clientX - r.left) / r.width * 100 - 50, xs[0], xs[6]), 9); });
    box.addEventListener("pointerleave", () => { mine = false; go(xs[5], 5); });
    return () => { x = xs[0]; vx = 0; go(xs[5], 2.4); look(box); beat ||= window.setInterval(() => { if (live(box) && !mine) go(xs[stops[++n % stops.length]], 3); }, 2600); };
  },

  // ten releases, ten pages
  calendar: (el) => {
    const num = $("b", el)!, flip = $(".flip", el)!, end = Number(num.textContent);
    num.textContent = "1";
    let next = 0;
    watch(el, () => { if (isPaused()) { clearInterval(next); num.textContent = String(end); } });
    return () => {
      let n = 1;
      clearInterval(next); num.textContent = "1";
      next = window.setInterval(() => {
        flip.firstElementChild!.textContent = String(n);
        num.textContent = String(++n);
        flip.animate([{ visibility: "visible", transform: "perspective(700px)" }, { visibility: "visible", transform: "perspective(700px) rotateX(88deg)" }], { duration: 230, easing: "ease-in" });
        if (n >= end) clearInterval(next);
      }, 280);
    };
  },
};

/** Things that hang: they sway when they come on, when the pointer brushes them, and now and then. */
function swings(el: HTMLElement, force: number, beat: number) {
  const hung = $$(".hang", el), a = hung.map(() => 0), v = hung.map(() => 0);
  let timer = 0;
  const sway = (dt: number) => {
    let left = 0;
    hung.forEach((m, i) => {
      v[i] -= (16 * Math.sin(a[i]) + .9 * v[i]) * dt; a[i] += v[i] * dt;
      m.style.transform = `rotate(${a[i]}rad)`;
      left += Math.abs(a[i]) + Math.abs(v[i]);
    });
    if (left < .004) { a.fill(0); v.fill(0); return false; }
  };
  const push = () => { hung.forEach((_, i) => { v[i] += force * (1 - i * .17); }); run(sway); };
  el.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect(), i = clamp(Math.floor((e.clientX - r.left) / r.width * hung.length), 0, hung.length - 1);
    v[i] = clamp(v[i] - e.movementX * .035, -1.4, 1.4); run(sway);
  });
  look(el);
  return () => { push(); timer ||= window.setInterval(() => { if (live(el)) push(); }, beat); };
}

/**
 * Finds everything marked data-wake and returns the one thing to call when the ball arrives.
 * The first time the ball starts a thing. When it has left the screen it is set back, and it plays again on every later visit, from above or from below.
 */
export function wakes() {
  // on a laptop the ball itself calls up the years
  const all = new Map($$("[data-wake]").filter((el) => el.dataset.wake !== "year" || innerWidth <= 900).map((el) => [el, { go: own[el.dataset.wake!]?.(el), share: 0, met: false, late: 0 }]));
  const wake = (el: HTMLElement) => {
    const it = all.get(el);
    if (!it) return;
    it.met = true;
    if (!it.share || isPaused() || el.classList.contains("on")) return;
    el.classList.add("on"); it.go?.();
  };
  const seen = new IntersectionObserver((l) => l.forEach((e) => {
    const el = e.target as HTMLElement, it = all.get(el)!;
    it.share = e.isIntersecting ? e.intersectionRatio : 0;
    clearTimeout(it.late);
    if (!it.share) el.classList.remove("on");
    // a real screen never waits for the ball, and nothing waits for it longer than a moment
    else if (it.share > .34) { if (it.met || el.matches(".rig")) wake(el); else it.late = window.setTimeout(() => wake(el), el.closest(".track")?.querySelector(".on") ? 200 : 1400); }
  }), { threshold: [0, .35] });
  all.forEach((_, el) => seen.observe(el));
  return { wake, replay: () => all.forEach((it, el) => { el.classList.remove("on"); if (it.share > .34) wake(el); }) };
}
