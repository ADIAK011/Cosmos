# COSMOS — Architecture & Creative Direction

## Visual Identity
- **Name**: COSMOS
- **Tagline**: Explore the extraordinary universe.
- **Palette**:
  - Deep space black `#03050B`
  - Space navy `#080D1A`
  - Surface `#101827` / Elevated `#152036`
  - Primary text `#F5F7FA` / Secondary `#A4B0C3`
  - Accents (selective): Cosmic blue `#5B8CFF`, Stellar cyan `#65D9FF`, Solar amber `#FFB454`
- **Typography**: `Space Grotesk` (display), `Inter` (body/UI), `IBM Plex Mono` (coordinates, telemetry, dates, units).
- **Visual Language**: Observatory editorial — hairline dividers, coordinate labels, generous negative space, full-bleed scientific photography, crisp contrast, zero decorative purple gradients, zero emojis in navigation.

## Engineering & Performance Targets
- Reference laptop: Intel Core Ultra 5 125H, integrated Intel graphics, 16 GB RAM, Windows 11.
- Max 1 active WebGL canvas per route.
- Adaptive DPR capped at `[1, 1.5]`.
- Lazy `next/dynamic(..., { ssr: false })` imports for all R3F/Three.js scenes.
- `IntersectionObserver` pausing of off-screen `frameloop` where possible.
- WebGL detection + `ErrorBoundary` + high-res static photographic fallbacks.
- Full `prefers-reduced-motion` support and explicit pause/resume controls for continuous 3D motion.
- All scientific datasets isolated in `src/data/*` with verified units and explicit disclaimers for illustrative scaling vs. physical scale.
- Authentic NASA / ESA / JWST / EHT / ISRO imagery downloaded locally via `scripts/fetch-assets.mjs` with full attribution in `/sources`.

## Route Architecture
- `/` — Cinematic 3D Earth Hero + editorial journeys into each flagship experience
- `/solar-system` — Interactive 3D Solar System (Sun + 8 planets + Pluto)
- `/deep-space` — Image-led editorial explorer beyond the Solar System
- `/black-holes` — Interactive custom-shader Black Hole Explorer + Stellar vs. Supermassive comparator
- `/scale` — Logarithmic Scale of the Universe explorer (Human → Observable Universe)
- `/timeline` — Vertical Cosmic Timeline (Big Bang → Speculative Futures) with certainty taxonomy
- `/encyclopedia` & `/encyclopedia/[slug]` — Searchable 11-category Space Encyclopedia
- `/missions` — Global + Indian space exploration history (Apollo 11, Voyager, JWST, Chandrayaan-3, Mangalyaan, Aditya-L1, etc.)
- `/sources` — Bibliography, methodology, visualization disclaimers, and image licenses
