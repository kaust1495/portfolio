import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import { play } from "@/components/moving/play";
import { faces, scenes } from "@/components/moving/scenes";
import { bank, civil, contact, ending, feesathi, firmquote, leadloop, opening, results, shopkar } from "@/content/copy";
import { routeMetadata } from "@/lib/seo";

export const metadata: Metadata = routeMetadata({ path: "/" });

/* The movement writes styles before React wakes up, so React is told not to compare them. */
const moves = { suppressHydrationWarning: true } as const;
const campus = readFileSync("components/moving/campus.svg", "utf8");

/** A headline, one line per span; the lines numbered in blue (from 0) carry the point. With a label, the lines are only decoration and the label is what gets read out. */
function Rows({ lines, blue = [], as: Tag = "h2", label }: { lines: string[]; blue?: number[]; as?: "h1" | "h2"; label?: string }) {
  return (
    <Tag className="rows" aria-label={label} {...moves}>
      {lines.map((line, i) => <span key={line} className={blue.includes(i) ? "blue" : undefined} aria-hidden={label ? true : undefined} {...moves}>{line} </span>)}
    </Tag>
  );
}

const Picture = ({ name, alt, size: [width, height], className }: { name: string; alt: string; size: [number, number]; className?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element -- already sized and compressed, and the movement needs the plain element
  <img src={`/move/${name}`} alt={alt} width={width} height={height} className={className} loading="lazy" {...moves} />
);

/** The same nine parts read as a plain page with scripts off or in a very low window. components/moving/play.ts moves them. */
export default function HomePage() {
  return (
    <main id="main" tabIndex={-1} {...moves}>
      <script dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add("moving")` }} />
      <div className="stage">
        <section id="opening" {...moves}>
          <Rows as="h1" lines={opening.lines} blue={[4]} />
          <div className="say" {...moves}>
            <p>{opening.line}</p>
            <ul className="proofs">
              {opening.proofs.map((p) => <li key={p.name}><a href={`#${p.to}`}><b>{p.name}</b> {p.text}</a></li>)}
            </ul>
          </div>
        </section>

        <section id="bank" {...moves}>
          <Rows lines={bank.lines} blue={[0]} />
          <div className="say" {...moves}><p>{bank.text}</p></div>
        </section>

        <section id="firmquote" {...moves}>
          <Rows lines={firmquote.lines} blue={[1]} />
          <div className="thing quote" data-thing="quote" {...moves}>
            <Picture name="quote.webp" size={[1218, 1058]} alt="FirmQuote example: a fixed price of USD 2,500 accepted by the client, with a booking page added as a USD 400 change order" />
            <Picture name="extra.png" size={[1102, 95]} alt="" className="extra" />
            <Picture name="stamp.png" size={[326, 127]} alt="" className="stamp" />
          </div>
          <div className="say" {...moves}><p>{firmquote.text} <a href={firmquote.link.url}>{firmquote.link.text}</a></p></div>
        </section>

        <section id="feesathi" {...moves}>
          <Rows lines={feesathi.lines} blue={[1]} />
          <div className="thing fee" data-thing="fee" {...moves}>
            <Picture name="fee.webp" size={[985, 586]} alt="FeeSathi example: Rs 2,000 still due this month from one student" className="due" />
            <Picture name="remind.webp" size={[985, 323]} alt="The ready-made WhatsApp reminder, for the tutor to review and send" className="remind" />
          </div>
          <div className="say" {...moves}><p>{feesathi.text} <a href={feesathi.link.url}>{feesathi.link.text}</a></p></div>
        </section>

        <section id="shopkar" {...moves}>
          <Rows lines={shopkar.lines} blue={[3]} />
          <div className="thing stall" data-thing="stall" {...moves}>
            <Picture name="stall.webp" size={[1600, 959]} alt="The Shopkar stall: earrings on a board, a Shopkar poster and rows of ceramics" />
          </div>
          <div className="say" {...moves}><p>{shopkar.text}</p></div>
        </section>

        <section id="leadloop" {...moves}>
          <Rows lines={leadloop.lines} blue={[2]} />
          <div className="thing strip track" data-thing="track" {...moves}>
            <div {...moves}>
              <Picture name="track.webp" size={[1456, 390]} alt="LeadLoop demo: a battery goes from driver to pickup, yard and recycler gate" />
              <Picture name="ring.png" size={[188, 188]} alt="" className="ring" />
              <Picture name="battery.png" size={[142, 116]} alt="" className="battery" />
            </div>
          </div>
          <div className="say" {...moves}>
            <p>{leadloop.text} <b>{leadloop.label}</b> <a href={leadloop.link.url}>{leadloop.link.text}</a></p>
          </div>
        </section>

        <section id="results" {...moves}>
          <Rows lines={results.lines} label={results.name} />
          <div className="say" {...moves}><ul className="results">{results.full.map((r) => <li key={r} {...moves}>{r}</li>)}</ul></div>
        </section>

        <section id="civil" {...moves}>
          <Rows lines={civil.lines} blue={[2, 3]} />
          <div className="thing strip campus" data-thing="campus" {...moves}>
            <div {...moves} dangerouslySetInnerHTML={{ __html: campus }} />
          </div>
          <div className="say" {...moves}><p>{civil.text}</p></div>
        </section>

        <section id="contact" {...moves}>
          <Rows lines={ending.lines} />
          <div className="say" {...moves}>
            <p className="acts">
              <a className="btn" href={`mailto:${contact.email}`}>Email me</a>
              <a href={contact.resume}>Resume</a>
              <a href={contact.linkedin}>LinkedIn</a>
              <a href={contact.github}>GitHub</a>
            </p>
          </div>
        </section>

        <div className="him" {...moves}>
          {faces.map((_, i) => (
            // eslint-disable-next-line @next/next/no-img-element -- the movement needs the plain element
            <img key={i} src={`/move/f${i}.webp`} alt={i ? "" : "Kaustubh Jain in a navy suit"} width={1216} height={1350} loading={i ? "lazy" : "eager"} fetchPriority={i ? "auto" : "high"} className={i ? undefined : "on"} {...moves} />
          ))}
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: `(${play})(${JSON.stringify(scenes)},${JSON.stringify(faces)})` }} />
    </main>
  );
}
