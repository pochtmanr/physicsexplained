import { describe, expect, it } from "vitest";
import {
  CAYENNE_LATITUDE,
  normalGravity,
  rateFromLatitude,
  rateFromTemperature,
} from "@/lib/physics/clock-rate";

describe("rate against temperature", () => {
  it("is zero at the temperature the clock was set at", () => {
    expect(rateFromTemperature("steel", 0)).toBe(0);
  });
  it("loses about half a second a day per degree with steel, 0.8 with brass, 0.05 with invar", () => {
    expect(rateFromTemperature("steel", 1)).toBeCloseTo(-0.497, 3);
    expect(rateFromTemperature("brass", 1)).toBeCloseTo(-0.821, 3);
    expect(rateFromTemperature("invar", 1)).toBeCloseTo(-0.052, 3);
  });
  it("gains in the cold", () => {
    expect(rateFromTemperature("steel", -10)).toBeCloseTo(4.97, 2);
  });
});

describe("rate against latitude", () => {
  it("gives standard values of gravity", () => {
    expect(normalGravity(0)).toBeCloseTo(9.78033, 5);
    expect(normalGravity(45)).toBeCloseTo(9.8062, 4);
    expect(normalGravity(90)).toBeCloseTo(9.83218, 5);
    expect(normalGravity(-30)).toBe(normalGravity(30));
  });
  it("is right in Paris and slow at Cayenne by about two minutes a day", () => {
    expect(rateFromLatitude(48.84)).toBe(0);
    expect(rateFromLatitude(CAYENNE_LATITUDE)).toBeCloseTo(-128, 0);
  });
  it("differs by about 3.8 minutes a day between the equator and the pole", () => {
    expect((rateFromLatitude(90) - rateFromLatitude(0)) / 60).toBeCloseTo(3.8, 1);
  });
});
