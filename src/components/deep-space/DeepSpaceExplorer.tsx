"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ExternalLink, Info, X } from "lucide-react";
import { DEEP_SPACE_OBJECTS } from "@/data/deep-space";
import type { DeepSpaceObject } from "@/types/cosmos";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { TagPill } from "@/components/ui/Badge";

export function DeepSpaceExplorer() {
  const [selected, setSelected] = useState<DeepSpaceObject | null>(null);
  const modalBodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    if (selected) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
      modalBodyRef.current?.scrollTo({ top: 0 });
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <div className="min-h-screen bg-space-black pt-16">
      {/* Page Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#050812]">
        <div className="bg-star-grid pointer-events-none absolute inset-0 opacity-35" />
        <div className="relative mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <SectionEyebrow>Beyond the Solar System</SectionEyebrow>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-medium tracking-tight text-ink-primary sm:text-6xl">
            Deep Space Explorer
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            An image-led monograph spanning spiral galaxies, star-forming nurseries, collapsed
            neutron stars, supernova wreckage, exoplanet systems, and gravitational lenses — built
            from authentic NASA, ESA, JWST, Chandra, and EHT observations.
          </p>

          {/* Jump links */}
          <div className="mt-10 flex flex-wrap gap-2">
            {DEEP_SPACE_OBJECTS.map((obj) => (
              <a
                key={obj.id}
                href={`#${obj.id}`}
                className="rounded-full border border-white/12 bg-white/[0.025] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-secondary transition-colors hover:border-stellar-cyan/50 hover:text-ink-primary"
              >
                {obj.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Alternating Sections */}
      <div className="divide-y divide-white/10">
        {DEEP_SPACE_OBJECTS.map((obj, idx) => {
          if (obj.layout === "wide") {
            return (
              <section key={obj.id} id={obj.id} className="relative overflow-hidden bg-space-black">
                <div className="relative min-h-[72vh] w-full">
                  <img
                    src={obj.image}
                    alt={obj.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-center opacity-72"
                  />
                  <div className="vignette-bottom absolute inset-0" />
                  <div className="relative z-10 mx-auto flex min-h-[72vh] max-w-[1440px] flex-col justify-end px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
                    <Reveal className="max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-stellar-cyan">
                          {obj.catalogId}
                        </span>
                        <TagPill>{obj.classification}</TagPill>
                        {obj.isArtistConcept && (
                          <TagPill className="border-solar-amber/40 text-solar-amber">
                            Artist Concept
                          </TagPill>
                        )}
                      </div>
                      <h2 className="mt-4 font-display text-4xl font-medium tracking-tight text-ink-primary sm:text-6xl">
                        {obj.name}
                      </h2>
                      <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
                        {obj.summary}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/15 pt-4 font-mono text-[11px] text-ink-secondary">
                        <span>Distance: {obj.distance}</span>
                        <span>Size: {obj.physicalSize}</span>
                        <span>Constellation: {obj.constellation}</span>
                      </div>
                      <div className="mt-7 flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={() => setSelected(obj)}
                          className="inline-flex h-10 items-center gap-2 rounded-full bg-ink-primary px-5 text-xs font-medium text-space-black transition-colors hover:bg-stellar-cyan"
                        >
                          Inspect Scientific Dossier
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                          Credit: {obj.credit}
                        </span>
                      </div>
                    </Reveal>
                  </div>
                </div>
              </section>
            );
          }

          const imageFirst = obj.layout === "hero-left";
          return (
            <section
              key={obj.id}
              id={obj.id}
              className={idx % 2 === 0 ? "bg-space-black" : "bg-[#050812]"}
            >
              <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12 lg:py-28">
                <Reveal className={imageFirst ? "lg:order-1" : "lg:order-2"}>
                  <figure className="group overflow-hidden rounded-sm border border-white/10 bg-black">
                    <img
                      src={obj.image}
                      alt={obj.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#080D1A] px-4 py-2.5 font-mono text-[10px] text-ink-muted">
                      <span>{obj.coordinates}</span>
                      <span>{obj.credit}</span>
                    </figcaption>
                  </figure>
                </Reveal>

                <Reveal delay={0.08} className={imageFirst ? "lg:order-2" : "lg:order-1"}>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-solar-amber">
                      {obj.catalogId}
                    </span>
                    <TagPill>{obj.classification}</TagPill>
                    {obj.isArtistConcept && (
                      <TagPill className="border-solar-amber/40 text-solar-amber">
                        Artist Concept
                      </TagPill>
                    )}
                  </div>

                  <h2 className="mt-4 font-display text-3xl font-medium tracking-tight text-ink-primary sm:text-5xl">
                    {obj.name}
                  </h2>

                  <p className="mt-4 text-base leading-relaxed text-ink-secondary">{obj.summary}</p>
                  <p className="mt-4 text-sm leading-relaxed text-ink-secondary/90">
                    {obj.science}
                  </p>

                  <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/10 pt-5 text-xs">
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                        Distance
                      </dt>
                      <dd className="mt-1 text-ink-primary">{obj.distance}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                        Physical Size
                      </dt>
                      <dd className="mt-1 text-ink-primary">{obj.physicalSize}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                        Discovery
                      </dt>
                      <dd className="mt-1 text-ink-primary">{obj.discoveryYear}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                        Constellation
                      </dt>
                      <dd className="mt-1 text-ink-primary">{obj.constellation}</dd>
                    </div>
                  </dl>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setSelected(obj)}
                      className="inline-flex h-10 items-center gap-2 rounded-full border border-white/20 px-5 text-xs font-medium text-ink-primary transition-colors hover:border-stellar-cyan/60 hover:text-stellar-cyan"
                    >
                      <Info className="h-3.5 w-3.5" />
                      Facts & Attribution
                    </button>
                  </div>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      {/* Detailed Modal Drawer */}
      {selected && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#03050B]/84 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.name} scientific dossier`}
          onClick={() => setSelected(null)}
        >
          <div
            ref={modalBodyRef}
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-white/15 bg-[#080D1A] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={selected.image}
                alt={selected.imageAlt}
                className="aspect-[16/9] w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close dossier"
                className="absolute right-4 top-4 rounded-full border border-white/20 bg-[#03050B]/80 p-2 text-ink-primary hover:border-white/50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-6 p-6 sm:p-8">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-stellar-cyan">
                  {selected.catalogId} · {selected.classification}
                </p>
                <h3 className="mt-1.5 font-display text-3xl font-medium text-ink-primary">
                  {selected.name}
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-ink-secondary">{selected.science}</p>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                  Key Scientific Facts
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selected.facts.map((fact) => (
                    <li key={fact} className="flex gap-2.5 text-sm leading-relaxed text-ink-primary">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-stellar-cyan" />
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-5 text-xs">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                    Discovered By
                  </span>
                  <p className="mt-1 text-ink-primary">{selected.discoveredBy}</p>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                    License & Credit
                  </span>
                  <p className="mt-1 text-ink-primary">
                    {selected.credit} ({selected.license})
                  </p>
                </div>
              </div>

              {selected.relatedIds.length > 0 && (
                <div className="border-t border-white/10 pt-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                    Related Cosmic Objects
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {selected.relatedIds.map((rid) => {
                      const rel = DEEP_SPACE_OBJECTS.find((o) => o.id === rid);
                      if (!rel) return null;
                      return (
                        <button
                          key={rid}
                          type="button"
                          onClick={() => setSelected(rel)}
                          className="rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 text-xs text-ink-primary hover:border-stellar-cyan/50"
                        >
                          {rel.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-end border-t border-white/10 pt-4">
                <a
                  href={selected.creditUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-stellar-cyan hover:underline"
                >
                  Source Archive
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
