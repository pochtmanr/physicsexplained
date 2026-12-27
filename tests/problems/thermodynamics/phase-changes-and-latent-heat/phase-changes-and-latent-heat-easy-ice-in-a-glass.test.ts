import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/phase-changes-and-latent-heat/phase-changes-and-latent-heat-easy-ice-in-a-glass";

describe("phase-changes-and-latent-heat-easy-ice-in-a-glass", () => {
  it("takes 6.68 kJ and cools the water by 6.4 K", () => {
    const s = solve();
    expect(s.Q).toBeCloseTo(6.68, 6);
    expect(s.dT).toBeCloseTo(6.383, 3);
  });
});
