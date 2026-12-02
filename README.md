# Hemant Mahato — Short-form clipping

Vite + React + TypeScript + Tailwind, prerendered to static HTML at build time and hosted on GitHub Pages.

Three pages:

- `/`: the clipping sales page (`src/sales/`). Price, clip count, pages and every promise live in
  `src/sales/content.ts`. Link-preview card and icons: `node scripts/og-clipping.mjs`.
- `/portfolio/`: the general chat-style portfolio (`src/sections/`, Framer Motion + Lenis).
  Link-preview card: `node scripts/og-card.mjs`.
- `/wingy/`: the original Wingy application version (noindex, not linked). Both chat pages share the app;
  see `src/content/variant.ts`.

## Develop

```bash
npm install
npm run dev
```

## Images and video

Raw sources live in `assets-src/` (git-ignored: originals and the unblurred DM never ship).
`npm run assets` writes the optimized files to `public/media/` and the manifest in
`src/content/media.generated.json`. Commit those outputs.

## Deploy (GitHub Pages)

1. Push this repo to GitHub (branch `main`).
2. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml`: it builds the site at base `/`
   (user site: https://hemant12345-boop.github.io) with the absolute site URL for link previews.

Custom domain: set it in Settings → Pages; the workflow picks up the new URL automatically.

## Build locally

```bash
npm run build    # typecheck, client build, server build, prerender into dist/index.html
npm run preview
```

Set `SITE_URL` to get absolute `og:image` URLs (the workflow does this).
