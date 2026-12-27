"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DISTANCE_UNITS_EXPLAINED, SCALE_STEPS } from "@/data/scale";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { cn } from "@/lib/cn";

function ScaleVisual({ mode, color }: { mode: string; color: string }) {
  return (
    <div className="relative flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80">
      {/* Precision radial reticle */}
      <div className="absolute inset-0 rounded-full border border-white/10" />
      <div className="absolute inset-8 rounded-full border border-dashed border-white/[0.08]" />
      <div className="absolute inset-x-0 top-1/2 h-px bg-white/[0.07]" />
      <div className="absolute inset-y-0 left-1/2 w-px bg-white/[0.07]" />

      {/* Object representation */}
      {mode === "human" && (
        <svg viewBox="0 0 100 100" className="h-36 w-36 text-stellar-cyan" aria-hidden="true">
          <circle cx="50" cy="22" r="9" fill="currentColor" opacity="0.9" />
          <path
            d="M36 36 C36 33 64 33 64 36 L67 60 L60 61 L58 46 L56 90 L49 90 L49 62 L47 62 L47 90 L40 90 L38 46 L36 61 L29 60 Z"
            fill="currentColor"
            opacity="0.85"
          />
        </svg>
      )}
      {mode === "mountain" && (
        <svg viewBox="0 0 140 100" className="h-44 w-56" aria-hidden="true">
          <polygon points="10,88 68,14 130,88" fill="#1E293B" stroke="#A4B0C3" strokeWidth="1.2" />
          <polygon points="68,14 52,38 64,34 73,41 85,36" fill="#F5F7FA" opacity="0.85" />
          <line x1="68" y1="8" x2="68" y2="14" stroke="#65D9FF" strokeWidth="1.5" />
        </svg>
      )}
      {["moon", "earth", "jupiter", "sun", "supergiant"].includes(mode) && (
        <div
          className="rounded-full transition-all duration-500"
          style={{
            width: mode === "supergiant" ? "215px" : mode === "sun" ? "185px" : mode === "jupiter" ? "160px" : mode === "earth" ? "136px" : "96px",
            height: mode === "supergiant" ? "215px" : mode === "sun" ? "185px" : mode === "jupiter" ? "160px" : mode === "earth" ? "136px" : "96px",
            background:
              mode === "earth"
                ? "radial-gradient(circle at 35% 35%, #65D9FF, #2956C2 55%, #07122B 90%)"
                : mode === "jupiter"
                  ? "repeating-linear-gradient(12deg, #D9B89A 0 14px, #A97C59 14px 26px, #E8D2BD 26px 38px)"
                  : mode === "sun"
                    ? "radial-gradient(circle at 40% 40%, #FFF2CC, #FFB454 55%, #C95B14 95%)"
                    : mode === "supergiant"
                      ? "radial-gradient(circle at 40% 40%, #FFD4A3, #FF6D36 52%, #7D1B09 94%)"
                      : "radial-gradient(circle at 35% 35%, #E2E8F0, #94A3B8 60%, #334155 95%)",
            boxShadow: `0 0 70px ${color}45`,
          }}
        />
      )}
      {mode === "solar-system" && (
        <svg viewBox="0 0 200 200" className="h-60 w-60" aria-hidden="true">
          {[22, 34, 48, 64, 82].map((r, i) => (
            <circle
              key={r}
              cx="100"
              cy="100"
              r={r}
              fill="none"
              stroke={i === 4 ? "#65D9FF" : "#A4B0C3"}
              strokeOpacity={i === 4 ? 0.65 : 0.28}
              strokeWidth={i === 4 ? 1.2 : 0.8}
            />
          ))}
          <circle cx="100" cy="100" r="8" fill="#FFB454" />
          <circle cx="122" cy="100" r="2.2" fill="#E0B97A" />
          <circle cx="100" cy="66" r="2.6" fill="#65D9FF" />
          <circle cx="62" cy="128" r="4.5" fill="#D9B89A" />
          <circle cx="182" cy="100" r="3" fill="#5B8CFF" />
        </svg>
      )}
      {mode === "milky-way" && (
        <div
          className="h-44 w-44 rounded-full"
          style={{
            background:
              "radial-gradient(circle, #FFF3D1 0%, rgba(101,217,255,0.6) 24%, rgba(91,140,255,0.35) 52%, transparent 74%)",
            transform: "rotate(-22deg) scaleY(0.55)",
            boxShadow: "0 0 80px rgba(91,140,255,0.35)",
          }}
        />
      )}
      {mode === "local-group" && (
        <svg viewBox="0 0 200 200" className="h-60 w-60" aria-hidden="true">
          <ellipse cx="70" cy="118" rx="34" ry="12" transform="rotate(-18 70 118)" fill="#5B8CFF" opacity="0.7" />
          <ellipse cx="132" cy="82" rx="42" ry="14" transform="rotate(24 132 82)" fill="#9BB5FF" opacity="0.75" />
          <circle cx="102" cy="148" r="6" fill="#65D9FF" opacity="0.7" />
          <circle cx="52" cy="62" r="4" fill="#F5F7FA" opacity="0.55" />
          <circle cx="152" cy="138" r="5" fill="#FFB454" opacity="0.5" />
          <line x1="70" y1="118" x2="132" y2="82" stroke="#F5F7FA" strokeOpacity="0.3" strokeDasharray="3 3" />
        </svg>
      )}
      {mode === "observable-universe" && (
        <div
          className="h-56 w-56 rounded-full border border-solar-amber/50"
          style={{
            background:
              "radial-gradient(circle, rgba(255,180,84,0.22) 0%, rgba(91,140,255,0.2) 38%, rgba(101,217,255,0.08) 65%, rgba(3,5,11,0.95) 95%)",
            boxShadow: "0 0 80px rgba(255,180,84,0.22)",
          }}
        />
      )}
    </div>
  );
}

