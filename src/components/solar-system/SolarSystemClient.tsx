"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { Eye, EyeOff, Info, Pause, Play, RotateCcw, Tag } from "lucide-react";
import { SOLAR_SYSTEM_BODIES, SOLAR_SYSTEM_SCALE_NOTE } from "@/data/planets";
import { PlanetDetailPanel } from "./PlanetDetailPanel";
import { SolarSystemFallback } from "./SolarSystemScene";
import { cn } from "@/lib/cn";

const DynamicSolarSystemScene = dynamic(() => import("./SolarSystemScene"), {
  ssr: false,
  loading: () => <SolarSystemFallback onSelect={() => {}} />,
});

export function SolarSystemClient() {
  const searchParams = useSearchParams();
  const [selectedId, setSelectedId] = useState<string | null>(() => {
    const focus = searchParams.get("focus");
    return focus && SOLAR_SYSTEM_BODIES.some((b) => b.id === focus) ? focus : null;
  });
  const [paused, setPaused] = useState(false);
  const [showOrbits, setShowOrbits] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [speedMultiplier, setSpeedMultiplier] = useState(1);
  const [scaleMode, setScaleMode] = useState<"illustrative" | "compact">("illustrative");
  const [resetSignal, setResetSignal] = useState(0);
  const [showScaleInfo, setShowScaleInfo] = useState(false);

  const selectedBody = SOLAR_SYSTEM_BODIES.find((b) => b.id === selectedId) || null;

  const handleReset = () => {
    setSelectedId(null);
    setResetSignal((n) => n + 1);
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-space-black pt-16">
      {/* Compact top heading bar */}
      <div className="border-b border-white/10 bg-[#050812]/90">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-solar-amber">
              Interactive 3D Observatory // Illustrative Scale
            </p>
            <h1 className="mt-1 font-display text-2xl font-medium text-ink-primary sm:text-3xl">
              Solar System Explorer
            </h1>
          </div>

          <button
            type="button"
            onClick={() => setShowScaleInfo((s) => !s)}
            className="inline-flex items-center gap-2 rounded-full border border-solar-amber/30 bg-solar-amber/10 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-solar-amber transition-colors hover:bg-solar-amber/20"
          >
            <Info className="h-3.5 w-3.5" />
            Not to True Scale
          </button>
        </div>
        {showScaleInfo && (
          <div className="border-t border-solar-amber/20 bg-solar-amber/[0.06] px-5 py-3 sm:px-8 lg:px-12">
            <p className="mx-auto max-w-[1440px] text-xs leading-relaxed text-ink-primary">
              {SOLAR_SYSTEM_SCALE_NOTE}
            </p>
          </div>
        )}
      </div>

      <div className="relative flex w-full flex-1 flex-col overflow-hidden lg:h-[calc(100vh-146px)] lg:max-h-[960px] lg:min-h-[620px] lg:flex-row">
        {/* 3D Canvas Area */}
        <div className="relative h-[58vh] min-h-[420px] min-w-0 flex-1 bg-space-black lg:h-full">
          <DynamicSolarSystemScene
            selectedId={selectedId}
            onSelect={setSelectedId}
            paused={paused}
            showOrbits={showOrbits}
            showLabels={showLabels}
            speedMultiplier={speedMultiplier}
            scaleMode={scaleMode}
            resetSignal={resetSignal}
          />

          {/* Floating quick selector strip at bottom */}
          <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10 flex flex-col items-center gap-2.5 px-4">
            {/* Planet chips */}
            <div className="pointer-events-auto flex max-w-full gap-1.5 overflow-x-auto rounded-full border border-white/12 bg-[#03050B]/82 p-1.5 backdrop-blur-md">
              {SOLAR_SYSTEM_BODIES.map((body) => (
                <button
                  key={body.id}
                  type="button"
                  onClick={() => setSelectedId(body.id)}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium transition-colors",
                    selectedId === body.id
                      ? "bg-ink-primary text-space-black"
                      : "text-ink-secondary hover:bg-white/[0.07] hover:text-ink-primary"
                  )}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: body.color }}
                    aria-hidden="true"
                  />
                  {body.name}
                </button>
              ))}
            </div>

            {/* Scene controls toolbar */}
            <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-white/12 bg-[#080D1A]/85 px-2.5 py-1.5 backdrop-blur-md">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-primary hover:bg-white/10"
              >
                {paused ? <Play className="h-3 w-3 text-stellar-cyan" /> : <Pause className="h-3 w-3" />}
                {paused ? "Play" : "Pause"}
              </button>

              <button
                type="button"
                onClick={() => setShowOrbits((o) => !o)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] hover:bg-white/10",
                  showOrbits ? "text-stellar-cyan" : "text-ink-muted"
                )}
              >
                {showOrbits ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                Orbits
              </button>

              <button
                type="button"
                onClick={() => setShowLabels((l) => !l)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] hover:bg-white/10",
                  showLabels ? "text-stellar-cyan" : "text-ink-muted"
                )}
              >
                <Tag className="h-3 w-3" />
                Labels
              </button>

              <button
                type="button"
                onClick={() =>
                  setScaleMode((m) => (m === "illustrative" ? "compact" : "illustrative"))
                }
                className="rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-secondary hover:bg-white/10 hover:text-ink-primary"
              >
                Spacing: {scaleMode === "illustrative" ? "Wide" : "Compact"}
              </button>

              <button
                type="button"
                onClick={() => setSpeedMultiplier((s) => (s === 1 ? 2.5 : s === 2.5 ? 0.4 : 1))}
                className="rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-secondary hover:bg-white/10 hover:text-ink-primary"
              >
                Speed: {speedMultiplier}×
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-secondary hover:bg-white/10 hover:text-ink-primary"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            </div>
          </div>

          {/* Drag hint top-left */}
          <div className="pointer-events-none absolute left-5 top-4 hidden rounded-full border border-white/10 bg-[#03050B]/70 px-3 py-1 font-mono text-[10px] tracking-[0.1em] text-ink-muted backdrop-blur-sm sm:block">
            Drag to orbit · Scroll to zoom · Click any world to focus
          </div>
        </div>

        {/* Side detail drawer */}
        {selectedBody && (
          <div className="w-full shrink-0 lg:w-[400px] xl:w-[430px]">
            <PlanetDetailPanel body={selectedBody} onClose={() => setSelectedId(null)} />
          </div>
        )}
      </div>
    </div>
  );
}
