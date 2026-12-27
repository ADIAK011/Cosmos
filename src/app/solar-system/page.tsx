import { Suspense } from "react";
import type { Metadata } from "next";
import { SolarSystemClient } from "@/components/solar-system/SolarSystemClient";

export const metadata: Metadata = {
  title: "Solar System Explorer",
  description:
    "Explore the Sun, all eight planets, and dwarf planet Pluto in an interactive 3D Solar System powered by NASA planetary reference data.",
};

export default function SolarSystemPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-space-black pt-16 font-mono text-xs uppercase tracking-[0.2em] text-ink-secondary">
          Loading Solar System Observatory…
        </div>
      }
    >
      <SolarSystemClient />
    </Suspense>
  );
}
