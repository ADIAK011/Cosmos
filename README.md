# COSMOS

**Explore the extraordinary universe.**

An interactive, scientifically grounded space exploration experience built with **Next.js (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Three.js / React Three Fiber**, **Drei**, and **Framer Motion**.

## Features

- **3D Earth Hero (`/`)** — Custom GLSL day/night terminator shader with city lights, atmospheric scattering halo, cloud layer, mouse parallax, pause control, and static NASA Blue Marble fallback.
- **Interactive Solar System (`/solar-system`)** — Sun, all 8 planets, and Pluto with 2K textures, radial-UV Saturn rings, orbital tracks, focus transitions, pause/speed/spacing controls, and NASA planetary data drawers.
- **Deep Space Explorer (`/deep-space`)** — Editorial monograph featuring authentic NASA, ESA, JWST, Chandra, and Event Horizon Telescope imagery with scientific dossiers.
- **Black Hole Explorer (`/black-holes`)** — Custom GLSL accretion disk with Doppler beaming, lensed halo, clickable 3D anatomy hotspots, real EHT comparison, and stellar vs. supermassive comparator.
- **Scale of the Universe (`/scale`)** — Logarithmic slider from Human (`1.7 m`) to the Observable Universe (`~93 billion ly`) with km / AU / ly / pc breakdowns.
- **Cosmic Timeline (`/timeline`)** — 13.8-billion-year vertical history with scientific certainty filters.
- **Space Encyclopedia (`/encyclopedia`)** — Searchable, sortable 11-category astronomy library with article pages and reading progress indicator.
- **Space Missions (`/missions`)** — 12 verified missions including Apollo 11, Voyager 1 & 2, Hubble, JWST, Curiosity, Perseverance, Chandrayaan-3, Mangalyaan, Aditya-L1, Cassini-Huygens, and New Horizons.
- **Sources & Credits (`/sources`)** — Full scientific bibliography, visualization policy, and open-license attribution table.
- **Global Search (`Ctrl+K` / `Cmd+K`)** — Instant client-side search across every planet, object, mission, concept, unit, timeline milestone, and article.

## Local Development

No API keys or `.env` files are required.

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Verification & Quality Checks

```bash
npm run typecheck
npm test
npm run lint
npm run build
```

## Deploying on Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Vercel automatically detects **Next.js** from `vercel.json` and runs:
   - Build command: `npm run build`
   - Output directory: `.next` (managed automatically)
4. Optional environment variable:
   - `NEXT_PUBLIC_SITE_URL` — set to your custom production domain (e.g. `https://cosmos.example.com`) for canonical Open Graph and sitemap URLs. If unset, COSMOS automatically falls back to `VERCEL_PROJECT_PRODUCTION_URL` and `VERCEL_URL`.

## Imagery & Attribution

All astronomical imagery and planetary textures are stored locally under `public/` and credited on `/sources`:
- NASA Image and Video Library / JPL-Caltech / STScI / CXC (Public Domain)
- Event Horizon Telescope Collaboration / ESO (CC BY 4.0)
- ISRO via Wikimedia Commons (GODL-India)
- Solar System Scope equirectangular textures (CC BY 4.0)
