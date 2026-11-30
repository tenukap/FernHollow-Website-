# Fernhollow

A one-page 3D landing site: a night valley of flowers that blooms as you move through it.
Built with React, Vite and Three.js. A Renegade IT studio showcase build.

## Run locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

1. In Vercel, choose **Add New > Project** and import this repository.
2. Keep the detected **Vite** preset (build `npm run build`, output `dist`).
3. Deploy. No environment variables are needed.

## Structure

| Path | What it does |
| --- | --- |
| `src/App.jsx` | Page state and layout |
| `src/components/` | Header, hero, sound toggle, loader, canvas host |
| `src/scene/createValley.js` | Three.js scene, shaders, input and frame loop; `destroy()` releases it |
| `src/scene/createAudio.js` | Ambient sound generated with the Web Audio API |
| `src/styles.css` | Styles and font faces |

The header links and the arrow button are placeholders.
