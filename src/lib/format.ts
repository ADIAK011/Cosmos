export function formatCompactNumber(value: number): string {
  if (!Number.isFinite(value)) return "—";
  const abs = Math.abs(value);
  if (abs >= 1e12) return `${(value / 1e12).toFixed(2)} trillion`;
  if (abs >= 1e9) return `${(value / 1e9).toFixed(2)} billion`;
  if (abs >= 1e6) return `${(value / 1e6).toFixed(2)} million`;
  if (abs >= 1e3) return value.toLocaleString("en-US", { maximumFractionDigits: 1 });
  if (abs >= 1) return value.toFixed(abs < 10 ? 2 : 1);
  if (abs === 0) return "0";
  return value.toExponential(2);
}

export function formatScientificMeters(meters: number): string {
  if (!Number.isFinite(meters) || meters <= 0) return "—";
  if (meters < 1000) return `${meters.toFixed(meters < 10 ? 1 : 0)} m`;
  const km = meters / 1000;
  if (km < 1e6) return `${Math.round(km).toLocaleString("en-US")} km`;
  const au = meters / 1.495978707e11;
  if (au < 1e4) return `${au < 10 ? au.toFixed(2) : Math.round(au).toLocaleString("en-US")} AU`;
  const ly = meters / 9.4607304725808e15;
  if (ly < 1e6) return `${ly < 100 ? ly.toFixed(1) : Math.round(ly).toLocaleString("en-US")} light-years`;
  if (ly < 1e9) return `${(ly / 1e6).toFixed(1)} million light-years`;
  return `${(ly / 1e9).toFixed(1)} billion light-years`;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function formatCertaintyLabel(level: string): string {
  switch (level) {
    case "established":
      return "Established Science";
    case "supported-theory":
      return "Supported Theory";
    case "hypothesis":
      return "Active Hypothesis";
    case "speculative":
      return "Speculative Future";
    default:
      return level;
  }
}
