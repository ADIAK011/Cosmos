import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { ASSET_CREDITS, SCIENTIFIC_SOURCES } from "@/data/credits";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

export const metadata: Metadata = {
  title: "Sources & Credits",
  description:
    "Scientific data sources, visualization methodology, and open-license astronomical image credits for COSMOS.",
};

export default function SourcesPage() {
  return (
    <div className="min-h-screen bg-space-black pt-16">
      <section className="border-b border-white/10 bg-[#050812]">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <SectionEyebrow>Transparency & Attribution</SectionEyebrow>
          <h1 className="mt-4 font-display text-4xl font-medium tracking-tight text-ink-primary sm:text-6xl">
            Sources &amp; Credits
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Every physical measurement, mission milestone, and photograph in COSMOS traces back to
            publicly verifiable scientific agencies, peer-reviewed consensus, and open licenses.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] space-y-20 px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        {/* Scientific References */}
        <section>
          <h2 className="font-display text-3xl font-medium text-ink-primary">
            Authoritative Scientific Sources
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SCIENTIFIC_SOURCES.map((src) => (
              <a
                key={src.name}
                href={src.url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col rounded-md border border-white/10 bg-[#080D1A]/75 p-5 transition-colors hover:border-stellar-cyan/45"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-medium text-ink-primary group-hover:text-stellar-cyan">
                    {src.name}
                  </h3>
                  <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-ink-muted group-hover:text-stellar-cyan" />
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-ink-secondary">
                  {src.description}
                </p>
              </a>
            ))}
          </div>
        </section>

        {/* Visualization Methodology */}
        <section id="methodology" className="rounded-lg border border-white/10 bg-[#080D1A] p-6 sm:p-10">
          <SectionEyebrow accent="amber">Visualization Policy</SectionEyebrow>
          <h2 className="mt-3 font-display text-2xl font-medium text-ink-primary sm:text-3xl">
            How we distinguish real data from artistic illustration.
          </h2>
          <ul className="mt-6 space-y-3 text-sm leading-relaxed text-ink-secondary">
            <li>
              <strong className="text-ink-primary">Solar System 3D Scaling:</strong> Planetary
              diameters, orbital radii, and orbital speeds are exaggerated so visitors can see and
              click every planet simultaneously. True scale ratios are documented in the Solar
              System disclosure panel.
            </li>
            <li>
              <strong className="text-ink-primary">Black Hole Simulation:</strong> The interactive
              3D black hole uses custom GLSL shaders inspired by general relativity (photon ring,
              Doppler beaming, warped rear halo). It is explicitly labeled as an artistic
              visualization alongside the real 2022 Event Horizon Telescope radio reconstruction of
              Sagittarius A*.
            </li>
            <li>
              <strong className="text-ink-primary">Exoplanets &amp; Deep-Future Events:</strong>{" "}
              Artist concepts (such as TRAPPIST-1) and speculative cosmological futures (Heat
              Death, Big Rip) carry clear badges separating them from established observational
              facts.
            </li>
            <li>
              <strong className="text-ink-primary">Units &amp; Approximations:</strong> Measurements
              prefixed with <code className="font-mono text-stellar-cyan">~</code> denote rounded
              or active-research ranges (such as Betelgeuse&apos;s pulsating diameter or total Milky
              Way star count).
            </li>
          </ul>
        </section>

        {/* Image Credits Table */}
        <section id="credits">
          <h2 className="font-display text-3xl font-medium text-ink-primary">
            Imagery &amp; Texture Attribution
          </h2>
          <div className="mt-6 overflow-x-auto rounded-md border border-white/10">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-white/10 bg-[#080D1A] font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                <tr>
                  <th className="px-5 py-3.5">Asset</th>
                  <th className="px-5 py-3.5">Source / Agency</th>
                  <th className="px-5 py-3.5">License</th>
                  <th className="px-5 py-3.5">Usage in COSMOS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.08] bg-[#050812]">
                {ASSET_CREDITS.map((credit) => (
                  <tr key={credit.id} className="align-top">
                    <td className="px-5 py-4 font-medium text-ink-primary">
                      {credit.url.startsWith("http") ? (
                        <a
                          href={credit.url}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:text-stellar-cyan hover:underline"
                        >
                          {credit.asset}
                        </a>
                      ) : (
                        credit.asset
                      )}
                      {credit.notes && (
                        <p className="mt-1 text-xs font-normal text-ink-muted">{credit.notes}</p>
                      )}
                    </td>
                    <td className="px-5 py-4 text-ink-secondary">{credit.source}</td>
                    <td className="px-5 py-4 font-mono text-xs text-stellar-cyan">
                      {credit.license}
                    </td>
                    <td className="px-5 py-4 text-xs text-ink-secondary">{credit.usage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
