export const $ = <T extends Element = HTMLElement>(q: string, from: ParentNode = document) => from.querySelector<T>(q);
export const $$ = <T extends Element = HTMLElement>(q: string, from: ParentNode = document) => [...from.querySelectorAll<T>(q)];
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;

/** One loop for all motion. A job gets the seconds since the last frame and returns false when it is done; with no jobs, nothing runs. */
type Job = (dt: number) => boolean | void;
const jobs = new Set<Job>();
let last = 0;
const tick = (t: number) => {
  const dt = clamp((t - last) / 1000, .001, .032);
  last = t;
  jobs.forEach((job) => { if (job(dt) === false) jobs.delete(job); });
  if (jobs.size) requestAnimationFrame(tick);
};
export const run = (job: Job) => {
  if (!jobs.size) { last = performance.now(); requestAnimationFrame(tick); }
  jobs.add(job);
};
export const running = (job: Job) => jobs.has(job);

/** Things that move by themselves only do so while they are on screen and nobody has paused the site. */
let paused = false;
const seen = new Map<Element, boolean>();
const wakers: (() => void)[] = [];
const wake = () => wakers.forEach((f) => f());
let eye: IntersectionObserver | undefined;
export const live = (el: Element) => !paused && !document.hidden && !!seen.get(el);
export const look = (el: Element) => {
  if (!eye) {
    eye = new IntersectionObserver((list) => { list.forEach((e) => seen.set(e.target, e.isIntersecting)); wake(); }, { threshold: .25 });
    document.addEventListener("visibilitychange", wake);
  }
  eye.observe(el);
};
export const watch = (el: Element, f: () => void) => { look(el); wakers.push(f); };

export const isPaused = () => paused;
export const setPaused = (p: boolean) => { paused = p; wake(); };
