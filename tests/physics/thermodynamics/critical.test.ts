import { describe, expect, it } from "vitest";
import {
  GUGGENHEIM_FLUIDS,
  ISING_2D,
  ISING_3D,
  MEAN_FIELD,
  RG_RELEVANT_EIGENVALUE,
  correlationLength,
  nuFromEigenvalue,
  orderParameter,
  reducedDensityGap,
  reducedTemperature,
  rgDestination,
  rgStep,
  rgTrajectory,
  scalingResiduals,
  susceptibility,
  vdwCriticalPoint,
  vdwReducedPressure,
} from "@/lib/physics/thermodynamics/critical";

describe("scaling relations", () => {
  it("are satisfied by the mean-field exponents", () => {
    const r = scalingResiduals(MEAN_FIELD, 4); // upper critical dimension
    expect(r.rushbrooke).toBeCloseTo(0, 10);
    expect(r.widom).toBeCloseTo(0, 10);
    expect(r.fisher).toBeCloseTo(0, 10);
    expect(r.josephson).toBeCloseTo(0, 10); // hyperscaling holds only at d = 4
  });

  it("are satisfied by Onsager's exact 2D Ising exponents", () => {
    const r = scalingResiduals(ISING_2D, 2);
    expect(Math.abs(r.rushbrooke)).toBeLessThan(1e-10);
    expect(Math.abs(r.widom)).toBeLessThan(1e-10);
    expect(Math.abs(r.fisher)).toBeLessThan(1e-10);
    expect(Math.abs(r.josephson)).toBeLessThan(1e-10);
  });

  it("are satisfied by the 3D Ising exponents to within their precision", () => {
    const r = scalingResiduals(ISING_3D, 3);
    expect(Math.abs(r.rushbrooke)).toBeLessThan(0.01);
    expect(Math.abs(r.widom)).toBeLessThan(0.01);
    expect(Math.abs(r.fisher)).toBeLessThan(0.01);
    expect(Math.abs(r.josephson)).toBeLessThan(0.01);
  });

  it("catches mean-field hyperscaling failing in three dimensions", () => {
    // 2 − α = 2 but dν = 1.5: mean-field theory is internally consistent yet
    // wrong about the real world below four dimensions.
    expect(scalingResiduals(MEAN_FIELD, 3).josephson).toBeCloseTo(0.5, 10);
  });

  it("distinguishes the three universality classes", () => {
    expect(MEAN_FIELD.beta).not.toBeCloseTo(ISING_3D.beta, 2);
    expect(ISING_2D.beta).not.toBeCloseTo(ISING_3D.beta, 2);
    // and orders them the way dimensionality demands
    expect(ISING_2D.beta).toBeLessThan(ISING_3D.beta);
    expect(ISING_3D.beta).toBeLessThan(MEAN_FIELD.beta);
  });
});

describe("reducedTemperature", () => {
  it("is zero at T_c, negative below, positive above", () => {
    expect(reducedTemperature(300, 300)).toBeCloseTo(0, 12);
    expect(reducedTemperature(270, 300)).toBeCloseTo(-0.1, 12);
    expect(reducedTemperature(330, 300)).toBeCloseTo(0.1, 12);
  });

  it("rejects a non-positive critical temperature", () => {
    expect(() => reducedTemperature(300, 0)).toThrow(RangeError);
  });
});

describe("orderParameter", () => {
  it("vanishes at and above T_c", () => {
    expect(orderParameter(0, 0.326)).toBe(0);
    expect(orderParameter(0.1, 0.326)).toBe(0);
  });

  it("grows as (−t)^β below T_c", () => {
    const a = orderParameter(-0.01, 0.5);
    const b = orderParameter(-0.04, 0.5);
    // β = 1/2: quadrupling the distance doubles the order parameter
    expect(b / a).toBeCloseTo(2, 6);
  });

  it("rises with an infinite slope at T_c — the curve is not analytic", () => {
    // A smaller β makes the order parameter LARGER just below T_c: the 3D Ising
    // coexistence curve is flatter-topped than the mean-field parabola.
    expect(orderParameter(-1e-4, ISING_3D.beta)).toBeGreaterThan(
      orderParameter(-1e-4, MEAN_FIELD.beta),
    );
  });

  it("scales linearly with the non-universal amplitude", () => {
    expect(orderParameter(-0.2, 0.326, 3)).toBeCloseTo(
      3 * orderParameter(-0.2, 0.326, 1),
      10,
    );
  });
});

