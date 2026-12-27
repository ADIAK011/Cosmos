import type { Metadata } from "next";
import { DeepSpaceExplorer } from "@/components/deep-space/DeepSpaceExplorer";

export const metadata: Metadata = {
  title: "Deep Space Explorer",
  description:
    "Explore the Milky Way, Andromeda, Pillars of Creation, Orion Nebula, Crab Nebula, Sagittarius A*, neutron stars, exoplanets, and galaxy clusters.",
};

export default function DeepSpacePage() {
  return <DeepSpaceExplorer />;
}
