import { describe, expect, it } from "vitest";
import {
  DEFAULT_CURRENT_PARAMS,
  HG_IONISATION_EV,
  HG_LOWEST_EV,
  HG_RESONANCE_AIR_NM,
  HG_RESONANCE_EV,
  collectedFraction,
  collisionZones,
  electronTrajectory,
  positionAt,
  collectorCurrent,
  currentCurve,
  dipEnergyEv,
  dipSpacing,
  dipVoltage,
  dipsBelow,
  electronSpeed,
  energyAfterCollisions,
  findDips,
  fitSpacings,
  hgLevelEv,
  hydrogenExcitationEv,
  makeEnsemble,
  photonEnergyEv,
  photonWavelengthNm,
  runElectron,
  vacuumToAirNm,
} from "@/lib/physics/quantum/franck-hertz";

describe("mercury levels (NIST ASD, Hg I)", () => {
  it("puts 6³P₁ at 4.886 eV, 6³P₀ at 4.667 eV, 6³P₂ at 5.461 eV, 6¹P₁ at 6.704 eV", () => {
    expect(HG_RESONANCE_EV).toBeCloseTo(4.8865, 3);
    expect(HG_LOWEST_EV).toBeCloseTo(4.6674, 3);
    expect(hgLevelEv("6s6p-3P2")).toBeCloseTo(5.4606, 3);
    expect(hgLevelEv("6s6p-1P1")).toBeCloseTo(6.7037, 3);
  });

  it("puts the ionisation limit at 10.44 eV", () => {
    expect(HG_IONISATION_EV).toBeCloseTo(10.4375, 3);
  });

  it("turns 4.886 eV into the 253.65 nm resonance line (air) and 253.73 nm (vacuum)", () => {
    const vac = photonWavelengthNm(HG_RESONANCE_EV);
    expect(vac).toBeCloseTo(253.728, 2);
    expect(vacuumToAirNm(vac)).toBeCloseTo(HG_RESONANCE_AIR_NM, 2);
    expect(photonEnergyEv(vac)).toBeCloseTo(HG_RESONANCE_EV, 10);
  });

  it("gives the 6¹P₁ line at 184.95 nm (vacuum ultraviolet)", () => {
    expect(photonWavelengthNm(hgLevelEv("6s6p-1P1"))).toBeCloseTo(184.95, 1);
  });

  it("gives 4.9 eV → about 253 nm with hc = 1239.84 eV·nm (hand calculation)", () => {
    expect(photonWavelengthNm(4.9)).toBeCloseTo(1239.84 / 4.9, 1);
  });

  it("compares with hydrogen: 10.20 eV to n = 2, 13.6 eV to ionise", () => {
    expect(hydrogenExcitationEv(2)).toBeCloseTo(10.199, 2);
    expect(hydrogenExcitationEv(Infinity)).toBeCloseTo(13.598, 2);
  });
});

describe("electrons", () => {
  it("moves at about 1.31 × 10⁶ m/s with 4.886 eV", () => {
    expect(electronSpeed(HG_RESONANCE_EV)).toBeCloseTo(1.311e6, -3);
  });

  it("keeps the energy left after n collisions", () => {
    expect(energyAfterCollisions(12, 2, 4.9)).toBeCloseTo(2.2, 10);
  });
});

describe("dip positions (Rapior, Sengstock & Baev 2006)", () => {
  const p = { excitationEv: 4.886, mfpRatio: 0, contactV: 2 };

  it("spaces the dips by the level energy when the mean free path is negligible", () => {
    for (let n = 2; n <= 6; n++) {
      expect(dipVoltage(n, p) - dipVoltage(n - 1, p)).toBeCloseTo(4.886, 10);
      expect(dipSpacing(n, 4.886, 0)).toBeCloseTo(4.886, 10);
    }
  });

  it("shifts every dip by the contact potential", () => {
    expect(dipVoltage(1, p)).toBeCloseTo(6.886, 10);
    expect(dipVoltage(3, { ...p, contactV: 0 })).toBeCloseTo(3 * 4.886, 10);
  });

  it("makes the spacing grow linearly with order when λ/L > 0", () => {
    const spacings = [2, 3, 4, 5, 6].map((n) => dipSpacing(n, 4.67, 0.003));
    for (let k = 1; k < spacings.length; k++) expect(spacings[k]).toBeGreaterThan(spacings[k - 1]);
    // Differences of E_n agree with the closed form of Eq. (3).
    for (let n = 2; n <= 6; n++) {
      expect(dipEnergyEv(n, 4.67, 0.003) - dipEnergyEv(n - 1, 4.67, 0.003)).toBeCloseTo(
        dipSpacing(n, 4.67, 0.003),
        10,
      );
    }
  });

  it("reproduces the published spacings at 170 °C with E_a = 4.67 eV, λ/L ≈ 0.003", () => {
    expect(dipSpacing(5, 4.67, 0.003)).toBeCloseTo(4.80, 1); // measured 4.78 V
    expect(dipSpacing(12, 4.67, 0.003)).toBeCloseTo(4.99, 1); // measured 5.03 V
  });

  it("recovers E_a and λ/L from a list of spacings", () => {
    const list = [2, 3, 4, 5, 6, 7].map((n) => ({ n, dV: dipSpacing(n, 4.67, 0.004) }));
    const fit = fitSpacings(list);
    expect(fit.excitationEv).toBeCloseTo(4.67, 8);
    expect(fit.mfpRatio).toBeCloseTo(0.004, 8);
  });

  it("counts the dips below a voltage", () => {
    expect(dipsBelow(6.8, p)).toBe(0);
    expect(dipsBelow(6.9, p)).toBe(1);
    expect(dipsBelow(25, p)).toBe(4); // 6.886, 11.772, 16.658, 21.544
  });
});

