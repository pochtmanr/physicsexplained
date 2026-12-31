import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/thermodynamics-meets-life/thermodynamics-meets-life-exam-when-a-layer-turns-over";

describe("thermodynamics-meets-life-exam-when-a-layer-turns-over", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.threshold / 1.87934).toBeCloseTo(1, 3);
    expect(s.flux / 280.96).toBeCloseTo(1, 3);
    expect(s.entropy / 6.1506).toBeCloseTo(1, 3);
  });
});
