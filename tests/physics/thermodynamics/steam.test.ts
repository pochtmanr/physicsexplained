import { describe, expect, it } from "vitest";
import { rankineCycle, saturation, superheatedSteam } from "@/lib/physics/thermodynamics/steam";

const C = 273.15;

describe("saturated water and steam", () => {
  it.each([
    // Verification table of Wagner and Pruss (1993), kJ/kg and kJ/(kg K).
    [273.16, 0.000611786, 2500.5, 0, 9.154],
    [373.1243, 419.05, 2675.7, 1.307, 7.355],
    // NIST tables from IAPWS-95 (NISTIR 5078, Table 1): 45, 200, 310 °C.
    [45 + C, 188.43, 2582.4, 0.63861, 8.1633],
    [200 + C, 852.27, 2792.0, 2.3305, 6.4302],
    [310 + C, 1402.2, 2727.9, 3.351, 5.6244],
  ])("at %d K agrees with the published tables", (T, hl, hv, sl, sv) => {
    const s = saturation(T);
    expect(Math.abs(s.hLiquid / 1000 - hl)).toBeLessThan(1);
    expect(Math.abs(s.hVapour / 1000 - hv)).toBeLessThan(1.5);
    expect(Math.abs(s.sLiquid / 1000 - sl)).toBeLessThan(0.002);
    expect(Math.abs(s.sVapour / 1000 - sv)).toBeLessThan(0.003);
  });
  it("closes the dome at the critical point", () => {
    const s = saturation(647.096);
    expect(s.hLiquid).toBeCloseTo(s.hVapour, 0);
    expect(s.sLiquid / 1000).toBeCloseTo(4.41, 2);
  });
});

describe("superheated steam", () => {
  it("reproduces the verification values of IF97, table 15", () => {
    expect(superheatedSteam(300, 3500).h / 1000).toBeCloseTo(2549.91145, 4);
    expect(superheatedSteam(700, 3500).s / 1000).toBeCloseTo(10.1749996, 6);
    expect(superheatedSteam(700, 30e6).h / 1000).toBeCloseTo(2631.49474, 4);
    expect(superheatedSteam(700, 30e6).s / 1000).toBeCloseTo(5.17540298, 6);
  });
  it("meets the saturation line within 1 kJ/kg up to 340 °C", () => {
    for (let c = 20; c <= 340; c += 20) {
      const s = saturation(c + C);
      expect(Math.abs(superheatedSteam(c + C, s.P * 0.99999).h - s.hVapour)).toBeLessThan(1000);
    }
  });
});

describe("rankineCycle", () => {
  const plant = rankineCycle({ boilerP: 10e6, steamT: 773.15, condenserT: 318.15 });
  it("gives the textbook state and efficiency for 10 MPa, 500 °C", () => {
    expect(plant.states[2].h / 1000).toBeCloseTo(3375.1, 0);
    expect(plant.states[2].s / 1000).toBeCloseTo(6.5995, 2);
    expect(plant.efficiency).toBeCloseTo(0.403, 2);
    expect(plant.pumpWork / plant.turbineWork).toBeLessThan(0.01);
  });
  it("balances, and equals 1 − T_c/T_mean while the exhaust is wet", () => {
    for (const steamT of [null, 623.15, 873.15]) {
      for (const boilerP of [1e6, 5e6, 16e6]) {
        for (const condenserT of [298.15, 373.15]) {
          const c = rankineCycle({ boilerP, steamT, condenserT });
          expect(c.heatIn - c.heatOut).toBeCloseTo(c.net, 3);
          expect(c.efficiency).toBeLessThan(1 - condenserT / c.states[2].T);
          if (c.dryness < 1) expect(c.efficiency).toBeCloseTo(1 - condenserT / c.meanT, 2);
        }
      }
    }
  });
  it("gains from pressure, superheat and a colder condenser", () => {
    const eta = (boilerP: number, steamT: number | null, condenserT: number) => rankineCycle({ boilerP, steamT, condenserT }).efficiency;
    expect(eta(16e6, 773, 318)).toBeGreaterThan(eta(5e6, 773, 318));
    expect(eta(10e6, 873, 318)).toBeGreaterThan(eta(10e6, null, 318));
    expect(eta(10e6, 773, 298)).toBeGreaterThan(eta(10e6, 773, 373));
  });
});
