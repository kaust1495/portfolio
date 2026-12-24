"use client";

import { useRef } from "react";
import Link from "next/link";
import { hero, person } from "@/content/profile";

const rail = [
  { n: "00", label: "The route", href: "#route" },
  { n: "01", label: "The work", href: "#work" },
  { n: "02", label: "The proof", href: "#proof" },
  { n: "03", label: "Try it", href: "#try" },
  { n: "04", label: "Say hello", href: "#contact" },
];

const receipts = [
  "2.5 hrs/day back for a team of 11",
  "50+ servers consolidated",
  "~40% less deploy lag",
  "150-server upgrade, on date",
  "40 months in banking infrastructure",
  "FirstStep live",
  "LOSO May 2025, on schedule",
  "High Five Award · DCRS",
];

export function NowCard() {
  return (
    <div className="ds-now">
      <dl>
        <div className="ds-now-row">
          <dt>Status</dt>
          <dd>
            <span className="ds-dot" aria-hidden="true" />
            Building FirstStep Legal AI
          </dd>
        </div>
        <div className="ds-now-row">
          <dt>Now</dt>
          <dd>PGP TBM, Masters&rsquo; Union · Cohort 7</dd>
        </div>
        <div className="ds-now-row">
          <dt>Before</dt>
          <dd>Software Developer, Bank of America · 2023–2026</dd>
        </div>
        <div className="ds-now-row">
          <dt>Open to</dt>
          <dd>Product · Founder&rsquo;s office · Venture</dd>
        </div>
      </dl>
    </div>
  );
}

export function Cover() {
  const ref = useRef<HTMLElement | null>(null);

  function onPointerMove(e: React.PointerEvent<HTMLElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  return (
    <section className="ds-cover" id="top" ref={ref} onPointerMove={onPointerMove}>
      <div className="ds-spot" aria-hidden="true" />

      <div className="ds-wrap ds-cover-grid">
        <nav className="ds-rail" aria-label="Sections">
          {rail.map((r) => (
            <a key={r.n} href={r.href}>
              <span aria-hidden="true">{r.n}</span>
              {r.label}
            </a>
          ))}
        </nav>

        <div className="ds-cover-main">
          <div className="ds-eyebrow ds-rise">
            <span className="ds-label">{hero.eyebrow}</span>
            <span className="ds-label">{hero.location}</span>
          </div>

          <h1 className="ds-name ds-rise">
            Kaustubh <em>Jain</em>
          </h1>

          <p className="ds-statement ds-rise">
            Engineer turned <em>product</em> builder.
          </p>

          <p className="ds-lede-cover ds-rise">
            Three years at Bank of America shipping banking infrastructure:
            .NET modernisation, release automation, and a governed agentic-AI
            prototype. Now at Masters&rsquo; Union, building products and looking
            for the next one to run.
          </p>

          <div className="ds-cover-actions ds-rise">
            <a href="#work" className="ds-btn ds-btn--solid">
              See the work <span className="arr" aria-hidden="true">→</span>
            </a>
            <a
              href={person.resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="ds-btn ds-btn--ghost"
            >
              Resume <span className="arr" aria-hidden="true">↗</span>
            </a>
            <Link href="/about" className="ds-btn ds-btn--ghost">
              About <span className="arr" aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Phones only: the card leaves the cover below 768 so the first
              screen clears the floating UI band. See DESIGN.md §5. */}
          <p className="ds-nowline">
            <span className="ds-dot" aria-hidden="true" />
            Building FirstStep Legal AI · PGP TBM, Masters&rsquo; Union
          </p>
        </div>

        <aside className="ds-cover-side ds-rise">
          <NowCard />
        </aside>
      </div>

      <div className="ds-marquee" aria-label="Receipts">
        <div className="ds-marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} style={{ display: "flex", gap: 40 }} aria-hidden={dup === 1}>
              {receipts.map((r) => (
                <span key={r} className="ds-marquee-item">
                  {r}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
