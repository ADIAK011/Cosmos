import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SPACE_MISSIONS } from "@/data/missions";
import { DEEP_SPACE_OBJECTS } from "@/data/deep-space";

const OBSERVATORY_CHAPTERS = [
  {
    index: "01",
    title: "Interactive Solar System",
    href: "/solar-system",
    subtitle: "Sun, 8 planets & Pluto in real-time 3D",
    detail:
      "Orbit freely, focus on any world, toggle orbital tracks, pause motion, and read clear comparisons of planetary gravity, days, years, and atmospheres.",
    meta: "3D WebGL · 10 Bodies",
    accent: "text-solar-amber",
  },
  {
    index: "02",
    title: "Deep Space Explorer",
    href: "/deep-space",
    subtitle: "Galaxies, stellar nurseries & supernova remnants",
    detail:
      "Authentic Hubble, James Webb, Chandra, and Event Horizon Telescope imagery presented as an editorial observatory monograph with full credits.",
    meta: "NASA / ESA / EHT Imagery",
    accent: "text-stellar-cyan",
  },
  {
    index: "03",
    title: "Black Hole Explorer",
    href: "/black-holes",
    subtitle: "Gravitational lensing & spacetime extremes",
    detail:
      "Inspect a real-time relativistic accretion disk shader, explore labeled physical regions, and compare stellar-mass vs. supermassive titans.",
    meta: "Custom GLSL Visualization",
    accent: "text-cosmic-blue",
  },
  {
    index: "04",
    title: "Scale of the Universe",
    href: "/scale",
    subtitle: "From 1.7 meters to 93 billion light-years",
    detail:
      "Drag a logarithmic scale slider from a human observer across planets, stars, galaxies, and the cosmic horizon with intuitive unit conversions.",
    meta: "27 Orders of Magnitude",
    accent: "text-stellar-cyan",
  },
];

