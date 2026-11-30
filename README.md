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

| Path | Page |
| --- | --- |
| `/` | 3D night valley home |
| `/flowers` | Arrangements with occasion filter |
| `/weddings` | Weddings and events |
| `/about` | About the studio |
| `/journal`, `/journal/:slug` | Articles |
| `/enquire` | Demo enquiry form |

## Structure

| Path | What it does |
| --- | --- |
| `src/router.jsx` | Small History API router and `Link` component |
| `src/pages/` | One component per page |
| `src/components/` | Header, footer, layout, flower artwork, home page parts |
| `src/data/` | Arrangements and journal articles (edit content here) |
| `src/scene/` | Three.js scene and ambient sound |
| `src/styles.css`, `src/pages.css` | Home styles and inner page styles |
