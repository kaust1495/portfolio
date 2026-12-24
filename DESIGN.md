# DESIGN.md — Kaustubh Jain's portfolio

**Read this before you touch a component.** It is the visual contract for
`kaustubhjain.vercel.app`. Two different builders working from this file should
produce the same-looking page. Where the file is silent, the answer is "match
the nearest thing that already follows it", not "invent something".

The site is a Next.js app. Every token below is a CSS custom property in
`app/globals.css` (or `components/ds/tokens.css`). Components reference tokens,
never raw hex. If you need a colour that is not here, you are building the
wrong thing.

---

## 1. Visual Theme & Atmosphere

**The Build Book.** A portfolio that reads like a working engineering notebook
kept by someone who also has to sell the work: a dark technical drawing sheet,
four saturated colour chapters pasted onto it, and one warm paper page where the
argument gets made in prose. It is a site about shipping, so it looks like a
place where shipping happens — measured, annotated, a little loud where it
counts.

The mood is **mature first, playful second**. Maturity comes from the grid, the
hairline rules, the restrained radii and the mono labels: nothing wobbles.
Play comes from four things only — colour blocks that are allowed to be loud,
one interactive control in every section, a cursor spotlight on the cover, and
the italic serif that interrupts a headline like a person adding a note in the
margin.

What makes it recognisable:

- **A fine technical grid** on the canvas (24px minor, 120px major, 4% ink).
  Every section sits on it. Nothing floats off-grid.
- **Four chapter colours used as wayfinding, not decoration.** Cobalt, coral,
  chartreuse, violet. Each project owns one, and the colour follows the project
  from the cover's rail to the work block to the case page. A section never
  carries two accents.
- **One paper band** in the middle of the dark page. The page has a light/dark
  rhythm: cover dark, work dark, proof paper, contact dark. It is the only
  inverted surface on the site.
- **A route rail**: five ticks (00–04) that mark where the visitor is in the
  story. It appears as a vertical rail on the cover and as a horizontal
  scrubber in the journey section. It is the story spine, not a nav menu.
- **Colour as elevation.** Tiles do not get drop shadows to lift them; they get
  a saturated fill or a 1px hazard rule. The page stays flat.
- **Mono uppercase labels** for every piece of metadata: timestamps, chapter
  numbers, tags, counts. Lowercase mono does not exist here.

Anti-atmosphere (what it must never feel like): a magazine article you scroll,
a template hero with a stat row, a grey SaaS dashboard, a link list with no
explanation, a mock-up of work that does not exist.

---

## 2. Color Palette & Roles

Two themes, same structure. Night is the default. Day is the sun/moon switch in
the top bar and follows the OS on first visit, then the visitor's choice
(`localStorage` key `theme`).

### Night (default, `:root`)

| Token | Hex | Role |
|---|---|---|
| `--bg` | `#0F1115` | Page canvas. Never pure black. |
| `--bg-2` | `#161A21` | Raised panel, cards on canvas. |
| `--bg-3` | `#1D222B` | Hover/selected panel, input wells. |
| `--ink` | `#F5F1E8` | Primary text, headlines. |
| `--ink-2` | `#C6C0B2` | Body copy on dark. |
| `--muted` | `#948E80` | Secondary copy, captions. |
| `--faint` | `#6E695E` | Metadata, disabled. |
| `--rule` | `rgba(245,241,232,0.16)` | Hairline borders, grid major. |
| `--rule-soft` | `rgba(245,241,232,0.08)` | Dividers, grid minor. |
| `--paper` | `#F2EDE3` | The one light band. |
| `--paper-ink` | `#14161A` | Text on the paper band. |

### Chapter colours (the only accents)

| Token | Night hex | Day hex | Owner |
|---|---|---|---|
| `--ch-1` | `#3D5BFF` | `#2F45D6` | FirstStep Legal AI (0→1 product) |
| `--ch-2` | `#FF5C3A` | `#D8401F` | Helix (governed agents) |
| `--ch-3` | `#C9F227` | `#7E9400` | Platform consolidation (infra) |
| `--ch-4` | `#8B5CFF` | `#6B3BE0` | Subpoena migration (process) |

