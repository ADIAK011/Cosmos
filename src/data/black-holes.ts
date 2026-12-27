import type {
  BlackHoleComparisonItem,
  BlackHoleConcept,
  BlackHoleHotspot,
} from "@/types/cosmos";

export const BLACK_HOLE_HOTSPOTS: BlackHoleHotspot[] = [
  {
    id: "event-horizon",
    label: "Event Horizon",
    shortLabel: "Horizon",
    position: [-1.15, 0.35, 1.85],
    radiusDescription: "Schwarzschild radius (rₛ = 2GM / c²)",
    summary: "The one-way boundary in spacetime beyond which the escape velocity exceeds the speed of light.",
    scienceDetail:
      "The event horizon is not a solid surface — it is a geometric threshold. For a non-rotating black hole with Earth's mass, the event horizon would be only ~1.8 cm across (about the size of a marble). Once crossed, every possible future path bends inward toward the center.",
    accent: "#65D9FF",
  },
  {
    id: "photon-sphere",
    label: "Photon Sphere",
    shortLabel: "Photon Ring",
    position: [1.55, 0.9, 0.4],
    radiusDescription: "1.5 × rₛ (non-rotating Schwarzschild)",
    summary: "A razor-thin shell where gravity forces light itself into unstable circular orbits.",
    scienceDetail:
      "If you could hover safely at the photon sphere and look horizontally, light orbiting the black hole would let you see the back of your own head. In the Event Horizon Telescope images of M87* and Sagittarius A*, bent photons pile up to outline the bright ring around the dark shadow.",
    accent: "#F5F7FA",
  },
  {
    id: "accretion-disk",
    label: "Accretion Disk",
    shortLabel: "Accretion Disk",
    position: [3.2, 0.08, 0.8],
    radiusDescription: "From ~3 × rₛ (ISCO) outward",
    summary: "A superheated whirlpool of gas, plasma, and dust spiraling inward at relativistic speeds.",
    scienceDetail:
      "Extreme friction and magnetic turbulence heat the disk to millions of degrees, making it blaze brightly in X-rays, ultraviolet, and radio light. One side appears noticeably brighter due to relativistic Doppler beaming as glowing plasma races toward the viewer.",
    accent: "#FFB454",
  },
  {
    id: "lensing-arc",
    label: "Gravitational Lensing Arc",
    shortLabel: "Lensed Halo",
    position: [-0.8, 2.05, -0.3],
    radiusDescription: "Optical distortion of rear disk light",
    summary: "Light emitted behind the black hole bends dramatically over the top and bottom, letting us see the far side of the disk simultaneously.",
    scienceDetail:
      "Massive objects curve spacetime itself. That warpage turns the space around a black hole into a cosmic funhouse lens, lifting the hidden back half of the accretion disk into the iconic halo arching above and below the central shadow.",
    accent: "#5B8CFF",
  },
  {
    id: "relativistic-jet",
    label: "Relativistic Jet (Polar)",
    shortLabel: "Polar Jet",
    position: [0.05, -2.55, 0],
    radiusDescription: "Active galactic nuclei / microquasars",
    summary: "Collimated beams of high-energy plasma launched near the magnetic poles at nearly the speed of light.",
    scienceDetail:
      "Not every black hole produces powerful jets, but spinning black holes threaded by intense magnetic fields can extract rotational energy (Blandford–Znajek mechanism) to hurl plasma thousands of light-years into intergalactic space.",
    accent: "#65D9FF",
  },
];

