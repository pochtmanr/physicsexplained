import { describe, expect, it } from "vitest";
import { formatPow } from "@/lib/physics/format-pow";

describe("formatPow", () => {
  it("keeps everyday numbers plain", () => {
    expect(formatPow(2.95)).toBe("2.95");
    expect(formatPow(12_700)).toBe("12,700");
    expect(formatPow(-0.5)).toBe("−0.500");
    expect(formatPow(300, 2)).toBe("300");
    expect(formatPow(999.9)).toBe("1,000");
  });

  it("writes large and small numbers with a power of ten", () => {
    expect(formatPow(1.27e10)).toBe("1.27 × 10¹⁰");
    expect(formatPow(5.6e-5)).toBe("5.60 × 10⁻⁵");
    expect(formatPow(9.996e6)).toBe("1.00 × 10⁷");
  });

  it("shows infinity as a symbol", () => {
    expect(formatPow(Infinity)).toBe("∞");
  });
});