Rules for use:

- A chapter colour appears as **fill** (a block, a pill, a rule) or as **ink on
  that fill**, never as a tint wash behind body text, and never as a gradient.
- Text on a chapter fill uses that chapter's paired on-colour token, never
  white by default: `--on-ch-1` white, `--on-ch-2/3/4` near-black on night;
  `--on-ch-1/2/4` white and `--on-ch-3` near-black on day. Cobalt and violet
  are dark enough for white; coral and chartreuse are bright enough that white
  fails contrast.
- A section gets **one** chapter colour. Two accents in one viewport is a bug.
- Colour carries meaning: if the visitor learns "cobalt = FirstStep" on the
  cover, cobalt never appears on anything else on the homepage.
- Transitions between chapter colours are 700ms. Nothing flashes.

### Semantic

| Token | Hex | Use |
|---|---|---|
| `--live` | `#38E8C0` | "Live", running status. |
| `--warn` | `#E0A83F` | "In progress", "paused". |
| `--danger` | `#FF5C3A` | Errors. Shares coral; acceptable because errors never sit next to chapter 2. |

### Day (`:root[data-theme="light"]`)

| Token | Hex | Role |
|---|---|---|
| `--bg` | `#F4EFE6` | Canvas |
| `--bg-2` | `#EBE4D6` | Panel |
| `--bg-3` | `#E1D9C7` | Hover |
| `--ink` | `#14161A` | Text |
| `--ink-2` | `#33373E` | Body |
| `--muted` | `#5C6068` | Secondary |
| `--faint` | `#7C8088` | Metadata |
| `--rule` | `rgba(20,22,26,0.20)` | Hairline |
| `--rule-soft` | `rgba(20,22,26,0.10)` | Divider |
| `--paper` | `#14161A` | The band inverts: dark band on day |

Contrast floor: body text ≥ 4.5:1 against its own surface; labels ≥ 3:1;
chapter fills only ever carry `--bg`/`--paper-ink` text at ≥ 4.5:1.

---

## 3. Typography Rules

Four faces, each with one job. Do not add a fifth.

| Family | Token | Job |
|---|---|---|
| **Bricolage Grotesque** | `--font-display` | Headlines, the name, section titles, big numbers. Variable, weights 400–800. |
| **Instrument Sans** | `--font-body` | Body copy, UI text, buttons, captions. |
| **Instrument Serif** (italic only) | `--font-serif` | One emphasis word or phrase inside a headline; pull quotes on the paper band. Never body, never UI. |
| **IBM Plex Mono** | `--font-mono` | Labels, chapter numbers, timestamps, tags, counts. Always uppercase, always tracked. |

### Hierarchy

| Role | Family | Size | Weight | Line height | Tracking |
|---|---|---|---|---|---|
| Cover name | Display | `clamp(3.4rem, 11vw, 8.5rem)` | 700 | 0.86 | -0.035em |
| Section display | Display | `clamp(2.2rem, 5vw, 3.8rem)` | 700 | 0.94 | -0.03em |
| Sub-head | Display | `clamp(1.4rem, 2.4vw, 1.9rem)` | 600 | 1.05 | -0.02em |
| Block title | Display | `1.25rem` | 600 | 1.15 | -0.01em |
| Body | Body | `1.0625rem` (17px) / 16px mobile | 400 | 1.62 | 0 |
| Body small | Body | `0.9375rem` | 400 | 1.55 | 0 |
| Label | Mono | `0.6875rem` (11px) | 500 | 1.2 | 0.18em, uppercase |
| Tag | Mono | `0.6875rem` | 500 | 1.2 | 0.12em, uppercase |
| Count / figure | Display | `clamp(2rem, 4vw, 3rem)` | 700 | 1 | -0.02em |
| Micro | Mono | `0.75rem` | 400 | 1.4 | 0.06em |

### Principles

- **One italic per headline, maximum.** `Engineer turned <em>product</em> builder`
  is the shape: the serif italic marks the word that carries the opinion. Two
  italics in a headline is decoration.
