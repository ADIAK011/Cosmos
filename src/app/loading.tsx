export default function Loading() {
  return (
    <div
      className="flex min-h-[75vh] flex-col items-center justify-center bg-space-black px-6"
      role="status"
      aria-live="polite"
    >
      <div className="relative h-14 w-14">
        <div className="absolute inset-0 rounded-full border border-white/10" />
        <div className="absolute inset-0 animate-spin rounded-full border-t border-stellar-cyan" />
        <div className="absolute inset-[18px] rounded-full bg-ink-primary/90" />
      </div>
      <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-secondary">
        Initializing Telemetry
      </p>
    </div>
  );
}
