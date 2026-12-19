import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/the-bohr-atom/the-bohr-atom-hard-ionising-the-helium-ion";

describe("the-bohr-atom-hard-ionising-the-helium-ion", () => {
  it("needs 13.6 eV, light shorter than 91.2 nm", () => {
    const s = solve();
    expect(s.E_ion).toBeCloseTo(13.6, 6);
    expect(s.lambda).toBeCloseTo(91.165, 2);
  });
});
