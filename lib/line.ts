/* The rules of the release game, apart from how it looks. The same day can be played by a person, by nobody or by the robot. scripts/check-games.mjs plays it through. */
export const STEPS = 4, DAY = 60, ROW = 10, START = 13, WALK = .7, STOP = 4, EARN = 9, TOOLS = 3;
/** d: how many ball widths it still has to roll. done: how far the work on it has got, or -1 while it waits. */
export type Ball = { id: number; bad: boolean; d: number; done: number };
export type Floor = {
  seed: number; day: number; t: number; base: number[]; auto: boolean[];
  /** where each helper is, and the moment they arrive */
  help: { at: number; from: number; there: number }[];
  rows: Ball[][]; id: number; next: number; out: number; slips: number; tools: number; used: number; stop: number;
};
const luck = (seed: number, n: number) => { let a = (seed ^ Math.imul(n + 1, 0x9e3779b1)) >>> 0; a = Math.imul(a ^ (a >>> 15), a | 1); a ^= a + Math.imul(a ^ (a >>> 7), a | 61); return ((a ^ (a >>> 14)) >>> 0) / 2 ** 32; };
/** Each day another step is the slow one, and work comes in a little faster. */
export function open(seed: number, day = 1): Floor {
  const base = [1.5, 2, 2.7, 3.6].map((v, i) => ({ v, k: luck(seed, i) })).sort((a, b) => a.k - b.k).map((b) => b.v);
  return { seed, day, t: 0, base, auto: base.map(() => false), help: [0, 1].map(() => ({ at: -1, from: -1, there: 0 })), rows: base.map(() => []), id: 0, next: 0, out: 0, slips: 0, tools: 0, used: 0, stop: 0 };
}
export const speed = (f: Floor, i: number) => (f.auto[i] ? 2.6 : 1) + 1.2 * f.help.filter((h) => h.at === i && h.there <= f.t).length;
export const over = (f: Floor) => f.t >= DAY;
/** Moves the day on. Tells what left the line, so the page can show it leaving. */
export function step(f: Floor, dt: number): { ball: Ball; row: number }[] {
  const left: { ball: Ball; row: number }[] = [];
  if (over(f)) return left;
  f.t += dt;
  if (f.stop > 0) { f.stop -= dt; f.next += dt; return left; }
  if (f.t >= f.next && f.rows[0].length < ROW) {
    f.rows[0].push({ id: f.id, bad: f.t > 9 && luck(f.seed, 50 + f.id) < Math.min(.2, .07 + .03 * f.day), d: START, done: -1 });
    f.id++; f.next = f.t + Math.max(.85, 1.3 - .08 * f.day);
  }
  for (let i = STEPS - 1; i >= 0; i--) {
    const row = f.rows[i], first = row[0];
    if (!first) continue;
    if (first.done >= 0) {
      first.done = Math.min(1, first.done + dt * speed(f, i) / f.base[i]);
      if (first.done === 1 && (i === STEPS - 1 || f.rows[i + 1].length < ROW)) {
        row.shift();
        if (i < STEPS - 1) f.rows[i + 1].push({ ...first, d: START, done: -1 });
        else { left.push({ ball: first, row: i }); if (first.bad) { f.slips++; f.stop = STOP; } else if (++f.out % EARN === 0 && f.tools + f.used < TOOLS) f.tools++; }
      }
    } else if (first.d <= 0) first.done = 0;
    row.forEach((b, n) => { if (b.done < 0) b.d = Math.max(n - Number(row[0].done >= 0), b.d - dt * 11); });
  }
  return left;
}
/** Sends the helper who is least needed. One who is already there stays. */
export function help(f: Floor, to: number) {
  const free = f.help.filter((h) => h.at !== to).sort((a, b) => (a.at < 0 ? -1 : f.rows[a.at].length * f.base[a.at] / speed(f, a.at)) - (b.at < 0 ? -1 : f.rows[b.at].length * f.base[b.at] / speed(f, b.at)))[0];
  if (free) Object.assign(free, { from: free.at, at: to, there: f.t + WALK });
}
export function automate(f: Floor, i: number) { if (f.tools && !f.auto[i]) { f.tools--; f.used++; f.auto[i] = true; return true; } return false; }
export function pull(f: Floor, id: number) { for (const row of f.rows) { const n = row.findIndex((b) => b.id === id); if (n >= 0) { row.splice(n, 1); return true; } } return false; }
export const failed = (f: Floor) => f.rows.flat().filter((b) => b.bad);

/** The robot helps wherever the queue is longest, twice a second. A person who looks one step ahead can beat it. */
export function robot(f: Floor, dt: number) {
  if (Math.floor(f.t * 2) === Math.floor((f.t - dt) * 2)) return;
  const by = f.rows.map((r, i) => ({ i, n: r.length })).sort((a, b) => b.n - a.n);
  if (f.tools) { const slow = by.find((b) => !f.auto[b.i]); if (slow) automate(f, slow.i); }
  if (by[0].n > 1 && !f.help.some((h) => h.at === by[0].i)) help(f, by[0].i);
  const bad = f.rows[STEPS - 1].find((b) => b.bad) ?? failed(f)[0];
  if (bad) pull(f, bad.id);
}
export function whole(seed: number, day: number, play?: (f: Floor, dt: number) => void) {
  const f = open(seed, day), dt = 1 / 60;
  while (!over(f)) { play?.(f, dt); step(f, dt); }
  return f;
}
