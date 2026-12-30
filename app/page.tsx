import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import type { ReactNode } from "react";
import { Fit } from "@/components/Fit";
import { Clock, Fund, Medals, Records, Servers, Small } from "@/components/objects";
import { awards, bank, certificates, civil, contact, ending, feesathi, firmquote, leadloop, name, opening, shopkar, skills } from "@/content/copy";
import type { Line } from "@/content/copy";
import { routeMetadata } from "@/lib/seo";

export const metadata: Metadata = routeMetadata({ path: "/" });

const campus = readFileSync("components/campus.svg", "utf8");

const Picture = ({ file, alt = "", size: [width, height], className }: { file: string; alt?: string; size: [number, number]; className?: string }) => (
  // The small parts that travel are loaded at once, so they are there before they move.
  // eslint-disable-next-line @next/next/no-img-element -- already sized and compressed
  <img src={`/move/${file}`} alt={alt} width={width} height={height} className={className} loading={width < 200 ? "eager" : "lazy"} />
);

/** The thing that moves, once, when it is reached (script below). The script marks it before React wakes up, so React is told not to compare. */
const Thing = ({ kind, children }: { kind: string; children: ReactNode }) => <div className={`thing ${kind}`} suppressHydrationWarning>{children}</div>;

function Work({ id, lines, blue, text, link, children }: { id: string; lines: Line[]; blue: number[]; text: ReactNode; link?: { text: string; url: string }; children: ReactNode }) {
  return (
    <section id={id} className={`work ${id}`}>
      <div className="words">
        <Fit lines={lines} blue={blue} />
        <p>{text}</p>
        {link && <p><a href={link.url}>{link.text}</a></p>}
      </div>
      {children}
    </section>
  );
}

const Track = ({ alt }: { alt?: string }) => (
  <div className="band">
    <Picture file="track.webp" size={[1456, 390]} alt={alt} />
    {[1, 2, 3].map((stop) => <Picture key={stop} file="ring.png" size={[188, 188]} className={`ring at${stop}`} />)}
    <Picture file="battery.png" size={[142, 116]} className="battery" />
  </div>
);

const art: Record<(typeof awards.list)[number]["art"], ReactNode> = {
  sankalp: <Picture file="sankalp.webp" size={[900, 1080]} alt="Kaustubh Jain presenting at the Sankalp finale, beside a banner that says 17000+ registrations" />,
  quiz: <svg viewBox="0 0 400 480" aria-hidden="true"><text x="200" y="342" className="first">1st</text></svg>,
  medals: <Medals />,
  fund: <Fund />,
};

/** Runs before React. Each thing plays once, when it reaches the middle of the window. The words and his photos never move. */
const arrive = `if(matchMedia("(prefers-reduced-motion:no-preference)").matches&&"IntersectionObserver"in window){document.documentElement.classList.add("js");const o=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");o.unobserve(e.target)}}),{rootMargin:"-22% 0px"});document.querySelectorAll(".thing").forEach(e=>o.observe(e));document.querySelectorAll(".new>*").forEach((e,i)=>e.style.setProperty("--d",i*28+"ms"))}`;

