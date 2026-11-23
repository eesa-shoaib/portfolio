# Eesa Shoaib — Portfolio

A personal portfolio for Eesa Shoaib, presented as a piece of vintage hardware: bezel panels, scanlines, terminal readouts, and monospace type.

Live sections: **Home**, **Projects**, **Experience**, **About**, **Contact**, plus a terminal-style 404.

---

## Stack

- **Vite 8** — dev server and build
- **React 19** — UI
- **React Router 8** — client-side routing (`createBrowserRouter`)
- **Tailwind CSS 4** + **daisyUI 5** — styling, via `@tailwindcss/vite`
- **TypeScript 7**
- **Oxlint** — linting
- **Lucide** — icons
- **Fontsource** — self-hosted Martian Mono and Outfit

No framework, no server components, no meta-framework conventions. Pages are ordinary React components; routes are declared in one file.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | Typecheck (`tsc -b`) then build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | Typecheck only |
| `npm run lint` | Oxlint |

## Project structure

```
index.html              # HTML shell, <head> meta, #root
src/
  main.tsx              # mounts the router
  router.tsx            # all routes, in one place
  globals.css           # Tailwind import, daisyUI plugin + theme
  components/
    RootLayout.tsx      # Navbar + Outlet + Footer + scroll restoration
    Navbar.tsx          # sticky nav, active states, mobile menu
    Footer.tsx
    BezelPanel.tsx      # cut-corner panel primitive
    BracketChip.tsx     # [ label ] eyebrow
    Tag.tsx
    ProjectCard.tsx
    TimelineEntry.tsx
    TechnicalSkills.tsx
    FilterTabs.tsx
  pages/
    Home.tsx            # /
    Projects.tsx        # /projects
    Experience.tsx      # /experience
    About.tsx           # /about
    Contact.tsx         # /contact
    NotFound.tsx        # *
  lib/
    content.ts          # all site content: summary, skills, work, education, projects
    usePageTitle.ts     # per-route document.title
public/
  cv.pdf
  favicon.ico
  _redirects            # SPA fallback for Netlify / Cloudflare Pages
```

Editing the site is mostly editing `src/lib/content.ts`. Adding a page means adding a component in `src/pages/` and one route object in `src/router.tsx`.

## Theme

The daisyUI theme is `tui-earth`, defined inline in `src/globals.css` via `@plugin "daisyui/theme"` and activated with `data-theme="tui-earth"` on `<html>` in `index.html`.

- **Primary** — burnt orange, used for CTAs and active states
- **Secondary** — olive green
- **Accent** — warm gold, used for "active/online" indicators
- **Neutral** — grey, used for high-contrast panels

## Notes on behaviour

- **Client-side routing only.** All routes are served from one `index.html`. Deep links need a SPA fallback (see below).
- **Contact form** opens the visitor's mail client via `mailto:`. There is no backend.
- **Titles** are set per route by `usePageTitle`; the static `<title>` in `index.html` covers the pre-hydration paint.
- **Scrolling** is restored on navigation by React Router's `<ScrollRestoration />`.

## Deployment

`npm run build` produces a static `dist/` directory.

- **Netlify / Cloudflare Pages** — works as-is; `public/_redirects` rewrites unknown paths to `index.html`.
- **Vercel** — add a rewrite of `/(.*)` to `/index.html`.
- **GitHub Pages** — copy `dist/index.html` to `dist/404.html` after building, or use a HashRouter.
- **Any static host** — configure the 404/fallback to serve `index.html`.

---

Built and designed by Eesa Shoaib.
