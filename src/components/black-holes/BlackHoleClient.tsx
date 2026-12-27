"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { AlertCircle, Eye, EyeOff, Pause, Play, Sparkles } from "lucide-react";
import { BLACK_HOLE_CONCEPTS, BLACK_HOLE_HOTSPOTS } from "@/data/black-holes";
import { CertaintyBadge } from "@/components/ui/Badge";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { BlackHoleComparator } from "./BlackHoleComparator";
import { BlackHoleFallback } from "./BlackHoleScene";
import { useInViewport } from "@/hooks/useInViewport";

import { cn } from "@/lib/cn";

const DynamicBlackHoleScene = dynamic(() => import("./BlackHoleScene"), {
  ssr: false,
  loading: () => <BlackHoleFallback />,
});

export function BlackHoleClient() {
  const [paused, setPaused] = useState(false);
  const [showJets, setShowJets] = useState(true);
  const [showHotspots, setShowHotspots] = useState(true);
  const [selectedHotspotId, setSelectedHotspotId] = useState(BLACK_HOLE_HOTSPOTS[0].id);
  const { ref: stageRef, inView } = useInViewport<HTMLElement>("180px");

  const selectedHotspot =
    BLACK_HOLE_HOTSPOTS.find((h) => h.id === selectedHotspotId) || BLACK_HOLE_HOTSPOTS[0];

  return (
    <div className="min-h-screen bg-space-black pt-16">
      {/* Immersive 3D Interactive Stage */}
      <section ref={stageRef} className="relative border-b border-white/10 bg-[#020307]">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[1fr_390px]">
          <div className="relative h-[58vh] min-h-[430px] lg:h-[78vh] lg:min-h-[620px]">
            <DynamicBlackHoleScene
              paused={paused}
              showJets={showJets}
              showHotspots={showHotspots}
              selectedHotspotId={selectedHotspotId}
              onSelectHotspot={setSelectedHotspotId}
              inView={inView}
            />

            {/* Header overlay */}
            <div className="pointer-events-none absolute left-5 top-5 max-w-md sm:left-8 sm:top-7">
              <SectionEyebrow accent="amber">Relativistic Visualization</SectionEyebrow>
              <h1 className="mt-2 font-display text-3xl font-medium tracking-tight text-ink-primary sm:text-5xl">
                Black Holes
              </h1>
            </div>

            {/* Bottom Controls */}
            <div className="absolute inset-x-0 bottom-4 z-10 flex flex-wrap items-center justify-between gap-3 px-5 sm:px-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-solar-amber/30 bg-[#03050B]/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-solar-amber backdrop-blur-md">
                <AlertCircle className="h-3.5 w-3.5" />
                Artistic WebGL Simulation (Not a Photo)
              </div>

              <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-white/12 bg-[#080D1A]/85 p-1 backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-primary hover:bg-white/10"
                >
                  {paused ? <Play className="h-3 w-3 text-stellar-cyan" /> : <Pause className="h-3 w-3" />}
                  {paused ? "Play" : "Pause"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowJets((j) => !j)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] hover:bg-white/10",
                    showJets ? "text-stellar-cyan" : "text-ink-muted"
                  )}
                >
                  <Sparkles className="h-3 w-3" />
                  Jets
                </button>
                <button
                  type="button"
                  onClick={() => setShowHotspots((s) => !s)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] hover:bg-white/10",
                    showHotspots ? "text-stellar-cyan" : "text-ink-muted"
                  )}
                >
                  {showHotspots ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                  Labels
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Anatomy Panel */}
          <aside
            aria-label="Black hole anatomy explorer"
            className="flex flex-col border-t border-white/10 bg-[#080D1A] p-6 lg:border-l lg:border-t-0"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-stellar-cyan">
              Interactive Anatomy // Select Region
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {BLACK_HOLE_HOTSPOTS.map((hs, idx) => (
                <button
                  key={hs.id}
                  id={hs.id}
                  type="button"
                  onClick={() => setSelectedHotspotId(hs.id)}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-xs transition-colors",
                    selectedHotspotId === hs.id
                      ? "border-stellar-cyan bg-stellar-cyan/15 text-ink-primary"
                      : "border-white/12 bg-white/[0.02] text-ink-secondary hover:border-white/30"
                  )}
                >
                  <span className="mr-1.5 font-mono text-[10px] text-ink-muted">{idx + 1}.</span>
                  {hs.shortLabel}
                </button>
              ))}
            </div>

            <div className="mt-6 flex-1 rounded-md border border-white/10 bg-[#03050B]/70 p-5">
              <div
                className="mb-3 h-0.5 w-10"
                style={{ backgroundColor: selectedHotspot.accent }}
                aria-hidden="true"
              />
              <h2 className="font-display text-2xl font-medium text-ink-primary">
                {selectedHotspot.label}
              </h2>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                {selectedHotspot.radiusDescription}
              </p>
              <p className="mt-4 text-sm font-medium leading-relaxed text-ink-primary">
                {selectedHotspot.summary}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-ink-secondary">
                {selectedHotspot.scienceDetail}
              </p>
            </div>

            <div className="mt-5 rounded-md border border-white/[0.08] bg-white/[0.02] p-3.5 text-[11px] leading-relaxed text-ink-secondary">
              <strong className="text-ink-primary">Drag to orbit</strong> the simulated horizon.
              Doppler beaming makes the plasma approaching you appear brighter than the receding
              side.
            </div>
          </aside>
        </div>
      </section>

      {/* Distinction: Artistic Simulation vs. Real EHT Radio Imagery */}
      <section className="border-b border-white/10 bg-[#050812]">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[320px_1fr] lg:px-12">
          <div className="overflow-hidden rounded-sm border border-white/12 bg-black">
            <img
              src="/images/deep-space/sagittarius-a.jpg"
              alt="Event Horizon Telescope real radio-wavelength observation of Sagittarius A*"
              className="aspect-square w-full object-cover"
            />
          </div>
          <div>
            <SectionEyebrow accent="blue">Simulation vs. Observation</SectionEyebrow>
            <h2 className="mt-3 font-display text-2xl font-medium text-ink-primary sm:text-4xl">
              Real radio data looks fuzzier — and far more extraordinary.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
              The interactive 3D shader above is a real-time artistic visualization inspired by
              general relativity to help you locate regions like the photon ring and accretion disk.
              By contrast, the image at left is the actual <strong className="text-ink-primary">2022 Event Horizon Telescope</strong>{" "}
              radio reconstruction of Sagittarius A* at the center of our Milky Way — synthesized
              from eight synchronized radio observatories across Earth.
            </p>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              Credit: Event Horizon Telescope Collaboration (CC BY 4.0)
            </p>
          </div>
        </div>
      </section>

      {/* Educational Concept Grid */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <Reveal className="max-w-2xl">
          <SectionEyebrow>Physics Explained Clearly</SectionEyebrow>
          <h2 className="mt-4 font-display text-3xl font-medium tracking-tight text-ink-primary sm:text-5xl">
            How extreme gravity reshapes space and time.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BLACK_HOLE_CONCEPTS.map((concept, idx) => (
            <Reveal key={concept.id} delay={idx * 0.05}>
              <article
                id={concept.id}
                className="flex h-full flex-col rounded-md border border-white/10 bg-[#080D1A]/70 p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-ink-muted">
                    {concept.eyebrow}
                  </span>
                  <CertaintyBadge level={concept.certainty} />
                </div>
                <h3 className="mt-4 font-display text-xl font-medium text-ink-primary">
                  {concept.title}
                </h3>
                <p className="mt-2.5 text-sm font-medium leading-relaxed text-ink-primary/90">
                  {concept.summary}
                </p>
                <p className="mt-3 flex-1 text-xs leading-relaxed text-ink-secondary">
                  {concept.detail}
                </p>
                {(concept.keyEquation || concept.keyMetric) && (
                  <div className="mt-5 border-t border-white/[0.08] pt-3 font-mono text-[11px] text-stellar-cyan">
                    {concept.keyEquation || concept.keyMetric}
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        {/* Comparison Widget */}
        <div className="mt-16">
          <BlackHoleComparator />
        </div>
      </section>
    </div>
  );
}
