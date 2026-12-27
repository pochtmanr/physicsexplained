import { describe, expect, it } from "vitest";
import { R_GAS } from "@/lib/physics/thermodynamics/calorimetry";
import {
  CALORIMETER_METALS,
  CUP_HEIGHT,
  HEAT_SUBSTANCES,
  MIXTURE_CONTACT_TIME,
  MIXTURE_DURATION,
  THREE_R,
  cubeSide,
  cupWater,
  dulongPetitRatio,
  heatAtConstantPressure,
  heatAtConstantVolume,
  heatPerMoleOfAtoms,
  meanAtomicMass,
  mixtureFinalTemperature,
  mixtureState,
  molarCp,
  molarCv,
  specificHeatFromMixture,
  substance,
  temperatureRise,
  waterDepth,
} from "@/lib/physics/thermodynamics/heat-capacity";

describe("the table of specific heats", () => {
  it("carries the charter's values", () => {
    const c = Object.fromEntries(HEAT_SUBSTANCES.map((s) => [s.id, s.specificHeat]));
    expect(c).toMatchObject({ water: 4.186, ice: 2.09, aluminium: 0.897, iron: 0.449, copper: 0.385, mercury: 0.14, lead: 0.13 });
  });

  it("is sorted from the largest specific heat down", () => {
    const values = HEAT_SUBSTANCES.map((s) => s.specificHeat);
    expect(values).toEqual([...values].sort((a, b) => b - a));
  });

  it("makes mercury about one thirtieth of water per gram and 0.45 per volume", () => {
    const ratio = substance("mercury").specificHeat / substance("water").specificHeat;
    expect(1 / ratio).toBeCloseTo(29.9, 1);
    expect(ratio * substance("mercury").density!).toBeCloseTo(0.453, 3);
  });

  it("puts the metals near 3R per mole and diamond far below", () => {
    expect(THREE_R).toBeCloseTo(24.94, 2);
    expect(heatPerMoleOfAtoms(substance("aluminium"))).toBeCloseTo(24.2, 1);
    expect(heatPerMoleOfAtoms(substance("iron"))).toBeCloseTo(25.07, 2);
    expect(heatPerMoleOfAtoms(substance("copper"))).toBeCloseTo(24.47, 2);
    expect(heatPerMoleOfAtoms(substance("lead"))).toBeCloseTo(26.94, 2);
    expect(heatPerMoleOfAtoms(substance("mercury"))).toBeCloseTo(28.08, 2);
    expect(heatPerMoleOfAtoms(substance("diamond"))).toBeCloseTo(6.11, 2);
    for (const id of ["aluminium", "iron", "copper", "lead"] as const) {
      expect(Math.abs(dulongPetitRatio(substance(id)) - 1)).toBeLessThan(0.09);
    }
    expect(dulongPetitRatio(substance("diamond"))).toBeCloseTo(0.245, 3);
  });

  it("counts water and ice per mole of atoms", () => {
    expect(heatPerMoleOfAtoms(substance("water"))).toBeCloseTo(25.14, 2);
    expect(heatPerMoleOfAtoms(substance("ice"))).toBeCloseTo(12.55, 2);
    expect(heatPerMoleOfAtoms(substance("ethanol"))).toBeCloseTo(12.49, 2);
    expect(meanAtomicMass(substance("water"))).toBeCloseTo(6.005, 3);
  });

  it("gives the rise from Q = mcΔT", () => {
    expect(temperatureRise(1, 1, 4.186)).toBeCloseTo(0.2389, 4);
    expect(temperatureRise(1, 1, 0.13)).toBeCloseTo(7.69, 2);
    expect(() => temperatureRise(1, 0, 1)).toThrow();
  });
});

