# Playground gamification - plan (HOW)

Date: 2026-11-30. Follows docs/playground-redesign-requirements.md (WHAT). Branch: feat/kia-living-scene off feat/playground-cleanup. Trigger: owner's voice note 30 Nov 10:54 IST - the card-and-button build is not visually appealing; he wants "game interaction... something moving, something running", citing PLC Quest (plc-quest.lovable.app) as the reference. Rejected presentation stays off main; logic base is reused.

## What the reference teaches (inspected live, screenshots in review folder)

PLC Quest's pull is not animation polish on buttons; it is a different medium:

1. You play a named character with speech bubbles reacting to your choices.
2. A persistent world is always on screen (PLC curve with a moving dot; a crowd that visibly grows after a good pick, 3 to 9 people).
3. Interactions vary per stage and involve direct manipulation: a timed pick-two under a draining bar, sliders with live outcome text.
4. Consequences are visible before they are numeric: crowd grows, toast lands, then the continue button unlocks.
5. The whole screen re-themes per stage; XP bar pinned on top.

Diagnosis of the rejected build: same layout every round (text + 3 buttons), consequences arrive only as numbers on bars, no world, no motion, nothing visibly at stake.

## Direction: world first, cards second

Adopt the game patterns, not the neon palette. The games stay inside the site's paper/ink editorial system (Fraunces, cream/dark, CSS variables, existing buttons); the world and motion use those same tokens so the page still reads as one site. Reduced-motion is already handled globally (transitions collapse), so all motion below is CSS transitions/keyframes on SVG/DOM - no new dependency.

## Keep It Alive - playable proof (this branch)

### The monthly loop

1. **The street (always visible).** An SVG diorama: your office (one lit window per teammate), a crowd of customers (one figure per 50 customers, capped at 24), a cash tank, a sun that arcs across the sky through the 12 months, signal waves into the office that redden when support is overloaded, and a price sign that updates when the price changes. This is the world every consequence lands in.
2. **Set the month (direct manipulation).** Three sliders - Growth / Care / Craft - allocate the team's month, summing to 100. Dragging any slider rebalances the others proportionally and updates a live forecast: projected signups, churn %, support load, and net cash for the month. Native range inputs: touch and keyboard (arrow keys) work by default.
3. **The event card** (existing scenario deck, unchanged) arrives as a card sliding in; choices remain the monthly decision.
4. **Consequences animate through the world** before the receipt: new customers walk in from the left, churned customers leave to the right, the tank rises/falls to its new level, the sky shifts, overload waves flash. Then the ledger prints as a receipt strip.
5. Year-end is a newspaper front page (headline = ending, columns = the year month by month).

### Engine changes (content/business.ts) - additive, back-compatible

New exported types/functions; nothing existing changes signature behavior:

- `type Allocation = { growth: number; care: number; craft: number }` - sums to 100.
- `normalizeAllocation(a)` - pure; clamps negatives, keeps the sum at 100, used by the slider UI and tested directly.
- `tickMonth(s, allocation?)` - optional second parameter. Without it the function is byte-for-byte the old behavior (all existing sim runs and invariants unchanged). With it:
  - signups come from focus instead of the flat base: `round(growth * 0.6)` replaces BASE_SIGNUPS (0 to 60; 50 growth = the old base of 30). A month with no growth focus has no acquisition - the core trade-off.
  - care raises effective support capacity for the month: `capacity * (1 + care * 0.005)` (full care = +50%), reducing overload churn and overflow contractor cost through the existing formulas.
  - craft reduces churn: `-0.02 * craft` points (full craft = -2), inside the existing 0.5% floor.
  - Allocation effects get their own named ledger lines.
- `forecastMonth(s, allocation)` - pure projection using the same constants, returns { signups, churnPct, churned, overloaded, overflowCost, cashDelta, supportLoadAfter } for the live forecast. Never mutates.

Constants chosen to stay inside the tuning the sim already verified: a 50/25/25 split is approximately the old passive month (30 signups, -0.5 churn, +12.5% capacity); extremes are strictly better in one axis and strictly worse in others, so no dominant slider setting exists.

### Tests (scripts/sim-keepalive.mjs, extended)

- All existing policy runs and invariants re-run unchanged (no-allocation path).
- New interaction tests:
  - forecastMonth(s, a) equals the realized tickMonth(clone(s), a) projections for a grid of states and allocations.
  - Bounds: growth 0 -> 0 allocation signups; growth 100 -> 60; churn floor respected at craft 100; overflow cost monotonically non-increasing in care.
  - normalizeAllocation: sum is always 100, no negative axis, a single-axis drag preserves the other two's ratio.
  - One scripted policy plays WITH an allocation rule (care when overloaded, growth when cash covers 2+ months of costs, craft when churn > 5%) across seeds; results reported as observations, not a tuned ordering.

### Files

- content/business.ts - engine additions above.
- components/games/keep-alive/Scene.tsx - the SVG world (new).
- components/games/keep-alive/FocusSliders.tsx - sliders + live forecast (new).
- components/games/KeepItAlive.tsx - rewired monthly loop, receipt ledger, newspaper ending.
- scripts/sim-keepalive.mjs - extended tests.

### QA

`npm run verify` (typecheck, lint, build, check:meta, sim). Local dev server + Playwright (system Chrome): scripted playthrough recording a short video, plus desktop (1280px, light/dark) and mobile (390px) screenshots at decisive moments - before/after a choice with customers visibly entering/leaving and the tank moving. Pixels and video are the proof, not the SHA.

## Product Detective and Ship It (next branches, after proof lands)

- Product Detective: evidence board the player manipulates - pinned cards flip to sources, verdict delivered by slamming an ink stamp, opposing positions argued by characters. Player investigates (choose what to dig into), not only flips decorative cards.
- Ship It: conveyor - requests roll in on a belt toward a launch gate, ship/defer/cut are lanes, the countdown is the belt moving, combo is a steam gauge.

## Out of scope

No merges, no pushes to main, production untouched. New dependency decision deferred: CSS motion only for the proof; framer-motion only if springs feel stiff (revisit after proof review).
