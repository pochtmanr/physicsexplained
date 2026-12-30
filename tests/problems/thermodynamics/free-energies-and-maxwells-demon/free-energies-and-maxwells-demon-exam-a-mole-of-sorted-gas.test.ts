import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/free-energies-and-maxwells-demon/free-energies-and-maxwells-demon-exam-a-mole-of-sorted-gas";

describe("free-energies-and-maxwells-demon-exam-a-mole-of-sorted-gas", () => {
  it("computes dS", () => {
    expect(solve().dS).toBeCloseTo(-0.734499, 5);
  });
  it("computes Q", () => {
    expect(solve().Q).toBeCloseTo(220.35, 2);
  });
  it("computes W", () => {
    expect(solve().W).toBeCloseTo(213.99, 2);
  });
  it("computes bits", () => {
    expect(solve().bits / 1e22).toBeCloseTo(7.675, 3);
  });
  it("pays more than it gains, and exactly breaks even with the room as a bath", () => {
    const { Q, W } = solve();
    expect(W).toBeLessThan(Q);
    // A second engine uses the heat capacity 2C between √(T_A T_B) and 300 K.
    const Tf = Math.sqrt(200 * 400);
    const extra = 2 * 6.236 * (300 * Math.log(300 / Tf) - (300 - Tf));
    expect(W + extra).toBeCloseTo(Q, 8);
  });
});
