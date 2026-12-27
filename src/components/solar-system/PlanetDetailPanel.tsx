"use client";

import { X, Compass, Orbit, Thermometer, Gauge, Clock, Calendar } from "lucide-react";
import type { CelestialBody } from "@/types/cosmos";

export function PlanetDetailPanel({
  body,
  onClose,
}: {
  body: CelestialBody;
  onClose: () => void;
}) {
  return (
    <aside
      aria-label={`${body.name} scientific details`}
      className="flex h-full w-full flex-col overflow-y-auto border-l border-white/12 bg-[#080D1A]/94 backdrop-blur-md"
    >
      <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/10 bg-[#080D1A]/95 px-6 py-5 backdrop-blur-md">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-stellar-cyan">
            {body.designation} · {body.classification}
          </p>
          <h2 className="mt-1 font-display text-3xl font-medium text-ink-primary">{body.name}</h2>
          <p className="mt-1 text-xs text-ink-secondary">{body.tagline}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close planet detail panel"
          className="rounded-full border border-white/15 p-2 text-ink-secondary transition-colors hover:border-white/35 hover:text-ink-primary"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-7 px-6 py-6">
        <p className="text-sm leading-relaxed text-ink-secondary">{body.summary}</p>

        {/* Core metrics grid */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: Compass, label: "Diameter", value: body.diameterLabel },
            { icon: Gauge, label: "Surface Gravity", value: body.gravityLabel },
            { icon: Thermometer, label: "Avg Temperature", value: body.avgTempC },
            { icon: Orbit, label: "Distance from Sun", value: body.distanceFromSunKmLabel },
            { icon: Clock, label: "Length of Day", value: body.dayLength },
            { icon: Calendar, label: "Length of Year", value: body.yearLength },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-md border border-white/[0.08] bg-white/[0.025] p-3"
              >
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                  <Icon className="h-3 w-3 text-stellar-cyan" />
                  <span>{stat.label}</span>
                </div>
                <p className="mt-1.5 text-xs font-medium leading-snug text-ink-primary">
                  {stat.value}
                </p>
              </div>
            );
          })}
        </div>

        {/* Plain-language comparisons */}
        <div className="space-y-2.5 rounded-md border border-stellar-cyan/20 bg-stellar-cyan/[0.04] p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-stellar-cyan">
            In Everyday Terms
          </p>
          <p className="text-xs leading-relaxed text-ink-primary">
            <span className="text-ink-secondary">Mass:</span> {body.massKg} ({body.massEarthComparison})
          </p>
          <p className="text-xs leading-relaxed text-ink-primary">
            <span className="text-ink-secondary">Day:</span> {body.dayComparison}
          </p>
          <p className="text-xs leading-relaxed text-ink-primary">
            <span className="text-ink-secondary">Year:</span> {body.yearComparison}
          </p>
        </div>

        {/* Atmospheric composition */}
        <div>
          <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
            Atmospheric Composition
          </h3>
          <p className="mt-1.5 text-xs text-ink-secondary">{body.atmosphereSummary}</p>
          <div className="mt-3 space-y-2.5">
            {body.atmosphere.map((comp) => (
              <div key={comp.gas}>
                <div className="flex justify-between text-xs">
                  <span className="text-ink-primary">
                    {comp.gas} <span className="font-mono text-ink-muted">({comp.formula})</span>
                  </span>
                  <span className="font-mono text-ink-secondary">{comp.percentage}%</span>
                </div>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.max(comp.percentage, 1.5)}%`,
                      backgroundColor: body.accentColor,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Moons */}
        <div>
          <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
            Known Moons ({body.moonsCount})
          </h3>
          {body.notableMoons.length > 0 ? (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {body.notableMoons.map((m) => (
                <span
                  key={m}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-ink-primary"
                >
                  {m}
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-1.5 text-xs text-ink-secondary">No natural moons orbit {body.name}.</p>
          )}
        </div>

        {/* Interesting scientific facts */}
        <div>
          <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
            Scientific Highlights
          </h3>
          <ul className="mt-2.5 space-y-2">
            {body.facts.map((fact) => (
              <li
                key={fact}
                className="flex gap-2.5 text-xs leading-relaxed text-ink-secondary"
              >
                <span
                  className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-solar-amber"
                  aria-hidden="true"
                />
                <span>{fact}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Exploration missions */}
        <div>
          <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
            Exploration Missions
          </h3>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {body.missions.map((mission) => (
              <span
                key={mission}
                className="rounded border border-white/12 bg-white/[0.03] px-2 py-1 font-mono text-[10px] tracking-[0.06em] text-ink-primary"
              >
                {mission}
              </span>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
