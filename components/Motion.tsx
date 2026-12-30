"use client";
import { useEffect } from "react";

let started = false;

/** The page is finished without this. Where motion is welcome, one copper ball runs it: words never move while they are read. */
export default function Motion() {
  useEffect(() => {
    // a picture further along a row is off screen, so left alone the browser would fetch it only as it slides in
    const near = new IntersectionObserver((seen) => seen.forEach((e) => {
      if (!e.isIntersecting) return;
      near.unobserve(e.target);
      e.target.querySelectorAll("img").forEach((i) => { i.loading = "eager"; });
    }), { rootMargin: "900px 0px" });
    document.querySelectorAll(".track").forEach((t) => near.observe(t));
    return () => near.disconnect();
  }, []);
  useEffect(() => {
    if (started || !document.documentElement.classList.contains("moves")) return;
    started = true;
    // without it the page is the plain, finished one
    import("@/lib/motion/start").then((m) => m.start(), () => document.documentElement.classList.remove("moves", "start"));
  }, []);
  return (
    <div className="ball" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element -- 5 KB, already sized */}
      <img src="/art/ball.webp" width={160} height={160} alt="" />
    </div>
  );
}
