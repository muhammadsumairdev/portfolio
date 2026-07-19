# sumair.dev - Portfolio

A warm, client-friendly portfolio for **Muhammad Sumair**, a full-stack web
developer. It's written for the non-technical people who actually hire - shop
owners, founders, small businesses - so it leads with plain language and outcomes,
not jargon. A friendly landing page opens into a two-panel "explorer": a profile
card on the left, and content that swaps on the right (About · Skills · Work ·
Code · Résumé · Contact).

**Deploy:** build `dist/` to Vercel (SPA rewrites are in `vercel.json`) and point
`sumair.dev` at it.

![Landing](screenshots/landing.webp)

## Screens

| Landing (dark mode) | About |
| --- | --- |
| ![Landing dark](screenshots/landing-dark.webp) | ![About](screenshots/explore-about.webp) |

| Work | Contact |
| --- | --- |
| ![Work](screenshots/work.webp) | ![Contact](screenshots/contact.webp) |

Mobile - the left panel collapses to a menu:

![Mobile](screenshots/mobile.webp)

## What's here

- **Landing** (`/`) - a warm, photo-forward hero: plain headline ("I build web apps
  that grow your business"), a short pitch, and two clear buttons (See my work / Get
  in touch), with trust stats and social links.
- **About** - who I am in plain terms, a "How working together works" 3-step strip,
  a "What I can build for you" grid (online stores, booking, invoicing, AI
  assistants, custom apps), and education.
- **Skills** - the toolkit, grouped and framed for a non-technical reader.
- **Work** - five **live demos you can click and try** (with outcome-first
  descriptions) plus eight real client projects; each links to a case study.
- **Code** - public GitHub repos pulled **live** from the API, clearly marked as
  optional/"for the technically curious", with a curated fallback.
- **Résumé** - a clean résumé with a **Save as PDF** button (print stylesheet).
- **Contact** - direct buttons only (no form): WhatsApp, email (write + copy),
  LinkedIn, and an availability note.
- Plus `/work/:slug` case studies and a friendly custom 404.

## Design

- **Warm & approachable**: a soft cream background, a **teal** primary with a
  **terracotta** accent, rounded cards, the photo featured. **Fraunces** (soft
  serif) headings + **Inter** body - no monospace, no terminal styling.
- **Theme-aware**: respects the OS light/dark setting via `prefers-color-scheme`
  (warm cream by default, warm dark for dark-mode users). The palette is a set of
  CSS variables in `src/index.css`; a media block flips them. Text on teal uses an
  `--color-onbrand` token that flips too, so buttons stay AA-legible in both themes.
- **Motion**: tasteful entrance and scroll reveals, magnetic CTA, smooth scrolling
  (Lenis); `prefers-reduced-motion` respected.

## Architecture

Vite + React 18 + TypeScript, Tailwind CSS v4 (tokens in `src/index.css`), Motion,
`react-router-dom` (nested routes so every section is shareable + SEO-indexable).
Content is data-driven from `src/data/*.json` (`projects`, `services`, `skills`,
`experience`, `education`), typed through `src/data/index.ts`. Repositories fetch
live from GitHub via `src/lib/github.ts` with a `sessionStorage` cache and a curated
`repos-fallback.json` (never empty, never errors).

Lighthouse on the production build: **99 / 100 / 100 / 100**
(performance / accessibility / best-practices / SEO).

## Scripts

```bash
npm run dev       # local dev server
npm run build     # type-check + production build
npm run preview   # serve the production build
npm run og        # regenerate public/og.png (warm share card)
```

## Before deploying

- All contact details are real (email, WhatsApp `+92 304 1044078`, GitHub, LinkedIn).
- Optional: drop a real CV at `public/cv.pdf` and set `SITE.cv` in
  `src/data/index.ts` to `"/cv.pdf"` - the Résumé button then downloads it directly
  instead of using the browser's Save-as-PDF.
- If deploying somewhere other than `https://sumair.dev`, update the URLs in
  `index.html`, `public/sitemap.xml`, and `public/robots.txt`.
