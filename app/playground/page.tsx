import type { Metadata } from "next";
import { routeMetadata } from "@/lib/seo";
import { FadeIn } from "@/components/FadeIn";
import { Playground } from "@/components/games/Playground";

export const metadata: Metadata = routeMetadata({
  path: "/playground",
  title: "Playground",
  description:
    "Three small games about product judgment - Product Detective, Keep It Alive, and Ship It - plus PLC Quest, a finished game on its own site. Built by Kaustubh Jain.",
});

export default function PlaygroundPage() {
  return (
    <div className="wrap max-w-[720px] pb-24 pt-10">
      <FadeIn>
        <p className="label">Playground</p>
        <h1 className="h2 mt-3 max-w-[22ch]">Same ideas as the rest of the site — just more fun.</h1>
        <p className="mt-4 max-w-[54ch] text-sm" style={{ color: "var(--muted)" }}>
          Each of these dramatises one part of the actual job: reading a product (Product
          Detective), reading a business (Keep It Alive), and reading a roadmap (Ship It). I built
          them, so they count as projects too.
        </p>
      </FadeIn>

      <FadeIn delay={0.05} className="mt-10">
        <Playground />
      </FadeIn>
    </div>
  );
}
