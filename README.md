# Stylebook: a field guide to UI aesthetics

An interactive catalogue of 28 UI visual styles, split into a 12-style beginner track and a
16-style intermediate track.

**The idea:** every specimen is the *same* React component with the *same* markup. Only one
CSS class changes. That turns "aesthetic" into something you can study: which borders,
shadows, radii, colors and type create each look, and what each one costs in usability.

## Features

- **Index**: live, scaled-down specimens with category filters and search
- **Style pages**: an interactive specimen plus history, signature traits, when to use and when to
  avoid, accessibility notes, extracted tokens (click a swatch to copy it) and the full CSS
  with a copy button
- **Learn**: a beginner → intermediate path, with what each style teaches
- **Live contrast checker**: measures every text element in the rendered specimen against WCAG AA/AAA
- **Case-study notes**: the design goal, five key decisions with the reasoning behind each, trade-offs and a
  takeaway on every page, exportable as Markdown (with the live contrast results included)
- **Remix**: change the tokens (color, radius, borders, shadow type, blur, type) and download the generated CSS;
  the contrast check reruns live and the URL is shareable
- **Compare**: any two styles side by side, with swap and shuffle (shareable via `?a=&b=`)
- One source of truth: each skin file is imported both as a stylesheet *and* as raw text
  (`import.meta.glob(..., { query: '?raw' })`), so the code shown is the code that runs

## Run it

Requires Node 18+.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the build locally
```

## Project structure

```
src/
  data/styles.js        ← all written content (history, use/avoid, a11y, traits)
  skins/<id>.css        ← one file per style; the file name must match the id
  styles/demo-base.css  ← neutral layout for the demo kit (low specificity via :where)
  styles/app.css        ← the site's own editorial design
  components/
    DemoKit.jsx         ← the shared interface every skin re-dresses
    MiniPreview.jsx     ← scaled, non-interactive thumbnail (ResizeObserver)
    Tokens.jsx          ← palette, fonts and radius extracted from the skin CSS
    CodeBlock.jsx
    Layout.jsx
  pages/ Home, StylePage, Compare, About, NotFound
  lib/skins.js          ← loads skins and parses tokens
```

## Add a new style

1. Add an entry to `BASE` in `src/data/styles.js` with a new `id`, a level and lesson in
   `src/data/learning.js` (and a place in a track), and case-study notes in `src/data/decisions.js`.
2. Create `src/skins/<id>.css`. Scope everything under `.skin-<id>`, and start by overriding the
   custom properties (`--bg`, `--surface`, `--accent`, `--radius`, `--shadow`, `--font-display`,
   and so on), then style specific parts (`.d-card`, `.d-btn`, `.d-input`, `.d-switch`, `.d-progress`,
   `.d-badge`, `.d-deco i` for background decorations).
3. If it needs a font, add it to the Google Fonts link in `index.html`.

That's all: it appears in the index, gets its own page and shows up in Compare.

## Deploy

`npm run build` prerenders every route to static HTML (`scripts/prerender.js`), each with its own
title, description, canonical URL and social-preview tags from `src/lib/seo.js`. It also writes
`404.html` and `sitemap.xml`. New styles are picked up automatically. If the domain changes, update
`SITE_URL` in `src/lib/seo.js` and the sitemap line in `public/robots.txt`.

- **Vercel**: import the repo. `vercel.json` serves `about.html` at `/about` (`cleanUrls`), and
  unknown URLs get `404.html` with a real 404 status.
- **Netlify**: build `npm run build`, publish `dist`. Pretty URLs and `404.html` work by default.

## Ideas for v2

- **TypeScript**: type the `STYLES` data so each entry is checked at build time.
- **Framer Motion**: animate the transition when switching styles in Compare.
- **Shiki**: syntax-highlight the CSS view.
- **APCA**: add the newer contrast model next to WCAG 2.
- **Color-blindness simulation**: SVG filters that show the specimen as a deuteranope or protanope sees it.
- **Timeline page**: plot the styles by era.
- **MDX**: move the long-form history into MDX files for richer writing.
