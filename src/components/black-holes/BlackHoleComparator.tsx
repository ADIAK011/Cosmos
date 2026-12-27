"use client";

import { useState } from "react";
import { BLACK_HOLE_COMPARISONS } from "@/data/black-holes";
import { cn } from "@/lib/cn";

export function BlackHoleComparator() {
  const [mode, setMode] = useState<"side-by-side" | "horizon-scale">("side-by-side");

  return (
    <div className="rounded-lg border border-white/10 bg-[#080D1A]/80 p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-stellar-cyan">
            Scale & Physics Comparison
          </p>
          <h3 className="mt-1.5 font-display text-2xl font-medium text-ink-primary sm:text-3xl">
            Stellar-Mass vs. Supermassive
          </h3>
        </div>
        <div className="inline-flex rounded-full border border-white/12 bg-black/40 p-1">
          <button
            type="button"
            onClick={() => setMode("side-by-side")}
            className={cn(
              "rounded-full px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors",
              mode === "side-by-side"
                ? "bg-ink-primary text-space-black"
                : "text-ink-secondary hover:text-ink-primary"
            )}
          >
            Key Properties
          </button>
          <button
            type="button"
            onClick={() => setMode("horizon-scale")}
            className={cn(
              "rounded-full px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors",
              mode === "horizon-scale"
                ? "bg-ink-primary text-space-black"
                : "text-ink-secondary hover:text-ink-primary"
            )}
          >
            Relative Ratio
          </button>
        </div>
      </div>

      {mode === "horizon-scale" ? (
        <div className="mt-8 grid items-center gap-8 md:grid-cols-2">
          <div className="flex flex-col items-center justify-center rounded-md border border-white/[0.08] bg-black/60 p-10 text-center">
            <div className="flex h-36 items-center justify-center">
              <div className="h-2.5 w-2.5 rounded-full bg-black ring-2 ring-stellar-cyan/70 shadow-[0_0_16px_rgba(101,217,255,0.6)]" />
            </div>
            <p className="mt-4 font-display text-lg text-ink-primary">Cygnus X-1 (~21 M☉)</p>
            <p className="mt-1 font-mono text-xs text-stellar-cyan">~124 km horizon diameter</p>
            <p className="mt-2 max-w-xs text-xs text-ink-secondary">
              Roughly the distance across a single metropolitan region.
            </p>
          </div>
          <div className="flex flex-col items-center justify-center rounded-md border border-white/[0.08] bg-black/60 p-10 text-center">
            <div className="flex h-36 items-center justify-center">
              <div className="h-32 w-32 rounded-full bg-black ring-2 ring-solar-amber/80 shadow-[0_0_48px_rgba(255,180,84,0.4)]" />
            </div>
            <p className="mt-4 font-display text-lg text-ink-primary">Sagittarius A* (~4.3M M☉)</p>
            <p className="mt-1 font-mono text-xs text-solar-amber">~24 million km horizon diameter</p>
            <p className="mt-2 max-w-xs text-xs text-ink-secondary">
              Not drawn to true linear scale — in reality Sgr A* is roughly 194,000 × wider than Cygnus X-1!
            </p>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {BLACK_HOLE_COMPARISONS.map((item) => (
            <div
              key={item.id}
              className="rounded-md border border-white/[0.08] bg-white/[0.02] p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-solar-amber">
                  {item.category}
                </span>
                <span className="font-mono text-[10px] text-ink-muted">
                  e.g. {item.exampleName}
                </span>
              </div>
              <h4 className="mt-2 font-display text-xl font-medium text-ink-primary">
                {item.name}
              </h4>
              <dl className="mt-5 space-y-3 text-xs">
                {[
                  { label: "Mass Range", val: item.massSolar },
                  { label: "Event Horizon", val: item.eventHorizonDiameter },
                  { label: "Formation", val: item.formation },
                  { label: "Location", val: item.location },
                  { label: "Tidal Effect", val: item.tidalEffectAtHorizon },
                  { label: "Hawking Lifespan", val: item.lifespanNote },
                ].map((row) => (
                  <div key={row.label} className="border-t border-white/[0.06] pt-2.5">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                      {row.label}
                    </dt>
                    <dd className="mt-0.5 leading-relaxed text-ink-primary">{row.val}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
