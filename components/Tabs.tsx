"use client";
import { usePathname } from "next/navigation";
import { tabs } from "@/content/copy";

export default function Tabs() {
  const here = usePathname();
  return tabs.map(({ text, url }) => <a key={url} href={url} aria-current={here === url ? "page" : undefined}>{text}</a>);
}
