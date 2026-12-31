# Changelog

Newest first.

## A campus that explains itself, and a quote that is lived (branch `quote-and-campus`)

- **The campus section** now shows how the paper is explained, not only that it was
  written. A realistic 3D model plays through one day in 15 seconds. A small
  engineer walks from part to part, and a label comes up at each one.
- The section is shorter. With motion off, a still picture and the whole list say
  the same.
- **Under the closing quote**, "How I do it" answers each of its three lines with
  something that was done.

- On a slow connection, in data saver mode or when the connection drops, the still
  picture stays in place of the film.
- **Games:** a tap in the last moment no longer starts a new round over the result, a
  double tap no longer sells and buys back at once, a tap after a pulled ball always
  counts, and the button pulls out the dark ball closest to going out.

## Bootcamp date (branch `bootcamp-date`)

- The Google Gen AI Exchange Bootcamp now has its date, May 2025, on the resume and on the certificate.

## Rows that never stop (branch `rows-always-move`)

- **All four rows move all the time**, about five times faster. The products row had
  been held in place by scroll snapping. They wait only for a finger, an arrow or the
  keyboard, and slow down under a mouse on a link.
- **The site-work picture** shows his own hair, with the helmet resting on the slab.
- **The closing quote** is a sheet of paper in its own typeface, with a new quote.
- **Skills** name particular methods and tools.
- **Fixed:** on phones, Back could land a little below where the reader had left.

## Revolving rows, clearer offer and a new resume (branch `rows-and-resume`)

- **New opening and last screen.** Both lead with one real case from start to
  finish: the problem, its root cause, the fix and the result.
- **Rows revolve without end** and stop while you read or touch them. Each row's
  arrows now sit on the row itself.
- **LeadLoop shows real screens** from its own demo.
- **The motion switch has a label.** Phones and tablets also ask once: keep it
  moving or read it still.
- **A closing quote**, with its source linked in the page.
- **New one-page resume** for product and founder's office roles, with working links.
- **Fixed:** pictures and text cut at the edges on phones and tablets, the copper
  line crossing words, an empty button on Summary, and swipes on a touch screen
  that could leave the site.

## New look (branch `one-ball`)

- **One copper ball** rolls down the page and sets each achievement going, then
  becomes the "Email me" button. The words stand still, and
  everything plays again on each visit. Pause turns the site into a plain, still page.
- **Sideways rows** for the bank work, products, awards and certificates, so the
  page is shorter. Arrows, names, swiping and the keyboard all move them.
- **Certificates** hang as boards that move in the air. **Skills** pair a business
  skill with a tool on two gears.
- **New Projects page**: five products with their real screens on a computer and
  a phone, plus the smaller builds and case work.
- **New Games page**: a live release day, where you find the slow step and send
  help, and a made-up stock market.
- **A page for wrong addresses**, with a way back.
- **Short version is now called Summary.** Same address, `/short`.
- **More of the bank work** on the main page, and the years drawn as a chart.
- **Three colours**: cream, navy and copper. **One font**, Hanken Grotesk, in five
  sizes.
- **"Email me"** is always in view and opens a letter that is already started.
- `/work` and `/lab` now lead to Projects, `/playground` to Games.

## New site, made from scratch (branch `long-way-round`)

- **One main page** that scrolls normally, with its own drawing, photo or real
  product screen for each achievement, then awards, skills, certificates and
  education. It replaces every old page, game and widget.
- **Words and photos never move.** Only the thing beside the words does, once.
- **Short version** at `/short`: everything on one still page.
- **Still version**: reduced motion and scripts off get the same page, finished.
- **Three colours**: stone, navy, and cobalt blue on the one phrase or button that
  carries each screen. The page stays light in browsers that force dark colours.
- **One font**, Roboto Flex, cut from 191 KB to 62 KB.
- **Old addresses** are redirected. `cmdk` is gone.

## Public facts corrected — 29 Dec 2026 (branch `fix/public-facts`)

- **Claims now match the record**: MUIF role is Core Member, the .NET 8 move is
  a proof of concept, and the time at Bank of America is 3 years 4 months,
  ending May 2026.
- **LinkedIn link** points to the current profile address.
- **Resume** replaced with a corrected version.

## Audit fixes — 2 Nov 2026 (branch `fix/audit-findings`)

- **No third-party text on the homepage.** The live Hacker News headline is
  gone; the Now strip mentions FirmQuote instead.
- **Decision deck** resumes at the first unanswered card, so new or reordered
  cards are never skipped.
- **Unscoped claims removed**: the MUIF ranking until the exact wording
  is confirmed, and the JSON-LD `worksFor` that named Bank of America as a
  current employer.
- **`check:meta`** now reads routes from the build manifest, so new pages are
  checked automatically.
- **Leaner**: unused `Magnetic` component and the `motion` dependency deleted.

## Phase 0 — blocking defects (unreleased, branch `phase-0-defects`)

Fixed, each re-verified live before the fix and measured after:

- **SEO (0.1, 0.2)** — `/work`, `/about`, `/lab`, `/playground` and `/decisions`
  all declared the homepage as their canonical and `og:url`; the four case
  studies shipped no share image at all. Every route now sets its own through
  `lib/seo.ts`, and case studies get a generated card showing record number,
  title and thesis. `npm run check:meta` fails the build if two routes ever
  share a canonical again.
- **Mobile navigation (0.3)** — below 640px the only controls were "Work" and a
  button labelled ⌘K, on devices with no ⌘ key; the résumé was unreachable.
  Now: a 44×44 menu button opening a full-height sheet with 56px rows, résumé
  as a visible pill at every width, ⌘K desktop-only.
- **Tap targets (0.4)** — measured 0 failures at 390px across `/`, `/work`,
  `/lab`, `/playground`, `/decisions`, `/about` and a case study, against 6
  known-undersized controls before.
- **Screen readers (0.5)** — score and end-of-run summaries announce politely;
  the per-second timer is explicitly silenced.
- **Skip link (0.6)** — first focusable element on every page.
- **Font weight (0.7)** — 380 KB across 6 files → **84 KB across 2**. Dropped
  Caveat and IBM Plex Mono (monospace now uses the system stack) and removed
  Fraunces' optical-size axis and italic file.
- **Tablet (0.8)** — 641–1023px got the phone layout; there is now a 768px tier
  restoring full navigation and two-column grids.
- **Tokens (0.9)** — renamed to the Phase 2 vocabulary, deleted the aliases that
  duplicated another token's hex, and fixed two tokens that were never defined:
  `--surface-hi` (used by both games) and `--line-soft` (used on About).

Still open: **0.10** needs a domain purchase and a `hello@` address, and
**Phase 1** content (`docs/CONTENT-NEEDED.md`) blocks Phase 2.
