import type { CSSProperties } from "react";
import { art, type ArtName } from "@/content/art";

type Props = { n: ArtName; alt?: string; className?: string; style?: CSSProperties; eager?: boolean };

/** A picture from public/art. Already sized and compressed, so it skips next/image. */
export default function Art({ n, alt = "", className, style, eager }: Props) {
  const [width, height] = art[n];
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/art/${n}.webp`} width={width} height={height} alt={alt} className={className} style={style} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} />;
}

/** CSS custom properties, typed once. */
export const vars = (v: Record<`--${string}`, string | number>) => v as CSSProperties;
