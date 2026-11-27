# Portfolio

Personal site for Amit Kumar, full-stack developer. Black, white and one red. No gradients.

Live: https://amitkumar-portfolio1.netlify.app/

## What is on it

- A hero with a helix of film frames in three.js. A bright run sweeps up it, the way the encode worker walks through segments in Lockframe. The frame counter in the corner follows it.
- Scroll turns the helix and lifts it. After the hero it dims so the text stays readable.
- Work at Veya Technologies, three projects (Lockframe, Scrawl, Relay), stack, education, contact.
- The resume PDF is in `public/Amit_Kumar_Resume.pdf`.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check, then build into dist/
npm run preview
```

## How it is put together

- `src/data.ts` holds every piece of text. Change copy there, not in the components.
- `src/scene/Reel.tsx` is the 3D scene (react-three-fiber). It is loaded lazily, so the page paints before three.js arrives.
- `src/scroll.ts` wires up Lenis smooth scrolling and a small shared object the scene reads each frame (scroll progress, pointer). It lives outside React state on purpose, so nothing re-renders at 60 fps.
- `src/styles.css` is plain CSS with a handful of custom properties at the top. Fonts are Archivo (variable width) and JetBrains Mono, bundled through Fontsource, so there are no runtime requests to Google.

## Notes

- `prefers-reduced-motion` turns off smooth scrolling, the entrance animation and the moving reel (the scene is drawn once, still).
- If WebGL is unavailable the scene is skipped and the page works without it.
- Netlify: `netlify.toml` sets the build command and publishes `dist`. The old Create React App setup published `build`, so if the site settings in the Netlify dashboard still say that, they need to match.
- Project links: Relay has no live demo link because the hosted instance was not responding when I last checked.
