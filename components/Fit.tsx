import type { Line } from "@/content/copy";

/** A headline in which every line fills the column. Sizes come from content/copy.ts, so it never moves. `blue`: the lines, from 0, that carry the point. */
export function Fit({ lines, blue = [], as: Tag = "h2" }: { lines: Line[]; blue?: number[]; as?: "h1" | "h2" | "h3" }) {
  return (
    <Tag className="fit">
      {lines.map(([words, stretch, long], i) => (
        <span key={words} className={blue.includes(i) ? "blue" : undefined} style={{ fontStretch: `${stretch}%`, fontSize: `${(99.4 / long).toFixed(2)}cqi`, paddingBottom: /[gpqy]/.test(words) ? ".17em" : /,/.test(words) ? ".08em" : undefined }}>
          {words}{" "}
        </span>
      ))}
    </Tag>
  );
}
