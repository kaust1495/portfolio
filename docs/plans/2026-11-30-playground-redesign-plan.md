# Playground redesign — implementation plan (HOW)

Date: 2026-11-30. ce-plan output for docs/playground-redesign-requirements.md. No production code in this phase.

## Design correction applied (from review)

**Product Detective must not present strategic judgment as fact.** Each product entry splits into:
- **Facts (verifiable, sourced):** what the product does, who uses it, pricing, documented user complaints or usage patterns. Each fact carries a public source URL. Only this part is scored.
- **Judgments (defensible, not objective):** biggest friction, highest-leverage improvement. The visitor picks a position and sees 2-3 reasoned positions — including the owner's — each with its trade-off stated. No option is marked "correct"; the reveal says "here's how different PMs would argue it". Sources support facts, never the hypothesised improvement.

## Phase A — Product Detective (branch feat/product-detective)

1. `content/detective.ts`: 10-15 curated real products. Per product:
   - `facts`: array of { statement, sourceUrl } — scored round: visitor answers fact-based questions (e.g. "what does it actually charge?", "who is the documented core user?") with multiple choice, one verifiably right answer.
   - `debate`: the judgment round — one strategic question with 2-3 positions, each with reasoning and its main trade-off. Visitor picks, then all positions are revealed with the owner's own position marked as "Kaustubh's take".
2. `components/games/ProductDetective.tsx` inside GameShell: deals one product per visit (random, no repeat within a session via localStorage). Score = fact round only; the debate round shows reasoning, not points.
3. Playground tab + one-line blurb that teaches the game in one read.
4. QA: npm run verify; cloud-browser play-through on the Vercel preview, desktop + 390 px mobile, light + dark; screenshots.
5. Ship gate: preview link + evidence to owner; his Go or his timed-silence provisions.

## Phase B — Keep It Alive (branch feat/keep-it-alive)

1. `content/business.ts`: scripted 12-month scenario deck. Each month: a situation (pricing, hiring, complaints, cash squeeze, competitor) with 2-3 choices and deterministic effects on cash, customers, morale.
2. **Explicit economics and invariants** (replacing any "win-rate band" claim):
   - Visible unit economics: price, monthly costs, churn, cash. Every effect is shown as it happens ("+2 churn: support backlog").
   - Invariants asserted by the simulation script: (i) cash never changes without a visible cause; (ii) every failure ending names the decisions that caused it, in the post-mortem; (iii) no single month can kill a healthy run — failure requires compounding; (iv) every choice has at least one scenario where it is the right call (no trap options).
3. `scripts/sim-keepalive.mjs`: plays two named decision policies — "thoughtful" (defined: reinvest only when cash > 3 months burn, hire only when support load > threshold, never discount below unit cost) and "reckless" (defined: always spend, always hire, always discount). Fairness bar: thoughtful survives in every seeded run, reckless fails in every seeded run, and every failure is traceable per invariant (ii). Exhaustive path coverage alone is not the claim; policy outcomes + invariants are.
4. `components/games/KeepItAlive.tsx`: meter UI, month advance, end states (survive / pivot / fail), post-mortem panel. Reuses GameShell.
5. Same verify, preview QA, ship gate as Phase A.

## Phase C — PLC Quest card + removals (branch feat/playground-cleanup)

- External link card for PLC Quest (https://plc-quest.lovable.app) styled as a playground entry, marked as his finished game.
- Remove Bug Squash and Pipeline Panic (files + tab entries + content), per the audit; keep Ship It with a slowed timer ramp (edit constants: START_TIME 4.2→8, MIN_TIME 1.9→4, RAMP 0.14→0.08 — judgment over speed-reading).
- Playground intro copy updated to name the role signal each game demonstrates.

## Review and compound

- Each phase: diff review (correctness, regressions, accessibility) + visual/interaction QA evidence recorded under docs/reviews/.
- After the final phase: docs/compound/2026-11-30-playground-learnings.md — what the audit and build taught, so the next change starts smarter.

## Sequencing

A → B → C (recommendation: A is lightest and most on-theme; B is design-heavy). Each phase is its own branch, PR, preview and ship decision. Sequencing is the builder's recommendation, not an owner mandate.
