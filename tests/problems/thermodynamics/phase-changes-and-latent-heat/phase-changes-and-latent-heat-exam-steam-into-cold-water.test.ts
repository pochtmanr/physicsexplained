import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/phase-changes-and-latent-heat/phase-changes-and-latent-heat-exam-steam-into-cold-water";

describe("phase-changes-and-latent-heat-exam-steam-into-cold-water", () => {
  it("ends at 49.5 °C with steam and 23.8 °C with boiling water", () => {
    const s = solve();
    expect(s.Q_cond).toBeCloseTo(22.6, 6);
    expect(s.T).toBeCloseTo(49.52, 2);
    expect(s.T_water_only).toBeCloseTo(23.81, 2);
  });
});