describe("collector-current model", () => {
  const ensemble = makeEnsemble(1500, DEFAULT_CURRENT_PARAMS.spreadEv);

  it("lets an electron below threshold through with all its energy", () => {
    const run = runElectron({ startEv: 0, paths: [1, 1] }, 4, 4.886, 0.01);
    expect(run.collisions).toHaveLength(0);
    expect(run.finalEv).toBeCloseTo(4, 10);
  });

  it("puts the first collision one mean free path beyond the threshold point", () => {
    const run = runElectron({ startEv: 0, paths: [1, 1, 1] }, 10, 5, 0.01);
    expect(run.collisions[0]).toBeCloseTo(0.5 + 0.01, 10);
  });

  it("is zero until the applied voltage beats contact plus retarding potential", () => {
    expect(collectorCurrent(1, DEFAULT_CURRENT_PARAMS, ensemble)).toBe(0);
    expect(collectorCurrent(2.4, DEFAULT_CURRENT_PARAMS, ensemble)).toBe(0);
    expect(collectorCurrent(5, DEFAULT_CURRENT_PARAMS, ensemble)).toBeGreaterThan(0);
  });

  it("shows dips spaced by about the excitation energy at small mean free path", () => {
    const params = { ...DEFAULT_CURRENT_PARAMS, mfpRatio: 0.001 };
    const dips = findDips(currentCurve(params, 30, 600, ensemble));
    expect(dips.length).toBeGreaterThanOrEqual(4);
    for (let k = 1; k < dips.length; k++) {
      expect(dips[k].v - dips[k - 1].v).toBeGreaterThan(4.7);
      expect(dips[k].v - dips[k - 1].v).toBeLessThan(5.1);
    }
  });

  it("puts the first dip above 4.9 V when there is a contact potential", () => {
    const dips = findDips(currentCurve(DEFAULT_CURRENT_PARAMS, 30, 600, ensemble));
    expect(dips[0].v).toBeGreaterThan(6);
  });

  it("spreads the dips further apart at long mean free path", () => {
    const params = { ...DEFAULT_CURRENT_PARAMS, mfpRatio: 0.02 };
    const dips = findDips(currentCurve(params, 30, 600, ensemble));
    expect(dips.length).toBeGreaterThanOrEqual(3);
    const first = dips[1].v - dips[0].v;
    const last = dips[dips.length - 1].v - dips[dips.length - 2].v;
    expect(last).toBeGreaterThan(first);
  });
});

describe("motion through the tube", () => {
  it("carries a fast electron to the collector, ending at the far wall", () => {
    const traj = electronTrajectory({ startEv: 0, paths: [] }, 3, 1.5, 4.886, 0.01, 0.2);
    expect(traj.fate).toBe("collected");
    expect(positionAt(traj, traj.end)).toBeCloseTo(1.2, 6);
    // From rest at acceleration 3 over a gap of 1: t = sqrt(2/3).
    expect(traj.segments[0].t1).toBeCloseTo(Math.sqrt(2 / 3), 10);
  });

  it("turns back an electron left with less than e·U_r after a collision", () => {
    const traj = electronTrajectory({ startEv: 0, paths: [1, 1] }, 5.5, 1.5, 4.886, 0.01, 0.2);
    expect(traj.collisions).toHaveLength(1);
    expect(traj.fate).toBe("returned");
    expect(positionAt(traj, traj.end)).toBeCloseTo(1, 6);
  });

  it("counts collision zones and the collected fraction consistently", () => {
    expect(collisionZones(4, 4.886, 0.01)).toBe(0);
    expect(collisionZones(10.5, 4.886, 0.01)).toBe(2);
    const ens = makeEnsemble(500, 0.25);
    const p = { ...DEFAULT_CURRENT_PARAMS, contactV: 0 };
    expect(collectedFraction(4, p, ens)).toBeGreaterThan(0.95);
    expect(collectedFraction(4.95, p, ens)).toBeLessThan(0.2);
  });
});
