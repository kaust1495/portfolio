import { ball } from "./ball";
import { cradle } from "./cradle";
import { $, $$, setPaused } from "./loop";
import { revolve } from "./rows";
import { wakes } from "./wakes";

const root = document.documentElement;
let again: (() => void) | undefined;

export function start() {
  if (again) return;
  if ($(".cradle")) cradle();
  $$(".track:not(.chart)").forEach(revolve);
  const { wake, replay } = wakes(), fresh = $(".measure") ? ball(wake) : () => {};
  again = () => { fresh(); replay(); };
}

/** Paused, the page is the same finished page a visitor without scripts gets: nothing is pinned, nothing waits. What is on screen stays where it is. */
export function toggle() {
  const still = !root.classList.contains("still"), part = $$("main > *").find((el) => el.getBoundingClientRect().bottom > 120), was = part?.getBoundingClientRect().top ?? 0;
  setPaused(still);
  root.classList.toggle("still", still);
  root.classList.remove("start");
  root.classList.toggle("moves", !still);
  // a page without the ball never gets ready: its button is filled from the start
  root.classList.toggle("ready", !still && !!$(".measure"));
  try { if (still) sessionStorage.setItem("still", "1"); else sessionStorage.removeItem("still"); } catch { /* private windows may refuse; the choice then lasts for this page */ }
  if (!still) { if (again) again(); else start(); }
  if (part) scrollTo({ top: scrollY + part.getBoundingClientRect().top - was, behavior: "instant" });
}
