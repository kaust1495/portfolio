/**
 * Lab — the small things built for this site.
 *
 * Every one of these is real, running on the page you're on, and written
 * from scratch. They're here because "I can build the thing" is easier to
 * demonstrate than to claim.
 */

export type LabItem = {
  id: string;
  name: string;
  blurb: string;
  how: string;
  stack: string[];
  tint: string;
  glyph: string;
  /** Where to go to try it, if it isn't already on-screen. */
  href?: string;
  cta?: string;
  /** True when the thing is live on every page and needs no link. */
  ambient?: boolean;
};

export const labIntro =
  "Everything on this site that moves, plays or answers back, I built. No page builder, no template, no plugin. Here's what each one actually does.";

export const labItems: LabItem[] = [
  {
    id: "hum",
    name: "Hum",
    blurb:
      "A soundtrack the page composes while you listen. It has no audio files — every note is generated in your browser, and it never plays the same sequence twice.",
    how:
      "Web Audio API. Notes are drawn at random from a D-minor pentatonic set, so any two of them sit together. Each is two detuned oscillators through a long attack-and-release envelope, panned randomly, run into a lowpass filter whose cutoff drifts under a 0.05 Hz LFO. The bars on the button read the real output through an analyser node.",
    stack: ["Web Audio API", "no files", "~180 lines"],
    tint: "tint-coral",
    glyph: "◍",
    cta: "Press Sound, bottom-left",
    ambient: true,
  },
  {
    id: "buddy",
    name: "The little guy",
    blurb:
      "A character that follows your cursor around the whole site, blinks, turns to face where it's going, and tells you what a thing is when you hover it.",
    how:
      "A requestAnimationFrame loop easing toward the pointer with a lazy spring. Position lives on a ref and writes straight to a transform — never React state — so it holds 60fps without re-rendering the page. Any element anywhere can give it a line to say by adding one data attribute. Click it to park it. Off on touch devices and for anyone who asks for reduced motion.",
    stack: ["rAF", "SVG", "no library"],
    tint: "tint-sky",
    glyph: "◕",
    cta: "It's already following you",
    ambient: true,
  },
  {
    id: "askme",
    name: "Ask me anything",
    blurb:
      "A chat box that answers questions about me — what I've built, what I'm looking for, what I'm bad at. Honest about being a lookup rather than a language model.",
    how:
      "A hand-written knowledge base scored against your question by keyword overlap, with longer matches weighted higher and a confidence floor below which it admits it doesn't know. No API key, no backend, no per-visit cost. After three questions it offers a box to tell me what should be here instead.",
    stack: ["Keyword scoring", "zero backend"],
    tint: "tint-butter",
    glyph: "◔",
    cta: "Bottom-right corner",
    ambient: true,
  },
  {
    id: "product-detective",
    name: "Product Detective",
    blurb:
      "One real product per case. Check two sourced facts about who uses it and why, then take a position on what it should do next.",
    how:
      "Ten products, every fact re-verified against a public source with the link shown after each answer. The strategy round has no correct answer - three positions, each with its trade-off spelled out. Case-board layout, no timers.",
    stack: ["React", "sourced facts", "no right answer"],
    tint: "tint-sage",
    glyph: "◆",
    href: "/playground",
    cta: "Play",
  },
  {
    id: "ship-it",
    name: "Ship It",
    blurb:
      "A feature request every few seconds. Ship, defer or cut — and find out whether you'd have made the same call I did.",
    how:
      "Twenty-six real requests drawn from work I've actually done, each with a defensible answer and the reasoning behind it. Timed, three lives, combo scoring. It's a prioritisation exercise wearing a game as a disguise.",
    stack: ["Keyboard-first", "26 real calls"],
    tint: "tint-peach",
    glyph: "▲",
    href: "/playground",
    cta: "Play",
  },
  {
    id: "keep-it-alive",
    name: "Keep It Alive",
    blurb:
      "Twelve months of running a small SaaS: pricing moves, hiring calls, cash squeezes. Every dollar that moves shows up in a ledger.",
    how:
      "A deterministic economics model with live unit economics on the board - marginal cost, fixed costs, break-even - and a fairness simulation that plays the game sixty seeded ways to prove a thoughtful strategy survives and a reckless one cannot.",
    stack: ["React", "seeded sim", "unit economics"],
    tint: "tint-sky",
    glyph: "▣",
    href: "/playground",
    cta: "Play",
  },
  {
    id: "pulse",
    name: "Tech pulse",
    blurb: "The top story on Hacker News right now, live on my homepage. Not a screenshot, not cached copy.",
    how:
      "Hacker News' public Firebase endpoint, fetched client-side. No key, no server, no rate limit to manage. It degrades to nothing visible if the request fails, because a broken widget is worse than no widget.",
    stack: ["HN Firebase API", "client fetch"],
    tint: "tint-sky",
    glyph: "◈",
    href: "/",
    cta: "On the homepage",
  },
];
