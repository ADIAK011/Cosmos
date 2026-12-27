import type { Metadata } from "next";
import { MissionsExplorer } from "@/components/missions/MissionsExplorer";

export const metadata: Metadata = {
  title: "Space Missions",
  description:
    "Explore Apollo 11, Voyager 1 & 2, Hubble, JWST, Curiosity, Perseverance, Chandrayaan-3, Mangalyaan, Aditya-L1, Cassini-Huygens, and New Horizons.",
};

export default function MissionsPage() {
  return <MissionsExplorer />;
}
