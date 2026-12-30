# Kaustubh Jain: portfolio

Personal site. Next.js (App Router) and TypeScript, one stylesheet, deployed on Vercel: https://kaustubhjain.vercel.app

## Develop

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run verify   # words, types, lint, build and page metadata
```

## The idea

Each line of type fills the room it has. His photo, or the real thing he built, takes that room away or gives it back.

- `app/page.tsx`: the main page, nine parts in normal HTML.
- `components/moving/scenes.ts`: how long each part lasts and how much room each line gets.
- `components/moving/play.ts`: the movement. It is printed into the page as text and starts before React, so a slow phone does not wait for it. It must not use anything declared outside itself.
- `app/short/page.tsx`: everything on one still page, which also prints.
- `content/copy.ts`: every word. Change text here.

## When nothing should move

- Reduced motion: the same parts, each in its finished state.
- Scripts off, or a window under 500 pixels high: a plain page with the same content.

## Files

- Resume: `public/kaustubh-jain-resume.pdf`
- Address used in links, the sitemap and share pictures: `lib/seo.ts`
- Old addresses (`/work`, `/about`, `/lab`, `/playground`) are redirected in `next.config.ts`.
- Font licence: `THIRD_PARTY_NOTICES.md`

## Deploy

GitHub to Vercel. Every push to `main` goes live.
