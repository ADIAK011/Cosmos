import type { Metadata } from "next";
import { EncyclopediaIndex } from "@/components/encyclopedia/EncyclopediaIndex";

export const metadata: Metadata = {
  title: "Space Encyclopedia",
  description:
    "Searchable astronomy knowledge library covering planets, moons, stars, galaxies, nebulae, black holes, asteroids, comets, exoplanets, missions, and cosmic phenomena.",
};

export default function EncyclopediaPage() {
  return <EncyclopediaIndex />;
}
