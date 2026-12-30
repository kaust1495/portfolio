/* The market: made-up days with calm, rising and falling spells, so a careful player has something to read. */
export type Day = { open: number; close: number; high: number; low: number };
export const DAYS = 120, START = 100_000, COST = .003;
export function market(rand: () => number = Math.random): Day[] {
  const normal = () => Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(2 * Math.PI * rand());
  let price = 100, left = 0, drift = 0;
  return Array.from({ length: DAYS }, () => {
    if (!left--) { left = 10 + Math.floor(rand() * 20); drift = [.0032, .0008, .0008, -.0026][Math.floor(rand() * 4)]; }
    const open = price, close = price = open * (1 + drift + normal() * .014), reach = () => 1 + Math.abs(normal()) * .005;
    return { open, close, high: Math.max(open, close) * reach(), low: Math.min(open, close) / reach() };
  });
}
export type Purse = { shares: number; cash: number };
/** Sells everything, or buys back with everything. Either way the trade costs its share. */
export const trade = ({ shares, cash }: Purse, price: number): Purse => (shares ? { shares: 0, cash: shares * price * (1 - COST) } : { shares: cash * (1 - COST) / price, cash: 0 });
export const worth = ({ shares, cash }: Purse, price: number) => cash + shares * price;
/** What holding would have ended with, had it missed the best few days. */
export const without = (days: Day[], best: number) => days.map((d) => d.close / d.open).sort((a, b) => b - a).slice(best).reduce((v, k) => v * k, START);
