export type CertaintyLevel = "established" | "supported-theory" | "hypothesis" | "speculative";

export type AtmosphereComponent = {
  gas: string;
  formula: string;
  percentage: number;
};

export type CelestialBody = {
  id: string;
  name: string;
  designation: string;
  classification: string;
  isStar?: boolean;
  isDwarf?: boolean;
  tagline: string;
  summary: string;
  diameterKm: number;
  diameterLabel: string;
  massKg: string;
  massEarthComparison: string;
  gravityMs2: number;
  gravityLabel: string;
  avgTempC: string;
  dayLength: string;
  dayComparison: string;
  yearLength: string;
  yearComparison: string;
  distanceFromSunAU: number;
  distanceFromSunKmLabel: string;
  moonsCount: number;
  notableMoons: string[];
  atmosphere: AtmosphereComponent[];
  atmosphereSummary: string;
  facts: string[];
  missions: string[];
  // Visualization parameters (illustrative scaling clearly labeled in UI)
  vizRadius: number;
  vizOrbitRadius: number;
  vizOrbitSpeed: number;
  vizRotationSpeed: number;
  axialTiltDeg: number;
  color: string;
  accentColor: string;
  texturePath: string;
  cloudTexturePath?: string;
  ringTexturePath?: string;
  ringInnerRatio?: number;
  ringOuterRatio?: number;
  hasAtmosphereGlow?: boolean;
};

export type DeepSpaceObject = {
  id: string;
  name: string;
  catalogId: string;
  classification: string;
  coordinates: string;
  distance: string;
  physicalSize: string;
  constellation: string;
  discoveryYear: string;
  discoveredBy: string;
  summary: string;
  science: string;
  facts: string[];
  relatedIds: string[];
  image: string;
  imageAlt: string;
  credit: string;
  creditUrl: string;
  license: string;
  isArtistConcept?: boolean;
  layout: "hero-right" | "hero-left" | "wide" | "editorial";
};

export type BlackHoleHotspot = {
  id: string;
  label: string;
  shortLabel: string;
  position: [number, number, number];
  radiusDescription: string;
  summary: string;
  scienceDetail: string;
  accent: string;
};

export type BlackHoleConcept = {
  id: string;
  title: string;
  eyebrow: string;
  summary: string;
  detail: string;
  certainty: CertaintyLevel;
  keyEquation?: string;
  keyMetric?: string;
};

export type BlackHoleComparisonItem = {
  id: string;
  name: string;
  category: "Stellar-Mass" | "Supermassive";
  exampleName: string;
  massSolar: string;
  eventHorizonDiameter: string;
  formation: string;
  location: string;
  tidalEffectAtHorizon: string;
  lifespanNote: string;
  visualScaleMeters: number;
};

export type ScaleStep = {
  id: string;
  name: string;
  category: string;
  sizeMeters: number;
  log10Meters: number;
  displaySize: string;
  unitBreakdown: {
    km: string;
    au: string;
    ly: string;
    pc: string;
  };
  comparison: string;
  description: string;
  color: string;
  approximate: boolean;
  visualMode:
    | "human"
    | "mountain"
    | "moon"
    | "earth"
    | "jupiter"
    | "sun"
    | "supergiant"
    | "solar-system"
    | "milky-way"
    | "local-group"
    | "observable-universe";
};

export type TimelineEvent = {
  id: string;
  order: number;
  epoch: string;
  timeLabel: string;
  title: string;
  summary: string;
  scienceNote: string;
  certainty: CertaintyLevel;
  temperature?: string;
  accent: string;
  image?: string;
  imageCredit?: string;
};

export type EncyclopediaCategory =
  | "Planets"
  | "Moons"
  | "Stars"
  | "Galaxies"
  | "Nebulae"
  | "Black Holes"
  | "Asteroids"
  | "Comets"
  | "Exoplanets"
  | "Space Missions"
  | "Cosmic Phenomena";

export type EncyclopediaArticle = {
  slug: string;
  title: string;
  category: EncyclopediaCategory;
  excerpt: string;
  readTimeMin: number;
  level: "Beginner" | "Intermediate" | "Advanced";
  coordinates?: string;
  keyFacts: { label: string; value: string }[];
  sections: { heading: string; paragraphs: string[] }[];
  relatedSlugs: string[];
  image?: string;
  imageAlt?: string;
  credit?: string;
};

export type SpaceMission = {
  id: string;
  name: string;
  agency: string;
  agencyGroup: "NASA" | "ISRO" | "ESA" | "International";
  launchDate: string;
  destination: string;
  status: "Active" | "Extended Mission" | "Completed" | "Interstellar";
  objective: string;
  achievements: string[];
  discoveries: string[];
  image: string;
  imageAlt: string;
  credit: string;
  license: string;
  highlightMetric: string;
};

export type SearchEntry = {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  href: string;
  keywords: string[];
};

export type CreditRecord = {
  id: string;
  asset: string;
  source: string;
  license: string;
  usage: string;
  url: string;
  notes?: string;
};
