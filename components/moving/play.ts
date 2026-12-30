import type { Scene } from "./scenes";

/**
 * One idea moves the main page: each line of type fills the room it has, and his photo, or the real thing he built,
 * takes that room away or gives it back.
 *
 * This function is printed into the page as text (app/page.tsx) and runs before React, so a slow phone does not wait
 * for it. It must not use anything declared outside its own braces.
 */
export function play(scenes: Scene[], faces: number[]) {
  const root = document.documentElement;
  const stage = document.querySelector<HTMLElement>(".stage")!;
  const main = stage.parentElement!;
  const him = stage.querySelector<HTMLElement>(".him")!;
  const photos = [...him.querySelectorAll("img")];
  const parts = [...stage.querySelectorAll("section")].map((el) => ({
    el,
    rows: el.querySelector<HTMLElement>(".rows")!,
    lines: [...el.querySelectorAll<HTMLElement>(".rows > span")],
    say: el.querySelector<HTMLElement>(".say")!,
    thing: el.querySelector<HTMLElement>(".thing"),
  }));
  const phoneSize = matchMedia("(max-width: 899px)");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  const mix = (a: number, b: number, p: number) => a + (b - a) * p;
  const clamp = (x: number, low = 0, high = 1) => Math.min(high, Math.max(low, x));
  const ease = (p: number) => ((p = clamp(p)), p * p * (3 - 2 * p));
  /** Reads y at x from a line drawn through the points. */
  const read = (xs: number[], ys: number[], x: number) => {
    let i = 0;
    while (i < xs.length - 2 && x > xs[i + 1]) i++;
    return mix(ys[i], ys[i + 1], (x - xs[i]) / (xs[i + 1] - xs[i]));
  };
  /** Writes a style only when it changed. */
  const drawn = new Map<Element, string>();
  const put = (el: Element, css: string) => {
    if (drawn.get(el) === css) return;
    drawn.set(el, css);
    el.setAttribute("style", css);
  };

  const total = scenes.reduce((sum, s) => sum + s.len, 0);
  const starts = scenes.map((_, i) => scenes.slice(0, i).reduce((sum, s) => sum + s.len, 0));

  // How wide every line is at four settings of the font's width axis, for each pixel of font size.
  const AXIS = [25, 60, 100, 151];
  const setting = (width: number) => `"wdth" ${width},"opsz" 144`;
  let widths: number[][][] = [];
  const measure = () => {
    const box = document.createElement("div");
    box.className = "ruler";
    const rulers = parts.map((part) =>
      part.lines.map((line) =>
        AXIS.map((width) => {
          const ruler = document.createElement("span");
          ruler.textContent = line.textContent!.trim();
          ruler.style.fontVariationSettings = setting(width);
          return box.appendChild(ruler);
        }),
      ),
    );
    document.body.append(box);
    widths = rulers.map((part) => part.map((line) => line.map((ruler) => ruler.offsetWidth / 100)));
    box.remove();
  };

  let y = scrollY; // follows the scroll with a little weight
  let current = 0;
  let entered = 0; // when he walked into the first scene
  let sayHeights: number[] = [];

  function draw(now: number) {
    const vw = stage.clientWidth;
    const vh = stage.clientHeight;
    const phone = phoneSize.matches;
    const pad = clamp(vw * 0.026, 18, 40);

    // Which scene, and how far through it.
    const at = clamp(y / vh, 0, total - 0.001);
    let i = scenes.length - 1;
    while (starts[i] > at) i--;
    current = i;
    const s = scenes[i];
    const part = parts[i];
    const steps = s.share.length;
    const last = i === scenes.length - 1;
    const leaves = s.photo[1] === 100;
    let r = (at - starts[i]) / s.len;
    if (calm.matches) r = steps > 2 ? 0.3 + (Math.min(steps - 1, Math.floor(r * steps)) / (steps - 1)) * 0.52 : 0.76;
    parts.forEach((p) => p.el.classList.toggle("on", p === part));

    const load = calm.matches ? 1 : entered ? clamp((now - entered) / 900) : 0;
    const spring = load < 1 ? 1 - (1 - load) ** 4 * Math.cos(load * 4.2) : 1;
    const open = calm.matches ? 1 : i ? ease(r / (last ? 0.7 : 0.36)) : ease((r - 0.08) / 0.5);
    const shut = last || calm.matches ? 0 : ease((r - 0.86) / 0.14); // he covers the screen between two scenes
    const push = ease((r - 0.32) / 0.28); // the real thing comes in

    // Which step of the headline is loud, with a short rest on every step.
    let step = steps > 2 ? clamp((r - 0.3) / 0.52) * (steps - 1) : leaves ? ease((r - 0.34) / 0.3) : open;
    if (steps > 2) {
      const whole = Math.min(steps - 2, Math.floor(step));
      step = whole + ease((step - whole - 0.5) * 2.6 + 0.5);
    }
    const from = Math.min(steps - 2, Math.floor(step));
    const progress = step / (steps - 1);

    // Where his photo starts: from the right on a laptop, from below on a phone.
    let photoLeft = mix(mix(s.photo[0], s.photo[1], open), 0, shut);
    if (!i && r < 0.08) photoLeft = mix(100, photoLeft, spring);
    photoLeft = Math.min(100, photoLeft);
    const low = s.low ?? [1, leaves ? 0 : 0.42];
    const rest = mix(low[0], low[1], open);
    let photoHeight = phone ? mix(rest, 1, shut) * vh : vh;
    if (phone && !i && r < 0.08) photoHeight *= Math.max(0, spring);

    // How big the real thing is.
    const kind = part.thing?.dataset.thing;
    const strip = kind === "track" || kind === "campus";
    let w = 0;
    let h = 0;
    if (kind === "quote") {
      w = phone ? Math.min(vw - 2 * pad, (0.42 * vh) / 0.869) : Math.min(0.48 * vw, (vh - 120) / 0.869);
      h = w * 0.869;
    } else if (kind === "fee") {
      w = phone ? Math.min(vw - 2 * pad - 36, 0.4 * vh) : Math.min(0.36 * vw, (vh - 190) / 0.98);
      h = w * 0.98;
    } else if (kind === "stall") {
      w = phone ? vw : 0.54 * vw;
      h = phone ? 0.38 * vh : vh;
    } else if (strip) {
      h = phone ? 0.3 * vh : Math.min(s.strip! * vw, 0.45 * vh);
    }

    // The room left for the words.
    const top = phone ? 60 : 76;
    const textLeft = s.side && !phone ? mix(pad, 0.5 * vw, push) : pad;
    let room = mix(Math.max(s.photo[0], 46), s.photo[1], open) * 0.01 * vw - pad * 1.45;
    if (phone || strip) room = vw - 2 * pad;
    else if (s.side) room = mix(vw - 2 * pad, 0.5 * vw - pad, push);
    else if (kind === "stall") room = mix(vw * 0.86 - pad, 0.46 * vw - pad * 1.45, push);
    else if (leaves) room = 0.46 * vw - pad * 1.45;
    const free = phone ? room : Math.max(2, Math.min(room, (photoLeft / 100) * vw - textLeft - pad * 0.45));
    const bottom = phone ? 0 : strip ? h + 20 : 30;

    let sayWidth = 0.45 * vw - pad * 2.2;
    if (phone) sayWidth = vw - 2 * pad;
    else if (strip) sayWidth = Math.min(0.62 * vw, vw - 2 * pad);
    else if (s.side) sayWidth = 0.42 * vw;
    else if (leaves) sayWidth = 0.44 * vw - pad;
    if (!sayHeights[i]) {
      put(part.say, `width:${sayWidth}px`);
      sayHeights[i] = part.say.offsetHeight;
    }
    const sayHeight = sayHeights[i];
    const below = phone ? (leaves ? h + (kind === "fee" ? 66 : 24) : rest * vh) : bottom;
    const height = vh - top - sayHeight - 24 - below;

    // The headline. Letters are drawn at stepped sizes and scaled the last little bit, so slow phones redraw them less.
    put(part.rows, `transform:translate(${textLeft}px,${top}px)`);
    let down = 0;
    part.lines.forEach((line, k) => {
      const tall = mix(s.share[from][k], s.share[from + 1][k], step - from) * height;
      if (tall < 14) return put(line, "opacity:0");
      const text = line.textContent!;
      const tail = /[gpy]/.test(text) ? 0.2 : /,/.test(text) ? 0.1 : 0;
      const size = (tall - 7) / (0.735 + tail);
      const widest = s.narrow && k < 3 && !phone ? mix(151, s.narrow, open) : 151;
      const width = clamp(read(widths[i][k], AXIS, room / size), 25, widest);
      const real = read(AXIS, widths[i][k], width) * size;
      const steppedSize = Math.max(8, Math.round(size / 8) * 8);
      const steppedWidth = Math.max(25, Math.round(width / 4) * 4);
      const across = (Math.min(1, free / real) * real) / (read(AXIS, widths[i][k], steppedWidth) * steppedSize);
      const squash = Math.min(1, Math.min(1, room / real) * 1.35);
      const seen = s.share[0][k] ? clamp((tall - 14) / 22) : clamp((progress - 0.22) / 0.2);
      put(
        line,
        `font-size:${steppedSize}px;font-variation-settings:${setting(steppedWidth)};opacity:${seen.toFixed(2)};` +
          `transform:translateY(${(down - 0.131 * size * squash).toFixed(1)}px) scale(${across.toFixed(4)},${((squash * size) / steppedSize).toFixed(4)})`,
      );
      down += size * squash * (0.735 + tail) + 7 * Math.min(1, tall / 60) + (phone ? 3 : 5);
    });
    const sayTop = phone ? top + down + 8 : vh - bottom - sayHeight;
    put(part.say, `width:${sayWidth}px;transform:translate(${textLeft}px,${Math.round(sayTop)}px)`);

    if (part.thing && kind) {
      const inside = (name: string) => part.thing!.querySelector(name)!;
      if (kind === "quote") {
        // The extra work lands on the quote, then the client accepts it.
        const land = ease((r - 0.36) / 0.24);
        const stamp = ease((r - 0.6) / 0.07);
        put(part.thing, `width:${w}px;height:${h}px;left:${phone ? (vw - w) / 2 : vw - pad - w}px;top:${phone ? vh - h - 18 : (vh - h) / 2 + 10}px`);
        put(
          inside(".extra"),
          `left:${mix(9.5, 4.76, land)}%;top:${mix(62.5, 78.83, land)}%;transform:rotate(${mix(-8, 0, land)}deg) scale(${mix(1.08, 1, land)});` +
            `filter:drop-shadow(0 ${mix(18, 0, land)}px ${mix(16, 0, land)}px rgb(21 24 58/.4))`,
        );
        put(inside(".stamp"), `opacity:${stamp};transform:scale(${mix(1.8, 1, stamp)})`);
      } else if (kind === "fee") {
        // The due fee comes in, then the ready-made reminder slides out from under it.
        const edge = w * 0.06;
        const slide = ease((r - 0.54) / 0.18);
        put(
          part.thing,
          `--edge:${edge}px;width:${w}px;height:${h}px;left:${(phone ? vw - w : 0.5 * vw - w) / 2}px;top:${phone ? vh - h - edge - 10 : (vh - h) / 2 + 14}px;` +
            `transform:translate(${phone ? 0 : (push - 1) * 0.5 * vw}px,${phone ? (1 - push) * vh * 0.6 : 0}px)`,
        );
        put(inside(".remind"), `top:${mix(20, 65.5, slide)}%;transform:scale(${mix(0.94, 1.1, slide)})`);
      } else if (kind === "stall") {
        const hidden = mix(phone ? 82 : 80, 0, push);
        put(part.thing, `width:${w}px;height:${h}px;${phone ? "bottom" : "top"}:0;clip-path:inset(${phone ? `${hidden}% 0 0 0` : `0 0 0 ${hidden}%`})`);
        put(inside("img"), `transform:scale(${mix(1.16, 1, push)})`);
      } else {
        const campus = kind === "campus";
        const band = phone ? h * (campus ? 3.81 : 3.733) : Math.max(campus ? vw : 0, h / s.strip!);
        const hop = ease((r - 0.1) / 0.2) + step; // 0 to 3: driver, pickup, yard, recycler
        const battery = ((208 + (hop / 3) * 1039) / 1456) * band;
        const focus = campus ? mix(0.18, 0.62, clamp(progress)) * band : battery;
        put(part.thing, `height:${h}px`);
        put(part.thing.firstElementChild!, `width:${band}px;left:${phone ? clamp(vw / 2 - focus, vw - band, 0) : (vw - band) / 2}px`);
        if (campus) {
          // What stands is drawn first. Then the new parts grow on it.
          put(inside(".ink"), `clip-path:inset(-10px ${(1 - ease((r - 0.05) / 0.32)) * 100}% -10px 0)`);
          [...inside(".new").children].forEach((el, k, all) => put(el, `transform:scale(${ease((r - 0.36 - (k / all.length) * 0.22) / 0.1)})`));
        } else {
          put(inside(".battery"), `left:${(battery / band) * 100 - 4.88}%;top:${1.54 - Math.sin((hop % 1) * Math.PI) * 5}%`);
          const stop = Math.round(hop);
          put(inside(".ring"), `left:${(114 + Math.max(1, stop) * 346.33) / 14.56}%;opacity:${hop < 0.6 ? 0 : clamp(1 - Math.abs(hop - stop) * 3.2)}`);
        }
      }
    }
    // Each result has its turn: the large one is blue and gets its full line below.
    part.say.querySelectorAll(".results li").forEach((li, k) => {
      li.classList.toggle("on", k === Math.round(step));
      part.lines[k].classList.toggle("blue", k === Math.round(step));
    });

    // His photo. He turns as you scroll: eleven real frames from one shoot. Only moved and scaled, never laid out again.
    const left = phone ? 0 : (photoLeft / 100) * vw;
    const across = vw - left;
    put(him, `transform:translate(${left.toFixed(1)}px,${(vh - photoHeight).toFixed(1)}px)`);
    const tallest = Math.max(phone ? Math.max(0.6 * vh, photoHeight) : vh, across / 0.9007);
    const wide = tallest * 0.9007;
    const wanted = photos[Math.round(mix(s.frames[0], s.frames[1], ease(r / 0.8)))];
    const shown = wanted.complete && wanted.naturalWidth ? wanted : (photos.find((p) => p.classList.contains("on")) ?? photos[0]);
    photos.forEach((p) => p.classList.toggle("on", p === shown));
    const aside = clamp(across * 0.5 - faces[photos.indexOf(shown)] * wide, across - wide, 0);
    put(shown, `transform:translateX(${aside.toFixed(1)}px) scale(${(tallest / vh).toFixed(4)})`);

    return load < 1 && entered > 0;
  }

  // Draw only while something moves.
  let running = false;
  let before = 0;
  const frame = (now: number) => {
    const passed = before ? Math.min(50, now - before) : 16.7;
    before = now;
    y = calm.matches ? scrollY : mix(y, scrollY, 1 - Math.exp(-passed / 89));
    if (Math.abs(y - scrollY) < 0.4) y = scrollY;
    const entering = draw(now);
    if (entering || y !== scrollY) return void requestAnimationFrame(frame);
    running = false;
    before = 0;
  };
  const wake = () => {
    if (running || !widths.length || !root.classList.contains("moving")) return;
    running = true;
    requestAnimationFrame(frame);
  };

  // A very low window, such as a phone on its side, has no room for this. It gets the plain page.
  const fit = () => {
    const fits = innerHeight >= 500 && CSS.supports("height", "1svh");
    root.classList.toggle("moving", fits);
    main.style.height = fits ? `${(total + 1) * 100}svh` : "";
    if (!fits) drawn.forEach((_, el) => el.removeAttribute("style"));
    if (!fits) drawn.clear();
    sayHeights = [];
    wake();
  };

  const goTo = (i: number) => {
    if (i < 0 || !root.classList.contains("moving")) return;
    y = i ? (starts[i] + scenes[i].len * (scenes[i].share.length > 2 ? 0.44 : 0.74)) * stage.clientHeight : 0;
    scrollTo({ top: y, behavior: "instant" });
    wake();
  };
  const goToHash = () => goTo(parts.findIndex((p) => `#${p.el.id}` === location.hash));

  // The first scene comes first. Everything else loads after it, or as soon as the visitor scrolls.
  const loadRest = () => {
    root.classList.add("all");
    photos.forEach((p) => {
      p.loading = "eager";
      p.decode().then(wake, () => {});
    });
  };

  let started = false;
  const start = () => {
    measure();
    fit(); // gives the page its height, so it comes before any jump
    if (!started) {
      started = true;
      addEventListener("scroll", wake, { passive: true });
      addEventListener("resize", fit);
      addEventListener("hashchange", goToHash);
      // Tabbing to a link in a hidden scene brings that scene up.
      stage.addEventListener("focusin", (e) => {
        const i = parts.findIndex((p) => p.el.contains(e.target as Node));
        if (i >= 0 && i !== current) goTo(i);
      });
      const ready = performance.now();
      const enter = () => setTimeout(() => ((entered = performance.now()), wake()), Math.max(0, ready + 300 - performance.now()));
      photos[0].decode().then(enter, enter);
      goToHash();
    }
  };
  const face = `760 100px ${getComputedStyle(root).getPropertyValue("--font-face")}`;
  document.fonts.load(face).then(start, start); // measures again if the font lands after the start
  setTimeout(() => started || start(), 400); // never wait long for a font
  if (document.readyState === "complete") loadRest();
  addEventListener("load", loadRest, { once: true });
  addEventListener("scroll", loadRest, { once: true, passive: true });
}
