import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/equipartition-and-degrees-of-freedom/equipartition-and-degrees-of-freedom-exam-carbon-dioxide-by-counting";

describe("equipartition-and-degrees-of-freedom-exam-carbon-dioxide-by-counting", () => {
  it("gives f = 13, 54.0 and 28.8 J/(mol K), and 24 %", () => {
    const s = solve();
    expect(s.f).toBe(13);
    expect(s.C_classical).toBeCloseTo(54.041, 3);
    expect(s.C_V).toBeCloseTo(28.786, 3);
    // (3.4624 − 2.5) / 4
    expect(s.vib).toBeCloseTo(24.06, 2);
  });
});
