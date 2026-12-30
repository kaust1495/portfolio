import type { ReactNode } from "react";

/* One drawing for each achievement. They stand finished; app/globals.css says where each part starts from when the page may move. */

const Dial = () => (
  <g>
    <circle cx="300" cy="300" r="284" className="paper" />
    <circle cx="300" cy="300" r="128" pathLength="12" className="wedge" transform="rotate(-90 300 300)" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={i % 3 ? "M300 34v26" : "M300 34v46"} transform={`rotate(${i * 30} 300 300)`} className="tick" />)}
    <path d="M300 300V52" className="hand" />
    <g className="turns"><path d="M300 300V52" className="hand" /></g>
    <circle cx="300" cy="300" r="20" className="solid" />
  </g>
);

/** 2.5 hours of the day, coloured in, and the team of 11 it was saved for. */
export const Clock = () => (
  <svg viewBox="0 0 600 712" aria-hidden="true">
    <Dial />
    {Array.from({ length: 11 }, (_, i) => <path key={i} d="M0 0a13 13 0 1 1 .1 0zM-18 44v-16a18 18 0 0 1 36 0v16z" transform={`translate(${35 + i * 53} 652)`} className="solid" />)}
  </svg>
);

const Rack = ({ i }: { i: number }) => (
  <g transform={`translate(${(i % 10) * 64 + 4} ${Math.floor(i / 10) * 64 + 24})`}>
    <g className="drifts" style={{ ["--x" as string]: `${((i * 37) % 53) - 26}px`, ["--y" as string]: `${((i * 53) % 47) - 23}px`, ["--r" as string]: `${((i * 17) % 41) - 20}deg`, ["--d" as string]: `${(i % 10) * 45}ms` }}>
      <rect width="56" height="56" className="solid" />
      <path d="M10 18h24M10 30h24M10 42h24" className="slot" />
      <circle cx="45" cy="18" r="4" className="paper" />
    </g>
  </g>
);

/** Servers that had drifted apart line up, and the lag gets shorter. */
export const Servers = () => (
  <svg viewBox="0 0 640 500" aria-hidden="true">
    {Array.from({ length: 50 }, (_, i) => <Rack key={i} i={i} />)}
    <text x="4" y="406" className="note">Deployment lag</text>
    <rect x="5" y="426" width="630" height="42" className="ghost" />
    <rect x="4" y="425" width="379" height="44" className="fill shrinks" />
  </svg>
);

const Sheet = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width="172" height="222" className="paper edge" />
    <path d="M24 40h84M24 72h124M24 98h124M24 124h124M24 150h76" className="lines" />
  </g>
);

/** The records leave the old place and land, in order, in the new one. */
export const Records = () => (
  <svg viewBox="0 0 640 500" aria-hidden="true">
    <path d="M36 226h172v222H36z" className="ghost" />
    <path d="M4 470H636" className="tick" />
    {Array.from({ length: 8 }, (_, i) => <g key={i} className="files" style={{ ["--d" as string]: `${i * 110}ms`, ["--y" as string]: `${i * 4}px` }}><Sheet x={372 + i * 11} y={226 - i * 22} /></g>)}
    <g className="lands"><circle cx="600" cy="92" r="38" className="fill" /><path d="M582 92l13 14 24-28" className="check" /></g>
  </svg>
);

/** The awards from the bank: Silver, Bronze and two High Fives. */
export const Medals = () => (
  <svg viewBox="0 0 400 480" aria-hidden="true">
    {([["Silver", 138, 168, 112, "silver"], ["Bronze", 262, 312, 112, "bronze"], ["High Five", 318, 120, 58, "paper"], ["High Five", 82, 362, 58, "paper"]] as const).map(([words, x, y, r, metal], i) => (
      <g key={i} className="lands" style={{ ["--d" as string]: `${i * 140}ms` }}>
        <circle cx={x} cy={y} r={r} className={metal} />
        <circle cx={x} cy={y} r={r - (r > 60 ? 14 : 7)} className="rim" />
        <text x={x} y={y + (r > 60 ? 14 : 6)} className="coin" style={{ fontSize: r > 60 ? 42 : 19 }}>{words}</text>
      </g>
    ))}
  </svg>
);

/** Many listed companies, a few looked at closely. */
export const Fund = () => (
  <svg viewBox="0 0 400 480" aria-hidden="true">
    {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={56 + (i % 5) * 72} cy={60 + Math.floor(i / 5) * 72} r="24" className={i === 8 || i === 16 || i === 22 ? "picked" : "listed"} />)}
  </svg>
);

const photo = (name: string, at: string, ground?: string) => (
  // eslint-disable-next-line @next/next/no-img-element -- already sized and compressed
  <img src={`/move/${name}`} alt="" loading="lazy" width={72} height={72} style={{ objectPosition: at, background: ground, objectFit: ground ? "contain" : "cover" }} />
);

/** The small picture beside a skill: a piece of the work that shows it. */
const small: Record<string, ReactNode> = {
  clock: <svg viewBox="0 0 600 600" aria-hidden="true"><Dial /></svg>,
  servers: <svg viewBox="-8 12 212 212" aria-hidden="true"><Rack i={0} /><Rack i={1} /><Rack i={2} /><Rack i={10} /><Rack i={11} /><Rack i={12} /><Rack i={20} /><Rack i={21} /><Rack i={22} /></svg>,
  records: <svg viewBox="-22 -8 260 260" aria-hidden="true"><Sheet x={0} y={26} /><Sheet x={22} y={13} /><Sheet x={44} y={0} /></svg>,
  talk: <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M6 10h62v42H34L20 66V52H6z" className="solid" /><path d="M18 24h38M18 37h26" className="slot" /><path d="M46 60h48v28H84v10L73 88H46z" className="fill" /></svg>,
  quote: photo("stamp.png", "50% 50%", "var(--white)"),
  stall: photo("stall.webp", "40% 40%"),
  teams: <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 50L20 20M50 50L80 20M50 50L12 62M50 50L88 62M50 50V90" className="tick" style={{ strokeWidth: 4 }} />{[[20, 20], [80, 20], [12, 62], [88, 62], [50, 88]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="10" className="solid" />)}<circle cx="50" cy="50" r="15" className="fill" /></svg>,
  agent: <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M6 50h88" className="tick" style={{ strokeWidth: 4 }} /><rect x="6" y="36" width="28" height="28" className="solid" /><circle cx="68" cy="50" r="24" className="fill" /><path d="M57 50l8 9 15-17" className="check" style={{ strokeWidth: 6 }} /></svg>,
  law: <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M14 12h60a12 12 0 0 1 12 12v64H26a12 12 0 0 1-12-12z" className="solid" /><path d="M30 32h40M30 46h40M30 60h24" className="slot" /></svg>,
  jobs: <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M10 20h80M10 40h80M10 60h80M10 80h80" className="tick" style={{ strokeWidth: 5 }} /><path d="M10 20h66M10 40h40M10 60h54M10 80h20" className="bar" /></svg>,
};
export const Small = ({ art }: { art: string }) => <div className="small">{small[art]}</div>;
