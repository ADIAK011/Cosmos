import { cn } from "@/lib/cn";
import type { CertaintyLevel } from "@/types/cosmos";
import { formatCertaintyLabel } from "@/lib/format";

export function CertaintyBadge({ level }: { level: CertaintyLevel }) {
  const styles: Record<CertaintyLevel, string> = {
    established: "border-stellar-cyan/30 bg-stellar-cyan/10 text-stellar-cyan",
    "supported-theory": "border-cosmic-blue/35 bg-cosmic-blue/10 text-[#9BB8FF]",
    hypothesis: "border-solar-amber/35 bg-solar-amber/10 text-solar-amber",
    speculative: "border-white/20 bg-white/[0.04] text-ink-secondary",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em]",
        styles[level]
      )}
    >
      {formatCertaintyLabel(level)}
    </span>
  );
}

export function TagPill({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-white/12 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-secondary",
        className
      )}
    >
      {children}
    </span>
  );
}
