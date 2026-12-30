import type { Metadata } from "next";
import { awards, bank, certificates, civil, contact, ending, feesathi, firmquote, leadloop, name, opening, say, shopkar, skills, software } from "@/content/copy";
import type { Line } from "@/content/copy";
import { routeMetadata } from "@/lib/seo";

export const metadata: Metadata = routeMetadata({ path: "/short", title: `${name}: Short version` });

const own: { name: string; lines: Line[]; text: string; label?: string; link?: { text: string; url: string } }[] = [firmquote, feesathi, shopkar, leadloop];

/** Everything on one still page, with the work the main page leaves out. Prints on paper. */
export default function ShortPage() {
  return (
    <main id="main" tabIndex={-1} className="short">
      <div className="who">
        <h1>{name}</h1>
        <p>{opening.line} {say(opening.lines)}</p>
        <p className="acts"><a className="btn" href={`mailto:${contact.email}`}>Email me</a><a href={contact.resume}>Resume</a><a href={contact.linkedin}>LinkedIn</a><a href={contact.github}>GitHub</a></p>
        {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
        <img src="/move/f8.webp" alt={name} width={1216} height={1350} fetchPriority="high" />
      </div>
      <article>
        <h2>{bank.name}</h2>
        <div>
          <h3>{say(bank.lines)}</h3>
          <p>{bank.text}</p>
          {[bank.servers, bank.records].map((more) => <div key={more.text}><h4>{say(more.lines)}</h4><p>{more.text}</p></div>)}
          <p>{bank.check}</p>
          <p><b>{bank.helix.name}.</b> {bank.helix.text} <b>{bank.helix.label}</b></p>
        </div>
      </article>
      {own.map((o) => (
        <article key={o.name}>
          <h2>{o.name}</h2>
          <div><h3>{say(o.lines)}</h3><p>{o.text} {o.label && <b>{o.label}</b>} {o.link && <a href={o.link.url}>{o.link.text}</a>}</p></div>
        </article>
      ))}
      <article><h2>{awards.name}</h2><ul>{awards.list.map((a) => <li key={a.title}><b>{a.title}.</b> {a.text}</li>)}</ul></article>
      <article><h2>{skills.name}</h2><ul>{skills.list.map((s) => <li key={s.title}><b>{s.title}.</b> {s.text}.</li>)}<li><b>{skills.tools.name}.</b> {skills.tools.text}.</li></ul></article>
      <article>
        <h2>{certificates.name}</h2>
        <ul>{certificates.list.map((c) => <li key={c.title}><b>{c.title}.</b> {c.by} ({c.when}). {c.text}.</li>)}<li><b>{certificates.more.name}.</b> {certificates.more.text}</li></ul>
      </article>
      <article><h2>{civil.name}</h2><div><h3>{say(civil.lines)}</h3><p>{civil.text}</p><ul>{civil.list.map((e) => <li key={e.title}><b>{e.title}.</b> {e.text}, {e.when}.</li>)}</ul></div></article>
      <article><h2>{software.name}</h2><p>{software.text} Also live: <a href={software.live[0].url}>{software.live[0].text}</a> and <a href={software.live[1].url}>{software.live[1].text}</a>.</p></article>
      <article className="last"><h2>{say(ending.lines)}</h2><p><a href={`mailto:${contact.email}`}>{contact.email}</a></p></article>
    </main>
  );
}
