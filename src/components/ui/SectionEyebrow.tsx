import { cn } from "@/lib/cn";

export function SectionEyebrow({
  children,
  accent = "cyan",
  className,
}: {
  children: React.ReactNode;
  accent?: "cyan" | "blue" | "amber" | "neutral";
  className?: string;
}) {
  const dotColor =
    accent === "amber"
      ? "bg-solar-amber"
      : accent === "blue"
        ? "bg-cosmic-blue"
        : accent === "neutral"
          ? "bg-ink-secondary"
          : "bg-stellar-cyan";

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-secondary",
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", dotColor)} aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}
