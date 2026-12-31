import { $$, isPaused, live, run, watch } from "./loop";

/** Pixels a second: on a laptop, on a phone, and for a product on a phone, which is all words and fills the screen. */
const DRIFT = 170, SLOW = 110, READ = 80;

/**
 * A sideways row that goes round without end. An item that has left on one side is put back in on the other, out of sight, so nothing is copied and every link stays real.
 * It never stops by itself. It only waits for a finger, an arrow or the keyboard. Under a mouse on a link it slows down, so the link can be clicked.
 */
export function revolve(row: HTMLElement) {
  const own = $$(":scope > *", row), slides = !!row.closest(".deck"), sizes = new Map<HTMLElement, number>();
  let asked = own.find((el) => el.id && `#${el.id}` === location.hash);
  let order = [...own], spare = 0, gap = 0, pad = 0, middle = false, on = false, finger = false, keys = false, near = false;
  // where the row is, where this script last put it, how fast it drifts; how far it still has to glide and how fast; seconds to wait, and since it was last moved by hand
  let pos = 0, put = 0, speed = 0, rest = 0, glide = 0, hold = .4, idle = 1;

  const size = (el: HTMLElement) => sizes.get(el)!;
  const sum = (list: HTMLElement[]) => list.reduce((x, el) => x + size(el), 0);
  const start = (el: HTMLElement) => sum(order.slice(0, order.indexOf(el)));
  /** Where the row stands when an item is at rest: at the left margin, or in the middle of a phone. */
  const at = (el: HTMLElement) => start(el) + pad - (middle ? (row.clientWidth - size(el) + gap) / 2 : pad);
  const first = () => order.find((el) => start(el) + size(el) / 2 > pos) ?? order[0];
  const place = () => { row.scrollLeft = put = pos; };
  /** Keeps a few items ready beyond both edges. */
  const tidy = () => {
    while (pos < sum(order.slice(0, spare))) { const el = order.pop()!; order.unshift(el); row.prepend(el); pos += size(el); }
    while (pos >= sum(order.slice(0, spare + 1))) { const el = order.shift()!; order.push(el); row.append(el); pos -= size(el); }
  };
  const measure = () => {
    const css = getComputedStyle(row);
    gap = parseFloat(css.columnGap) || 0; pad = parseFloat(css.paddingLeft); middle = getComputedStyle(own[0]).scrollSnapAlign.startsWith("center");
    own.forEach((el) => sizes.set(el, el.getBoundingClientRect().width + gap));
    // how many items, even the widest, can be out of sight at once; half of them wait on the left. With fewer than two the row stays as it is
    let room = sum(own) - row.clientWidth, out = 0;
    for (const w of [...sizes.values()].sort((a, b) => b - a)) { if ((room -= w) < 0) break; out++; }
    spare = Math.floor(out / 2);
  };
  const still = () => { rest = glide = 0; row.style.scrollSnapType = ""; };

  /** One screenful on or back, always to where an item starts, or to one item by the shorter way. */
  const step = (to: number | HTMLElement) => {
    const all = sum(order), aim = typeof to === "number" ? pos + to * row.clientWidth * (slides ? 1 : .7) : pos;
    const starts = (typeof to === "number" ? order : [to]).flatMap((el) => [at(el) - all, at(el), at(el) + all]);
    rest = starts.reduce((a, b) => (Math.abs(b - aim) < Math.abs(a - aim) ? b : a)) - pos;
    row.style.scrollSnapType = "none";
  };

  const frame = (dt: number) => {
    if (!on || !live(row)) return false;
    if (Math.abs(row.scrollLeft - put) > 1.5) { pos = put = row.scrollLeft; speed = idle = 0; hold = Math.max(hold, slides ? 2.5 : .6); still(); }
    idle += dt;
    // a finger, or the swing after it, has the row to itself
    if (finger || idle < .2) return;
    hold -= dt;
    const wait = hold > 0 || keys, pace = middle ? SLOW : slides && row.clientWidth <= 600 ? READ : DRIFT;
    if (rest || glide) {
      glide += (36 * rest - 12 * glide) * dt; pos += glide * dt; rest -= glide * dt;
      if (Math.abs(rest) < .5 && Math.abs(glide) < 8) { pos += rest; still(); }
    } else { speed += ((wait ? 0 : near ? pace / 3 : pace) - speed) * (1 - Math.exp(-dt * 4)); pos += speed * dt; }
    tidy();
    if (pos !== put) place();
  };

  const begin = () => {
    measure();
    if (!spare) return;
    on = true; row.classList.add("loops");
    // the browser may still be on its way to the item a link asked for
    pos = asked || !row.scrollLeft ? at(asked ?? own[0]) : row.scrollLeft; if (asked) hold = 4; asked = undefined; tidy(); place();
  };
  /** Back to the plain row, in its own order, with the same item in view. */
  const end = () => {
    const el = first();
    on = false; still(); order = [...own]; row.append(...own); row.classList.remove("loops");
    row.scrollTo({ left: at(el), behavior: "instant" });
  };
  const check = () => {
    if (isPaused()) { if (on) end(); return; }
    if (!on) begin();
    if (on && live(row)) run(frame);
  };
  watch(row, check);
  new ResizeObserver(() => {
    if (!on) return;
    const el = first(), part = (pos - start(el)) / size(el);
    measure(); still();
    if (!spare) return end();
    pos = start(el) + part * size(el); tidy(); place();
  }).observe(row);

  row.addEventListener("go", (e) => { if (!on) return; e.preventDefault(); step((e as CustomEvent).detail); hold = slides ? 2.5 : 1; run(frame); });
  // a page that scrolls under a resting pointer also reports a move, but one of no distance
  row.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse" && (e.movementX || e.movementY)) near = !!(e.target as Element).closest("a"); });
  row.addEventListener("pointerleave", () => { near = false; });
  // a finger always finds items on both sides, however fast the swipes: at the very end of a row the browser would take a swipe for its own "back"
  row.addEventListener("touchstart", () => { finger = true; still(); if (on) { pos = row.scrollLeft; tidy(); place(); } }, { passive: true });
  for (const x of ["touchend", "touchcancel"]) row.addEventListener(x, () => { finger = false; hold = Math.max(hold, .3); }, { passive: true });
  // whoever follows a link to one item gets time to read it; the wait only runs while the row is in view
  addEventListener("hashchange", () => { if (own.some((el) => el.id && `#${el.id}` === location.hash)) hold = 4; });
  row.addEventListener("focusin", (e) => { keys = (e.target as Element).matches(":focus-visible"); });
  row.addEventListener("focusout", () => { keys = false; hold = 1; });
  check();
}
