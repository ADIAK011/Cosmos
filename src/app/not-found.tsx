import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[82vh] flex-col items-center justify-center overflow-hidden bg-space-black px-6 pt-20 text-center">
      <div className="bg-star-grid pointer-events-none absolute inset-0 opacity-40" />
      <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-stellar-cyan">
        Signal Lost // Error 404
      </p>
      <h1 className="mt-4 font-display text-5xl font-medium tracking-tight text-ink-primary sm:text-7xl">
        Uncharted Coordinates
      </h1>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-ink-secondary sm:text-base">
        The sector of COSMOS you requested does not appear in our star charts. Navigate back to
        Earth or explore one of our active observatories.
      </p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-ink-primary px-6 py-3 text-sm font-medium text-space-black transition-opacity hover:opacity-90"
        >
          <ArrowLeft className="h-4 w-4" />
          Return to Earth
        </Link>
        <Link
          href="/solar-system"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm text-ink-primary transition-colors hover:border-stellar-cyan/50"
        >
          <Compass className="h-4 w-4" />
          Solar System
        </Link>
      </div>
    </section>
  );
}
