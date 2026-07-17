# Elementum — Marketing Landing Page

A pixel-focused, fully responsive recreation of the "Elementum" Figma landing
page, built with React + Vite. Implemented from a static design export (no
Figma API access), so all copy, imagery, spacing and color values were
reverse-engineered directly from the provided screenshots.

## Tech Stack

- **React 19** (function components + hooks only)
- **Vite** — dev server & build tooling
- **JavaScript** (no TypeScript)
- **CSS Modules** for component-scoped styling + a small global token sheet
  (`src/styles/variables.css`) for shared design values
- **react-icons** for the menu open/close icons
- **Google Fonts** — `Grandstander` (display) + `Poppins` (body), chosen as
  the closest freely-licensed match to the original design's rounded,
  slightly playful display typeface (which itself is a personal-use-only
  font and could not be redistributed)

No component libraries (Bootstrap / MUI / Chakra) are used — every UI piece
is hand-built and reusable.

## Requirements

- **Node.js 18.0.0 or newer** (also tested on Node 20/22). Tooling is
  pinned to versions that officially support Node 18:
  - `vite@^5.4.11` (Vite 6+/7+/8+ dropped Node 18 support)
  - `@vitejs/plugin-react@^4.3.4`
  - `react@^18.3.1` / `react-dom@^18.3.1`
  - `oxlint@^1.16.0` (the last oxlint 1.x line still supporting Node 18;
    1.17+ requires Node 20.19+/22.12+)
- **npm 9+** (ships with Node 18)

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (http://localhost:5173)
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview

# 5. Lint the project
npm run lint
```

## Folder Structure

```
src/
├── assets/
│   ├── images/
│   │   ├── avatars/              # hero collage profile photos
│   │   ├── testimonial-avatars/  # avatars scattered around the quote
│   │   ├── meeting.jpg
│   │   ├── lunch.jpg
│   │   └── collage.jpg
│   └── icons/
├── components/                   # small, reusable, presentational pieces
│   ├── Avatar/
│   ├── Button/
│   ├── Decorations/               # hand-drawn line/blob/triangle SVGs
│   ├── Footer/
│   ├── Navbar/
│   ├── OfferRow/
│   ├── SectionHeading/
│   ├── SplitSection/
│   └── Testimonial/
├── sections/                     # page-level compositions of components
│   ├── Hero/
│   ├── Story/
│   ├── Offer/
│   ├── Testimonials/
│   └── Newsletter/
├── hooks/                        # (reserved for future custom hooks)
├── utils/
│   └── avatars.js                # centralised image imports/config
├── styles/
│   ├── variables.css             # design tokens (color, type, spacing)
│   └── global.css                # reset + base styles + shared utility classes
├── App.jsx
└── main.jsx
```

## Design Tokens

All colors, spacing, radii and font sizes live in
`src/styles/variables.css` as CSS custom properties, so the whole visual
language can be re-themed from one file. Colors were sampled directly from
the source design export rather than eyeballed, to stay true to the
original palette (soft mint/green, blush pink, coral, and violet accents on
a warm white background).

## Responsive Behavior

- **Desktop (≥ 900px):** full navigation bar, multi-column split sections,
  staggered hero avatar collage exactly as designed.
- **Tablet / small desktop (700–900px):** navigation collapses into a
  hamburger menu; split sections keep side-by-side layout down to ~860px.
- **Mobile (< 860px):** image/text split sections stack vertically, the
  hero avatar collage flattens into a simple wrapped row, the offer list
  rows stack, and the footer link grid collapses from 4 → 2 → 1 columns.
- No horizontal scrolling at any breakpoint; images use `object-fit: cover`
  inside fixed-ratio containers so they never distort.

## Accessibility Notes

- Semantic landmarks (`header`, `main`, `nav`, `footer`, `address`) throughout.
- Skip-to-content link for keyboard users.
- Visible focus rings on all interactive elements (`:focus-visible`).
- Decorative avatars/shapes are `aria-hidden`; informative images have
  descriptive `alt` text.
- Newsletter form has a properly associated `<label>` (visually hidden) and
  an `aria-live` status region for submit feedback.
- Respects `prefers-reduced-motion`.

## Notes on Assets

The original Figma file's photography was extracted directly from the
provided design screenshots (no external stock-photo network access was
available in this environment) and compressed to JPEG for performance. Swap
any file under `src/assets/images/` with your own licensed photography for
production use.

## Known Advisory (dev-only, informational)

`npm audit` reports one moderate advisory in `esbuild` (bundled by Vite 5),
which only affects the local **dev server** accepting cross-origin requests
during `npm run dev` — it does not affect the production build output. It's
fixed in Vite 6+, but Vite 6+ dropped Node 18 support, so the older, safe
version is intentionally kept here. If you later move to Node 20+, upgrade
`vite` and `oxlint` to their latest majors to pick up the fix.

## Deployment

This is a static Vite build — the `npm run build` command outputs a static
`dist/` folder that can be deployed to any static host:

- **Vercel / Netlify:** connect the repo, build command `npm run build`,
  output directory `dist`.
- **GitHub Pages:** run `npm run build`, then publish the `dist/` folder to
  the `gh-pages` branch (set Vite's `base` config option if the site isn't
  served from the domain root).
- **Any static file server / S3 / Cloudflare Pages:** upload the contents
  of `dist/` as-is.
