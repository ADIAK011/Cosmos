import { describe, expect, it } from "vitest";
import { clamp, formatCertaintyLabel, formatCompactNumber, formatScientificMeters } from "@/lib/format";

describe("Formatting Utilities", () => {
  it("clamps numbers inside range", () => {
    expect(clamp(5, 0, 10)).toBe(5);
    expect(clamp(-3, 0, 10)).toBe(0);
    expect(clamp(42, 0, 10)).toBe(10);
  });

  it("formats compact large numbers cleanly", () => {
    expect(formatCompactNumber(1500)).toBe("1,500");
    expect(formatCompactNumber(2_500_000)).toBe("2.50 million");
    expect(formatCompactNumber(4_300_000_000)).toBe("4.30 billion");
    expect(formatCompactNumber(Number.NaN)).toBe("—");
  });

  it("formats scientific meters across cosmic units", () => {
    expect(formatScientificMeters(1.7)).toBe("1.7 m");
    expect(formatScientificMeters(12_742_000)).toBe("12,742 km");
    expect(formatScientificMeters(1.495978707e11 * 30)).toContain("AU");
    expect(formatScientificMeters(9.4607304725808e15 * 100)).toContain("light-years");
  });

  it("maps certainty keys to clear human labels", () => {
    expect(formatCertaintyLabel("established")).toBe("Established Science");
    expect(formatCertaintyLabel("supported-theory")).toBe("Supported Theory");
    expect(formatCertaintyLabel("hypothesis")).toBe("Active Hypothesis");
    expect(formatCertaintyLabel("speculative")).toBe("Speculative Future");
  });
});
