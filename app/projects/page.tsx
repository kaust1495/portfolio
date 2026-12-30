import type { Metadata } from "next";
import End from "@/components/End";
import { Laptop, Phone } from "@/components/things";
import { name, projects } from "@/content/copy";
import { routeMetadata } from "@/lib/seo";

export const metadata: Metadata = routeMetadata({ path: "/projects", title: `${name}: Projects` });

export default function Projects() {
  return (
    <main id="main" tabIndex={-1}>
      <div className="intro">
        <div className="head measure"><h1>{projects.title}</h1></div>
        <p>{projects.text}</p>
        <p className="acts">{projects.list.map((p) => <a key={p.id} href={`#${p.id}`}>{p.name}</a>)}<a href="#also">{projects.also.title}</a></p>
      </div>
      {projects.list.map((p) => (
        <section key={p.id} className="work" id={p.id} data-run="stand">
          <div className="stand"><div className="duo">
            <div className="rig" data-wake="rig">
              <Laptop id={p.id} name={p.name} /><Phone id={p.id} name={p.name} />
            </div>
            <div className="words">
              <h2>{p.name}<span className={p.status === "Live" ? "state" : "state demo"}>{p.status}</span></h2>
              <p className="big">{p.problem}</p>
              <p>{p.what}</p>
              <p>{p.part}</p>
              <p className="acts">{p.links.map((l, i) => <a key={l.url} className={i ? undefined : "btn"} href={l.url}>{l.text}</a>)}</p>
            </div>
          </div></div>
        </section>
      ))}
      <div className="lists" id="also">
        {[projects.also, projects.cases].map((group) => (
          <section key={group.title}>
            <h2>{group.title}</h2>
            <ul>{group.list.map((g) => <li key={g.title}><b>{g.title}.</b> {g.text} {"url" in g && <a href={g.url}>Read the code</a>}</li>)}</ul>
          </section>
        ))}
      </div>
      <End />
    </main>
  );
}
