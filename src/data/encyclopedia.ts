import type { EncyclopediaArticle, EncyclopediaCategory } from "@/types/cosmos";

export const ENCYCLOPEDIA_CATEGORIES: EncyclopediaCategory[] = [
  "Planets",
  "Moons",
  "Stars",
  "Galaxies",
  "Nebulae",
  "Black Holes",
  "Asteroids",
  "Comets",
  "Exoplanets",
  "Space Missions",
  "Cosmic Phenomena",
];

export const ENCYCLOPEDIA_ARTICLES: EncyclopediaArticle[] = [
  {
    slug: "terrestrial-and-giant-planets",
    title: "Rocky Worlds & Giant Planets",
    category: "Planets",
    excerpt: "Why the inner Solar System forged compact silicate worlds while outer orbits accumulated massive gas and ice giants.",
    readTimeMin: 4,
    level: "Beginner",
    keyFacts: [
      { label: "Major Planets", value: "8 (4 terrestrial, 4 giant)" },
      { label: "Frost Line", value: "~2.7–4 AU in early nebula" },
      { label: "Largest", value: "Jupiter (139,820 km)" },
    ],
    sections: [
      {
        heading: "The Frost Line Divided Our System",
        paragraphs: [
          "During the first few million years after the Sun ignited, temperatures near the inner disk exceeded the boiling point of water, methane, and ammonia. Only refractory metals and silicate rock could condense into solid grains — giving rise to Mercury, Venus, Earth, and Mars.",
          "Beyond the 'frost line' where water ice stayed frozen, solid planetary cores grew far faster. Once a core exceeded roughly ten Earth masses, its gravity rapidly captured abundant hydrogen and helium gas, sculpting Jupiter and Saturn, while Uranus and Neptune formed later from ice-rich mantles.",
        ],
      },
      {
        heading: "What Makes a Planet?",
        paragraphs: [
          "Under the 2006 International Astronomical Union definition, a Solar System planet must orbit the Sun, possess sufficient mass to pull itself into a nearly round shape, and have cleared its orbital neighborhood of rival debris. Objects satisfying only the first two criteria — like Pluto, Ceres, and Eris — are classified as dwarf planets.",
        ],
      },
    ],
    relatedSlugs: ["exoplanet-worlds", "europa-and-titan"],
    image: "/images/hero/earth-hero.jpg",
    imageAlt: "Earth Blue Marble full-disk photograph",
    credit: "NASA",
  },
  {
    slug: "europa-and-titan",
    title: "Ocean Moons: Europa, Enceladus & Titan",
    category: "Moons",
    excerpt: "The strongest candidates for liquid water and prebiotic chemistry inside our own Solar System are not planets — they are moons.",
    readTimeMin: 5,
    level: "Beginner",
    keyFacts: [
      { label: "Europa Ocean Depth", value: "~60–150 km (estimated)" },
      { label: "Titan Air Pressure", value: "1.45 × Earth's surface" },
      { label: "Upcoming Probes", value: "Europa Clipper · Dragonfly" },
    ],
    sections: [
      {
        heading: "Tidal Heating Replaces Sunlight",
        paragraphs: [
          "Jupiter and Saturn orbit so far from the Sun that sunlight barely warms their moons. Yet gravitational tugs from the giant planets constantly flex the interiors of moons like Europa and Enceladus — generating internal friction known as tidal heating.",
          "That hidden warmth sustains vast salty oceans beneath kilometers of solid surface ice. In Enceladus's case, Cassini actually flew straight through icy geysers venting ocean spray containing water, salts, and simple organic molecules into space.",
        ],
      },
      {
        heading: "Titan: A World of Liquid Methane",
        paragraphs: [
          "Saturn's largest moon Titan is the only moon known to carry a thick atmosphere — denser than Earth's and mostly nitrogen. Because surface temperatures hover around −179 °C, methane behaves like water here: forming clouds, seasonal rain, winding rivers, and mirror-calm hydrocarbon seas.",
        ],
      },
    ],
    relatedSlugs: ["terrestrial-and-giant-planets", "cassini-huygens-guide"],
    image: "/images/missions/cassini.jpg",
    imageAlt: "Saturn backlit mosaic from Cassini",
    credit: "NASA / JPL-Caltech / SSI",
  },
  {
    slug: "life-cycle-of-stars",
    title: "The Life Cycle of Stars",
    category: "Stars",
    excerpt: "From cold molecular clouds to main-sequence fusion, red giants, white dwarfs, neutron stars, and supernovae.",
    readTimeMin: 5,
    level: "Beginner",
    keyFacts: [
      { label: "Sun's Remaining Fuel", value: "~5 billion years" },
      { label: "Core Fusion", value: "Hydrogen → Helium" },
      { label: "Massive Star Lifespan", value: "Few million years" },
    ],
    sections: [
      {
        heading: "Gravity vs. Radiation Pressure",
        paragraphs: [
          "Every star is a multi-billion-year balancing act between gravity trying to crush gas inward and thermal radiation from nuclear fusion pushing outward. Surprisingly, massive blue stars burn through their fuel orders of magnitude faster than smaller stars because their denser, hotter cores fuse furiously.",
        ],
      },
      {
        heading: "How Stars Seed Future Planets",
        paragraphs: [
          "Stars similar in mass to our Sun gently shed their outer envelopes as glowing planetary nebulae, leaving behind Earth-sized white dwarfs. Stars heavier than about eight solar masses end in violent supernovae — scattering freshly minted oxygen, carbon, silicon, and iron into surrounding gas clouds that eventually form new stars, planets, and living ecosystems.",
        ],
      },
    ],
    relatedSlugs: ["pillars-and-stellar-nurseries", "event-horizons-explained"],
    image: "/images/deep-space/orion-nebula.jpg",
    imageAlt: "Orion Nebula stellar nursery",
    credit: "NASA / ESA (STScI)",
  },
  {
    slug: "galaxy-morphology",
    title: "Spirals, Ellipticals & the Cosmic Web",
    category: "Galaxies",
    excerpt: "How gravity organizes billions of stars, dust clouds, and invisible dark-matter halos into towering galactic architectures.",
    readTimeMin: 4,
    level: "Intermediate",
    keyFacts: [
      { label: "Observable Galaxies", value: "~2 trillion (estimated)" },
      { label: "Milky Way Stars", value: "100–400 billion" },
      { label: "Nearest Major Neighbor", value: "Andromeda (2.54M ly)" },
    ],
    sections: [
      {
        heading: "Types of Galaxies",
        paragraphs: [
          "Spiral galaxies like our Milky Way and Andromeda flatten into rotating disks threaded with young blue stars and dusty star-forming arms. Elliptical galaxies — often forged through major galactic mergers — resemble vast three-dimensional swarms of older golden stars with little cold gas left.",
          "Irregular galaxies lack neat symmetry, often twisted by gravitational encounters with larger neighbors such as the Large and Small Magellanic Clouds orbiting our Milky Way.",
        ],
      },
    ],
    relatedSlugs: ["dark-matter-and-gravitational-lensing", "event-horizons-explained"],
    image: "/images/deep-space/andromeda.jpg",
    imageAlt: "Andromeda Galaxy M31",
    credit: "NASA / JPL-Caltech",
  },
  {
    slug: "pillars-and-stellar-nurseries",
    title: "Nebulae: Stellar Nurseries & Remnants",
    category: "Nebulae",
    excerpt: "Distinguishing glowing birthplaces of newborn stars from the expanding ash clouds left behind when aging stars die.",
    readTimeMin: 4,
    level: "Beginner",
    keyFacts: [
      { label: "Primary Gas", value: "Hydrogen (~73%) & Helium" },
      { label: "Closest Giant Nursery", value: "Orion Nebula (~1,344 ly)" },
      { label: "Key Telescope", value: "JWST (dust-piercing IR)" },
    ],
    sections: [
      {
        heading: "Why Infrared Changes Everything",
        paragraphs: [
          "Dense cosmic dust scatters visible blue light efficiently — hiding newborn stars behind murky silhouettes like the Pillars of Creation. Infrared light has longer wavelengths that slip smoothly between microscopic dust grains, letting telescopes like JWST reveal hidden crimson protostars glowing inside the clouds.",
        ],
      },
    ],
    relatedSlugs: ["life-cycle-of-stars", "cosmic-distance-ladder"],
    image: "/images/deep-space/pillars-of-creation.jpg",
    imageAlt: "Pillars of Creation JWST NIRCam",
    credit: "NASA, ESA, CSA, STScI",
  },
  {
    slug: "event-horizons-explained",
    title: "Event Horizons, Photon Rings & Shadows",
    category: "Black Holes",
    excerpt: "Understanding what the Event Horizon Telescope actually captured — and separating relativistic physics from sci-fi myths.",
    readTimeMin: 6,
    level: "Intermediate",
    keyFacts: [
      { label: "Sgr A* Mass", value: "~4.3 million solar masses" },
      { label: "M87* Mass", value: "~6.5 billion solar masses" },
      { label: "Escape Velocity", value: "Exceeds speed of light" },
    ],
    sections: [
      {
        heading: "Reading a Black Hole Radio Image",
        paragraphs: [
          "A black hole itself emits no light. What radio telescopes like the Event Horizon Telescope map is superheated magnetized plasma swirling around the hole at nearly the speed of light. Because extreme gravity bends rays into curved paths, the dark central 'shadow' appears roughly 2.6 times wider than the geometric event horizon itself.",
        ],
      },
      {
        heading: "Myth vs. Reality",
        paragraphs: [
          "Black holes do not roam through space vacuuming up distant stars. At safe distances their gravitational pull behaves identically to an ordinary star of the same mass.",
        ],
      },
    ],
    relatedSlugs: ["dark-matter-and-gravitational-lensing", "life-cycle-of-stars"],
    image: "/images/deep-space/sagittarius-a.jpg",
    imageAlt: "Sagittarius A* Event Horizon Telescope image",
    credit: "Event Horizon Telescope Collaboration",
  },
  {
    slug: "asteroids-and-defense",
    title: "Asteroids & Planetary Defense",
    category: "Asteroids",
    excerpt: "Leftover rocky building blocks from the Solar System's birth — and how humanity learned to deflect one intentionally.",
    readTimeMin: 4,
    level: "Beginner",
    keyFacts: [
      { label: "Main Belt", value: "Between Mars & Jupiter" },
      { label: "DART Test (2022)", value: "Shortened orbit by ~33 min" },
      { label: "Sample Returns", value: "Hayabusa2 · OSIRIS-REx" },
    ],
    sections: [
      {
        heading: "Time Capsules of 4.6 Billion Years Ago",
        paragraphs: [
          "Unlike planets whose interiors melted and erased primordial geology, carbonaceous asteroids like Bennu and Ryugu preserve untouched water-bearing minerals and amino-acid precursors from the earliest days of our Solar System.",
        ],
      },
      {
        heading: "Kinetic Impact Works",
        paragraphs: [
          "In September 2022, NASA's DART spacecraft intentionally impacted the moonlet Dimorphos at over 22,000 km/h, shortening its orbital period around Didymos by roughly 33 minutes — verifying our first real-world planetary defense technique.",
        ],
      },
    ],
    relatedSlugs: ["comets-dirty-snowballs", "terrestrial-and-giant-planets"],
  },
  {
    slug: "comets-dirty-snowballs",
    title: "Comets & the Outer Ice Reservoirs",
    category: "Comets",
    excerpt: "Why comets sprout two distinct glowing tails pointing away from the Sun regardless of which direction they travel.",
    readTimeMin: 3,
    level: "Beginner",
    keyFacts: [
      { label: "Two Reservoirs", value: "Kuiper Belt & Oort Cloud" },
      { label: "Nucleus Size", value: "Typically 1–20 km" },
      { label: "Two Tails", value: "Curved dust & straight ion" },
    ],
    sections: [
      {
        heading: "Why Comets Have Two Tails",
        paragraphs: [
          "As a comet approaches the Sun, solar heat sublimates frozen water and carbon dioxide into a hazy atmosphere called a coma. Sunlight pushes heavier dust grains outward into a gently curved pale tail, while the charged solar wind sweeps ionized gas straight back along magnetic field lines into a crisp blue ion tail.",
        ],
      },
    ],
    relatedSlugs: ["asteroids-and-defense", "terrestrial-and-giant-planets"],
  },
  {
    slug: "exoplanet-worlds",
    title: "Exoplanets & How We Find Them",
    category: "Exoplanets",
    excerpt: "Detecting faint worlds trillions of kilometers away using minuscule dips in starlight and delicate gravitational wobbles.",
    readTimeMin: 5,
    level: "Intermediate",
    keyFacts: [
      { label: "Confirmed Exoplanets", value: "5,700+ (growing monthly)" },
      { label: "Primary Method", value: "Transit photometry" },
      { label: "Closest Neighbor", value: "Proxima Centauri b (4.24 ly)" },
    ],
    sections: [
      {
        heading: "Seeing Shadows & Wobbles",
        paragraphs: [
          "Planets are billions of times dimmer than their host stars. Instead of photographing them directly, astronomers primarily watch for tiny repeating dips in starlight as an orbiting planet passes in front of its star (the transit method) or measure the subtle Doppler shift as a planet tugs its star back and forth (radial velocity).",
        ],
      },
      {
        heading: "Reading Alien Skies",
        paragraphs: [
          "During a transit, a sliver of starlight filters through the exoplanet's thin upper atmosphere. Telescopes like JWST split that light into spectra, revealing chemical absorption fingerprints for water vapor, carbon dioxide, methane, or sodium.",
        ],
      },
    ],
    relatedSlugs: ["terrestrial-and-giant-planets", "cosmic-distance-ladder"],
    image: "/images/deep-space/exoplanet.jpg",
    imageAlt: "TRAPPIST-1 exoplanet system artist concept",
    credit: "NASA / JPL-Caltech",
  },
  {
    slug: "cassini-huygens-guide",
    title: "Deep-Space Missions & Lagrange Points",
    category: "Space Missions",
    excerpt: "Why flagship observatories like JWST and Aditya-L1 park at gravitationally balanced 'sweet spots' 1.5 million km away.",
    readTimeMin: 4,
    level: "Intermediate",
    keyFacts: [
      { label: "Sun–Earth L1", value: "~1.5M km sunward (Aditya-L1)" },
      { label: "Sun–Earth L2", value: "~1.5M km nightward (JWST)" },
      { label: "Total Points", value: "5 Lagrange Points (L1–L5)" },
    ],
    sections: [
      {
        heading: "Balanced Gravitational Geometry",
        paragraphs: [
          "In any two-body orbital system like the Sun and Earth, there exist five Lagrange points where combined gravitational pull and centrifugal force keep a spacecraft orbiting in lockstep with Earth using minimal fuel.",
          "L1 grants an uninterrupted view of the Sun (home to Aditya-L1 and SOHO), while L2 lets infrared telescopes like JWST keep the Sun, Earth, and Moon perpetually blocked behind a single sunshield.",
        ],
      },
    ],
    relatedSlugs: ["cosmic-distance-ladder", "europa-and-titan"],
    image: "/images/missions/jwst.jpg",
    imageAlt: "James Webb Space Telescope primary mirror",
    credit: "NASA",
  },
  {
    slug: "dark-matter-and-gravitational-lensing",
    title: "Dark Matter, Redshift & Gravitational Lensing",
    category: "Cosmic Phenomena",
    excerpt: "How invisible matter bends starlight into cosmic mirages and how stretching wavelengths reveal our expanding universe.",
    readTimeMin: 6,
    level: "Advanced",
    keyFacts: [
      { label: "Ordinary Matter", value: "~5% of cosmos" },
      { label: "Dark Matter", value: "~27% of cosmos" },
      { label: "Dark Energy", value: "~68% of cosmos" },
    ],
    sections: [
      {
        heading: "Light Follows Curved Spacetime",
        paragraphs: [
          "Einstein's General Relativity predicts that mass curves spacetime, forcing passing light beams to bend like lenses do. When a massive galaxy cluster sits in front of a distant galaxy, it stretches the background light into luminous rings and arcs — allowing astronomers to weigh invisible dark matter directly.",
        ],
      },
      {
        heading: "Cosmological Redshift",
        paragraphs: [
          "As space itself expands over billions of years, light waves traveling through it stretch toward longer, redder wavelengths. Measuring this redshift lets scientists convert color shifts straight into cosmic lookback time.",
        ],
      },
    ],
    relatedSlugs: ["galaxy-morphology", "event-horizons-explained", "cosmic-distance-ladder"],
    image: "/images/deep-space/galaxy-cluster.jpg",
    imageAlt: "SMACS 0723 gravitational lensing arcs",
    credit: "NASA, ESA, CSA, STScI",
  },
  {
    slug: "cosmic-distance-ladder",
    title: "Light-Years, Parsecs & Measuring Infinity",
    category: "Cosmic Phenomena",
    excerpt: "How astronomers step outward from radar bounces inside our Solar System to standard candles spanning billions of light-years.",
    readTimeMin: 5,
    level: "Beginner",
    keyFacts: [
      { label: "1 Light-Year", value: "9.461 × 10¹² km" },
      { label: "1 Parsec", value: "3.262 light-years" },
      { label: "1 AU", value: "149.6 million km" },
    ],
    sections: [
      {
        heading: "A Light-Year Measures Distance, Not Time",
        paragraphs: [
          "Despite containing the word 'year,' a light-year is strictly a distance: how far a photon travels in a vacuum during one Earth year at 299,792 kilometers per second. Looking at the Andromeda Galaxy 2.54 million light-years away therefore doubles as a time machine showing how it looked 2.54 million years ago.",
        ],
      },
      {
        heading: "Stepping Up the Ladder",
        paragraphs: [
          "No single tape measure crosses the whole universe. Scientists use radar for nearby planets, stellar parallax for nearby stars (the Gaia satellite mapped over a billion!), pulsating Cepheid variable stars for nearby galaxies, and uniform Type Ia supernovae across billions of light-years.",
        ],
      },
    ],
    relatedSlugs: ["dark-matter-and-gravitational-lensing", "galaxy-morphology"],
    image: "/images/deep-space/milky-way.jpg",
    imageAlt: "Milky Way arch across night sky",
    credit: "Wikimedia Commons / ESO",
  },
];
