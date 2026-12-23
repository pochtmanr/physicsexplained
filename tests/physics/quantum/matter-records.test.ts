import { describe, expect, it } from "vitest";
import { MATTER_RECORDS, massInUnits, speedFromWavelength } from "@/lib/physics/quantum/matter-records";
import { SPEED_OF_LIGHT } from "@/lib/physics/constants";

const speed = (id: string) => {
  const r = MATTER_RECORDS.find((x) => x.id === id)!;
  return speedFromWavelength(r.mass, r.wavelength);
};

describe("matter-wave experiments", () => {
  it("speeds that follow agree with the published ones", () => {
    expect(speed("electron") / SPEED_OF_LIGHT).toBeCloseTo(0.413, 3);
    expect(speed("neutron")).toBeCloseTo(214, 0);
    expect(Math.abs(speed("helium") - 997)).toBeLessThan(1);
    expect(Math.abs(speed("sodium") - 1085)).toBeLessThan(1); // "1000 m/s" in the 2009 review
    expect(speed("c60")).toBeCloseTo(221.7, 0); // 220 m/s
    expect(Math.abs(speed("porphyrin") - 301)).toBeLessThan(1);
    expect(speed("cluster")).toBeCloseTo(160, 6);
  });
  it("runs from an electron to 172 000 u, whose wave is 14.5 fm", () => {
    expect(massInUnits(MATTER_RECORDS[0].mass)).toBeCloseTo(5.486e-4, 6);
    const last = MATTER_RECORDS.at(-1)!;
    expect(massInUnits(last.mass)).toBeCloseTo(172_000, 3);
    expect(last.wavelength * 1e15).toBeCloseTo(14.5, 1);
  });
});
