"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowDown, ArrowRight, Pause, Play } from "lucide-react";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { useInViewport } from "@/hooks/useInViewport";
import { HeroEarthFallback } from "./HeroEarthCanvas";

const DynamicHeroEarth = dynamic(() => import("./HeroEarthCanvas"), {
  ssr: false,
  loading: () => <HeroEarthFallback />,
});

export function HeroSection() {
  const [paused, setPaused] = useState(false);
  const webglSupported = useWebGLSupport();
  const { ref, inView } = useInViewport<HTMLElement>("200px");

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-space-black pt-16"
    >
      {/* Subtle radial atmospheric depth backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 72% 48%, rgba(56, 108, 224, 0.16) 0%, rgba(8, 13, 26, 0.08) 38%, rgba(3, 5, 11, 1) 72%)",
        }}
      />

      {/* Full-bleed 3D Earth canvas positioned cinematically */}
      <div className="pointer-events-none absolute inset-0 md:pointer-events-auto">
        {webglSupported === false ? (
          <div className="flex h-full w-full items-center justify-end pr-0 opacity-85 lg:pr-12">
            <HeroEarthFallback />
          </div>
        ) : (
          <DynamicHeroEarth paused={paused} active={inView} />
        )}
      </div>

      {/* Left-edge readability gradient so hero text always pops cleanly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#03050B] via-[#03050B]/72 to-transparent lg:via-[#03050B]/48"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#03050B] to-transparent"
      />

      {/* Editorial Foreground */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col justify-between px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-stellar-cyan">
            <span className="h-px w-8 bg-stellar-cyan/70" aria-hidden="true" />
            <span>An Interactive Universe</span>
          </div>

          <h1 className="mt-6 font-display text-[clamp(2.85rem,6.5vw,5.4rem)] font-medium leading-[1.03] tracking-[-0.03em] text-ink-primary">
            Explore the extraordinary universe.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            Journey beyond Earth, discover distant worlds, explore black holes, and understand
            the incredible science that shapes our universe.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/deep-space"
              className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-ink-primary px-7 text-sm font-medium text-space-black transition-all hover:bg-stellar-cyan"
            >
              Explore the Universe
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/solar-system"
              className="inline-flex h-12 items-center gap-2.5 rounded-full border border-white/20 bg-[#03050B]/55 px-7 text-sm font-medium text-ink-primary backdrop-blur-sm transition-colors hover:border-stellar-cyan/60 hover:text-stellar-cyan"
            >
              Explore the Solar System
            </Link>
          </div>

          {/* Subtle instrument telemetry */}
          <div className="mt-14 hidden flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-5 font-mono text-[11px] tracking-[0.12em] text-ink-muted sm:flex">
            <span>SOL III // EARTH</span>
            <span>1.00 AU · 149.6M KM</span>
            <span>OBLIQUITY 23.44°</span>
            <span>IMAGERY: NASA / TEXTURES: CC BY 4.0</span>
          </div>
        </div>
      </div>

      {/* Bottom controls bar: Pause Earth + Scroll indicator */}
      <div className="absolute inset-x-0 bottom-7 z-10 mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#chapters"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-secondary transition-colors hover:text-ink-primary"
        >
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-stellar-cyan" />
          Scroll to explore
        </a>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#03050B]/60 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-secondary backdrop-blur-sm transition-colors hover:border-stellar-cyan/50 hover:text-ink-primary"
        >
          {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
          {paused ? "Resume Rotation" : "Pause Motion"}
        </button>
      </div>
    </section>
  );
}
