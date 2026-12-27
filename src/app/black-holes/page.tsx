import type { Metadata } from "next";
import { BlackHoleClient } from "@/components/black-holes/BlackHoleClient";

export const metadata: Metadata = {
  title: "Black Hole Explorer",
  description:
    "Explore a real-time relativistic black hole visualization, labeled spacetime regions, Hawking radiation, and stellar vs. supermassive comparisons.",
};

export default function BlackHolesPage() {
  return <BlackHoleClient />;
}
