"use client";

import { useState } from "react";
import { TIMELINE_EVENTS } from "@/data/timeline";
import type { CertaintyLevel } from "@/types/cosmos";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { CertaintyBadge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

const FILTERS: { label: string; value: "all" | CertaintyLevel }[] = [
  { label: "All Milestones", value: "all" },
  { label: "Established Science", value: "established" },
  { label: "Supported Theory", value: "supported-theory" },
  { label: "Hypothesis", value: "hypothesis" },
  { label: "Speculative Future", value: "speculative" },
];

export function TimelineExplorer() {
  const [filter, setFilter] = useState<"all" | CertaintyLevel>("all");

  const visible =
    filter === "all" ? TIMELINE_EVENTS : TIMELINE_EVENTS.filter((e) => e.certainty === filter);

  return (
    <div className="min-h-screen bg-space-black pt-16">
      <section className="border-b border-white/10 bg-[#050812]">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <SectionEyebrow>13.8 Billion Years</SectionEyebrow>
          <h1 className="mt-4 font-display text-4xl font-medium tracking-tight text-ink-primary sm:text-6xl">
            Cosmic Timeline
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Trace the evolution of the universe from the earliest measurable fractions of a second
            after the Big Bang to modern observatories and uncertain deep-future hypotheses.
            Every milestone carries an explicit scientific confidence label.
          </p>

          <div className="mt-9 flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => setFilter(f.value)}
                className={cn(
                  "rounded-full border px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors",
                  filter === f.value
                    ? "border-stellar-cyan bg-stellar-cyan/15 text-stellar-cyan"
                    : "border-white/12 bg-white/[0.02] text-ink-secondary hover:border-white/30 hover:text-ink-primary"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1100px] px-5 py-16 sm:px-8 lg:py-24">
        <div className="relative">
          {/* Vertical cosmic spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[15px] top-0 w-px bg-gradient-to-b from-solar-amber via-stellar-cyan/60 to-white/15 md:left-1/2"
          />

          <div className="space-y-12 md:space-y-16">
            {visible.map((event, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <Reveal key={event.id} delay={0.04}>
                  <article
                    id={event.id}
                    className={cn(
                      "relative grid items-start gap-6 pl-11 md:grid-cols-2 md:gap-12 md:pl-0"
                    )}
                  >
                    {/* Spine Node */}
                    <span
                      aria-hidden="true"
                      className="absolute left-[10px] top-2 h-[11px] w-[11px] rounded-full border-2 border-space-black md:left-1/2 md:-translate-x-1/2"
                      style={{
                        backgroundColor: event.accent,
                        boxShadow: `0 0 18px ${event.accent}88`,
                      }}
                    />

                    {/* Timestamp / Epoch Column */}
                    <div
                      className={cn(
                        "md:pt-0.5",
                        isLeft ? "md:pr-8 md:text-right" : "md:order-2 md:pl-8 md:text-left"
                      )}
                    >
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                        {String(event.order).padStart(2, "0")} {" // "} {event.epoch}
                      </span>
                      <p className="mt-1.5 font-display text-lg font-medium text-stellar-cyan">
                        {event.timeLabel}
                      </p>
                      {event.temperature && (
                        <p className="mt-1 font-mono text-[11px] text-ink-secondary">
                          Temp: {event.temperature}
                        </p>
                      )}
                    </div>

                    {/* Event Body Card */}
                    <div
                      className={cn(
                        "rounded-md border border-white/10 bg-[#080D1A]/80 p-6",
                        isLeft ? "md:order-2" : "md:order-1"
                      )}
                    >
                      <div className="mb-3">
                        <CertaintyBadge level={event.certainty} />
                      </div>
                      <h2 className="font-display text-2xl font-medium text-ink-primary">
                        {event.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-ink-primary/90">
                        {event.summary}
                      </p>
                      <p className="mt-3 border-t border-white/[0.08] pt-3 text-xs leading-relaxed text-ink-secondary">
                        {event.scienceNote}
                      </p>

                      {event.image && (
                        <figure className="mt-5 overflow-hidden rounded-sm border border-white/10 bg-black">
                          <img
                            src={event.image}
                            alt={event.title}
                            className="aspect-[16/9] w-full object-cover"
                          />
                          {event.imageCredit && (
                            <figcaption className="px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-ink-muted">
                              {event.imageCredit}
                            </figcaption>
                          )}
                        </figure>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