- **Tight display, comfortable body.** Display sits at 0.86–0.94 line height
  with negative tracking; body never goes below 1.55. The jump is the rhythm.
- **Mono is a uniform, not a font choice.** If a piece of text is metadata —
  time, count, chapter, tag, status — it is mono uppercase. If it is a sentence,
  it is body. Never mix.
- **No type below 11px.** No letter-spaced lowercase.
- **Headlines are short.** If a headline needs a comma splice to work, it is a
  body paragraph wearing a headline's clothes. Max 9 words.
- **Numbers are set in the display face**, not mono, when they are the point
  (receipts, counts). Mono numbers are for metadata only.

---

## 4. Component Stylings

### Buttons

Two kinds only.

- **Solid** — chapter-colour fill, `--bg` text, `10px` radius, `12px 20px`
  padding, body 15px/600. Hover: fill darkens 8%, arrow translates 3px. Active:
  scale 0.985. Focus: 2px `--ink` outline, 3px offset.
- **Ghost** — transparent, 1px `--rule` border, `--ink` text, same geometry.
  Hover: border `--ink`, background `--bg-2`.

Never: pill-shaped primary CTAs in the body (pills are for the nav and tags
only), gradient buttons, icon-only buttons without an accessible label.

### Tags

Mono uppercase 11px, `2px` radius, 1px `--rule` border, `6px 8px`, `--muted`.
A tag states a fact (`LIVE`, `2025`, `0→1`), never a mood.

### Chapter block (the work tile)

The signature component. A rectangle with:

- Fill: the chapter colour, edge to edge. No border.
- Top-left: chapter number in mono, `--bg` at 70% opacity (`01`).
- Title in display 600, `--bg` text, 1.25–1.9rem.
- One line of what it proves, body 15px, `--bg` at 80%.
- Bottom row: 2–3 tags in `--bg` at 70%, mono.
- Hover (desktop): the block's content lifts 4px, an arrow appears bottom-right,
  and the fill stays put. Tap: opens the case page.
- On the grid: blocks are allowed to be unequal — 7/5, 5/7, 12. Never 4 equal
  squares.

### Rail / route

- Vertical (cover): 1px `--rule` line, five ticks. Active tick: 18px wide,
  chapter colour, with the stage name in mono beside it. Inactive: 6px, `--faint`.
- Horizontal (journey): a full-width 1px rule with five stops; the traversed
  portion is 2px in the active chapter colour. Clicking or arrow keys move the
  stop. Each stop swaps one card (title, two lines, one proof figure).
- The rail never scroll-jacks. It responds to clicks, keys, and (on desktop)
  scroll position, in that order of authority.

### Now card

A `--bg-2` panel with a 1px `--rule` border, 10px radius, `20px` padding:
three rows of `label → value`, each row separated by a `--rule-soft` hairline.
The first row is always status (`LIVE`, `BUILDING`, `OPEN TO`) with the
`--live`/`--warn` dot at 6px.

### Receipt marquee

A single line of mono receipts separated by a 4px chapter-coloured dot, scrolling
38s linear, pausing on hover, `aria-hidden` on the duplicate. Max 8 receipts.
Every receipt is a number plus its unit and nothing else ("2.5 hrs/day back").

### Paper band

Full-bleed `--paper` section, `--paper-ink` text, no radius. Inside: a display
sentence at 2.2–3.2rem with one serif italic phrase, then a 3-column row of
figures (display number + mono label). It is the only place body copy may run
longer than two sentences.

### Nav

Fixed top bar, 64px, `--bg` at 92% with 1px `--rule-soft` bottom border, no
shadow except when scrolled (then `0 1px 0 --rule`). Left: monogram `KJ` in a
28px square with a 1px border, then name in body 15px/600. Right: three text
links (Work, Playground, About), the Resume ghost button, the theme switch, and
the command-bar hint. Mobile: monogram + theme + menu; the menu is a full-width
sheet, not a drawer that pushes content.

### Inputs / controls (games, bench)

