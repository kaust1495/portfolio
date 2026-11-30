"use client";

/* ------------------------------------------------------------------ *
 * Actors: the people and props of the Keep It Alive street.
 *
 * Bold, filled, flat-vector style with one dark outline colour - the
 * game world has its own palette, distinct from the page around it.
 * Every person has a walk cycle (legs and arms swing while the
 * "kia-legs-on" class is on) and an expressive face: eyes, brows for
 * worry, and a mouth that follows the mood.
 * ------------------------------------------------------------------ */

export const OUTLINE = "#2b2620";
export const SKIN = "#ffd9a8";

export type Mood = "happy" | "flat" | "sad";

// Darken a hex tone for legs, sleeves and shading.
export function shade(hex: string, f = 0.72): string {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * f);
  const g = Math.round(((n >> 8) & 255) * f);
  const b = Math.round((n & 255) * f);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}

export function Face({ mood, worried = false, r = 11 }: { mood: Mood; worried?: boolean; r?: number }) {
  const u = r / 11; // face drawn at r=11, scaled by u
  return (
    <>
      {mood === "happy" ? (
        <>
          <path d={`M${-6 * u} ${-2.5 * u} Q${-4 * u} ${-5 * u} ${-2 * u} ${-2.5 * u}`} stroke={OUTLINE} strokeWidth={1.6 * u} fill="none" strokeLinecap="round" />
          <path d={`M${2 * u} ${-2.5 * u} Q${4 * u} ${-5 * u} ${6 * u} ${-2.5 * u}`} stroke={OUTLINE} strokeWidth={1.6 * u} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx={-4 * u} cy={-2 * u} r={1.7 * u} fill={OUTLINE} />
          <circle cx={4 * u} cy={-2 * u} r={1.7 * u} fill={OUTLINE} />
        </>
      )}
      {worried && (
        <>
          <path d={`M${-6.5 * u} ${-6 * u} L${-2 * u} ${-4.4 * u}`} stroke={OUTLINE} strokeWidth={1.4 * u} strokeLinecap="round" />
          <path d={`M${6.5 * u} ${-6 * u} L${2 * u} ${-4.4 * u}`} stroke={OUTLINE} strokeWidth={1.4 * u} strokeLinecap="round" />
        </>
      )}
      {mood === "happy" ? (
        <path d={`M${-4.5 * u} ${3 * u} Q0 ${8 * u} ${4.5 * u} ${3 * u} Z`} fill={OUTLINE} />
      ) : mood === "sad" ? (
        <path d={`M${-4 * u} ${6 * u} Q0 ${2 * u} ${4 * u} ${6 * u}`} stroke={OUTLINE} strokeWidth={1.7 * u} fill="none" strokeLinecap="round" />
      ) : (
        <path d={`M${-3.5 * u} ${4.5 * u} L${3.5 * u} ${4.5 * u}`} stroke={OUTLINE} strokeWidth={1.7 * u} strokeLinecap="round" />
      )}
    </>
  );
}

/* A person, feet at (0,0), about 58 units tall. Variant picks hair and
 * props; walking swings the legs and arms. */
