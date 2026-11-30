# Phase A code review - Product Detective (ce-code-review style)

Date: 2026-11-30. Reviewer: agent self-review of the Phase A diff (content/detective.ts, components/games/ProductDetective.tsx, components/games/Playground.tsx). Findings first, then what was checked and found clean.

## Findings from review round 1 (fixed in the same pass)

1. **GameShell forced a fixed-height nested scroll on a reading-heavy game.** GameShell's stage is `aspect-ratio 3/4`, `max-height 72vh`, `overflow-hidden`, `max-w 560px`; the debate reveal became a nested scroll region and the end screen wasted the space. Fixed: ProductDetective no longer uses GameShell; it renders its own board shell with natural page flow (no nested scroll), max width 880px, and keeps GameShell's accessibility semantics (aria-live score/verdict announcements) inline.
2. **Options were generic numbered buttons.** Fixed: options are full cards with A-D letter badges, hover/selected/verified/miss states; positions are cards in a grid that expand to reasoning + trade-off after the pick.
3. **No persistent product context.** Fixed: an identity strip (brand-colour monogram tile, name, category tag) stays visible across all stages.
4. **No visible progress.** Fixed: four-step stage stepper (Case file -> Fact checks -> Your call -> Verdict) pinned at the top of the board during play.
5. **End screen was a dead end.** Fixed: verdict panel with score, outcome-aware message, evidence recap (each correct answer with its source link) and the player's chosen position with its trade-off.

## Checked and found clean

- **Attribution rule:** no text in content or component attributes any strategy to the site owner (grep for the owner's name: zero hits). Debate positions are labelled only by title; the picked one says "your call".
- **Scoring:** only the fact round scores (50 per verified fact); the debate round cannot award points. Wrong picks show the correction and source, not a penalty.
- **Dealing:** random product per case, no immediate repeat within a browser (last id in localStorage), tolerant of storage being unavailable.
- **Best score:** persisted in localStorage (`pd-best`), updated only at case close.
- **Keyboard/screen reader:** all interactions are real buttons; reveals happen in the DOM after the trigger; disabled state prevents double-answering; aria-live covers verified/miss and final verdict.
- **Layout:** no fixed height or internal overflow on the board; cards wrap to one column under the sm breakpoint; buttons keep min-height 44px+ touch targets.
- **Content model:** fact options keep exactly one correct answer per fact; `why` text paraphrases the cited source and nothing more.
- `npm run verify` passes (lint, types, metadata checks).

## Known limitations (accepted, not blockers)

- Monogram tiles use a brand-coloured initial, not real logos - no trademark assets shipped, but products are less instantly recognisable than with logos.
- localStorage "no repeat" is per-browser, not per-session across devices; acceptable for a portfolio toy.
- Fact sources load external sites in a new tab; no archived copy is bundled, so a source page changing after 2026-11-30 can silently date a fact. The fact-review doc flags the most volatile items (Figma Starter limits, Nykaa counts).
