import { describe, expect, it } from "vitest";
import { PHOTO_METALS } from "@/lib/physics/quantum/photoelectric";
import { hydrogenEnergyEv } from "@/lib/physics/quantum/bohr";
import {
  LAB_METALS,
  blackbodyReadings,
  currentAt,
  labMetal,
  launchSpeed,
  levelFraction,
  lineBrightness,
  lineEnergyEv,
  photocellReadings,
  planckPerMicron,
  plotFractionOf,
  plotNmAt,
  rayleighJeansPerMicron,
  reachOf,
  stepElectron,
  type GapElectron,
} from "./physics";

describe("black body readings", () => {
  it("puts the Sun's peak at about 502 nm with σT⁴ ≈ 63 MW/m²", () => {
    const r = blackbodyReadings(5772);
    expect(r.peakNm).toBeCloseTo(502.0, 0);
    expect(r.exitance / 1e6).toBeCloseTo(62.94, 1);
    // hc/λ_max = 4.965 kT ≈ 2.47 eV.
    expect(r.peakPhotonEv).toBeCloseTo(2.47, 2);
  });

  it("gives a person a peak near 9.3 µm and no visible share to speak of", () => {
    const r = blackbodyReadings(310);
    expect(r.peakNm / 1000).toBeCloseTo(9.35, 1);
    expect(r.visibleShare).toBeLessThan(1e-12);
  });

  it("radiates about a tenth of a tungsten lamp's power in the visible band", () => {
    const share = blackbodyReadings(2856).visibleShare;
    expect(share).toBeGreaterThan(0.07);
    expect(share).toBeLessThan(0.13);
  });

  it("joins Rayleigh–Jeans at long wavelengths and falls far below it at short ones", () => {
    expect(planckPerMicron(100_000, 5772) / rayleighJeansPerMicron(100_000, 5772)).toBeGreaterThan(0.98);
    expect(planckPerMicron(200, 5772) / rayleighJeansPerMicron(200, 5772)).toBeLessThan(0.01);
  });

  it("maps the log axis both ways", () => {
    for (const f of [0, 0.25, 0.5, 1]) expect(plotFractionOf(plotNmAt(f))).toBeCloseTo(f, 9);
    expect(plotFractionOf(1000)).toBeCloseTo(1 / 3, 9);
  });
});

describe("photocell", () => {
  it("lists the five cathodes in order of work function, with the topic's values", () => {
    expect(LAB_METALS.map((m) => m.id)).toEqual(["cs", "k", "na", "zn", "cu"]);
    expect(LAB_METALS.map((m) => m.workFunctionEv)).toEqual([2.14, 2.3, 2.75, 3.63, 4.65]);
    for (const m of PHOTO_METALS) expect(labMetal(m.id).workFunctionEv).toBe(m.workFunctionEv);
  });

  it("frees nothing from sodium with red light, however bright", () => {
    const r = photocellReadings(650, 100, labMetal("na"), 3);
    expect(r.photonEv).toBeCloseTo(1.907, 3);
    expect(r.aboveThreshold).toBe(false);
    expect(r.currentA).toBe(0);
    expect(r.thresholdNm).toBeCloseTo(450.9, 1);
  });

  it("stops 405 nm electrons from sodium at about 0.31 V", () => {
    const na = labMetal("na");
    const r = photocellReadings(405, 60, na, 0);
    expect(r.stoppingV).toBeCloseTo(0.311, 2);
    expect(r.currentA).toBeGreaterThan(0);
    expect(currentAt(-0.32, r)).toBe(0);
    expect(currentAt(-0.3, r)).toBeGreaterThan(0);
    expect(currentAt(3, r) / r.saturationA).toBeGreaterThan(0.999);
  });

  it("makes the current proportional to intensity and leaves V_s alone", () => {
    const na = labMetal("na");
    const dim = photocellReadings(365, 20, na, 1);
    const bright = photocellReadings(365, 80, na, 1);
    expect(bright.currentA / dim.currentA).toBeCloseTo(4, 9);
    expect(bright.stoppingV).toBe(dim.stoppingV);
    expect(bright.fullSaturationA).toBe(dim.fullSaturationA);
  });

  it("gives the 253.65 nm mercury line about 1.26 V on zinc", () => {
    expect(photocellReadings(253.65, 50, labMetal("zn"), 0).stoppingV).toBeCloseTo(1.258, 2);
  });
});

describe("electron in the gap", () => {
  function run(kEv: number, voltage: number): "cathode" | "collector" {
    const e: GapElectron = { x: 0, v: launchSpeed(kEv), y: 0.5 };
    for (let i = 0; i < 100_000; i++) {
      const fate = stepElectron(e, voltage, 1 / 240);
      if (fate) return fate;
    }
    throw new Error("electron never left the gap");
  }

  it("reaches the collector exactly when K exceeds −eV (the stopping condition)", () => {
    expect(run(1.0, -0.9)).toBe("collector");
    expect(run(1.0, -1.1)).toBe("cathode");
    expect(run(0.3, 0.5)).toBe("collector");
    expect(run(0, 0.5)).toBe("collector");
  });

  it("turns back where its kinetic energy runs out", () => {
    const e: GapElectron = { x: 0, v: launchSpeed(0.5), y: 0.5 };
    let furthest = 0;
    for (let i = 0; i < 10_000 && !stepElectron(e, -2, 1 / 1000); i++) furthest = Math.max(furthest, e.x);
    expect(furthest).toBeCloseTo(reachOf(0.5, -2), 2);
    expect(reachOf(0.5, -2)).toBeCloseTo(0.25, 9);
    expect(reachOf(0.5, 1)).toBe(1);
  });
});

describe("spectrometer helpers", () => {
  it("fades weaker lines on a log scale, never to nothing", () => {
    expect(lineBrightness(1000, 1000)).toBe(1);
    expect(lineBrightness(100, 1000)).toBeLessThan(lineBrightness(500, 1000));
    expect(lineBrightness(1, 1e6)).toBeGreaterThan(0);
  });

  it("turns an air wavelength into the photon's energy (Hα ≈ 1.889 eV)", () => {
    expect(lineEnergyEv(656.279)).toBeCloseTo(1.8888, 3);
  });

  it("orders hydrogen levels upwards with n = 2 above the axis break", () => {
    let last = -1;
    for (let n = 1; n <= 12; n++) {
      const f = levelFraction(hydrogenEnergyEv(n));
      expect(f).toBeGreaterThan(last);
      last = f;
    }
    expect(levelFraction(0)).toBeCloseTo(1, 9);
    expect(levelFraction(hydrogenEnergyEv(1))).toBeLessThan(0.16);
    expect(levelFraction(hydrogenEnergyEv(2))).toBeGreaterThan(0.24);
  });
});
