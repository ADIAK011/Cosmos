import type { TimelineEvent } from "@/types/cosmos";

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: "big-bang",
    order: 1,
    epoch: "Planck & Origin",
    timeLabel: "t = 0 (13.8 billion years ago)",
    title: "The Big Bang",
    summary:
      "Space, time, and energy began expanding from an extraordinarily hot, dense state — not an explosion inside pre-existing space, but the expansion of space itself.",
    scienceNote:
      "Our equations reliably trace cosmic history back to fractions of a second after t = 0. What occurred at the exact Planck boundary (< 10⁻⁴³ s) remains an open frontier awaiting quantum gravity.",
    certainty: "supported-theory",
    temperature: "> 10³² K (Planck epoch limit)",
    accent: "#FFB454",
  },
  {
    id: "inflation",
    order: 2,
    epoch: "Primordial Expansion",
    timeLabel: "10⁻³⁶ to 10⁻³² seconds",
    title: "Cosmic Inflation",
    summary:
      "A hypothesized burst of exponential expansion stretched microscopic quantum fluctuations across cosmic scales — seeding the density ripples that later grew into galaxies.",
    scienceNote:
      "Inflation elegantly explains why the observable universe looks remarkably uniform in temperature and flat in geometry. Direct detection of primordial gravitational waves remains an active goal.",
    certainty: "hypothesis",
    temperature: "~10²⁷ K",
    accent: "#FFB454",
  },
  {
    id: "elementary-particles",
    order: 3,
    epoch: "Particle Era",
    timeLabel: "10⁻¹² to 10⁻⁶ seconds",
    title: "Formation of Elementary Particles",
    summary:
      "As the cosmos cooled, quarks bound together into protons and neutrons, while a tiny unexplained asymmetry left slightly more matter than antimatter.",
    scienceNote:
      "Roughly one extra particle of matter survived for every billion matter-antimatter pairs that annihilated into light — and that tiny remnant forms every star, planet, and living cell today.",
    certainty: "established",
    temperature: "~10¹⁵ to 10¹³ K",
    accent: "#65D9FF",
  },
  {
    id: "nucleosynthesis",
    order: 4,
    epoch: "First Nuclei",
    timeLabel: "3 to 20 minutes",
    title: "Big Bang Nucleosynthesis",
    summary:
      "Protons and neutrons fused into the very first light atomic nuclei: roughly 75% hydrogen, 25% helium, and trace lithium.",
    scienceNote:
      "Measured ratios of primordial hydrogen, deuterium, and helium across ancient gas clouds match theoretical predictions with extraordinary precision.",
    certainty: "established",
    temperature: "~10⁹ K",
    accent: "#65D9FF",
  },
  {
    id: "recombination",
    order: 5,
    epoch: "First Light",
    timeLabel: "~380,000 years",
    title: "Recombination & Cosmic Microwave Background",
    summary:
      "The universe cooled enough for electrons to bind with nuclei into neutral atoms. Suddenly transparent, light burst free and began traveling unobstructed across space.",
    scienceNote:
      "Stretched by 13.8 billion years of cosmic expansion, that first baby picture of the universe glows today as microwave static at 2.725 K — mapped in detail by COBE, WMAP, and Planck.",
    certainty: "established",
    temperature: "~3,000 K (then) → 2.725 K (now)",
    accent: "#5B8CFF",
  },
  {
    id: "first-stars",
    order: 6,
    epoch: "Cosmic Dawn",
    timeLabel: "~100 to 200 million years",
    title: "The First Stars Ignite",
    summary:
      "Ending the 'Cosmic Dark Ages,' gravity pulled pristine hydrogen and helium into dense clouds, lighting up the first generation of massive Population III stars.",
    scienceNote:
      "These short-lived giants forged the earliest carbon, oxygen, and iron before detonating as supernovae, seeding space with the chemical ingredients required for rocky planets.",
    certainty: "supported-theory",
    temperature: "~60 K (intergalactic gas)",
    accent: "#FFB454",
  },
  {
    id: "first-galaxies",
    order: 7,
    epoch: "Reionization",
    timeLabel: "~300 to 600 million years",
    title: "First Galaxies Assemble",
    summary:
      "Clusters of early stars and dark matter halos merged into the universe's earliest compact galaxies, gradually reionizing the surrounding fog of hydrogen gas.",
    scienceNote:
      "The James Webb Space Telescope has pushed direct observations of luminous young galaxies back to less than 300 million years after the Big Bang, testing models of rapid early growth.",
    certainty: "established",
    accent: "#5B8CFF",
    image: "/images/deep-space/galaxy-cluster.jpg",
    imageCredit: "NASA, ESA, CSA, STScI (JWST)",
  },
  {
    id: "solar-system",
    order: 8,
    epoch: "Local Origins",
    timeLabel: "4.6 billion years ago",
    title: "Formation of the Solar System",
    summary:
      "A rotating molecular cloud collapsed into our Sun surrounded by a swirling protoplanetary disk where dust grains accreted into rocky planets, gas giants, comets, and asteroids.",
    scienceNote:
      "Radiometric dating of primitive calcium-aluminum-rich inclusions in meteorites anchors the birth of the Solar System at 4.567 billion years ago.",
    certainty: "established",
    accent: "#FFB454",
    image: "/images/deep-space/orion-nebula.jpg",
    imageCredit: "NASA, ESA (STScI) — illustrative modern nursery",
  },
  {
    id: "earth-forms",
    order: 9,
    epoch: "Planetary Birth",
    timeLabel: "4.54 billion years ago",
    title: "Formation of Earth & the Moon",
    summary:
      "Earth coalesced from colliding planetesimals. Shortly afterward, a giant impact by a Mars-sized protoplanet (Theia) ejected molten debris that formed our Moon.",
    scienceNote:
      "Isotopic fingerprints shared between lunar rocks brought back by Apollo astronauts and Earth's mantle strongly support the giant-impact origin hypothesis.",
    certainty: "supported-theory",
    accent: "#65D9FF",
  },
  {
    id: "life-develops",
    order: 10,
    epoch: "Biosphere",
    timeLabel: "~3.8 to 4.0 billion years ago",
    title: "Origins & Evolution of Life",
    summary:
      "Simple microbial life emerged in Earth's ancient oceans, later transforming the planet's sky through photosynthesis (the Great Oxidation Event) and diversifying into complex ecosystems.",
    scienceNote:
      "While fossilized stromatolites and chemical signatures document life's vast antiquity, the exact prebiotic chemical pathway that sparked the first living cell remains an open scientific question.",
    certainty: "established",
    accent: "#65D9FF",
  },
  {
    id: "human-exploration",
    order: 11,
    epoch: "Space Age",
    timeLabel: "1957 to 2010s",
    title: "Humanity Leaves Earth",
    summary:
      "From Sputnik 1 and Apollo 11's lunar landing to Voyager escaping into interstellar space, humans built robotic and crewed scouts across every planet in the Solar System.",
    scienceNote:
      "International milestones expanded rapidly with ESA, JAXA, CNSA, and ISRO achieving Mars orbit (Mangalyaan, 2014) and a historic south-polar lunar landing (Chandrayaan-3, 2023).",
    certainty: "established",
    accent: "#5B8CFF",
    image: "/images/missions/apollo-11.jpg",
    imageCredit: "NASA",
  },
  {
    id: "modern-telescopes",
    order: 12,
    epoch: "Present Day",
    timeLabel: "2020s (13.8B years elapsed)",
    title: "Precision Observatories & Multi-Messenger Astronomy",
    summary:
      "Combining infrared light (JWST), radio interferometry (EHT), solar sentinels (Aditya-L1, Parker), and gravitational-wave detectors (LIGO-Virgo-KAGRA), we now observe both light and ripples in spacetime.",
    scienceNote:
      "Astronomers can now analyze atmospheric spectra of distant rocky exoplanets and witness colliding black holes billions of light-years away.",
    certainty: "established",
    accent: "#65D9FF",
    image: "/images/missions/jwst.jpg",
    imageCredit: "NASA",
  },
  {
    id: "far-future",
    order: 13,
    epoch: "Deep Future",
    timeLabel: "5B to 10¹⁰⁰+ years ahead",
    title: "Possible Futures of the Universe",
    summary:
      "In ~5 billion years our Sun will expand into a red giant. On cosmic timescales, dark energy's exact behavior decides whether galaxies drift endlessly apart into cold 'Heat Death,' tear apart ('Big Rip'), or eventually recollapse.",
    scienceNote:
      "Current measurements of accelerating cosmic expansion slightly favor continued expansion toward a long, cold 'Big Freeze' — yet dark energy itself remains one of physics' greatest unsolved mysteries.",
    certainty: "speculative",
    temperature: "Approaching 0 K (Heat Death scenario)",
    accent: "#A4B0C3",
  },
];