export function Person({
  x,
  y,
  tone,
  mood,
  variant,
  walking = false,
  worried = false,
  scale = 1,
}: {
  x: number;
  y: number;
  tone: string;
  mood: Mood;
  variant: number;
  walking?: boolean;
  worried?: boolean;
  scale?: number;
}) {
  const dark = shade(tone);
  const hair = ["#3a2e24", "#161310", "#6b4a2b", "#2b2620", "#4a3b30"][variant % 5];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* legs */}
      <g className={walking ? "kia-legs-on" : undefined}>
        <rect className="kia-leg-a" x="-7.5" y="-17" width="6" height="17" rx="3" fill={dark} stroke={OUTLINE} strokeWidth="1.4" />
        <rect className="kia-leg-b" x="1.5" y="-17" width="6" height="17" rx="3" fill={dark} stroke={OUTLINE} strokeWidth="1.4" />
      </g>
      {/* arms */}
      <g className={walking ? "kia-arms-on" : undefined}>
        <rect className="kia-arm-a" x="-13.5" y="-34" width="5.5" height="16" rx="2.7" fill={dark} stroke={OUTLINE} strokeWidth="1.3" />
        <rect className="kia-arm-b" x="8" y="-34" width="5.5" height="16" rx="2.7" fill={dark} stroke={OUTLINE} strokeWidth="1.3" />
      </g>
      {/* body */}
      <rect x="-10.5" y="-37" width="21" height="24" rx="8" fill={tone} stroke={OUTLINE} strokeWidth="2" />
      {variant === 2 && <rect x="6" y="-30" width="9" height="12" rx="2" fill="#fffdf5" stroke={OUTLINE} strokeWidth="1.5" />}
      {/* head */}
      <circle cx="0" cy="-46" r="11" fill={SKIN} stroke={OUTLINE} strokeWidth="2" />
      {variant === 0 && <path d="M-11 -48 A11 11 0 0 1 11 -48 L11 -44 Q0 -52 -11 -44 Z" fill={hair} />}
      {variant === 1 && (
        <g>
          <rect x="-12" y="-55.5" width="24" height="4.5" rx="2.2" fill={hair} />
          <rect x="-7" y="-63" width="14" height="9" rx="3" fill={hair} />
        </g>
      )}
      {variant === 2 && <circle cx="0" cy="-58" r="4.5" fill={hair} />}
      {variant === 3 && <path d="M-6 -55 Q0 -63 7 -54 Q0 -58 -6 -55 Z" fill={hair} />}
      {variant === 4 && <path d="M-11 -50 A11 11 0 0 1 11 -50 L11 -46 Q0 -54 -11 -46 Z" fill={hair} />}
      <g transform="translate(0 -46)">
        <Face mood={mood} worried={worried} />
      </g>
    </g>
  );
}

/* The founder: coral jacket, cap, stands by the office. About 66 tall. */
export function Founder({ x, y, mood }: { x: number; y: number; mood: Mood }) {
  return (
    <g transform={`translate(${x} ${y}) scale(1.15)`}>
      <rect x="-7.5" y="-17" width="6" height="17" rx="3" fill="#274156" stroke={OUTLINE} strokeWidth="1.4" />
      <rect x="1.5" y="-17" width="6" height="17" rx="3" fill="#274156" stroke={OUTLINE} strokeWidth="1.4" />
      <rect x="-11.5" y="-38" width="23" height="25" rx="8" fill="#e76f51" stroke={OUTLINE} strokeWidth="2.2" />
      <circle cx="0" cy="-47" r="12" fill={SKIN} stroke={OUTLINE} strokeWidth="2.2" />
      <path d="M-12 -49 Q0 -62 12 -49 L12 -52 Q0 -65 -12 -52 Z" fill="#274156" />
      <path d="M-12 -49 L-16 -47.5 L-12 -46.5 Z" fill="#274156" />
      <g transform="translate(0 -47)">
        <Face mood={mood} r={11} />
      </g>
    </g>
  );
}

/* A recruit waving from the doorway on team and hiring months. */
export function Recruit({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-7.5" y="-17" width="6" height="17" rx="3" fill="#31572c" stroke={OUTLINE} strokeWidth="1.4" />
      <rect x="1.5" y="-17" width="6" height="17" rx="3" fill="#31572c" stroke={OUTLINE} strokeWidth="1.4" />
      <rect x="-10.5" y="-37" width="21" height="24" rx="8" fill="#90a955" stroke={OUTLINE} strokeWidth="2" />
      <circle cx="0" cy="-46" r="11" fill={SKIN} stroke={OUTLINE} strokeWidth="2" />
      <path d="M-11 -48 A11 11 0 0 1 11 -48 L11 -44 Q0 -52 -11 -44 Z" fill="#3a2e24" />
      <g transform="translate(0 -46)">
        <Face mood="happy" />
      </g>
      <g className="kia-wave" style={{ transformOrigin: "9px -34px" }}>
        <line x1="9" y1="-34" x2="20" y2="-48" stroke={OUTLINE} strokeWidth="3.4" strokeLinecap="round" />
        <circle cx="21" cy="-50" r="3.6" fill={SKIN} stroke={OUTLINE} strokeWidth="1.6" />
      </g>
    </g>
  );
}

