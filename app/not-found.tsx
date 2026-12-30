import { missing } from "@/content/copy";

export const metadata = { title: missing.title };

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1}>
      <div className="intro lost">
        <h1 className="measure">{missing.title}</h1>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- the motion script starts afresh on each page */}
        <p className="acts"><a className="btn" href="/">{missing.link}</a></p>
      </div>
    </main>
  );
}
