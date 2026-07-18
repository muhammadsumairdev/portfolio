# sumair.dev - Portfolio

A dark, monospace-forward portfolio for **Muhammad Sumair**, Senior Full-Stack
Developer (Next.js · React · Node.js · NestJS · Laravel). Modelled as an
**IDE-style explorer**: a landing page ("who am I" + social links + an **Explore**
button) that opens into a **two-panel explorer** - a persistent left profile +
file-tree nav (About · Skills · Projects · Repositories · Résumé) and a right
content pane that swaps per selected section.

**Deploy:** build `dist/` to Vercel (SPA rewrites are in `vercel.json`) and point
`sumair.dev` at it.

![Landing](screenshots/landing.webp)

## Layout

| Landing | Explorer - About |
| --- | --- |
| ![Landing](screenshots/landing.webp) | ![About](screenshots/explore-about.webp) |

| Skills | Projects |
| --- | --- |
| ![Skills](screenshots/skills.webp) | ![Projects](screenshots/projects.webp) |

| Repositories (live GitHub) | Résumé |
| --- | --- |
| ![Repositories](screenshots/repositories.webp) | ![Resume](screenshots/resume.webp) |

Mobile - the left panel collapses to a drawer:

| Landing | Explorer drawer |
| --- | --- |
| ![Mobile landing](screenshots/mobile-landing.webp) | ![Mobile drawer](screenshots/mobile-drawer.webp) |

## Sections

- **Landing** (`/`) - terminal `whoami` hero, real avatar, name with an outlined
  surname, a typed subtitle, social row (GitHub, LinkedIn, email-copy, phone),
  count-up stats, and a magnetic **Explore** button → `/explore/about`.
- **About** (`/explore/about`) - bio, "what I do" cards, core competencies,
  education, passions.
- **Skills** (`/explore/skills`) - six categorized tag clusters (Languages,
  Front-End, Back-End, Databases, Payments & Integrations, DevOps & Cloud).
- **Projects** (`/explore/projects`) - five **live product demos** (thumbnail,
  tech tags, *visit now* + *case study* links) and eight **real client projects**
  (AI Voice & Chat Agent, Sequence Automation Engine, Business Management SaaS,
  AI Property Measurements, Hospital IoT, Pet Park Booking, Event Ticketing +
  ZATCA, Real Estate CRM) with real companies and stacks.
- **Repositories** (`/explore/repositories`) - **live** from the GitHub API for
  `@muhammadsumairdev`, with a curated fallback (see architecture).
- **Résumé** (`/explore/resume`) - a formatted résumé (contact, summary, four real
  positions, categorized skills, competencies, education) with a **Save as PDF**
  button that prints via a dedicated `@media print` stylesheet (clean black-on-white
  A4, all app chrome stripped).
- Plus `/work/:slug` case-study pages for the five demos, and a custom **404**.

## Architecture

Vite + React 18 + TypeScript, Tailwind CSS v4 (theme tokens in `src/index.css`),
Motion for animation, `react-router-dom` (nested routes so every section is
shareable + SEO-indexable), Lenis for smooth scroll. Content is data-driven from
`src/data/*.json` (`projects`, `skills`, `experience`, `education`, `services`),
typed through `src/data/index.ts`.

**Live repositories with a resilient fallback** - `src/lib/github.ts` fetches
public repos from `api.github.com`, drops forks, sorts by stars then recency,
and caches the result in `sessionStorage`. GitHub allows ~60 unauthenticated
requests/hour and can be offline, so on any failure it falls back to a curated
`repos-fallback.json` and the header switches to "cached snapshot" - the section
is **never empty and never errors** (verified by blocking `api.github.com`).

**Theme** - respects the OS setting via `prefers-color-scheme`. The palette is a
set of CSS variables in `src/index.css`; a `@media (prefers-color-scheme: light)`
block flips the neutrals and darkens the blue/amber accents for AA contrast on
white, so every Tailwind `bg-*/text-*` utility (which references those variables)
switches automatically - no JS, no flash.

**Persistent shell** - the `/explore` layout keeps the profile sidebar mounted
while an inner `AnimatePresence` swaps the right pane, so navigation feels like an
app, not a page reload. `prefers-reduced-motion` is respected globally
(`MotionConfig` + CSS), which also disables Lenis and renders reveals instantly.

## Quality

Lighthouse on the production build: **Landing 91 / 100 / 100 / 100**,
**Explore/About 99 / 100** (performance / accessibility / best-practices / SEO).
WebP imagery (13 KB avatar, screenshots), async fonts, lazy images, aria-labels,
visible focus rings, keyboard-dismissable mobile drawer, generated `og.png`,
`sitemap.xml`, `robots.txt`.

## Scripts

```bash
npm run dev       # local dev server
npm run build     # type-check + production build
npm run preview   # serve the production build
npm run og        # regenerate public/og.png (resvg + fetched fonts)
```

## Before deploying - a couple of placeholders

- `src/data/index.ts` → `SITE.cv`: to serve a real PDF instead of browser print, drop it at
  `public/cv.pdf` and set `cv: "/cv.pdf"` - the Résumé button switches to a direct
  download automatically.
- If deploying somewhere other than `https://sumair.dev`, update the URLs in
  `index.html`, `public/sitemap.xml`, and `public/robots.txt`.