describe("method of mixtures", () => {
  const copper = { mass: 150, specificHeat: 0.385, temperature: 100 };

  it("reproduces the article's example: 150 g of copper at 100 °C into 200 g of water at 20 °C", () => {
    // (57.75 × 100 + 837.2 × 20) / 894.95
    expect(mixtureFinalTemperature(copper, cupWater())).toBeCloseTo(25.16, 2);
  });

  it("conserves energy and recovers the specific heat", () => {
    const final = mixtureFinalTemperature(copper, cupWater());
    const lost = copper.mass * copper.specificHeat * (copper.temperature - final);
    const gained = 200 * 4.186 * (final - 20);
    expect(lost).toBeCloseTo(gained, 6);
    expect(
      specificHeatFromMixture({
        sampleMass: 150,
        sampleTemperature: 100,
        coldHeatCapacity: 200 * 4.186,
        coldTemperature: 20,
        finalTemperature: final,
      }),
    ).toBeCloseTo(0.385, 9);
  });

  it("gives the plain average for equal heat capacities and no change for equal temperatures", () => {
    expect(mixtureFinalTemperature({ mass: 100, specificHeat: 1, temperature: 80 }, { mass: 50, specificHeat: 2, temperature: 20 })).toBe(50);
    expect(mixtureFinalTemperature({ ...copper, temperature: 20 }, cupWater())).toBeCloseTo(20, 12);
  });

  it("gives Black's numbers for Fahrenheit's ratio and 115.6 for modern values", () => {
    // Equal volumes; heat capacity per volume of mercury 2/3 of water's (Boerhaave), 0.453 today.
    const mix = (ratio: number) =>
      mixtureFinalTemperature({ mass: 1, specificHeat: ratio, temperature: 150 }, { mass: 1, specificHeat: 1, temperature: 100 });
    expect(mix(2 / 3)).toBeCloseTo(120, 9);
    expect(mix(0.453)).toBeCloseTo(115.6, 1);
  });

  it("holds the starting temperatures until contact, then closes the gap", () => {
    const start = mixtureState(copper, 0);
    expect(start.block).toBe(100);
    expect(start.water).toBe(20);
    expect(start.heat).toBe(0);
    expect(mixtureState(copper, MIXTURE_CONTACT_TIME).block).toBe(100);
    const end = mixtureState(copper, MIXTURE_DURATION);
    expect(end.block - end.final).toBeLessThan(0.6);
    expect(end.final - end.water).toBeLessThan(0.05);
    // 837.2 J/K × 5.1623 K
    expect(mixtureState(copper, 1e3).heat).toBeCloseTo(4321.9, 1);
  });

  it("keeps every block of the figure under water and inside the cup", () => {
    for (const id of CALORIMETER_METALS) {
      const density = substance(id).density!;
      for (const mass of [20, 300]) {
        const side = cubeSide(mass, density);
        const depth = waterDepth(side ** 3);
        expect(depth).toBeLessThan(CUP_HEIGHT);
        expect(side).toBeLessThan(depth);
        expect(side).toBeLessThan(7 / Math.SQRT2 + 0.1);
      }
    }
    expect(cubeSide(300, 2.7)).toBeCloseTo(4.81, 2);
    expect(waterDepth()).toBeCloseTo(5.2, 1);
  });
});

describe("one mole of gas heated two ways", () => {
  it("has C_P − C_V = R", () => {
    expect(molarCv("monatomic")).toBeCloseTo(12.47, 2);
    expect(molarCp("monatomic")).toBeCloseTo(20.79, 2);
    expect(molarCp("diatomic") - molarCv("diatomic")).toBeCloseTo(R_GAS, 12);
  });

  it("reproduces the article's 1000 J example", () => {
    const sealed = heatAtConstantVolume(1000, "monatomic");
    const free = heatAtConstantPressure(1000, "monatomic");
    expect(sealed.rise).toBeCloseTo(80.2, 1);
    expect(free.rise).toBeCloseTo(48.1, 1);
    expect(free.work).toBeCloseTo(400, 6);
    expect(free.internal).toBeCloseTo(600, 6);
    expect(heatAtConstantPressure(1000, "diatomic").work).toBeCloseTo(1000 * (2 / 7), 6);
  });

  it("keeps the first law and the gas law", () => {
    for (const kind of ["monatomic", "diatomic"] as const) {
      const free = heatAtConstantPressure(3000, kind);
      expect(free.internal + free.work).toBeCloseTo(3000, 9);
      expect(free.internal).toBeCloseTo(molarCv(kind) * free.rise, 9);
      expect(free.volumeRatio).toBeCloseTo((300 + free.rise) / 300, 12);
      const sealed = heatAtConstantVolume(3000, kind);
      expect(sealed.pressureRatio).toBeCloseTo((300 + sealed.rise) / 300, 12);
      expect(sealed.rise).toBeGreaterThan(free.rise);
    }
    expect(heatAtConstantPressure(3000, "monatomic").volumeRatio).toBeCloseTo(1.481, 3);
    expect(heatAtConstantVolume(0, "diatomic")).toMatchObject({ rise: 0, pressureRatio: 1 });
  });
});
