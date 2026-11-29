# Playground redesign — requirements (WHAT)

Date: 2026-11-30. Method: Compound Engineering loop (brainstorm → plan → work → review → compound), applied manually from the published skill instructions in EveryInc/compound-engineering-plugin (MIT). This file is the ce-brainstorm output.

## Goal

Every game in the playground earns its place by signalling one of the owner's target role signals — product roles, founder's office / Chief of Staff, or builder capability — and a first-time visitor understands each game in under 10 seconds. Owner's rule (21 Oct 2026): fix it first, and if it still does not make sense, remove it; nothing sits on the site just to take space. Owner confirmed 30 Nov 01:10 IST: existing games that do not make sense may be removed.

## Scope

1. **Product Detective** (new). A rotating real-product teardown game.
2. **Keep It Alive** (new). A run-a-business decision game with visible trade-offs and explained failure.
3. **PLC Quest** (link). Owner's existing game at https://plc-quest.lovable.app presented as a matching playground entry.
4. **Existing-game audit** (done 30 Nov, production): keep/remove verdicts below.

## Existing-game audit (evidence from source + live play on production)

| Game | Live evidence | Role signal | Clarity | Verdict |
|---|---|---|---|---|
| Bug Squash | Played live: 30 s tap-the-bugs, gold bugs, combo. Works, instantly clear. | None — pure reflex; no product, business or builder judgment. | <10 s | **Remove.** Fails the role-signal test; no fix gives it one. |
| Ship It | Played live: real prioritisation cards ("Add a second onboarding flow for enterprise…"), ship/defer/cut with a one-line reason on every call, practice rounds. | Strong product signal — feature prioritisation with defensible reasons (26 cards in content/games.ts). | Clear, but the countdown ramps to 1.9 s, turning judgment into speed-reading. | **Keep.** Slow the timer ramp so reasoning, not reading speed, decides. |
| Pipeline Panic | Played live: deploy cards with TESTS PASS / UNTESTED / PRODUCTION / WORK HOURS badges, approve/test/hold, uptime meter, consistent teachable rules. | Weak-to-moderate — release governance is engineering-ops framed; the ops-judgment signal is better covered by Keep It Alive. | Clear, rules taught in 3 rounds. | **Remove** (close call). Rationale: with Ship It kept and two new games added, four tabs dilute; its judgment type overlaps Keep It Alive. Git history preserves it; restoration is one revert. |

## Constraints

- Keep the Product Teardown theme and existing CSS variables; reuse components/games/GameShell.tsx; tab entry via components/games/Playground.tsx.
- No paid AI APIs, no visitor accounts, no backend. All game content is static TypeScript data.
- Mobile-first, 44 px touch targets, existing accessibility pattern (aria-live score/end announcements) preserved.
- `npm run verify` (typecheck, lint, build, check:meta) must pass before any merge.
- Preserve unrelated live features: walk tour, portrait, theme switch, FirstStep shield, nav, /lab.
- Release rules (owner's standing preferences): batch deploys; sync remote before push; new games are behaviour changes, so each phase gets a Vercel preview link shown with before/after evidence, then his Go; his timed-silence provisions (2-hour auto-push after preview if tests pass and no one else holds the repo; 24-hour auto-approval for functionality improvements after showing change + impact) apply as he stated them. Commits authored as Kaustubh Anil Jain. README updated. Branches deleted after merge.

## Success criteria

- Every remaining or new game maps to a named role signal (recorded per game above / in the plan).
- A first-time visitor can start playing any game within 10 seconds of opening the tab (measured in QA).
- Product Detective never marks a strategic judgment as objectively correct; only verifiable facts are scored.
- Keep It Alive failures always trace to named decisions; a defined thoughtful strategy reliably survives and a defined reckless strategy reliably fails.
