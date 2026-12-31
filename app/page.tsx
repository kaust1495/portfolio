import { Fragment } from "react";
import type { Metadata } from "next";
import Art, { vars } from "@/components/Art";
import End from "@/components/End";
import Go from "@/components/Go";
import { Laptop, Machine, Phone, Shelf, Steps, Tag } from "@/components/things";
import { awards, bank, certificates, civil, contact, feesathi, firmquote, leadloop, mailto, opening, projects, shopkar, skills, years } from "@/content/copy";
import { routeMetadata } from "@/lib/seo";

export const metadata: Metadata = routeMetadata({ path: "/" });

// where the ten tutors' bubbles land, in % of the scene, and how far each leans
const bubbles = [[1, 1.5, "-5deg"], [83, 1.5, "4deg"], [14, 3, "7deg"], [70, 3, "-6deg"], [1, 18, "6deg"], [83, 18, "-5deg"], [13, 22, "-7deg"], [70, 22, "8deg"], [5, 38, "3deg"], [79, 38, "-3deg"]] as const;

type Link = { text: string; url: string };
const Links = ({ list }: { list: readonly Link[] }) => <p className="acts">{list.map((l, i) => <a key={l.url} className={i ? undefined : "btn"} href={l.url}>{l.text}</a>)}</p>;
const Name = ({ of }: { of: { name: string; status?: string } }) => <h3>{of.name}{of.status && <span className={of.status === "Live" ? "state" : "state demo"}>{of.status}</span>}</h3>;

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="first">
        <div className="scene">
          <div className="open">
            <div className="say">
              <h1>{opening.title[0]} <br /><span className="clip"><span className="go">{opening.title[1]}</span></span></h1>
              <p className="lead">{opening.line}</p>
              <p className="acts"><a className="btn" href={mailto}>Email me</a><a href="/projects">See my projects</a><a href={contact.resume}>Resume</a></p>
            </div>
            <Art n="him" className="him" alt="Kaustubh Jain in a navy suit, arms folded" eager />
            <div className="cradle stack" role="img" aria-label="A row of hanging balls. One copper ball sets the still ones moving.">
              <Art n="cradle-base" eager /><Art n="cradle-left" className="end-ball" style={vars({ "--x": "25.56%" })} eager /><Art n="cradle-right" className="end-ball" style={vars({ "--x": "74.44%" })} eager />
            </div>
            <p className="hint">{opening.hint}</p>
          </div>
          <div className="desk navy">
            <ul className="proof">{opening.proofs.map((p, i) => <li key={p.to} className={i ? undefined : "measure"}><a href={`#${p.to}`}><b>{p.big}</b>{p.text}</a></li>)}</ul>
          </div>
        </div>
      </section>

      <section className="part" id="bank" data-run="rows">
        <div className="head"><h2>{bank.name}</h2><p>{bank.text}</p></div>
        <Shelf id="bank-row" label={bank.name} list={bank.list} />
        <div className="quiet">
          <div><h3>{bank.check.title}</h3><p>{bank.check.text}</p></div>
          <div><h3>{bank.helix.title}</h3><p>{bank.helix.text} <b>{bank.helix.label}</b></p></div>
          <div><h3>{bank.play.title}</h3><p>{bank.play.text} <a href={bank.play.link.url}>{bank.play.link.text}</a></p></div>
        </div>
      </section>

      <section className="deck" id="built" data-run="deck">
        <div className="head"><h2>{projects.title}</h2><Go of="built-row" names={[firmquote.name, feesathi.name, shopkar.name, leadloop.name]} /></div>
        <div className="track" id="built-row" tabIndex={0} role="region" aria-label={projects.title}>
          <article className="slide navy" id="firmquote"><div className="duo">
            <div className="words"><Name of={firmquote} /><p className="big">{firmquote.title}</p><Steps list={firmquote.steps} /><Links list={firmquote.links} /></div>
            <div className="both">
              <Laptop id="firmquote" name="FirmQuote" />
              <div className="quote" data-wake="quote">
                <Art n="clip" className="clip-on" style={vars({ "--x": "18%" })} /><Art n="clip" className="clip-on" style={vars({ "--x": "82%" })} />
                <Art n="quote" className="sheet" alt="A FirmQuote quote for a portfolio website: four lines of scope and one fixed price of 2,500 US dollars" />
                <Art n="stamp" className="mark" alt="Stamped as accepted" /><Art n="extra" className="extra" alt="An extra booking page, priced on its own at 400 US dollars" />
                <Tag n={1} x={0} y={44} /><Tag n={2} x={52} y={24} /><Tag n={3} x={0} y={84} />
                <Art n="stamper" className="stamper" />
              </div>
            </div>
          </div></article>

          <article className="slide" id="feesathi"><div className="duo">
            <div className="words"><Name of={feesathi} /><p className="big">{feesathi.title}</p><Steps list={feesathi.steps} /><Links list={feesathi.links} /></div>
            <div className="heard" data-wake="heard">
              {bubbles.map(([x, y, r], i) => <span key={i} className="bub" style={vars({ "--x": x, "--y": y, "--r": r, "--i": i })}><Art n={i % 3 ? "saycopper" : "saycream"} /></span>)}
              <Phone id="feesathi" name="FeeSathi" />
              <Art n="remind" className="note" alt="A ready-made reminder for a fee of 2,000 rupees, for the tutor to review and send in WhatsApp" />
              <Tag n={1} x={4} y={46} /><Tag n={2} x={29} y={74} /><Tag n={3} x={97} y={20} />
            </div>
          </div></article>

          <article className="slide" id="shopkar"><div className="duo">
            <div className="words"><Name of={shopkar} /><p className="big">{shopkar.title}</p><Steps list={shopkar.steps} /><p>{shopkar.text}</p></div>
            <div className="shop" data-wake="shop"><div className="door"><Art n="shopkar" alt="Seven of the Shopkar team in black T-shirts at their stall, with Kaustubh Jain on the right" /><div className="slats" /></div><Art n="hood" className="hood" /></div>
          </div></article>

          <article className="slide navy" id="leadloop"><div className="duo">
            <div className="words"><Name of={leadloop} /><p className="big">{leadloop.title}</p><p>{leadloop.text}</p><p><b>{leadloop.label}</b></p><Links list={leadloop.links} /></div>
            <div className="weigh" data-wake="weigh">
              <Art n="ll-trail" className="trail" alt="The LeadLoop record of one battery: 30.1 kg at pickup, 26.5 kg at the yard, flagged as 12% lighter" />
              <Art n="ll-alert" className="alert" alt="The alert this raises for the LeadLoop team: check the pickup photo and the scale" />
              <div className="tel"><span className="glass"><Art n="ll-pickup" alt="The LeadLoop app on a phone: a battery is scanned at pickup" /><Art n="ll-gate" alt="The same app at the recycler, where the battery is weighed again" /><Art n="ll-yard" alt="The same app at the yard: the new weight is within 5% of the first" /></span><Art n="phone" /></div>
            </div>
          </div></article>
        </div>
      </section>

      <section className="part won" id="awards" data-run="rows">
        <div className="head"><h2>{awards.name}</h2></div>
        <Shelf id="awards-row" label={awards.name} list={awards.list} className="lead-row" />
      </section>

      <section className="years" id="years" data-run="climb"><div className="climb"><svg className="rail" aria-hidden="true" /><div className="inner">
        <div className="why"><h2>{years.title}</h2><p>{years.text}</p></div>
        <div className="chart track" tabIndex={0} role="region" aria-label={years.title}><i className="ground" />
          <ol>{years.list.map((s, i) => (
            <li key={s.year} style={vars({ "--i": i + 1, "--lo": s.lo })}>
              {s.art === "lean"
                ? <div className="last" data-wake="year"><i className="body now"><b>{s.year}</b></i><Art n="lean" className="lean" alt="Kaustubh Jain leaning on the last bar of the chart" /></div>
                : <div className="bar" data-wake="year"><div className="up"><div className="pic"><i className="body" /><Art n={`st-${s.art}`} /><span className="in"><Art n={`me-${s.art}`} alt={`Kaustubh Jain, ${s.title.toLowerCase()}`} /></span><b>{s.year}</b></div></div></div>}
              <div className="said"><h3>{s.title}</h3><p>{s.when}</p><p>{s.role}{"place" in s && <>, <a href={s.place.url}>{s.place.text}</a></>}</p><p className="added">{s.added}</p></div>
            </li>
          ))}</ol>
        </div>
      </div></div></section>

      <section className="hung navy" id="education" data-run="campus">
        <div className="duo wide">
          <div className="words"><h2>{civil.title}</h2><p>{civil.text}</p><Steps list={civil.steps} /><p className="acts"><a className="btn" href={civil.link.url}>{civil.link.text}</a></p></div>
          <div className="site stack" data-wake="campus" role="img" aria-label="A model of a campus through one day. An engineer walks from part to part: the sun moves over solar panels, rain fills a tank, used water runs through a filter to the garden, and gas lifts a biogas dome that feeds a stove.">
            <Art n="campus" />
            {([[24.5, 26], [35.3, 56], [55, 51], [81.4, 36]] as const).map(([x, y], i) => <Fragment key={x}><Tag n={i + 1} x={x} y={y} /><span className="pop" data-step={i + 1} style={vars({ "--x": `${x}%`, "--y": `${y}%` })}><b>{civil.steps[i].title}</b>{civil.steps[i].text}</span></Fragment>)}
          </div>
        </div>
      </section>

      <section className="part" id="skills">
        <div className="head"><h2>{skills.name}</h2><p>{skills.line}</p></div>
        <div className="pairs" data-wake="pairs">
          <div className="gearbox" aria-hidden="true">
            {skills.list.map((s, i) => <div key={s.art} className={i ? "made" : "made on"}><Machine art={s.art} /></div>)}
            <i className="axle" /><Art n="gear-small" className="cog small" /><Art n="gear-big" className="cog" />
            <b>{skills.sides[0]}</b><b>{skills.sides[1]}</b>
          </div>
          <ol>{skills.list.map((s, i) => <li key={s.title} className={i ? undefined : "on"}><b>{s.title}</b><span className="tool">{s.tool}</span><p>{s.text}</p></li>)}</ol>
        </div>
      </section>

      <section className="part" id="certificates" data-run="hung">
        <div className="head"><h2>{certificates.name}</h2></div>
        <div className="wire"><ul className="papers track" id="papers" tabIndex={0} aria-label={certificates.name}>{certificates.list.map((c) => (
          <li key={c.title} data-wake="paper"><div className="leaf hang"><div className="paper"><h3>{c.title}</h3><p className="by">{c.by}</p><p>{c.when}</p><p>{c.text}</p>{"url" in c && <p><a href={c.url}>About the program</a></p>}</div><Art n="clip" className="clip-on" style={vars({ "--x": "16%" })} /><Art n="clip" className="clip-on" style={vars({ "--x": "84%" })} /><Art n="seal" className="seal" /></div></li>
        ))}</ul><Go of="papers" /></div>
        <p className="aside"><b>{certificates.more.name}.</b> {certificates.more.text}</p>
      </section>

      <End />
    </main>
  );
}
