import { contact, ending, mailto } from "@/content/copy";

/** The same last screen on every page: the ball rolls into the button. */
export default function End() {
  return (
    <section className="end navy" id="contact">
      <h2>{ending.title}</h2>
      <p className="acts"><a className="btn" href={mailto}><span>Email me</span></a></p>
      <p className="mail">{contact.email}</p>
      <p className="acts"><a href={contact.resume}>Resume</a><a href={contact.linkedin}>LinkedIn</a><a href={contact.github}>GitHub</a></p>
    </section>
  );
}
