import Art, { vars } from "./Art";
import { contact, ending, mailto } from "@/content/copy";

/** The same last screen on every page: the ball rolls into the button. */
export default function End() {
  return (
    <section className="end navy" id="contact">
      <div>
        <h2>{ending.title}</h2>
        <dl className="traced">{ending.traced.map(([what, text]) => <div key={what}><dt>{what}</dt><dd>{text}</dd></div>)}</dl>
        <p className="acts"><a className="btn" href={mailto}><span>Email me</span></a></p>
        <p className="mail">{contact.email}</p>
        <p className="acts"><a href={contact.resume}>Resume</a><a href={contact.linkedin}>LinkedIn</a><a href={contact.github}>GitHub</a></p>
      </div>
      <div className="saying">
        <figure>
          <Art n="clip" className="clip-on" style={vars({ "--x": "50%" })} />
          <blockquote cite={ending.quote.from}><p>{ending.quote.lines.map((l) => <span key={l}>{l} </span>)}</p></blockquote>
          <figcaption>{ending.quote.by}</figcaption>
        </figure>
        <h3>{ending.quote.mine}</h3>
        <dl className="traced">{ending.quote.how.map(([what, text]) => <div key={what}><dt>{what}</dt><dd>{text}</dd></div>)}</dl>
      </div>
    </section>
  );
}