`--bg-2` well, 1px `--rule`, 8px radius, 44px min height. Sliders: 4px track in
`--rule`, 16px thumb in the active chapter colour with a 2px `--bg` ring.
Every control has a visible label in mono above it; no placeholder-as-label.

---

## 5. Layout Principles

### Spacing

Base 4px. Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.

- Section padding-block: `clamp(72px, 10vh, 128px)`.
- Section gap between blocks inside a section: 24px; between major blocks: 48px.
- Card padding: 20px; paper band padding: 64px desktop / 32px mobile.
- Never use an arbitrary value. If a gap feels wrong, the section is wrong.

### Grid & container

- Container: `max-width: 1280px`, gutters `clamp(20px, 5vw, 64px)`.
- 12 columns desktop, 6 tablet (≥768), 4 mobile. Gutter 20px.
- Cover composition: rail (1 col) · name (7 cols) · now card (4 cols).
- Work grid: 7/5, then 5/7, then full width. Never an even 2×2.
- Text measure: 58ch maximum. Nothing spans the full 1280px except the paper
  band, the marquee and the route rail.

### Whitespace philosophy

The page is **paced, not airy**. Dark canvas plus saturated blocks means the
page needs resets, not padding: 96px of empty grid between a loud block and the
next section is the reset. Inside a section, density is welcome — the grid
holds it together. What is forbidden is a large empty area with nothing on the
grid: every viewport has content touching at least two edges of the grid.

### Floating UI band

Buddy, the ask bubble, the sound pill and the command bar are fixed. They live
in a **reserved band**, and content never enters it:

| Breakpoint | `--float-band` (bottom reserve) | `--float-edge` (side fade) |
|---|---|---|
| ≥ 1024 | 0 — the band is empty on desktop because the cover's last element is the marquee, which fades instead | 96px |
| 768–1023 | 88px | 96px |
| < 768 | 152px (Buddy sits above the ask bubble on phones) | 32px |

Rules:

- The cover carries `padding-bottom: var(--float-band)`, so its last content
  block always clears the floating controls. Any new section that ends the
  viewport gets the same padding.
- **A full-bleed element that passes under a fixed control must fade, not be
  clipped.** The marquee is the only one: it fades to transparent over
  `--float-edge` at both ends. Full-bleed elements that are interactive (the
  route rail, work blocks) are never placed in the band; they are inset by
  `--gut` and stay out of it.
- Floating UI never overlaps text on a phone: if a control would sit over
  content at < 768, the content moves up, not the control down.
- **The cover must fit one screen at 390×844, above the band.** The now-card
  cannot fit there alongside the lede without cutting copy, so below 768 the
  card leaves the cover and becomes its own block (`00 / Now`) directly after
  it; the cover keeps a one-line status so the first screen still says what he
  is doing. The card is not duplicated on desktop, where it stays in the cover's
  right column.

### Fill the screen

The cover is `100svh` and every element in it is anchored to an edge or the
grid — no centred island floating in space. On desktop the first viewport must
contain: name, one-line statement, now card, rail, marquee. Nothing important
sits below the fold on the cover.

### Radius scale

`2px` tags · `6px` small controls · `10px` cards and blocks · `14px` overlays ·
`999px` pills (nav CTA, theme switch, tags in the nav only). No 20–40px blobs.

---

## 6. Depth & Elevation

Flat by default. Hierarchy comes from colour, not shadow.

| Level | Treatment | Use |
|---|---|---|
| 0 | none | Canvas, sections |
| 1 | 1px `--rule-soft` | Dividers, grid major |
| 2 | 1px `--rule` | Cards, panels, nav bottom |
| 3 | saturated chapter fill | The lift — work blocks, active pills |
| 4 | `0 1px 0 var(--rule)` | Scrolled nav only |
| 5 | `0 18px 48px rgba(0,0,0,.35)` | Floating overlays only: command bar, mobile sheet |

The only blur on the site is the cover spotlight (a radial gradient at 10%
opacity). No glassmorphism, no glowing borders, no gradient text.

---

## 7. Motion & Interaction

Motion exists to prove the page is alive and to reward a touch. It never
carries information the visitor must catch.

