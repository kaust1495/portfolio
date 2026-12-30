import type { Metadata } from "next";
import { bank, civil, contact, ending, feesathi, firmquote, leadloop, name, opening, results, shopkar, software } from "@/content/copy";
import { routeMetadata } from "@/lib/seo";

export const metadata: Metadata = routeMetadata({ path: "/short", title: `${name}: Short version` });

const own: { name: string; lines: string[]; text: string; label?: string; link?: { text: string; url: string } }[] = [firmquote, feesathi, shopkar, leadloop];

/** Everything on one still page, with the work the main page leaves out. Prints on paper. */
export default function ShortPage() {
  return (
    <main id="main" tabIndex={-1} className="short">
      <div className="who">
        <h1>{name}</h1>
        <p>{opening.line} {opening.lines.join(" ")}</p>
        <p className="acts"><a className="btn" href={`mailto:${contact.email}`}>Email me</a><a href={contact.resume}>Resume</a><a href={contact.linkedin}>LinkedIn</a><a href={contact.github}>GitHub</a></p>
        {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
        <img src="/move/f8.webp" alt={name} width={1216} height={1350} fetchPriority="high" />
      </div>
      <article>
        <h2>{bank.name}</h2>
        <div>
          <h3>{bank.lines.join(" ")}</h3>
          <p>{bank.text}</p>
          <h4>{bank.more.title}</h4>
          {bank.more.text.map((t) => <p key={t}>{t}</p>)}
          <p>{bank.check}</p>
          <p><b>{bank.helix.name}.</b> {bank.helix.text} <b>{bank.helix.label}</b></p>
        </div>
      </article>
      {own.map((o) => (
        <article key={o.name}>
          <h2>{o.name}</h2>
          <div><h3>{o.lines.join(" ")}</h3><p>{o.text} {o.label && <b>{o.label}</b>} {o.link && <a href={o.link.url}>{o.link.text}</a>}</p></div>
        </article>
      ))}
      <article><h2>{results.name}</h2><ul>{results.full.map((r) => <li key={r}>{r}</li>)}</ul></article>
      <article><h2>{civil.name}</h2><div><h3>{civil.lines.join(" ")}</h3><p>{civil.text}</p></div></article>
      <article><h2>{software.name}</h2><p>{software.text} Also live: <a href={software.live[0].url}>{software.live[0].text}</a> and <a href={software.live[1].url}>{software.live[1].text}</a>.</p></article>
      <article className="last"><h2>{ending.lines.join(" ")}</h2><p><a href={`mailto:${contact.email}`}>{contact.email}</a></p></article>
    </main>
  );
}
