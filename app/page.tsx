import type { Metadata } from "next";
import { HomeV2 } from "@/components/ds/HomeV2";
import { routeMetadata, siteDescription } from "@/lib/seo";

export const metadata: Metadata = routeMetadata({
  path: "/",
  description: siteDescription,
});

export default function HomePage() {
  return <HomeV2 />;
}