**Durations:** 120ms micro (press, toggle) · 220ms hover · 420ms entrance ·
700ms chapter-colour change · 38s marquee.

**Easing:** `cubic-bezier(0.2, 0.7, 0.2, 1)` for everything standard;
`cubic-bezier(0.65, 0, 0.35, 1)` for the route scrub.

**Rules**

- One entrance per section: `translateY(14px)` + opacity, 420ms, stagger 60ms,
  **maximum five staggered children**. Everything after the fifth appears with
  the group.
- Hover moves at most 4px and changes at most two properties.
- The cursor spotlight lives only on the cover, is 420px, follows the pointer
  with a 120ms lag, and takes the active chapter colour at 10% opacity.
- Scroll-linked effects are limited to: the cover's parallax on the grid (24px
  maximum), the route rail's progress, and section entrances. No scroll-jacking,
  no pinned sections longer than 100vh, no horizontal scroll hijack.
- Nothing counts up. Numbers appear final.
- No typewriter text, no auto-rotating carousels, no autoplay media with sound.
- `prefers-reduced-motion: reduce` removes entrances, the spotlight, the marquee
  and the route animation; everything stays usable and readable in a static
  state.

**Interaction floor per section:** every section contains at least one thing the
visitor can do — scrub the route, hover a block, turn a dial, play a game, open
the live product. A section with only text is not allowed on the homepage.

---

## 8. Do's and Don'ts

### Do

- Do put everything on the 12-column grid and let the hairline rules show.
- Do give each project one chapter colour and keep it for the whole site.
- Do keep every section's body copy to two lines; move the rest to the case page.
- Do use the serif italic for exactly one phrase per headline.
- Do make the cover fill `100svh` with content anchored to the grid edges.
- Do set metadata in mono uppercase with 0.18em tracking.
- Do give every section one interactive control.
- Do keep the paper band as the only inverted surface.
- Do check both themes before you call a component done.
- Do keep body copy at 17px/1.62 on desktop, 16px on mobile.
- Do state facts that exist in `content/profile.ts` or the case studies.

### Don't

- Don't add a fifth colour. Four chapters plus paper is the whole palette.
- Don't use a gradient, a glow, or a glass panel.
- Don't give content blocks drop shadows to lift them; use the chapter fill.
- Don't build a hero of headline + subhead + two buttons + a stats row. That is
  the generic opening this design exists to replace.
- Don't write a wall of text. If a block needs more than two sentences, it is a
  link to a case page, not a block.
- Don't make the page read like an article you scroll: no section may be
  text-only, and no section may be taller than one viewport without a control.
- Don't list links without saying what they are and why they are there.
- Don't put anything on the page just to fill space. If it does not earn its
  slot, remove it.
- Don't invent metrics, awards, dates, or demos. If there is no live URL, say
  so; never screenshot a mock and call it a product.
- Don't put more than five skill/tech items in one cluster, and never size them
  like billboards — skills sit together in one place at a modest size.
- Don't use 20–40px corner radii, neumorphism, or skeuomorphic cards.
- Don't add cursor effects beyond the cover spotlight (no trails, no ripples on
  every section).
- Don't mention the tools that built the site anywhere in the UI or the copy.

---

## 9. Responsive Behavior

| Breakpoint | Width | Changes |
|---|---|---|
| `sm` | < 640 | 4 cols, 20px gutters. Cover stacks: name → statement → now card → marquee. The numbered rail is **removed** (the nav carries the same destinations and the cover must fit one screen). Section padding 72px. |
| `md` | 640–767 | 4 cols, 24px gutters. Work blocks full width. |
| `lg` | 768–1023 | 6 cols. Cover becomes 2 rows: rail+name / now card; the rail is a horizontal strip here. Work grid 7/5 becomes 1/1. |
| `xl` | 1024–1279 | 12 cols, full cover composition, spotlight enabled. |
| `2xl` | ≥ 1280 | Container caps at 1280px; the grid extends into the gutters as background only. |

- Touch targets ≥ 44×44px; the route stops are 44px tall even when drawn as
  ticks.
