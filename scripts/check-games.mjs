// Plays both games through, so what the page says about them stays true.
import assert from "node:assert/strict";
import { games } from "../content/copy.ts";
import { automate, DAY, EARN, failed, help, open, over, pull, robot, ROW, step, STEPS, STOP, TOOLS, whole } from "../lib/line.ts";
import { COST, DAYS, market, START, trade, without, worth } from "../lib/market.ts";

// the release line: no ball is lost, the same day gives the same result, and care beats the robot, the robot beats luck, luck beats nobody
const careful = (f, dt) => {
  if (Math.floor(f.t * 2.5) === Math.floor((f.t - dt) * 2.5)) return;
  if (f.tools) automate(f, f.base.map((b, i) => ({ i, b: f.auto[i] ? 0 : b })).sort((a, b) => b.b - a.b)[0].i);
  const left = DAY - f.t, need = f.rows.map((r, i) => ({ i, n: (left < 12 && i < 4 - Math.ceil(left / 4) ? 0 : 1) * (r.length + .8) * f.base[i] / (f.auto[i] ? 2.6 : 1) })).sort((a, b) => b.n - a.n);
  for (const { i, n } of need.slice(0, 2)) if (n > 2 && !f.help.some((h) => h.at === i)) { help(f, i); break; }
  const bad = failed(f)[0];
  if (bad) pull(f, bad.id);
};
const mean = (l) => l.reduce((a, b) => a + b, 0) / l.length, any = () => Math.floor(Math.random() * STEPS);
const random = (f, dt) => { if (Math.random() < dt / 2) help(f, any()); if (f.tools) automate(f, any()); if (Math.random() < dt / 2) { const b = failed(f)[0]; if (b) pull(f, b.id); } };
const ways = { nobody: undefined, luck: random, robot, care: careful }, out = Object.fromEntries(Object.keys(ways).map((k) => [k, []]));
for (let seed = 1; seed <= 120; seed++) for (const [k, how] of Object.entries(ways)) out[k].push(whole(seed * 7919, 1 + seed % 3, how).out);
const [nobody, luck, bot, care] = Object.values(out).map(mean);
assert.ok(care > bot + 2 && bot > luck + 3 && luck > nobody + 3, [nobody, luck, bot, care].join());
assert.equal(whole(5, 1, robot).out, whole(5, 1, robot).out);
const f = open(3, 3);
let slipped = 0;
while (!over(f)) { slipped += step(f, 1 / 60).length; assert.ok(f.rows.every((r) => r.length <= ROW)); }
assert.equal(f.out + f.slips + f.rows.flat().length, f.id);
assert.equal(slipped, f.out + f.slips);
const t = games.line;
assert.equal(t.steps.length, STEPS);
for (const [line, part] of [[t.bad, `${STOP} seconds`], [t.tool, `every ${EARN} releases`], [t.tool, `${TOOLS} times a day`]]) assert.ok(line.includes(part), part);

// the market: a sale and a purchase cost two fees, and holding is what the page compares with
const start = { shares: START / 100, cash: 0 }, back = trade(trade(start, 100), 100);
assert.ok(Math.abs(worth(back, 100) - START * (1 - COST) ** 2) < 1e-6);
let beaten = 0;
const rounds = 2000;
for (let n = 0; n < rounds; n++) {
  const days = market(), end = days[DAYS - 1].close;
  assert.equal(days.length, DAYS);
  assert.ok(days.every((d) => d.low > 0 && d.low <= Math.min(d.open, d.close) && d.high >= Math.max(d.open, d.close)));
  let me = start;
  for (const d of days) if (Math.random() < 1 / 12) me = trade(me, d.close);
  beaten += worth(me, end) > START / 100 * end;
  assert.ok(without(days, 5) < START / 100 * end);
}
assert.ok(beaten / rounds < .45, `random trading beats holding ${beaten / rounds}`);
console.log(`Games hold: releases by nobody ${nobody.toFixed(0)}, luck ${luck.toFixed(0)}, the robot ${bot.toFixed(0)}, care ${care.toFixed(0)}. Random trading beats holding ${Math.round(beaten / rounds * 100)}% of the time.`);
