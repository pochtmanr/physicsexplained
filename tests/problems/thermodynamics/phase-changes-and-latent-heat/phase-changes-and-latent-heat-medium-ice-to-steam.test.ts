import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/phase-changes-and-latent-heat/phase-changes-and-latent-heat-medium-ice-to-steam";

describe("phase-changes-and-latent-heat-medium-ice-to-steam", () => {
  it("needs 1527 kJ and 12.7 minutes", () => {
    const s = solve();
    expect(s.Q_warm).toBeCloseTo(230.2, 6);
    expect(s.Q_latent).toBeCloseTo(1297, 6);
    expect(s.Q_total).toBeCloseTo(1527.2, 6);
    expect(s.t).toBeCloseTo(12.727, 3);
  });
});