- The spotlight and hover lifts are disabled on coarse pointers
  (`@media (hover: hover)` only).
- Display type scales with `clamp()`; never set a fixed px headline.
- On mobile the route becomes a vertical stack of five stops, one card visible.
- Tables and figure rows collapse to a single column with the number above the
  label.

---

## 10. Content Rules

- **Facts come from `content/profile.ts` and the case studies.** No new claims
  about role, impact, or metrics. If a number is not there, it does not go on
  the page.
- **Voice:** first person, plain, specific. Short sentences. No adjectives doing
  the work a number could do. No "passionate", "innovative", "leverage".
- **Every section explains itself in one line** before it asks for a click.
- **Name:** "Kaustubh Jain" for anything professional. The site never shows an
  account handle.
- **Links** carry a one-line description of what is on the other side.

---

## 11. Agent Prompt Guide

### Quick reference

- Canvas: `#0F1115` night / `#F4EFE6` day · Paper band: `#F2EDE3` night / `#14161A` day
- Ink: `#F5F1E8` night / `#14161A` day · Muted: `#948E80` / `#5C6068`
- Chapters: cobalt `#3D5BFF` · coral `#FF5C3A` · chartreuse `#C9F227` · violet `#8B5CFF`
- Display: Bricolage Grotesque 700, tight (0.86–0.94), tracking −0.03em
- Body: Instrument Sans 17px/1.62
- Italic accent: Instrument Serif italic, one phrase per headline
- Labels: IBM Plex Mono 11px uppercase, 0.18em
- Radius: 2 / 6 / 10 / 14 / pill
- Motion: 420ms entrance, 220ms hover, 120ms press, 700ms colour shift

### Example prompts

1. "Build the cover on a `#0F1115` canvas with a 24px technical grid at 4%
   opacity: a vertical route rail in column 1 with five mono ticks, the name in
   Bricolage Grotesque 700 at `clamp(3.4rem, 11vw, 8.5rem)`, one serif-italic
   word inside it, a 58ch statement below, and a `#161A21` now-card with three
   label/value rows in column 12. No buttons above the fold except the ghost
   resume. Add a 420px radial spotlight that follows the pointer at 10% chapter
   colour."
2. "Build a chapter block for FirstStep: full-bleed `#3D5BFF`, no border, no
   shadow, 10px radius, chapter number `01` in mono at 70% opacity, title in
   Bricolage 600 at 1.5rem in `#0F1115`, one line of proof, three mono tags at
   70%. Hover lifts the inner content 4px and reveals an arrow."
3. "Build the paper band: full-bleed `#F2EDE3`, `#14161A` text, a display
   sentence at 2.6rem with one Instrument Serif italic phrase, then three
   figures in Bricolage 700 with mono labels underneath, separated by 1px
   `rgba(20,22,26,0.20)` rules. No cards, no radius."
4. "Build the route scrubber: a full-width 1px rule with five 44px stops, the
   traversed part 2px in the active chapter colour, mono stage names above each
   stop, and one card below that swaps content in 320ms on click or arrow keys."

### Iteration / audit checklist

1. **Palette audit.** Count the accents in the viewport. More than one chapter
   colour → fix. Any gradient → remove.
2. **Radius audit.** Every rectangle lands on 2/6/10/14/pill. Anything at 20px+
   is drift.
3. **Shadow audit.** Content blocks have no box-shadow. Only nav-on-scroll and
   overlays may.
4. **Type audit.** Headlines ≤ 9 words and ≤ 1 italic. No mono lowercase. No
   body text under 15px.
5. **Copy audit.** Every section ≤ 2 lines of body before its control; every
   link has a description; every number traces to `content/profile.ts`.
6. **Interaction audit.** Every section has one control. Keyboard reachable.
   `prefers-reduced-motion` leaves it usable.
7. **Theme audit.** Toggle day/night: contrast holds, chapter colours still pass
   on their fills, the paper band inverts correctly.
8. **Grid audit.** Screenshot at 390, 768, 1024, 1440. Nothing touches an edge
   without a gutter; nothing floats off-grid; the cover fills the viewport.
