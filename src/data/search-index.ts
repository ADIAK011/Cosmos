import { SOLAR_SYSTEM_BODIES } from "./planets";
import { DEEP_SPACE_OBJECTS } from "./deep-space";
import { BLACK_HOLE_CONCEPTS, BLACK_HOLE_HOTSPOTS } from "./black-holes";
import { SCALE_STEPS, DISTANCE_UNITS_EXPLAINED } from "./scale";
import { TIMELINE_EVENTS } from "./timeline";
import { ENCYCLOPEDIA_ARTICLES } from "./encyclopedia";
import { SPACE_MISSIONS } from "./missions";
import type { SearchEntry } from "@/types/cosmos";

export function buildSearchIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [];

  for (const body of SOLAR_SYSTEM_BODIES) {
    entries.push({
      id: `planet-${body.id}`,
      title: body.name,
      subtitle: `${body.classification} · ${body.distanceFromSunKmLabel}`,
      category: "Solar System",
      href: `/solar-system?focus=${body.id}`,
      keywords: [body.name, body.classification, body.designation, ...body.notableMoons, ...body.missions],
    });
  }

  for (const obj of DEEP_SPACE_OBJECTS) {
    entries.push({
      id: `deep-${obj.id}`,
      title: obj.name,
      subtitle: `${obj.classification} · ${obj.distance}`,
      category: "Deep Space",
      href: `/deep-space#${obj.id}`,
      keywords: [obj.name, obj.catalogId, obj.classification, obj.constellation, obj.summary],
    });
  }

  for (const hs of BLACK_HOLE_HOTSPOTS) {
    entries.push({
      id: `bh-hotspot-${hs.id}`,
      title: hs.label,
      subtitle: `Black Hole Region · ${hs.radiusDescription}`,
      category: "Black Holes",
      href: `/black-holes#${hs.id}`,
      keywords: ["black hole", hs.label, hs.summary, "event horizon", "relativity"],
    });
  }

  for (const concept of BLACK_HOLE_CONCEPTS) {
    entries.push({
      id: `bh-concept-${concept.id}`,
      title: concept.title,
      subtitle: concept.summary.slice(0, 90) + (concept.summary.length > 90 ? "…" : ""),
      category: "Black Holes",
      href: `/black-holes#${concept.id}`,
      keywords: ["black hole", concept.title, concept.detail],
    });
  }

  for (const step of SCALE_STEPS) {
    entries.push({
      id: `scale-${step.id}`,
      title: step.name,
      subtitle: `Scale: ${step.displaySize} · ${step.category}`,
      category: "Cosmic Scale",
      href: `/scale?step=${step.id}`,
      keywords: [step.name, step.category, step.displaySize, "scale", "size"],
    });
  }

  for (const unit of DISTANCE_UNITS_EXPLAINED) {
    entries.push({
      id: `unit-${unit.unit}`,
      title: unit.unit,
      subtitle: `${unit.value} — ${unit.bestFor}`,
      category: "Cosmic Scale",
      href: `/scale#units`,
      keywords: [unit.unit, "distance", "unit", "astronomy", "measure"],
    });
  }

  for (const ev of TIMELINE_EVENTS) {
    entries.push({
      id: `timeline-${ev.id}`,
      title: ev.title,
      subtitle: `${ev.timeLabel} · ${ev.epoch}`,
      category: "Timeline",
      href: `/timeline#${ev.id}`,
      keywords: [ev.title, ev.epoch, ev.timeLabel, ev.summary],
    });
  }

  for (const article of ENCYCLOPEDIA_ARTICLES) {
    entries.push({
      id: `enc-${article.slug}`,
      title: article.title,
      subtitle: `${article.category} · ${article.readTimeMin} min read`,
      category: "Encyclopedia",
      href: `/encyclopedia/${article.slug}`,
      keywords: [article.title, article.category, article.excerpt, article.level],
    });
  }

  for (const mission of SPACE_MISSIONS) {
    entries.push({
      id: `mission-${mission.id}`,
      title: mission.name,
      subtitle: `${mission.agency} · ${mission.destination} (${mission.status})`,
      category: "Missions",
      href: `/missions#${mission.id}`,
      keywords: [
        mission.name,
        mission.agency,
        mission.agencyGroup,
        mission.destination,
        mission.launchDate,
        mission.objective,
        mission.highlightMetric,
        ...mission.achievements,
        ...mission.discoveries,
      ],
    });
  }

  return entries;
}

export const SEARCH_INDEX: SearchEntry[] = buildSearchIndex();

export function searchCosmos(query: string, limit = 14): SearchEntry[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    const featuredIds = [
      "planet-earth",
      "planet-mars",
      "planet-saturn",
      "deep-sagittarius-a",
      "deep-andromeda",
      "deep-pillars-of-creation",
      "mission-chandrayaan-3",
      "mission-jwst",
      "unit-Light-Year (ly)",
    ];
    return SEARCH_INDEX.filter((item) => featuredIds.includes(item.id)).slice(0, limit);
  }

  const terms = normalized.split(/\s+/).filter(Boolean);
  const scored: { entry: SearchEntry; score: number }[] = [];

  for (const entry of SEARCH_INDEX) {
    const titleLower = entry.title.toLowerCase();
    const categoryLower = entry.category.toLowerCase();
    const haystack = [titleLower, entry.subtitle.toLowerCase(), categoryLower, ...entry.keywords.map((k) => k.toLowerCase())].join(" ");

    if (!terms.every((t) => haystack.includes(t))) continue;

    let score = 0;
    if (titleLower === normalized) score += 100;
    else if (titleLower.startsWith(normalized)) score += 60;
    else if (titleLower.includes(normalized)) score += 35;
    if (categoryLower.includes(normalized)) score += 15;
    score += 5;

    scored.push({ entry, score });
  }

  return scored
    .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title))
    .slice(0, limit)
    .map((s) => s.entry);
}