export function ScaleExplorer() {
  const searchParams = useSearchParams();
  const [index, setIndex] = useState(() => {
    const param = searchParams.get("step");
    if (!param) return 3;
    const idx = SCALE_STEPS.findIndex((s) => s.id === param);
    return idx >= 0 ? idx : 3;
  });

  const step = SCALE_STEPS[index];

  return (
    <div className="min-h-screen bg-space-black pt-16">
      {/* Header */}
      <section className="border-b border-white/10 bg-[#050812]">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
          <SectionEyebrow>Logarithmic Perspective</SectionEyebrow>
          <h1 className="mt-4 font-display text-4xl font-medium tracking-tight text-ink-primary sm:text-6xl">
            Scale of the Universe
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Step across 27 orders of magnitude — from a single human standing 1.7 meters tall to
            the 93-billion-light-year observable cosmos. Measurements labeled with ~ are rounded
            scientific approximations; visual icons are illustrative, not linearly proportional.
          </p>
        </div>
      </section>

      {/* Main Interactive Stage */}
      <section className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid items-center gap-12 rounded-xl border border-white/10 bg-[#080D1A]/75 p-6 sm:p-10 lg:grid-cols-[1fr_1.15fr] lg:p-12">
          {/* Visual Frame */}
          <div className="flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={step.id}
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <ScaleVisual mode={step.visualMode} color={step.color} />
              </motion.div>
            </AnimatePresence>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              10^{step.log10Meters.toFixed(2)} meters · Step {index + 1} of {SCALE_STEPS.length}
            </p>
          </div>

          {/* Readout */}
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-stellar-cyan">
                {step.category}
              </span>
              {step.approximate && (
                <span className="rounded-full border border-solar-amber/30 bg-solar-amber/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-solar-amber">
                  Approx. Value
                </span>
              )}
            </div>

            <h2 className="mt-3 font-display text-3xl font-medium text-ink-primary sm:text-5xl">
              {step.name}
            </h2>
            <p className="mt-2 font-display text-2xl font-normal text-stellar-cyan">
              {step.displaySize}
            </p>
            <p className="mt-5 text-sm leading-relaxed text-ink-primary/90">{step.comparison}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{step.description}</p>

            {/* Unit conversion matrix */}
            <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: "Kilometers", value: step.unitBreakdown.km },
                { label: "Astro. Units", value: step.unitBreakdown.au },
                { label: "Light-Years", value: step.unitBreakdown.ly },
                { label: "Parsecs", value: step.unitBreakdown.pc },
              ].map((u) => (
                <div
                  key={u.label}
                  className="rounded-md border border-white/[0.08] bg-black/35 p-3"
                >
                  <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-muted">
                    {u.label}
                  </dt>
                  <dd className="mt-1 font-mono text-[11px] text-ink-primary">{u.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Logarithmic Slider & Step Navigation */}
        <div className="mt-10 select-none rounded-lg border border-white/10 bg-[#050812] p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              disabled={index === 0}
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/15 px-4 text-xs text-ink-primary transition-colors hover:border-stellar-cyan/50 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" />
              Smaller
            </button>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted sm:inline">
              Logarithmic Scale Slider
            </span>
            <button
              type="button"
              disabled={index === SCALE_STEPS.length - 1}
              onClick={() => setIndex((i) => Math.min(SCALE_STEPS.length - 1, i + 1))}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/15 px-4 text-xs text-ink-primary transition-colors hover:border-stellar-cyan/50 disabled:cursor-not-allowed disabled:opacity-35"
            >
              Larger
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-6">
            <input
              type="range"
              min={0}
              max={SCALE_STEPS.length - 1}
              step={1}
              value={index}
              onChange={(e) => setIndex(Number(e.target.value))}
              aria-label="Select cosmic scale step"
              className="cosmos-slider"
            />
          </div>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {SCALE_STEPS.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setIndex(idx)}
                className={cn(
                  "rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.08em] transition-colors",
                  idx === index
                    ? "border-stellar-cyan bg-stellar-cyan/15 text-stellar-cyan"
                    : "border-white/10 text-ink-muted hover:border-white/30 hover:text-ink-primary"
                )}
              >
                {s.name.split(" (")[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Astronomical Distance Units Reference */}
        <div id="units" className="mt-20">
          <SectionEyebrow accent="amber">Reference Guide</SectionEyebrow>
          <h2 className="mt-3 font-display text-3xl font-medium text-ink-primary sm:text-4xl">
            Units astronomers use to measure space.
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DISTANCE_UNITS_EXPLAINED.map((item) => (
              <div
                key={item.unit}
                className="rounded-md border border-white/10 bg-[#080D1A]/75 p-5"
              >
                <h3 className="font-display text-lg font-medium text-ink-primary">{item.unit}</h3>
                <p className="mt-1 font-mono text-[11px] text-stellar-cyan">{item.value}</p>
                <p className="mt-3 text-xs leading-relaxed text-ink-secondary">{item.bestFor}</p>
                <p className="mt-2.5 border-t border-white/[0.08] pt-2.5 text-[11px] leading-relaxed text-ink-muted">
                  {item.example}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