export default function HomePage() {
  return (
    <main id="main" tabIndex={-1}>
      <section id="opening" className="meet">
        <div className="words">
          <Fit as="h1" lines={opening.lines} blue={[2]} />
          <p>{opening.line}</p>
          <ul className="proofs">
            {opening.proofs.map((p) => <li key={p.to}><a href={`#${p.to}`}><b>{p.big}</b> {p.text}</a></li>)}
          </ul>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
        <img className="him" src="/move/f8.webp" alt={`${name} in a navy suit`} width={1216} height={1350} fetchPriority="high" />
      </section>

      <Work id="bank" lines={bank.lines} blue={[0]} text={bank.text}><Thing kind="clock"><Clock /></Thing></Work>
      <div className="pair">
        <Work id="servers" lines={bank.servers.lines} blue={[0]} text={bank.servers.text}><Thing kind="racks"><Servers /></Thing></Work>
        <Work id="records" lines={bank.records.lines} blue={[1]} text={bank.records.text}><Thing kind="sheets"><Records /></Thing></Work>
      </div>

      <Work id="firmquote" lines={firmquote.lines} blue={[1]} text={firmquote.text} link={firmquote.link}>
        <Thing kind="quote">
          <Picture file="quote.webp" size={[1218, 1058]} alt="FirmQuote example: a fixed price of USD 2,500 accepted by the client, with a booking page added as a USD 400 change order" />
          <Picture file="extra.png" size={[1102, 95]} className="extra" />
          <Picture file="stamp.png" size={[326, 127]} className="stamp" />
        </Thing>
      </Work>

      <Work id="feesathi" lines={feesathi.lines} blue={[1]} text={feesathi.text} link={feesathi.link}>
        <Thing kind="fee">
          <Picture file="fee.webp" size={[985, 586]} alt="FeeSathi example: Rs 2,000 still due this month from one student" className="due" />
          <Picture file="remind.webp" size={[985, 323]} alt="The ready-made WhatsApp reminder, for the tutor to review and send" className="remind" />
        </Thing>
      </Work>

      <Work id="shopkar" lines={shopkar.lines} blue={[3]} text={shopkar.text}>
        <Picture file="stall.webp" size={[1600, 959]} alt="The Shopkar stall: earrings on a board, a Shopkar poster and rows of ceramics" className="stall" />
      </Work>

      <Work id="leadloop" lines={leadloop.lines} blue={[1]} text={<>{leadloop.text} <b>{leadloop.label}</b></>} link={leadloop.link}>
        {/* On a phone the line is cut in two rows, so the names stay readable. */}
        <Thing kind="track"><Track alt="LeadLoop demo: a battery goes from driver to pickup, yard and recycler gate, and is weighed at each stop" /><Track /></Thing>
      </Work>

      <section id="awards" className="many">
        <h2>{awards.name}</h2>
        <ul className="awards">
          {awards.list.map((a) => (
            <li key={a.art}><Thing kind={`poster ${a.art}`}>{art[a.art]}</Thing><div><h3>{a.title}</h3><p>{a.text}</p></div></li>
          ))}
        </ul>
      </section>

      <section id="skills" className="many">
        <h2>{skills.name}</h2>
        <p className="line">{skills.line}</p>
        <ul className="skills">
          {skills.list.map((s) => (
            <li key={s.title}><Small art={s.art} /><div><h3>{s.title}</h3><p>{"url" in s ? <a href={s.url}>{s.text}</a> : s.text}</p></div></li>
          ))}
        </ul>
        <p className="line"><b>{skills.tools.name}:</b> {skills.tools.text}</p>
      </section>

      <section id="certificates" className="many">
        <h2>{certificates.name}</h2>
        <ul className="papers">
          {certificates.list.map((c) => <li key={c.title}><h3>{c.title}</h3><p>{c.text}</p><p className="by"><b>{c.by}</b> {c.when}</p></li>)}
        </ul>
        <p className="line"><b>{certificates.more.name}.</b> {certificates.more.text}</p>
      </section>

      <section id="education" className="many">
        <h2>{civil.name}</h2>
        <div className="study">
          <div><Fit as="h3" lines={civil.lines} blue={[1]} /><p>{civil.text}</p></div>
          <ul>{civil.list.map((e) => <li key={e.title}><b>{e.title}</b> {e.text} <span>{e.when}</span></li>)}</ul>
        </div>
        <Thing kind="strip"><div dangerouslySetInnerHTML={{ __html: campus }} suppressHydrationWarning /></Thing>
      </section>

      <section id="contact" className="meet">
        <div className="words">
          <Fit lines={ending.lines} />
          <p className="acts">
            <a className="btn" href={`mailto:${contact.email}`}>Email me</a>
            <a href={contact.resume}>Resume</a>
            <a href={contact.linkedin}>LinkedIn</a>
            <a href={contact.github}>GitHub</a>
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
        <img className="him" src="/move/f10.webp" alt="" width={1216} height={1350} loading="lazy" />
      </section>
      <script dangerouslySetInnerHTML={{ __html: arrive }} />
    </main>
  );
}
