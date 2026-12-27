import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/phase-changes-and-latent-heat/phase-changes-and-latent-heat-challenge-seeding-supercooled-water";

describe("phase-changes-and-latent-heat-challenge-seeding-supercooled-water", () => {
  it("freezes 15 %, 45 g, with 85 kJ still to remove", () => {
    const s = solve();
    expect(s.f).toBeCloseTo(0.1504, 4);
    expect(s.f_formula).toBe(s.f);
    expect(s.m_ice).toBeCloseTo(45.12, 2);
    expect(s.Q_rest).toBeCloseTo(85.13, 2);
  });
});
