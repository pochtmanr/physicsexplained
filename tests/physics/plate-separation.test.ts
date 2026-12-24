import { describe, expect, it } from "vitest";
import { plateForce, sphereCapacitance, energyDensity } from "@/lib/physics/capacitance";
import { batteryWork, handWork, plateState, type PlateMode, type PlateSetup } from "@/lib/physics/plate-separation";
import { EPSILON_0 } from "@/lib/physics/constants";

const setup: PlateSetup = { area: 0.01, d0: 1e-3, V0: 100 };
const MODES: PlateMode[] = ["battery", "isolated"];
const close = (a: number, b: number, rel = 1e-9) => expect(Math.abs(a - b)).toBeLessThanOrEqual(rel * Math.max(Math.abs(a), Math.abs(b), 1e-30));

describe("plates being moved", () => {
  it("starts at 88.5 pF, 8.85 nC, 100 kV/m, 443 nJ and 443 µN either way", () => {
    for (const mode of MODES) {
      const s = plateState(setup, 1e-3, mode);
      close(s.C, 88.541878128e-12);
      close(s.Q, 8.8541878128e-9);
      close(s.E, 1e5);
      close(s.U, 442.70939064e-9);
      close(s.F, 442.70939064e-6);
    }
  });

  it("fixes V with the battery and Q and E without it", () => {
    const b = plateState(setup, 2e-3, "battery");
    close(b.V, 100);
    close(b.E, 5e4);
    close(b.U, 221.35469532e-9);
    const i = plateState(setup, 2e-3, "isolated");
    close(i.Q, 8.8541878128e-9);
    close(i.E, 1e5);
    close(i.V, 200);
    close(i.U, 885.41878128e-9);
  });

  it.each(MODES)("balances the energy account at every gap (%s)", (mode) => {
    const U0 = plateState(setup, setup.d0, mode).U;
    for (const d of [0.5e-3, 1e-3, 1.7e-3, 3e-3, 5e-3]) {
      close(U0 + handWork(setup, d, mode) + batteryWork(setup, d, mode), plateState(setup, d, mode).U);
    }
  });

  it.each(MODES)("gives the hand the integral of the pull (%s)", (mode) => {
    const [a, b, n] = [1e-3, 5e-3, 4000];
    const h = (b - a) / n;
    let sum = 0;
    for (let k = 0; k < n; k++) sum += plateState(setup, a + (k + 0.5) * h, mode).F * h;
    close(handWork(setup, b, mode), sum, 1e-5);
  });

  it("makes the battery take back twice what the hand puts in", () => {
    close(batteryWork(setup, 2e-3, "battery"), -2 * handWork(setup, 2e-3, "battery"));
    expect(batteryWork(setup, 2e-3, "isolated")).toBe(0);
  });
});

describe("plate force and lone sphere", () => {
  it("equals Q²/(2ε₀A)", () => {
    const { Q, E } = plateState(setup, 1e-3, "isolated");
    close(plateForce(E, setup.area), (Q * Q) / (2 * EPSILON_0 * setup.area));
  });

  it("gives the Earth 709 µF and Cavendish's 321 000 inches 0.45 µF", () => {
    expect(sphereCapacitance(6.3710088e6) * 1e6).toBeCloseTo(708.9, 1);
    expect(sphereCapacitance((321000 * 0.0254) / 2) * 1e6).toBeCloseTo(0.4536, 3);
  });

  it("holds 40 J/m³ in air at breakdown", () => {
    expect(energyDensity(3e6)).toBeCloseTo(39.84, 2);
    expect(energyDensity(16e6, 3.7) / energyDensity(3e6)).toBeCloseTo(105.2, 1);
  });
});
