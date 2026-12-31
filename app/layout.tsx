import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Newsreader } from "next/font/google";
import Motion from "@/components/Motion";
import Pause from "@/components/Pause";
import Tabs from "@/components/Tabs";
import { contact, mailto, name } from "@/content/copy";
import { siteUrl } from "@/lib/seo";
import "./globals.css";

const face = Hanken_Grotesk({ subsets: ["latin"], variable: "--face", display: "swap" });
// only the quote on the last screen speaks in another voice
const voice = Newsreader({ subsets: ["latin"], weight: "500", style: "italic", variable: "--voice", display: "swap", preload: false });

export const metadata: Metadata = { metadataBase: new URL(siteUrl), authors: [{ name, url: contact.linkedin }], robots: { index: true, follow: true } };
export const viewport: Viewport = { themeColor: "#f1ebe0" };

// Before the first paint: motion only where it is welcome and not paused earlier in this visit, and the entrance only on the main page.
const moves = `if(matchMedia("(prefers-reduced-motion:no-preference)").matches){let s;try{s=sessionStorage.getItem("still")}catch{}document.documentElement.classList.add(...(s?["still"]:location.pathname==="/"&&!location.hash?["moves","start"]:["moves"]))}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    url: siteUrl,
    email: contact.email,
    sameAs: [contact.linkedin, contact.github],
    address: { "@type": "PostalAddress", addressLocality: "Gurugram", addressCountry: "IN" },
  };
  return (
    <html lang="en" className={`${face.variable} ${voice.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: moves }} /></head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <header className="top">
          {/* Plain links, because the motion script has to start afresh on each page. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a className="name" href="/">{name}</a>
          <Pause />
          <nav aria-label="Main"><Tabs /></nav>
          <details className="menu"><summary>Menu</summary><nav aria-label="Main"><Tabs /></nav></details>
          <a className="btn" href={mailto}>Email me</a>
        </header>
        {children}
        <svg className="rail all" aria-hidden="true" />
        <Motion />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
