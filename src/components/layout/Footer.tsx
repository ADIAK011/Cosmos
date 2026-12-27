import Link from "next/link";
import { CosmosLogo } from "./CosmosLogo";

const FOOTER_GROUPS = [
  {
    title: "Explore",
    links: [
      { label: "Homepage", href: "/" },
      { label: "Solar System", href: "/solar-system" },
      { label: "Deep Space", href: "/deep-space" },
      { label: "Black Holes", href: "/black-holes" },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "Scale of the Universe", href: "/scale" },
      { label: "Cosmic Timeline", href: "/timeline" },
      { label: "Space Encyclopedia", href: "/encyclopedia" },
    ],
  },
  {
    title: "Missions",
    links: [
      { label: "All Missions", href: "/missions" },
      { label: "Chandrayaan-3 & ISRO", href: "/missions#chandrayaan-3" },
      { label: "James Webb Telescope", href: "/missions#jwst" },
      { label: "Voyager Interstellar", href: "/missions#voyager-1" },
    ],
  },
  {
    title: "Sources & Credits",
    links: [
      { label: "Scientific Sources", href: "/sources" },
      { label: "Image Credits", href: "/sources#credits" },
      { label: "Visualization Policy", href: "/sources#methodology" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#03050B]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div className="max-w-sm">
            <Link href="/" aria-label="COSMOS Home">
              <CosmosLogo className="h-7 w-7" />
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-ink-secondary">
              Explore the extraordinary universe through authentic astronomical imagery,
              scientifically grounded reference data, and real-time interactive visualizations.
            </p>
            <p className="mt-6 font-mono text-[11px] tracking-[0.12em] text-ink-muted">
              SOL III // 1.00 AU · MILKY WAY GALAXY
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.title}>
                <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                  {group.title}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-ink-secondary transition-colors hover:text-ink-primary"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            COSMOS · Educational interactive astronomy atlas. Imagery credited to NASA, ESA, CSA,
            STScI, EHT, and ISRO.
          </p>
          <p className="font-mono text-[11px] tracking-[0.06em]">
            Visualizations labeled separately from observations.
          </p>
        </div>
      </div>
    </footer>
  );
}
