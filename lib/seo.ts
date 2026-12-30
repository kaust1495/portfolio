import type { Metadata } from "next";
import { name, opening } from "@/content/copy";

export const siteUrl = "https://kaustubhjain.vercel.app";
export const siteTitle = `${name}: ${opening.title.join(" ")}`;
export const siteDescription = `${opening.line} ${opening.title.join(" ")}`;

/** Metadata for one route. Each route names its own URL, so none inherits the home page's. */
export function routeMetadata({ path, title = siteTitle }: { path: string; title?: string }): Metadata {
  const images = [{ url: "/share.jpg", width: 1200, height: 630, alt: siteTitle }];
  return {
    title,
    description: siteDescription,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, siteName: name, locale: "en_IN", title, description: siteDescription, images },
    twitter: { card: "summary_large_image", title, description: siteDescription, images: images.map((i) => i.url) },
  };
}
