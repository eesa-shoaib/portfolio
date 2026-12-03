# Eesa Shoaib — Portfolio

A personal portfolio for Eesa Shoaib, presented as a quiet terminal-style layout: dense rows, plain panes, and monospace type. Every page is prerendered to static HTML; client JavaScript only covers the parts that need interaction.

Live sections: **Home**, **Projects**, **Experience**, **About**, **Contact**, plus a 404.

---

## Stack

- **Vite 8** — dev server and build
- **React 19** — UI
- **React Router 8** — routing, rendered both in the browser and at build time
- **Tailwind CSS 4** + **daisyUI 5** — styling, via `@tailwindcss/vite`
- **TypeScript 7**
- **Oxlint** — linting
- **Lucide** — icons
- **Fontsource** — self-hosted Martian Mono and Outfit
- **Sharp** — converts the generated Open Graph SVG to PNG

No meta-framework. Pages are ordinary React components; routes are declared in one file. A small prerender step turns them into static HTML.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | Typecheck, build the client, build the SSR entry, then prerender every route |
| `npm run build:client` | Client bundle only |
| `npm run prerender` | Re-run the prerender step against an existing `dist/` |
| `npm run preview` | Serve the production build locally (directory indexes are not resolved; use any static server) |
| `npm run typecheck` | Typecheck only |
| `npm run lint` | Oxlint |

## Build pipeline

`npm run build` runs four stages:

1. `tsc -b` — typecheck.
2. `vite build` — client bundle into `dist/`.
3. `vite build --ssr src/entry-server.tsx --outDir dist-ssr` — server entry for rendering.
4. `node scripts/prerender.mjs` — render every known route to `dist/<route>/index.html`, then write `404.html`, `sitemap.xml`, `robots.txt` and `og.png`.

The client hydrates when `#root` already has markup, and mounts normally otherwise.

## Project structure

```
index.html                    # HTML shell, baseline <head>, #root
src/
  main.tsx                    # hydrates or mounts the router
  router.tsx                  # createBrowserRouter
  routes.tsx                  # shared route tree (browser + prerender)
  entry-server.tsx            # render(url) for the prerender step
  globals.css                 # Tailwind import, daisyUI theme, tokens
  components/
    RootLayout.tsx            # AppShell + Outlet + scroll restoration
    shell/                    # AppShell, Header, NavLinks, MobileMenu,
                              #   Breadcrumb, KeyBar
    shortcuts/                # registry, useHotkeys, ShortcutsDialog
    ui/                       # Pane, Tag, StatusDot, DataRow, Disclosure
    projects/                 # ProjectList, FilterChips, ProjectDetail
    contact/                  # ContactForm
  pages/
    Home.tsx                  # /
    ProjectsLayout.tsx        # /projects — persistent list + detail slot
    Projects.tsx              # /projects — overview pane
    ProjectDetailPage.tsx     # /projects/:slug
    Experience.tsx            # /experience
    About.tsx                 # /about
    Contact.tsx               # /contact
    NotFound.tsx              # *
  lib/
    content/                  # types, profile, tech, projects, roles, contact
    format.ts                 # year-month date formatting
    seo.ts                    # per-route metadata, JSON-LD, prerender paths
    nav.ts                    # breadcrumbs derived from the URL
    usePageMeta.ts            # keeps title/description in sync on navigation
scripts/
  prerender.mjs               # static HTML, 404, sitemap, robots, OG image
public/
  cv.pdf
  favicon.ico
  _redirects                  # static-host 404 fallback
```

Editing the site is mostly editing `src/lib/content/`. Adding a page means adding a component in `src/pages/`, one route in `src/routes.tsx`, and one entry in `prerenderPaths()` in `src/lib/seo.ts`.

## Content model

Content is split by concern under `src/lib/content/` and re-exported from `index.ts`.

- `projects.ts` — projects, featured list, neighbours, derived filter chips
- `tech.ts` — one tech catalog feeding both About skills and project filters
- `roles.ts` — work and education, newest first
- `contact.ts` — the single source for contact links and JSON-LD
- `profile.ts` — name, role, location, summary, CV path, optional availability line

Dates are stored as `YYYY-MM` and formatted at render time. `end: null` means present.

## Keyboard

Shortcuts are a layer over the interface, never a requirement. The key bar and the shortcuts dialog read the same registry in `src/components/shortcuts/registry.ts`, so a hint is never shown for a key that does nothing on that route.

| Key | Action |
|---|---|
| `Tab` / `Shift+Tab` | Move focus |
| `Enter` | Follow the focused link |
| `?` | Shortcuts dialog |
| `j` / `k` | Move between project rows |
| `/` | Focus the project filter |
| `Esc` | Clear the filter / close the dialog |
| `[` / `]` | Previous / next project |

Shortcut hints are hidden on touch devices; rows grow from 36px to 44px on coarse pointers.

## Small screens

- The key bar is desktop-only. Location and availability move into the menu sheet and the About page, so touch users never see a shortcut they cannot use.
- The menu is a full-screen native `<dialog>`: 44px rows, a `>` marker on the current page, focus trapped, Esc and backdrop close.
- Form and filter fields are 16px on coarse pointers, which stops iOS Safari zooming the page on focus.
- A sticky `Back to projects` row sits at the top of each project; previous/next stack as full-width rows.
- Client navigation moves focus to the new page heading so keyboard and screen-reader users do not stay on the old page.
- Layouts reflow without horizontal scrolling down to 320px.

## Theme

The daisyUI theme is `tui-earth`, defined in `src/globals.css` and activated with `data-theme="tui-earth"` on `<html>`.

- **Primary** — burnt orange, used for buttons and focus rings
- **Secondary** — olive green, used for tag outlines
- **Accent** — warm gold, used for links and active nav
- **Danger** — a lighter red than the daisyUI error token, for form errors as text
- **Muted text** — base-content at 80% opacity, which clears 4.5:1 on every surface

## Notes on behaviour

- **Static HTML.** Every route is prerendered; hydration only takes over interactive pieces.
- **Contact form** opens the visitor's mail client via `mailto:`. There is no backend.
- **Metadata** is written per route at build time and updated on client navigation by `usePageMeta`.
- **Canonical URLs** use `SITE_URL` in `src/lib/seo.ts`. Change it when the production domain is known.

## Deployment

`npm run build` produces a static `dist/` directory with one `index.html` per route.

- **Netlify / Cloudflare Pages** — works as-is; `public/_redirects` serves `/404.html` with a 404 status for unknown paths.
- **Vercel** — add a rewrite of unknown paths to `/404.html`.
- **GitHub Pages** — serve `404.html` automatically; no SPA rewrite needed.
- **Any static host** — serve the directory index for each route and the custom 404 page for misses.

---

Built and designed by Eesa Shoaib.
