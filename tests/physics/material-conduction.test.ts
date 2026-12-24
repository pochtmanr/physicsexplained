import { describe, expect, it } from "vitest";
import {
  MATERIALS, copperResistivity, electronsPerSecond, rodResistance, siliconCarriers, siliconResistivity, typicalResistivity,
} from "@/lib/physics/material-conduction";

const rho = (id: string) => typicalResistivity(MATERIALS.find((m) => m.id === id)!);

describe("material conduction", () => {
  it("gives a metre of 1 mm² copper 16.8 mΩ, and quartz one electron in about 22 hours", () => {
    expect(rodResistance(rho("copper"), 1, 1e-6)).toBeCloseTo(0.0168, 6);
    const wait = 1 / electronsPerSecond(1.5, rodResistance(rho("quartz"), 1, 1e-6));
    expect(wait / 3600).toBeCloseTo(22.25, 1);
  });
  it("lists the materials in order inside their groups, over 25 powers of ten", () => {
    expect(rho("glass")).toBeCloseTo(1e13, -8);
    expect(Math.log10(rho("quartz") / rho("silver"))).toBeCloseTo(25.67, 1);
  });
  it("matches the accepted number of carriers in silicon at 300 K", () => {
    expect(siliconCarriers(26.85) / 9.7e15).toBeCloseTo(1, 1);
  });
  it("makes copper worse and silicon better when they are heated", () => {
    expect(copperResistivity(65) / copperResistivity(-30)).toBeCloseTo(1.465, 2);
    expect((siliconResistivity(-30) / siliconResistivity(65)) / 2500).toBeCloseTo(1, 1);
    expect(siliconResistivity(20) / 5900).toBeCloseTo(1, 2);
    expect(siliconResistivity(20) / siliconResistivity(40)).toBeCloseTo(4.4, 1);
  });
});
