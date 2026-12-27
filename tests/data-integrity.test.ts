import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { SOLAR_SYSTEM_BODIES } from "@/data/planets";
import { DEEP_SPACE_OBJECTS } from "@/data/deep-space";
import { SPACE_MISSIONS } from "@/data/missions";
import { ENCYCLOPEDIA_ARTICLES, ENCYCLOPEDIA_CATEGORIES } from "@/data/encyclopedia";
import { TIMELINE_EVENTS } from "@/data/timeline";
import { SCALE_STEPS } from "@/data/scale";

const PUBLIC_DIR = path.resolve(process.cwd(), "public");

function assertPublicAssetExists(relPath: string | undefined) {
  if (!relPath) return;
  const fullPath = path.join(PUBLIC_DIR, relPath.replace(/^\//, ""));
  expect(fs.existsSync(fullPath), `Missing asset: ${relPath}`).toBe(true);
  const stat = fs.statSync(fullPath);
  expect(stat.size, `Asset too small: ${relPath}`).toBeGreaterThan(4096);
}

describe("Scientific Data & Asset Integrity", () => {
  it("contains Sun, 8 planets, and Pluto with valid textures", () => {
    expect(SOLAR_SYSTEM_BODIES).toHaveLength(10);
    const ids = SOLAR_SYSTEM_BODIES.map((b) => b.id);
    for (const expected of [
      "sun",
      "mercury",
      "venus",
      "earth",
      "mars",
      "jupiter",
      "saturn",
      "uranus",
      "neptune",
      "pluto",
    ]) {
      expect(ids).toContain(expected);
    }
    for (const body of SOLAR_SYSTEM_BODIES) {
      assertPublicAssetExists(body.texturePath);
      assertPublicAssetExists(body.cloudTexturePath);
      assertPublicAssetExists(body.ringTexturePath);
    }
  });

  it("ensures every deep-space object has an existing local image and valid relatedIds", () => {
    const ids = new Set(DEEP_SPACE_OBJECTS.map((o) => o.id));
    for (const obj of DEEP_SPACE_OBJECTS) {
      assertPublicAssetExists(obj.image);
      for (const rel of obj.relatedIds) {
        expect(ids.has(rel), `Broken relatedId ${rel} in ${obj.id}`).toBe(true);
      }
    }
  });

  it("ensures every mission (including ISRO missions) has a local image", () => {
    expect(SPACE_MISSIONS.some((m) => m.id === "chandrayaan-3")).toBe(true);
    expect(SPACE_MISSIONS.some((m) => m.id === "mangalyaan")).toBe(true);
    expect(SPACE_MISSIONS.some((m) => m.id === "aditya-l1")).toBe(true);
    for (const mission of SPACE_MISSIONS) {
      assertPublicAssetExists(mission.image);
    }
  });

  it("covers all 11 encyclopedia categories with valid relatedSlugs", () => {
    const cats = new Set(ENCYCLOPEDIA_ARTICLES.map((a) => a.category));
    for (const cat of ENCYCLOPEDIA_CATEGORIES) {
      expect(cats.has(cat), `Missing category: ${cat}`).toBe(true);
    }
    const slugs = new Set(ENCYCLOPEDIA_ARTICLES.map((a) => a.slug));
    for (const art of ENCYCLOPEDIA_ARTICLES) {
      assertPublicAssetExists(art.image);
      for (const rel of art.relatedSlugs) {
        expect(slugs.has(rel), `Broken relatedSlug ${rel} in ${art.slug}`).toBe(true);
      }
    }
  });

  it("keeps scale steps strictly increasing logarithmically", () => {
    for (let i = 1; i < SCALE_STEPS.length; i++) {
      expect(SCALE_STEPS[i].sizeMeters).toBeGreaterThan(SCALE_STEPS[i - 1].sizeMeters);
    }
  });

  it("ensures timeline event images exist locally and order is sequential", () => {
    TIMELINE_EVENTS.forEach((ev, idx) => {
      expect(ev.order).toBe(idx + 1);
      assertPublicAssetExists(ev.image);
    });
  });
});
