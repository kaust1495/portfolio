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

Every achievement is a thing you can look at. The words and his photo stand still. Only the thing beside the words moves, once, when it is reached.

- `app/page.tsx`: the main page in plain HTML: work, awards, skills, certificates, education, contact.
- `components/objects.tsx`: the drawings, one for each achievement.
- `components/Fit.tsx`: headlines in which every line fills its column. The sizes are measured once and kept in `content/copy.ts`.
- `app/globals.css`: all styles. The normal rules are the finished picture; the rules under `.js` say where each part starts from, and only apply when the page may move.
- `app/short/page.tsx`: everything on one still page, which also prints.
- `content/copy.ts`: every word. Change text here.

## When nothing should move

Reduced motion, or scripts off: the same page, with every drawing already finished.

## Files

- Resume: `public/kaustubh-jain-resume.pdf`
- Address used in links, the sitemap and share pictures: `lib/seo.ts`
- Old addresses (`/work`, `/about`, `/lab`, `/playground`) are redirected in `next.config.ts`.
- Font licence: `THIRD_PARTY_NOTICES.md`

## Deploy

GitHub to Vercel. Every push to `main` goes live.