/* A teammate face in an office window. */
export function Teammate({ x, y, mood }: { x: number; y: number; mood: Mood }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-8" y="0" width="16" height="9" rx="4" fill="#4d96ff" stroke={OUTLINE} strokeWidth="1.5" />
      <circle cx="0" cy="-5" r="8" fill={SKIN} stroke={OUTLINE} strokeWidth="1.7" />
      <path d="M-8 -7 A8 8 0 0 1 8 -7 L8 -4 Q0 -11 -8 -4 Z" fill="#3a2e24" />
      <g transform="translate(0 -5) scale(0.72)">
        <Face mood={mood} />
      </g>
    </g>
  );
}

/* A soft filled cloud. */
export function Cloud({ x, y, scale = 1, dark = false, drift = 26, delay = -12 }: { x: number; y: number; scale?: number; dark?: boolean; drift?: number; delay?: number }) {
  return (
    <g className="kia-cloud" style={{ animationDuration: `${drift}s`, animationDelay: `${delay}s` }} transform={`translate(${x} ${y}) scale(${scale})`}>
      <g fill={dark ? "#8d99a5" : "#fffdf5"} stroke={OUTLINE} strokeWidth="2.2">
        <ellipse cx="0" cy="0" rx="30" ry="14" />
        <ellipse cx="22" cy="-8" rx="22" ry="12" />
        <ellipse cx="-22" cy="-6" rx="18" ry="10" />
      </g>
    </g>
  );
}

/* A gold coin. */
export function Coin({ x, y, r = 9 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#f4c542" stroke="#9c7414" strokeWidth="2" />
      <text x="0" y={r * 0.42} textAnchor="middle" fontSize={r * 1.1} fontFamily="var(--mono)" fontWeight="700" fill="#9c7414">
        $
      </text>
    </g>
  );
}

/* Word-wrap a spoken line for the bubble. */
export function wrapWords(s: string, n = 26): string[] {
  const words = s.split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    const t = cur ? `${cur} ${w}` : w;
    if (t.length > n && cur) {
      lines.push(cur);
      cur = w;
    } else cur = t;
  }
  if (cur) lines.push(cur);
  return lines;
}

/* A bold speech bubble, anchored by its tail tip at (x, y). */
export function SpeechBubble({ x, y, lines }: { x: number; y: number; lines: string[] }) {
  const w = Math.max(...lines.map((l) => l.length)) * 7.1 + 22;
  const h = lines.length * 15 + 14;
  const cx = Math.max(w / 2 + 8, Math.min(600 - w / 2 - 8, x));
  const top = y - 14 - h;
  return (
    <g className="kia-bubble-pop">
      <path d={`M${x - 7} ${y - 12} L${x} ${y} L${x + 7} ${y - 12} Z`} fill="#fffdf5" stroke={OUTLINE} strokeWidth="2" />
      <rect x={cx - w / 2} y={top} width={w} height={h} rx="10" fill="#fffdf5" stroke={OUTLINE} strokeWidth="2" />
      {lines.map((l, i) => (
        <text key={i} x={cx} y={top + 17 + i * 15} textAnchor="middle" fontSize="11.5" fontFamily="var(--mono)" fill={OUTLINE}>
          {l}
        </text>
      ))}
    </g>
  );
}

/* A focus token for the dock: icon in a chip, label beside. */
export function TokenIcon({ bucket }: { bucket: "growth" | "care" | "craft" }) {
  if (bucket === "growth")
    return (
      <g stroke={OUTLINE} strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M0 10 L0 -8" />
        <path d="M-6 -2 L0 -8 L6 -2" />
      </g>
    );
  if (bucket === "care")
    return <path d="M0 7 C-10 -1 -9 -9 -4 -10 C-1.5 -10.6 0 -8 0 -6 C0 -8 1.5 -10.6 4 -10 C9 -9 10 -1 0 7 Z" fill="#e76f51" stroke={OUTLINE} strokeWidth="1.8" />;
  return (
    <g fill="none" stroke={OUTLINE} strokeWidth="2.4" strokeLinecap="round">
      <circle cx="0" cy="0" r="4.5" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <line key={a} x1={Math.cos((a * Math.PI) / 180) * 7} y1={Math.sin((a * Math.PI) / 180) * 7} x2={Math.cos((a * Math.PI) / 180) * 10.5} y2={Math.sin((a * Math.PI) / 180) * 10.5} />
      ))}
    </g>
  );
}
