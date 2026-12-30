import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { contact, name } from "@/content/copy";
import { siteUrl } from "@/lib/seo";
import "./globals.css";

// Roboto Flex cut to the letters, weights and widths this site uses: 62 KB instead of 191. See THIRD_PARTY_NOTICES.md.
const face = localFont({ src: "./roboto-flex.woff2", weight: "500 760", variable: "--font-face", display: "swap", declarations: [{ prop: "font-stretch", value: "25% 151%" }] });

const parts = [["Work", "bank"], ["Awards", "awards"], ["Skills", "skills"], ["Certificates", "certificates"], ["Education", "education"]];

export const metadata: Metadata = { metadataBase: new URL(siteUrl), authors: [{ name, url: contact.linkedin }], robots: { index: true, follow: true } };
export const viewport: Viewport = { themeColor: "#cdc6bc" };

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
    <html lang="en" className={face.variable} suppressHydrationWarning>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <header className="top">
          {/* Plain links, because the script of the main page has to run each time that page is opened. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a className="name" href="/">{name}</a>
          <nav aria-label="Parts of the page" className="parts">
            {parts.map(([label, id]) => <a key={id} href={`/#${id}`}>{label}</a>)}
          </nav>
          <nav aria-label="Main">
            <a href="/short">Short version</a>
            <a href={contact.resume}>Resume</a>
            <a href={`mailto:${contact.email}`}>Email</a>
          </nav>
        </header>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
