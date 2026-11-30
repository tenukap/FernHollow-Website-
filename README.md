# Fernhollow

A concept website for a flower studio, built by Renegade with React, Vite and Three.js.
It is not a real shop: the enquiry form does not send or store anything.

## Run locally

```bash
npm install
npm run dev
```

## Deploy

Vercel is linked to this repository, so pushes to `main` deploy automatically.
`vercel.json` makes page links such as `/flowers` work on refresh.

## Pages

One page for browsing, separate pages only for long reading.

| Path | What you see |
| --- | --- |
| `/` | One page: 3D hero, then flowers, weddings, about, journal list and enquiry form |
| `/#flowers`, `/#enquire`, ... | A section of that page |
| `/journal/:slug` | A journal article (its own page, so it can be shared) |
| anything else | "Not found" page |

Old links such as `/flowers` jump to the matching section.

## Structure

| Path | What it does |
| --- | --- |
| `src/router.jsx` | Small History API router and `Link` component |
| `src/pages/` | Home (the one page), article and not found |
| `src/sections/` | One component per home page section |
| `src/components/` | Header, footer, layout, flower artwork, home page parts |
| `src/data/` | Arrangements, journal articles and photo list (edit content here) |
| `src/scene/` | Three.js scene and ambient sound |
| `src/styles.css`, `src/pages.css` | Home styles and inner page styles |

## Photos

Sample photos come from Unsplash under the [Unsplash License](https://unsplash.com/license)
and are loaded from Unsplash's image server. Each shows a credit linking to its photo page;
the list is in `src/data/photos.js`. If one fails to load, drawn flowers appear instead.
