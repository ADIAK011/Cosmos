import { Suspense } from "react";
import type { Metadata } from "next";
import { ScaleExplorer } from "@/components/scale/ScaleExplorer";

export const metadata: Metadata = {
  title: "Scale of the Universe",
  description:
    "Journey logarithmically from a human being to the observable universe while learning kilometers, AU, light-years, and parsecs.",
};

export default function ScalePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-space-black pt-16" />}>
      <ScaleExplorer />
    </Suspense>
  );
}
