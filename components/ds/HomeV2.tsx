import { person, github, contact } from "@/content/profile";
import { Cover, NowCard } from "@/components/ds/Cover";
import { Route } from "@/components/ds/Route";
import { WorkBlocks } from "@/components/ds/WorkBlocks";
import { ProofBand } from "@/components/ds/ProofBand";
import "@/components/ds/tokens.css";

/**
 * The Build Book. Composed against /DESIGN.md:
 * cover (spotlight + rail + receipts) → route (scrubber) → work (chapter
 * blocks) → proof (paper band) → contact. Nothing here is a wall of text and
 * every section carries one control.
 */
export function HomeV2() {
  return (
    <div className="ds-page">
      <Cover />

      <section className="ds-section ds-now-after" id="now">
        <div className="ds-wrap">
          <p className="ds-label">00 / Now</p>
          <div style={{ marginTop: 16 }}>
            <NowCard />
          </div>
        </div>
      </section>

      <section className="ds-section" id="route">
        <div className="ds-wrap">
          <p className="ds-label">01 / The route</p>
          <h2 className="ds-h2" style={{ marginTop: 14 }}>
            Not a straight line. <em>Read it across.</em>
          </h2>
          <p className="ds-lede" style={{ marginTop: 16 }}>
            Five stages, from civil engineering drawings to shipping banking
            infrastructure to product. Pick a stop and the proof changes with it.
          </p>
          <Route />
        </div>
      </section>

      <section className="ds-section" id="work">
        <div className="ds-wrap">
          <p className="ds-label">02 / The work</p>
          <h2 className="ds-h2" style={{ marginTop: 14 }}>
            Four builds, <em>four</em> turning points.
          </h2>
          <p className="ds-lede" style={{ marginTop: 16 }}>
            Each block is a different part of the job: a live product, a governed
            agent, a migration, and the release pipeline underneath all of it.
          </p>
          <WorkBlocks />
        </div>
      </section>

      <ProofBand />

      <section className="ds-section" id="contact">
        <div className="ds-wrap">
          <p className="ds-label">04 / Say hello</p>
          <p className="ds-contact-line">
            Building something? <em>I answer.</em>
          </p>
          <p className="ds-lede" style={{ marginTop: 20 }}>
            Hiring for product, starting something, or want to compare notes on
            agentic systems and where governance has to sit. I read everything
            that comes in.
          </p>
          <div className="ds-contact-links">
            <a href={`mailto:${person.email}`}>Email</a>
            <a href={person.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={person.resumeHref} target="_blank" rel="noopener noreferrer">
              Resume
            </a>
          </div>
          <div className="ds-foot" style={{ marginTop: 64 }}>
            <span>{person.location} · open to relocate</span>
            <span>
              © {new Date().getFullYear()} {person.fullName}
            </span>
            <span>{contact.links.length} ways in, all of them read</span>
          </div>
        </div>
      </section>
    </div>
  );
}
