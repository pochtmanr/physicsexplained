import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/phase-changes-and-latent-heat/phase-changes-and-latent-heat-hard-blacks-two-glasses";

describe("phase-changes-and-latent-heat-hard-blacks-two-glasses", () => {
  it("gives 139 °F of water, 323 kJ/kg, 3 % low", () => {
    const s = solve();
    expect(s.degrees).toBe(139);
    expect(s.L).toBeCloseTo(323.25, 2);
    expect(s.error).toBeCloseTo(3.22, 2);
  });
});
