# SHEIKH SALIQ RIZWAN — Portfolio

Single-page personal portfolio for **SHEIKH SALIQ RIZWAN** (Software Engineer · Data Analytics · AI).
Dark luxury theme, built with Vite + React 19 + TypeScript + Tailwind v4 + Framer Motion.
All copy lives in `src/data.ts` — components read from it, so content edits stay in one file.

**Live site:** https://saliq-premium-portfolio-8e3r8w.freebuff.site
**Direct links page:** https://saliq-premium-portfolio-8e3r8w.freebuff.site/links.html

## Run locally

```bash
npm install
npm run dev        # http://127.0.0.1:5173
```

Other scripts: `npm run build` (typecheck + production build to `dist/`), `npm run preview`, `npm run typecheck`.

## Rebuild the resume

`public/resume.pdf` is generated from the content in `src/data.ts`:

```bash
node scripts/make-resume.mjs
```

## Deploy

```bash
npm run build
```

Then publish the `dist/` output with `sites.manifest.json` (Freebuff Sites). The Worker in `sites-worker.js` serves the static build; `public/links.html` is served at `/links.html`.
