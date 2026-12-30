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

One copper ball rolls down the page. When it reaches a thing, that thing does its job: the clock turns back, the shutter opens, the scales agree. It ends as the "Email me" button. The words stand still.

- `app/page.tsx`: the main page in plain HTML.
- `app/projects/page.tsx`: each product with its real screens, and the smaller builds.
- `app/games/page.tsx` and `components/games/`: two games you can play. Their rules are in `lib/line.ts` and `lib/market.ts`.
- `app/short/page.tsx`: the summary, everything on one still page, which also prints.
- `content/copy.ts`: every word. Change text here.
- `content/art.ts`: the width and height of every picture in `public/art`. Add a line when you add a picture.
- `app/globals.css`: all styles. Colours, letter sizes and spacing are named at the top.
- `lib/motion/`: `ball.ts` works out the ball's way down the page, `wakes.ts` what each thing does when the ball arrives, `cradle.ts` the swinging balls at the top.

## When nothing should move

Reduced motion, or scripts off: the same page, with everything already in its finished place.

## Files

- Resume: `public/kaustubh-jain-resume.pdf`
- Address used in links, the sitemap and share pictures: `lib/seo.ts`
- Old addresses (`/work`, `/about`, `/lab`, `/playground`) are redirected in `next.config.ts`.
- Font licence: `THIRD_PARTY_NOTICES.md`

## Deploy

GitHub to Vercel. Every push to `main` goes live.