describe("susceptibility and correlationLength", () => {
  it("diverge as t → 0", () => {
    expect(susceptibility(1e-2, 1.237)).toBeLessThan(susceptibility(1e-4, 1.237));
    expect(correlationLength(1e-2, 0.63)).toBeLessThan(
      correlationLength(1e-4, 0.63),
    );
  });

  it("are symmetric about T_c in this amplitude-free form", () => {
    expect(susceptibility(0.05, 1.237)).toBeCloseTo(
      susceptibility(-0.05, 1.237),
      10,
    );
  });

  it("grow a correlation length past any microscopic scale near criticality", () => {
    // ξ₀ = 0.3 nm; at t = 10⁻⁶ the blob is macroscopic — light-scattering size.
    const xi = correlationLength(1e-6, ISING_3D.nu, 0.3e-9);
    expect(xi).toBeGreaterThan(1e-6); // over a micron, i.e. optical wavelengths
  });

  it("throw exactly at t = 0, where they are infinite", () => {
    expect(() => susceptibility(0, 1.237)).toThrow(RangeError);
    expect(() => correlationLength(0, 0.63)).toThrow(RangeError);
  });
});

describe("vdwCriticalPoint", () => {
  it("gives Z_c = 3/8 for every fluid — the first universal number", () => {
    // Argon-like and water-like parameters: wildly different a and b, same Z_c.
    for (const [a, b] of [
      [0.1355, 3.201e-5],
      [0.5536, 3.049e-5],
      [2.5, 1.0e-4],
    ]) {
      expect(vdwCriticalPoint(a, b).zc).toBeCloseTo(0.375, 10);
    }
  });

  it("reproduces argon's critical point to a few percent", () => {
    // a = 0.1355 Pa·m⁶/mol², b = 3.201e-5 m³/mol → T_c ≈ 151 K (measured 150.7).
    const cp = vdwCriticalPoint(0.1355, 3.201e-5);
    expect(cp.tcK).toBeGreaterThan(140);
    expect(cp.tcK).toBeLessThan(160);
    expect(cp.vcMolar).toBeCloseTo(3 * 3.201e-5, 12);
  });

  it("rejects non-positive parameters", () => {
    expect(() => vdwCriticalPoint(0, 1e-5)).toThrow(RangeError);
    expect(() => vdwCriticalPoint(0.1, 0)).toThrow(RangeError);
  });
});

describe("vdwReducedPressure — the law of corresponding states", () => {
  it("passes through the critical point: P_r = 1 at V_r = T_r = 1", () => {
    expect(vdwReducedPressure(1, 1)).toBeCloseTo(1, 10);
  });

  it("has a flat inflection at the critical point", () => {
    // ∂P_r/∂V_r = 0 there — the numerical derivative should vanish.
    const h = 1e-4;
    const d = (vdwReducedPressure(1 + h, 1) - vdwReducedPressure(1 - h, 1)) / (2 * h);
    expect(Math.abs(d)).toBeLessThan(1e-6);
  });

  it("is monotonically decreasing in volume above T_c — no van der Waals loop", () => {
    let prev = Infinity;
    for (let vr = 0.5; vr <= 4; vr += 0.05) {
      const p = vdwReducedPressure(vr, 1.2);
      expect(p).toBeLessThan(prev);
      prev = p;
    }
  });

  it("develops a non-monotonic loop below T_c — the unstable states", () => {
    const ps: number[] = [];
    for (let vr = 0.5; vr <= 4; vr += 0.02) ps.push(vdwReducedPressure(vr, 0.85));
    let risingSomewhere = false;
    for (let i = 1; i < ps.length; i++) if (ps[i] > ps[i - 1]) risingSomewhere = true;
    expect(risingSomewhere).toBe(true);
  });

  it("rejects volumes inside the hard core", () => {
    expect(() => vdwReducedPressure(1 / 3, 1)).toThrow(RangeError);
    expect(() => vdwReducedPressure(0.2, 1)).toThrow(RangeError);
  });
});

