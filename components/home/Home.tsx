import Link from "next/link";
import { hero, person, quotes } from "@/content/profile";
import { FadeIn } from "@/components/FadeIn";
import { NowStrip } from "./NowStrip";
import { RecentBuilds } from "./RecentBuilds";
import { Bench } from "./Bench";
import { Workplane } from "./Workplane";
import { Quest } from "./Quest";
import { OrbitFit } from "@/components/games/OrbitFit";
import "./bench.css";
import "./palette.css";
import { LiveWindow } from "./LiveWindow";
import { WalkTour } from "./WalkTour";

/** Receipts, not adjectives. Every line traces to content/profile.ts. */
const receipts = [
  "2.5 hrs/day back for a team of 11",
  "50+ servers consolidated",
  "~40% less deploy lag",
  "LOSO May 2025 · on schedule",
  "High Five Award · DCRS",
  "Live · firststeplegalai.lovable.app",
];

/**
 * v6: the map + the work. Discovery is one system map of the four projects
 * (lifecycle stage x who it serves, threads from the published principles);
 * the showcase is the working product, live in the page. Receipts up front.
 * No decision cards anywhere in this experience.
 */
export function Home() {
  return (
    <div className="pb-32 md:pb-24">
      {/* ── The ten-second pitch ─────────────────────────────── */}
      <section className="titlecard wrap workplane-bg-soft">
        <div className="titlecard-meta rise">
          <span>KJ · use the work</span>
          <span>Selected work · 2024–2026</span>
        </div>

        <div className="mt-12 grid items-center gap-8 md:mt-16 md:grid-cols-[minmax(0,1fr)_300px] md:gap-12">
        <div className="rise order-first w-36 md:order-last md:w-full" style={{ animationDelay: "20ms" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/kaustubh-portrait.webp"
            alt="Kaustubh Jain"
            width={300}
            height={375}
            fetchPriority="high"
            className="portrait-frame w-full"
            style={{ aspectRatio: "4 / 5", objectFit: "cover", objectPosition: "50% 20%" }}
          />
        </div>
        <div>
          <h1 className="display rise" style={{ animationDelay: "40ms" }}>
            {hero.name}
          </h1>

          <p
            className="rise mt-4 font-display text-[clamp(1.5rem,3.2vw,2.3rem)] italic leading-tight"
            style={{ color: "var(--amber-ink)", animationDelay: "70ms" }}
          >
            {hero.statement}
          </p>

          <p
            className="rise mt-6 max-w-[54ch] leading-relaxed"
            style={{ color: "var(--muted)", animationDelay: "110ms" }}
          >
            {hero.sub}
          </p>

          <div className="rise mt-9 flex flex-wrap items-center gap-2.5" style={{ animationDelay: "150ms" }}>
            <a href="#live" className="btn btn--primary">
              Use it live <span className="arr" aria-hidden="true">↓</span>
            </a>
            <a href={person.resumeHref} target="_blank" rel="noopener noreferrer" className="btn">
              Resume <span className="arr" aria-hidden="true">↗</span>
            </a>
            <a href="#bench" className="btn">
              Try the bench <span className="arr" aria-hidden="true">↓</span>
            </a>
          </div>

          <p className="rise mt-6 text-xs" style={{ color: "var(--faint)", animationDelay: "170ms" }}>
            {hero.location}
          </p>
        </div>
        </div>
      </section>

      {/* ── Receipts: the evidence, up front ─────────────────── */}
      <div className="wrap mt-12" aria-label="Outcomes">
        <FadeIn>
          <div className="receipts">
            {receipts.map((r) => (
              <span key={r}>{r}</span>
            ))}
          </div>
        </FadeIn>
      </div>

      <div className="wrap mt-8"><Quest /></div>

      {/* ── Bench: two hands-on simulations ──────────────────── */}
      <section className="wrap mt-14 scroll-mt-20" id="bench">
        <FadeIn>
          <p className="label">The bench</p>
          <h2 className="h2 mt-1.5">
            Don&rsquo;t read about how I think. <em style={{ color: "var(--amber-ink)", fontStyle: "italic" }}>Turn the dials.</em>
          </h2>
          <p className="mt-3 max-w-[56ch]" style={{ color: "var(--muted)" }}>
            Every build is a trade between scope, speed and polish. Move one
            and the others give way. A small model, so you can feel it.
          </p>
        </FadeIn>
        <FadeIn delay={0.06}>
          <div className="mt-6"><Bench /></div>
        </FadeIn>
      </section>

      {/* ── A first game, easy on purpose ───────────────────── */}
      <section className="wrap mt-12 scroll-mt-20" id="game">
        <FadeIn>
          <p className="label">A game to start with</p>
          <h2 className="h2 mt-1.5">
            One dial. No timer. <em style={{ color: "var(--amber-ink)", fontStyle: "italic" }}>Fit the orbit to the user.</em>
          </h2>
          <p className="mt-3 max-w-[56ch]" style={{ color: "var(--muted)" }}>
            The gentlest game here. Pick who you serve, then size the build to
            match. Three short missions. More games, with more edge, live in the{" "}
            <Link href="/playground" className="link">playground</Link>.
          </p>
        </FadeIn>
        <FadeIn delay={0.06}>
          <div className="mt-6"><OrbitFit /></div>
        </FadeIn>
      </section>

      {/* ── The product, running in the page ─────────────────── */}
      <section className="wrap mt-12 scroll-mt-20" id="live">
        <FadeIn>
          <p className="label">Don&rsquo;t take my word for it</p>
          <h2 className="h2 mt-1.5">
            This is not a mockup. <em style={{ color: "var(--amber-ink)", fontStyle: "italic" }}>Use it.</em>
          </h2>
          <p className="mt-3 max-w-[56ch]" style={{ color: "var(--muted)" }}>
            FirstStep Legal AI, live in this page. Everyday legal questions for
            India, answered in plain language with the exact Act and Section,
            the official source, and the next step. Try a bounced cheque or an
            eviction notice.
          </p>
        </FadeIn>
        <FadeIn delay={0.06}>
          <LiveWindow />
        </FadeIn>
      </section>

      {/* ── The walk: a figure strolls through the projects ───── */}
      <section className="wrap mt-12 scroll-mt-20" id="walk">
        <FadeIn>
          <p className="label">The walk</p>
          <h2 className="h2 mt-1.5">
            Follow the road. <em style={{ color: "var(--amber-ink)", fontStyle: "italic" }}>Every stop is something I built.</em>
          </h2>
          <p className="mt-3 max-w-[56ch]" style={{ color: "var(--muted)" }}>
            He walks the projects on his own and each one plays when he
            arrives. Use Back and Next to revisit a stop, or pause him.
          </p>
        </FadeIn>
        <FadeIn delay={0.06}>
          <div className="mt-6">
            <WalkTour />
          </div>
        </FadeIn>
      </section>

      {/* ── The workplane: the four projects as parts ───────── */}
      <section className="wrap mt-12 scroll-mt-20" id="work">
        <FadeIn>
          <p className="label">The workplane</p>
          <h2 className="h2 mt-1.5">
            Four projects. <em style={{ color: "var(--amber-ink)", fontStyle: "italic" }}>Move them around.</em>
          </h2>
          <p className="mt-3 max-w-[56ch]" style={{ color: "var(--muted)" }}>
            Each part is something I shipped, set in its lifecycle slot from
            Define to Grow. Drag one, pick one, read what it proves.
          </p>
        </FadeIn>
        <FadeIn delay={0.06}>
          <div className="mt-6"><Workplane /></div>
        </FadeIn>
      </section>

      {/* ── Recent builds: shipped, smaller than a chapter ────── */}
      <section className="wrap mt-12 scroll-mt-20" id="recent">
        <FadeIn>
          <p className="label">Recent builds</p>
          <h2 className="h2 mt-1.5">
            Smaller than a chapter, <em style={{ color: "var(--amber-ink)", fontStyle: "italic" }}>still shipped.</em>
          </h2>
        </FadeIn>
        <FadeIn delay={0.06}>
          <div className="mt-6">
            <RecentBuilds />
          </div>
        </FadeIn>
      </section>

      {/* ── Now / live ───────────────────────────────────────── */}
      <div className="wrap mt-10">
        <FadeIn>
          <div className="card overflow-hidden px-5 sm:px-7">
            <NowStrip />
          </div>
        </FadeIn>
      </div>

      {/* ── Learning corners I love ─────────────────────────── */}
      <section className="wrap mt-14 scroll-mt-20" id="corners">
        <FadeIn>
          <p className="label">Learning corners I love</p>
          <h2 className="h2 mt-1.5">
            Where I go to <em style={{ color: "var(--amber-ink)", fontStyle: "italic" }}>play and learn.</em>
          </h2>
          <p className="mt-3 max-w-[56ch]" style={{ color: "var(--muted)" }}>
            Three free sites that taught me by letting me touch things. They
            shaped how I build here. Their work stays theirs, so these are links only.
          </p>
        </FadeIn>
        <FadeIn delay={0.06}>
          <div className="corners mt-6">
            {[
              { n: "Javalab", d: "Physics and maths you can poke at, from a Korean teacher.", h: "https://javalab.org/" },
              { n: "Camera simulator", d: "Learn aperture, shutter and ISO by moving the dials.", h: "https://photographyicon.com/camera-simulator/" },
              { n: "Tinkercad", d: "Build circuits and 3D models in the browser.", h: "https://www.tinkercad.com/" },
            ].map((c) => (
              <a key={c.n} href={c.h} target="_blank" rel="noopener noreferrer" className="corner">
                <b>{c.n} <span aria-hidden="true">↗</span></b>
                <span>{c.d}</span>
              </a>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* ── Elsewhere: extras, demoted but kept ──────────────── */}
      <section className="wrap mt-14">
        <FadeIn>
          <p className="label">Elsewhere</p>
          <div className="elsewhere mt-3">
            <Link href="/lab" className="link">The lab — how this site is built</Link>
            <Link href="/playground" className="link">The playground — founder games and more</Link>
          </div>
        </FadeIn>
      </section>

      <section className="wrap mt-16" aria-label="Quotes">
        <ul className="grid gap-3 text-sm" style={{ color: "var(--muted)" }}>
          {quotes.map((q) => (
            <li key={q.text}>
              “{q.text}” <span style={{ color: "var(--faint)" }}>— {q.by}</span>
            </li>
          ))}
        </ul>
      </section>

      <footer
        className="wrap mt-16 flex flex-wrap items-center justify-between gap-3 pt-6 text-xs"
        style={{ borderTop: "1px solid var(--rule-soft)", color: "var(--faint)" }}
      >
        <span>{person.location}</span>
        <span>
          © {new Date().getFullYear()} {person.fullName}
        </span>
      </footer>
    </div>
  );
}
