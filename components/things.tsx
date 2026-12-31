import type { ReactNode } from "react";
import Art, { vars } from "./Art";
import Go from "./Go";
import { art } from "@/content/art";

/* One object for each achievement. Without scripts, or with motion turned off, every object is shown in its finished state. */

const Clock = () => <div className="set clock stack"><Art n="clock-face" /><i className="cut" /><Art n="clock-hour" className="hour" /><Art n="clock-minute" className="minute" /></div>;
const drift = [["-16%", "-2deg"], ["11%", "1.4deg"], ["-7%", "0deg"], ["19%", "2.4deg"], ["-21%", "-1.2deg"], ["6%", "0deg"], ["-10%", "1deg"]];
const Racks = () => (
  <div className="set racks">
    {[0, 1].map((r) => (
      <span key={r}>
        <Art n="rack" />
        {drift.map(([dx, turn], i) => <Art key={i} n="unit" className="unit" style={vars({ "--i": i, "--dx": r ? drift[6 - i][0] : dx, "--r": turn })} />)}
      </span>
    ))}
  </div>
);
const Files = () => (
  <div className="set files">
    <Art n="boxback" className="box" /><Art n="boxback" className="box to" />
    <Art n="folder" className="file" style={{ left: "4cqw" }} /><Art n="folder" className="file" style={{ left: "59cqw" }} /><Art n="folder" className="file" style={{ left: "70cqw" }} />
    {[0, 1].map((i) => <span key={i} className="hop" style={vars({ "--i": i })}><Art n="folder" /></span>)}
    <Art n="boxfront" className="box" /><Art n="boxfront" className="box to" />
  </div>
);
const Swap = () => (
  <div className="set swap">
    {[0, 1, 2].map((i) => <span key={i} style={vars({ "--i": i })}><Art n="unit" className="new" /><Art n="unitold" className="old" /></span>)}
  </div>
);
const Calendar = () => (
  <div className="set month"><Art n="calendar" /><span className="page"><b>10</b></span><span className="page flip"><b>1</b></span></div>
);
const Hub = () => <div className="set hub stack"><Art n="s-team-b" className="turns" /><Art n="s-team-a" /></div>;
const Badges = () => <div className="set badges">{[0, 1, 2].map((i) => <Art key={i} n="badge" className="hang" />)}</div>;
/** Twelve switches, one for each workflow, turned on one after the other. */
const Panel = () => (
  <div className="set panel"><Art n="panel" />
    {Array.from({ length: 12 }, (_, i) => <span key={i} style={vars({ "--i": i, "--x": 17.3 + (i % 4) * 21.8, "--y": 20.9 + Math.floor(i / 4) * 26.35 })}><Art n="swoff" /><Art n="swon" className="lit" /></span>)}
  </div>
);

const Sankalp = () => <div className="frame"><Art n="sankalp" alt="Kaustubh Jain on stage at the Sankalp finale, holding the prize cheque with two people from the organisers" /></div>;
const Quiz = () => <div className="trophy"><Art n="cup" className="cup" /></div>;
const Fund = () => <div className="fund stack"><Art n="fund-bars" /><div className="lens"><Art n="fund-bars" /></div><Art n="fund-loupe" className="loupe" /></div>;
const Medal = ({ n }: { n: "medal-silver" | "medal-bronze" }) => <div className="medal stack"><Art n="medal-stand" /><Art n={n} className="hang" /></div>;
const Hands = () => <div className="set hands"><Art n="hand-l" /><Art n="hand-r" /></div>;
const Thanks = () => <div className="set thanks">{Array.from({ length: 10 }, (_, i) => <Art key={i} n="thanks" style={vars({ "--i": i })} />)}</div>;

const objects = {
  clock: Clock, rack: Racks, files: Files, swap: Swap, calendar: Calendar, hub: Hub, badge: Badges, panel: Panel,
  sankalp: Sankalp, quiz: Quiz, fund: Fund, silver: () => <Medal n="medal-silver" />, bronze: () => <Medal n="medal-bronze" />, hands: Hands, thanks: Thanks,
};

type Work = "talk" | "rank" | "write" | "gauge" | "coins" | "call" | "press" | "team" | "match";
/** The point each moving half turns around, in % of the picture. */
const pivot: Partial<Record<Work, string>> = { gauge: "50% 79%", call: "8% 60%", team: "50% 50.1%" };
export const Machine = ({ art: a }: { art: Work }) => (
  <div className="set"><Art n={`s-${a}-a`} /><Art n={`s-${a}-b`} className={`m-${a}`} style={vars({ "--o": pivot[a] ?? "50% 50%" })} /></div>
);

type Item = { art: string; title: string; text: string; link?: { text: string; url: string } };
/** Things on one long shelf that is read sideways, each with its name and a line under it. The names, the lines and the links start at the same height. */
export function Shelf({ id, label, list, className = "" }: { id: string; label: string; list: readonly Item[]; className?: string }) {
  return (
    <div className={`ledge ${className}`}>
      <ul className="shelf track" id={id} tabIndex={0} aria-label={label}>
        {list.map(({ art: a, title, text, link }) => {
          const Thing = objects[a as keyof typeof objects] as () => ReactNode;
          return (
            <li key={title}>
              <div className="thing" data-wake={a} aria-hidden={a === "sankalp" ? undefined : true}><Thing /></div>
              <h3>{title}</h3>
              <p>{text}{link && <><br /><a href={link.url}>{link.text}</a></>}</p>
            </li>
          );
        })}
      </ul>
      <Go of={id} />
    </div>
  );
}

/** What a product does, step by step. The same numbers stand on the picture beside it. */
export const Steps = ({ list }: { list: readonly { title: string; text: string }[] }) => (
  <ol className="steps">{list.map((s, i) => <li key={s.title} data-step={i + 1}><b>{s.title}</b><span>{s.text}</span></li>)}</ol>
);
export const Tag = ({ n, x, y }: { n: number; x: number; y: number }) => <i className="tag" data-step={n} style={vars({ "--x": `${x}%`, "--y": `${y}%` })} aria-hidden="true">{n}</i>;

type Screen = "firmquote" | "feesathi" | "leadloop" | "firststep" | "superr";
/** The real page on a laptop or a phone. It can move up until its last line shows. */
export function Laptop({ id, name, eager }: { id: Screen; name: string; eager?: boolean }) {
  return <div className="mac"><span className="glass"><Art n={`p-${id}`} className="pan" style={vars({ "--end": rest(`p-${id}`, .632), "--t": "18s" })} alt={`The ${name} page on a laptop`} eager={eager} /></span><Art n="laptop" /></div>;
}
export function Phone({ id, name }: { id: Screen; name: string }) {
  return <div className="tel"><span className="glass"><Art n={`m-${id}`} className="pan" style={vars({ "--end": rest(`m-${id}`, 2.19), "--t": "14s" })} alt={`The ${name} page on a phone`} /></span><Art n="phone" /></div>;
}
const rest = (n: `${"p" | "m"}-${Screen}`, frame: number) => `${-Math.round((1 - art[n][0] * frame / art[n][1]) * 1000) / 10}%`;
