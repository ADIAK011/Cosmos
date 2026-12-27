"use client";

import { useState } from "react";
import { Calendar, MapPin, Rocket } from "lucide-react";
import { SPACE_MISSIONS } from "@/data/missions";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

const AGENCY_FILTERS = ["All", "NASA", "ISRO", "ESA", "International"] as const;

export function MissionsExplorer() {
  const [agencyFilter, setAgencyFilter] = useState<(typeof AGENCY_FILTERS)[number]>("All");

  const filtered =
    agencyFilter === "All"
      ? SPACE_MISSIONS
      : SPACE_MISSIONS.filter((m) => m.agencyGroup === agencyFilter);

  return (
    <div className="min-h-screen bg-space-black pt-16">
      <section className="border-b border-white/10 bg-[#050812]">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <SectionEyebrow accent="amber">Space Exploration History</SectionEyebrow>
          <h1 className="mt-4 font-display text-4xl font-medium tracking-tight text-ink-primary sm:text-6xl">
            Space Missions
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary">
            From humanity&apos;s first footsteps on the Moon and Voyager&apos;s interstellar passage
            to ISRO&apos;s historic lunar south-pole landing with Chandrayaan-3, Mangalyaan, and
            Aditya-L1.
          </p>

          <div className="mt-9 flex flex-wrap gap-2">
            {AGENCY_FILTERS.map((ag) => (
              <button
                key={ag}
                type="button"
                onClick={() => setAgencyFilter(ag)}
                className={cn(
                  "rounded-full border px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors",
                  agencyFilter === ag
                    ? "border-solar-amber bg-solar-amber/15 text-solar-amber"
                    : "border-white/12 bg-white/[0.02] text-ink-secondary hover:border-white/30 hover:text-ink-primary"
                )}
              >
                {ag === "All" ? `All Agencies (${SPACE_MISSIONS.length})` : ag}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="divide-y divide-white/10 border-t border-white/10">
          {filtered.map((mission, idx) => (
            <Reveal key={mission.id} delay={idx * 0.04}>
              <article
                id={mission.id}
                className="grid gap-10 py-14 lg:grid-cols-[440px_1fr] lg:items-start lg:gap-14"
              >
                <figure className="overflow-hidden rounded-sm border border-white/10 bg-black">
                  <img
                    src={mission.image}
                    alt={mission.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      "aspect-[4/3] w-full",
                      mission.id === "aditya-l1" ? "bg-black object-contain p-2" : "object-cover"
                    )}
                  />
                  <figcaption className="flex flex-wrap justify-between gap-2 border-t border-white/10 bg-[#080D1A] px-4 py-2 font-mono text-[10px] text-ink-muted">
                    <span>{mission.credit}</span>
                    <span>{mission.license}</span>
                  </figcaption>
                </figure>

                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full border border-solar-amber/35 bg-solar-amber/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-solar-amber">
                      {mission.agency}
                    </span>
                    <span className="rounded-full border border-white/12 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-stellar-cyan">
                      {mission.status}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-3xl font-medium text-ink-primary sm:text-4xl">
                    {mission.name}
                  </h2>

                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-ink-secondary">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-ink-muted" />
                      Launched {mission.launchDate}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-ink-muted" />
                      {mission.destination}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-ink-primary">
                      <Rocket className="h-3.5 w-3.5 text-stellar-cyan" />
                      {mission.highlightMetric}
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-ink-primary/90">
                    {mission.objective}
                  </p>

                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    <div>
                      <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                        Major Achievements
                      </h3>
                      <ul className="mt-2.5 space-y-2">
                        {mission.achievements.map((a) => (
                          <li key={a} className="flex gap-2 text-xs leading-relaxed text-ink-secondary">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-solar-amber" />
                            <span>{a}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                        Scientific Discoveries
                      </h3>
                      <ul className="mt-2.5 space-y-2">
                        {mission.discoveries.map((d) => (
                          <li key={d} className="flex gap-2 text-xs leading-relaxed text-ink-secondary">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-stellar-cyan" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
