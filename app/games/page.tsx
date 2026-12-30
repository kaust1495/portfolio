import type { Metadata } from "next";
import End from "@/components/End";
import Line from "@/components/games/Line";
import Market from "@/components/games/Market";
import { games, name } from "@/content/copy";
import { routeMetadata } from "@/lib/seo";

export const metadata: Metadata = routeMetadata({ path: "/games", title: `${name}: Games` });

export default function Games() {
  return (
    <main id="main" tabIndex={-1}>
      <div className="intro"><h1 className="measure">{games.title}</h1><p>{games.text}</p><noscript><p>{games.off}</p></noscript></div>
      <Line />
      <Market />
      <End />
    </main>
  );
}