describe("reducedDensityGap — Guggenheim's collapse", () => {
  it("gives every fluid the identical gap at the same reduced temperature", () => {
    const at = (f: (typeof GUGGENHEIM_FLUIDS)[number]) =>
      reducedDensityGap(f, 0.9 * f.tcK);
    const first = at(GUGGENHEIM_FLUIDS[0]);
    for (const fluid of GUGGENHEIM_FLUIDS) {
      expect(at(fluid)).toBeCloseTo(first, 10);
    }
  });

  it("closes the gap exactly at T_c and leaves it closed above", () => {
    const xe = GUGGENHEIM_FLUIDS[3];
    expect(reducedDensityGap(xe, xe.tcK)).toBe(0);
    expect(reducedDensityGap(xe, 1.1 * xe.tcK)).toBe(0);
    expect(reducedDensityGap(xe, 0.99 * xe.tcK)).toBeGreaterThan(0);
  });

  it("traces a straight log-log line whose slope is β", () => {
    const ar = GUGGENHEIM_FLUIDS[1];
    const t1 = 1e-3;
    const t2 = 1e-2;
    const g1 = reducedDensityGap(ar, (1 - t1) * ar.tcK);
    const g2 = reducedDensityGap(ar, (1 - t2) * ar.tcK);
    const slope = (Math.log(g2) - Math.log(g1)) / (Math.log(t2) - Math.log(t1));
    expect(slope).toBeCloseTo(ISING_3D.beta, 6);
  });
});

describe("the toy RG flow", () => {
  it("holds the origin fixed — a scale-invariant theory", () => {
    const p = rgStep({ t: 0, u: 0 });
    expect(p.t).toBeCloseTo(0, 12);
    expect(p.u).toBeCloseTo(0, 12);
  });

  it("flows every microscopic theory on the critical manifold to the fixed point", () => {
    // Different bare u = different microscopic details. Tune t to 0 and they all
    // land on the same place: this IS universality.
    for (const u of [-2, -0.5, 0.3, 1.5, 3]) {
      const end = rgTrajectory({ t: 0, u }, 40)[40];
      expect(Math.abs(end.t)).toBeLessThan(1e-9);
      expect(Math.abs(end.u)).toBeLessThan(1e-9);
      expect(rgDestination({ t: 0, u })).toBe("critical-fixed-point");
    }
  });

  it("sweeps any detuned theory away to a sink", () => {
    expect(rgDestination({ t: 1e-3, u: 0.5 })).toBe("disordered");
    expect(rgDestination({ t: -1e-3, u: 0.5 })).toBe("ordered");
  });

  it("grows the relevant direction by λ₁ each step near the fixed point", () => {
    const a = rgStep({ t: 1e-6, u: 0 });
    expect(a.t / 1e-6).toBeCloseTo(RG_RELEVANT_EIGENVALUE, 6);
  });

  it("shrinks the irrelevant direction each step", () => {
    const a = rgStep({ t: 0, u: 1 });
    expect(Math.abs(a.u)).toBeLessThan(1);
  });

  it("keeps runaway trajectories finite for plotting", () => {
    const traj = rgTrajectory({ t: 0.5, u: 0.5 }, 100);
    for (const p of traj) {
      expect(Number.isFinite(p.t)).toBe(true);
      expect(Number.isFinite(p.u)).toBe(true);
      expect(Math.abs(p.t)).toBeLessThanOrEqual(4);
    }
  });

  it("rejects a negative step count", () => {
    expect(() => rgTrajectory({ t: 0, u: 0 }, -1)).toThrow(RangeError);
  });
});

describe("nuFromEigenvalue", () => {
  it("turns the relevant eigenvalue into a measurable exponent", () => {
    // ν = ln b / ln λ₁ — a lab number from a map on the space of theories.
    expect(nuFromEigenvalue(2, 2)).toBeCloseTo(1, 10);
    expect(nuFromEigenvalue(4, 2)).toBeCloseTo(2, 10);
  });

  it("gives a positive ν for the toy flow's eigenvalue", () => {
    expect(nuFromEigenvalue(2)).toBeGreaterThan(0);
  });

  it("rejects a rescaling or eigenvalue that is not greater than one", () => {
    expect(() => nuFromEigenvalue(1)).toThrow(RangeError);
    expect(() => nuFromEigenvalue(2, 1)).toThrow(RangeError);
  });
});