export const BLACK_HOLE_CONCEPTS: BlackHoleConcept[] = [
  {
    id: "what-is",
    title: "What Is a Black Hole?",
    eyebrow: "01 // DEFINITION",
    summary: "A region of spacetime where gravity becomes so concentrated that nothing — not even light — can escape from inside its boundary.",
    detail:
      "Black holes are exact predictions of Albert Einstein's General Theory of Relativity (1915). Rather than behaving like cosmic vacuum cleaners sucking up everything around them, a black hole's distant gravity is identical to any other object of the same mass. If the Sun were instantaneously replaced by a black hole of equal mass, Earth would stay in the exact same orbit — only plunging into darkness and cold.",
    certainty: "established",
    keyMetric: "Escape velocity ≥ c (299,792 km/s)",
  },
  {
    id: "formation",
    title: "How Black Holes Form",
    eyebrow: "02 // ORIGINS",
    summary: "When massive stars exhaust their nuclear fuel, gravity overwhelms outward pressure and collapses the core within milliseconds.",
    detail:
      "Stars above roughly 20 times the Sun's mass fuse heavier elements until iron forms in their core. Iron fusion consumes energy instead of producing it, triggering a catastrophic core collapse and supernova explosion. If the surviving core exceeds ~2.5–3 solar masses, no known quantum pressure can stop the implosion — forming a stellar-mass black hole.",
    certainty: "established",
    keyMetric: "Core collapse threshold ≈ 2.5–3 M☉",
  },
  {
    id: "event-horizon-singularity",
    title: "Event Horizon & Singularity",
    eyebrow: "03 // STRUCTURE",
    summary: "The observable boundary shields a mathematical interior where classical relativity predicts infinite density.",
    detail:
      "Karl Schwarzschild solved Einstein's equations in 1916 to define the horizon radius rₛ = 2GM/c². Inside, general relativity formally predicts a 'singularity' of zero volume and infinite curvature. Most physicists regard that infinity as a sign that a future theory of quantum gravity is required to describe the true core.",
    certainty: "supported-theory",
    keyEquation: "rₛ = 2GM / c²",
  },
  {
    id: "spaghettification",
    title: "Spaghettification",
    eyebrow: "04 // TIDAL FORCES",
    summary: "Steep gravitational gradients stretch an infalling object vertically while compressing it horizontally.",
    detail:
      "Near a small stellar-mass black hole, gravity increases dramatically over just a few meters — pulling much harder on your feet than on your head. Remarkably, at the horizon of a gigantic supermassive black hole, tidal forces are gentle enough that an observer could cross unnoticed before eventually encountering fatal gradients deep inside.",
    certainty: "established",
    keyMetric: "Tidal force ∝ M / r³",
  },
  {
    id: "time-dilation",
    title: "Gravitational Time Dilation",
    eyebrow: "05 // RELATIVITY",
    summary: "Clocks tick measurably slower in deep gravitational wells — a verified effect already corrected in GPS satellites.",
    detail:
      "To a distant observer watching a probe fall toward a black hole, the probe's clock slows down and its light redshifts until it appears nearly frozen and fading near the horizon. Meanwhile, from the probe's own perspective, its wristwatch ticks normally as it crosses straight into the interior.",
    certainty: "established",
    keyMetric: "Verified daily in GPS timing (±38 µs/day)",
  },
  {
    id: "hawking-radiation",
    title: "Hawking Radiation",
    eyebrow: "06 // QUANTUM HORIZONS",
    summary: "Quantum field effects near the event horizon predict black holes slowly radiate thermal energy and lose mass over vast timescales.",
    detail:
      "Proposed by Stephen Hawking in 1974, quantum fluctuations near the horizon yield an ultra-faint emission inversely proportional to mass. For a solar-mass black hole, its Hawking temperature is roughly 60 nanokelvin — far colder than the cosmic microwave background — so evaporation would take roughly 10⁶⁷ years, vastly older than our 13.8-billion-year universe.",
    certainty: "supported-theory",
    keyMetric: "T_H ∝ 1 / M (not yet directly observed)",
  },
];

export const BLACK_HOLE_COMPARISONS: BlackHoleComparisonItem[] = [
  {
    id: "stellar",
    name: "Stellar-Mass Black Hole",
    category: "Stellar-Mass",
    exampleName: "Cygnus X-1",
    massSolar: "~5 to 100 solar masses (Cygnus X-1 ≈ 21 M☉)",
    eventHorizonDiameter: "~30 to 600 km (roughly the width of a city to a state)",
    formation: "Core-collapse supernova of a massive single star, or binary black hole merger.",
    location: "Scattered throughout galactic disks — millions likely reside in the Milky Way alone.",
    tidalEffectAtHorizon: "Extreme — would shred solid matter long before reaching the horizon.",
    lifespanNote: "Evaporation via Hawking radiation would exceed ~10⁶⁹ years.",
    visualScaleMeters: 124_000,
  },
  {
    id: "supermassive",
    name: "Supermassive Black Hole",
    category: "Supermassive",
    exampleName: "Sagittarius A* / M87*",
    massSolar: "Millions to tens of billions of solar masses (Sgr A* ≈ 4.3M M☉ · M87* ≈ 6.5B M☉)",
    eventHorizonDiameter: "~24 million km (Sgr A*) to ~38 billion km (M87*, wider than Neptune's orbit)",
    formation: "Still actively researched — likely grew via early massive seeds, rapid gas accretion, and galaxy mergers.",
    location: "Anchored near the gravitational center of almost every large galaxy.",
    tidalEffectAtHorizon: "Surprisingly mild at the outer horizon due to the enormous radius.",
    lifespanNote: "Evaporation timescales stretch past 10⁸⁵ to 10¹⁰⁰ years.",
    visualScaleMeters: 24_000_000_000,
  },
];
