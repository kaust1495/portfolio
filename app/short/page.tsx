import type { Metadata } from "next";
import Art from "@/components/Art";
import End from "@/components/End";
import { awards, bank, certificates, civil, contact, feesathi, firmquote, leadloop, mailto, name, opening, projects, shopkar, skills, years } from "@/content/copy";
import { routeMetadata } from "@/lib/seo";

export const metadata: Metadata = routeMetadata({ path: "/short", title: `${name}: Summary` });

type Own = { name: string; title: string; steps?: readonly { title: string; text: string }[]; text?: string; label?: string; links?: readonly { text: string; url: string }[] };
const own: Own[] = [firmquote, feesathi, shopkar, leadloop];

/** Everything on one still page. Prints on paper. */
export default function ShortPage() {
  return (
    <main id="main" tabIndex={-1}>
      <div className="short">
      <div className="who">
        <div>
        <h1>{name}</h1>
        <p>{opening.line} {opening.title.join(" ")}</p>
        <p className="acts"><a className="btn" href={mailto}>Email me</a><a href={contact.resume}>Resume</a><a href={contact.linkedin}>LinkedIn</a><a href={contact.github}>GitHub</a></p>
        </div>
        <Art n="him" alt={name} eager />
      </div>
      <article>
        <h2>{bank.name}</h2>
        <div>
          <p>{bank.text}</p>
          <ul>{bank.list.map((b) => <li key={b.title}><b>{b.title}.</b> {b.text}</li>)}<li><b>{bank.check.title}.</b> {bank.check.text}</li><li><b>{bank.helix.title}.</b> {bank.helix.text} <b>{bank.helix.label}</b></li></ul>
        </div>
      </article>
      {own.map((o) => (
        <article key={o.name}>
          <h2>{o.name}</h2>
          <div><h3>{o.title}</h3>{o.steps && <ul>{o.steps.map((t) => <li key={t.title}><b>{t.title}.</b> {t.text}</li>)}</ul>}{o.text && <p>{o.text} {o.label && <b>{o.label}</b>}</p>}{o.links && <p className="acts">{o.links.map((l) => <a key={l.url} href={l.url}>{l.text}</a>)}</p>}</div>
        </article>
      ))}
      <article><h2>{awards.name}</h2><ul>{awards.list.map((a) => <li key={a.title}><b>{a.title}.</b> {a.text}{"link" in a && a.link.url[0] === "h" && <> <a href={a.link.url}>{a.link.text}</a></>}</li>)}</ul></article>
      <article><h2>{skills.name}</h2><ul>{skills.list.map((s) => <li key={s.title}><b>{s.title} ({s.tool}).</b> {s.text}.</li>)}<li>{skills.more}</li></ul></article>
      <article>
        <h2>{certificates.name}</h2>
        <ul>{certificates.list.map((c) => <li key={c.title}><b>{c.title}.</b> {c.by} ({c.when}). {c.text}.</li>)}<li><b>{certificates.more.name}.</b> {certificates.more.text}</li></ul>
      </article>
      <article><h2>{civil.name}</h2><div><h3>{civil.study.title}</h3><p>{civil.study.text} <a href={civil.link.url}>{civil.link.text}</a></p><ul>{years.list.map((y) => <li key={y.year}><b>{y.title}.</b> {y.role}, {y.when}.</li>)}</ul></div></article>
      <article><h2>{projects.also.title}</h2><ul>{[...projects.list.slice(3).map((p) => ({ title: p.name, text: `${p.what} ${p.part}` })), ...projects.also.list, ...projects.cases.list].map((g) => <li key={g.title}><b>{g.title}.</b> {g.text}</li>)}</ul></article>
      </div>
      <End />
    </main>
  );
}
