import { describe, expect, it } from "vitest";
import { SEARCH_INDEX, searchCosmos } from "@/data/search-index";

describe("COSMOS Global Search", () => {
  it("indexes content across all major observatory sections", () => {
    const categories = new Set(SEARCH_INDEX.map((item) => item.category));
    expect(categories.has("Solar System")).toBe(true);
    expect(categories.has("Deep Space")).toBe(true);
    expect(categories.has("Black Holes")).toBe(true);
    expect(categories.has("Cosmic Scale")).toBe(true);
    expect(categories.has("Timeline")).toBe(true);
    expect(categories.has("Encyclopedia")).toBe(true);
    expect(categories.has("Missions")).toBe(true);
  });

  it("returns curated featured entries when query is empty", () => {
    const results = searchCosmos("");
    expect(results.length).toBeGreaterThan(0);
    expect(results.some((r) => r.title === "Earth")).toBe(true);
  });

  it("finds planets, black holes, nebulae, Indian missions, and units", () => {
    expect(searchCosmos("Saturn").some((r) => r.href.includes("focus=saturn"))).toBe(true);
    expect(searchCosmos("Andromeda").some((r) => r.title.includes("Andromeda"))).toBe(true);
    expect(searchCosmos("Chandrayaan-3").some((r) => r.href.includes("chandrayaan-3"))).toBe(true);
    expect(searchCosmos("black hole").some((r) => r.category === "Black Holes")).toBe(true);
    expect(searchCosmos("light-year").some((r) => r.href.includes("/scale"))).toBe(true);
  });

  it("handles multi-term queries and returns empty array for nonsense input", () => {
    expect(searchCosmos("ISRO solar").some((r) => r.title === "Aditya-L1")).toBe(true);
    expect(searchCosmos("xyznonexistentterm999")).toEqual([]);
  });
});