export function EditorialShowcase() {
  const pillars = DEEP_SPACE_OBJECTS.find((o) => o.id === "pillars-of-creation");
  const sgrA = DEEP_SPACE_OBJECTS.find((o) => o.id === "sagittarius-a");
  const featuredMissions = SPACE_MISSIONS.filter((m) =>
    ["jwst", "chandrayaan-3", "voyager-1", "aditya-l1"].includes(m.id)
  );

  return (
    <div id="chapters" className="bg-space-black">
      {/* Observatory Chapter Directory — Clean Editorial Hairline Grid */}
      <section className="border-t border-white/10">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionEyebrow>Observatory Modules</SectionEyebrow>
              <h2 className="mt-4 max-w-2xl font-display text-3xl font-medium tracking-tight text-ink-primary sm:text-5xl">
                Four flagship ways to explore our cosmos.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink-secondary">
              Every module separates real astronomical observations from clearly labeled
              visualizations — built for curiosity without sacrificing scientific accuracy.
            </p>
          </Reveal>

          <div className="mt-14 divide-y divide-white/10 border-y border-white/10">
            {OBSERVATORY_CHAPTERS.map((chapter, idx) => (
              <Reveal key={chapter.href} delay={idx * 0.05}>
                <Link
                  href={chapter.href}
                  className="group grid gap-5 py-8 transition-colors hover:bg-white/[0.015] md:grid-cols-[90px_1.2fr_1.4fr_auto] md:items-center md:px-3"
                >
                  <span className={`font-mono text-xs tracking-[0.2em] ${chapter.accent}`}>
                    FIG. {chapter.index}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-medium text-ink-primary transition-colors group-hover:text-stellar-cyan">
                      {chapter.title}
                    </h3>
                    <p className="mt-1 text-sm text-ink-secondary">{chapter.subtitle}</p>
                  </div>
                  <p className="text-sm leading-relaxed text-ink-secondary">{chapter.detail}</p>
                  <div className="flex items-center justify-between gap-4 md:flex-col md:items-end">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      {chapter.meta}
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-ink-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-stellar-cyan" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Full-bleed JWST Feature: Pillars of Creation */}
      {pillars && (
        <section className="relative overflow-hidden border-t border-white/10 bg-space-navy">
          <div className="relative min-h-[72vh] w-full">
            <img
              src={pillars.image}
              alt={pillars.imageAlt}
              className="absolute inset-0 h-full w-full object-cover object-center opacity-70"
            />
            <div className="vignette-bottom absolute inset-0" />
            <div className="relative z-10 mx-auto flex min-h-[72vh] max-w-[1440px] flex-col justify-end px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
              <Reveal className="max-w-2xl">
                <SectionEyebrow accent="amber">Deep Space Observation // JWST NIRCam</SectionEyebrow>
                <h2 className="mt-4 font-display text-4xl font-medium tracking-tight text-ink-primary sm:text-6xl">
                  {pillars.name}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
                  {pillars.summary}
                </p>
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-secondary">
                  <span>{pillars.distance}</span>
                  <span>{pillars.physicalSize}</span>
                  <span>Credit: {pillars.credit}</span>
                </div>
                <Link
                  href="/deep-space#pillars-of-creation"
                  className="mt-8 inline-flex items-center gap-2 border-b border-solar-amber pb-1 text-sm font-medium text-solar-amber transition-opacity hover:opacity-80"
                >
                  Open Deep Space Explorer
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* Split Editorial: Black Holes & Sagittarius A* */}
      {sgrA && (
        <section className="border-t border-white/10 bg-space-black">
          <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12 lg:py-28">
            <Reveal>
              <div className="relative overflow-hidden rounded-sm border border-white/10 bg-black">
                <img
                  src={sgrA.image}
                  alt={sgrA.imageAlt}
                  className="aspect-square w-full object-cover"
                />
                <div className="flex items-center justify-between border-t border-white/10 bg-[#080D1A] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                  <span>Real Radio Observation · EHT 2022</span>
                  <span>{sgrA.coordinates}</span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <SectionEyebrow accent="blue">Relativity & Horizons</SectionEyebrow>
              <h2 className="mt-4 font-display text-3xl font-medium tracking-tight text-ink-primary sm:text-5xl">
                Where gravity bends light into a ring.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink-secondary">
                At the center of our Milky Way sits Sagittarius A* — 4.3 million solar masses
                compressed inside a shadow smaller than Mercury&apos;s orbit. Explore our real-time
                relativistic black hole simulation, inspect labeled physical regions, and compare
                stellar-mass remnants against supermassive titans.
              </p>
              <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-white/10 pt-6">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    Mass
                  </dt>
                  <dd className="mt-1 font-display text-xl text-ink-primary">~4.3 Million M☉</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    Distance
                  </dt>
                  <dd className="mt-1 font-display text-xl text-ink-primary">26,670 Light-Years</dd>
                </div>
              </dl>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/black-holes"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-ink-primary px-6 text-sm font-medium text-space-black transition-colors hover:bg-stellar-cyan"
                >
                  Enter Black Hole Explorer
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/timeline"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-6 text-sm text-ink-primary transition-colors hover:border-white/40"
                >
                  13.8B-Year Timeline
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Space Missions Highlight — Global & Indian Exploration */}
      <section className="border-t border-white/10 bg-[#050812]">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionEyebrow>Human & Robotic Reach</SectionEyebrow>
              <h2 className="mt-4 font-display text-3xl font-medium tracking-tight text-ink-primary sm:text-5xl">
                Space missions reshaping our map of the universe.
              </h2>
            </div>
            <Link
              href="/missions"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-stellar-cyan hover:underline"
            >
              View All 12 Missions
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {featuredMissions.map((mission, idx) => (
              <Reveal key={mission.id} delay={idx * 0.06}>
                <Link href={`/missions#${mission.id}`} className="group block">
                  <div className="aspect-[4/3] overflow-hidden rounded-sm border border-white/10 bg-space-surface">
                    <img
                      src={mission.image}
                      alt={mission.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className={`h-full w-full transition-transform duration-700 group-hover:scale-105 ${
                        mission.id === "aditya-l1" ? "bg-black object-contain p-2" : "object-cover"
                      }`}
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                    <span>{mission.agency}</span>
                    <span>{mission.status}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-medium text-ink-primary transition-colors group-hover:text-stellar-cyan">
                    {mission.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    {mission.highlightMetric}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final Knowledge Library CTA Band */}
      <section className="border-t border-white/10 bg-space-black">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-10 px-5 py-20 sm:px-8 lg:flex-row lg:items-center lg:px-12 lg:py-24">
          <div className="max-w-2xl">
            <SectionEyebrow>Open Knowledge Base</SectionEyebrow>
            <h2 className="mt-4 font-display text-3xl font-medium tracking-tight text-ink-primary sm:text-5xl">
              Curious about a planet, nebula, or cosmic law?
            </h2>
            <p className="mt-4 text-base text-ink-secondary">
              Search 11 categories across the Space Encyclopedia — written clearly for beginners
              and backed by NASA, ESA, IAU, and ISRO references.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/encyclopedia"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-ink-primary px-7 text-sm font-medium text-space-black transition-colors hover:bg-stellar-cyan"
            >
              Browse Encyclopedia
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/sources"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 px-7 text-sm text-ink-primary transition-colors hover:border-white/40"
            >
              Sources & Credits
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
