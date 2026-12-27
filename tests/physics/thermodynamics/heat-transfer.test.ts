import { describe, expect, it } from "vitest";
import {
  AIR_300K,
  CUP_AIR_AREA,
  CUP_BASE_AREA,
  CUP_HEAT_CAPACITY,
  RAYLEIGH_CRITICAL,
  SKIN_EFFUSIVITY,
  STEFAN_BOLTZMANN,
  SURFACE_RESISTANCE_INSIDE,
  SURFACE_RESISTANCE_OUTSIDE,
  THERMAL_MATERIALS,
  combinedConvection,
  contactEnergy,
  contactFlux,
  contactProfile,
  contactTemperature,
  coolingTimeConstant,
  cupCoolingRun,
  cupLosses,
  diffusivity,
  effusivity,
  erf,
  forcedConvectionAir,
  fourierFlux,
  naturalConvectionAir,
  netRadiation,
  newtonCooling,
  radiatedPower,
  radiationCoefficient,
  rayleighNumber,
  rollAmplitude,
  rollVelocity,
  sampleRun,
  seriesProfile,
  seriesResistance,
  slabPower,
  slabResistance,
  waterLayerOnsetDeltaT,
  waterLayerRayleigh,
} from "@/lib/physics/thermodynamics/heat-transfer";

describe("conduction", () => {
  it("Fourier's law sends heat down the gradient", () => {
    expect(fourierFlux(0.96, -5000)).toBeCloseTo(4800, 9);
    expect(fourierFlux(0.96, 5000)).toBeLessThan(0);
    expect(fourierFlux(401, 0)).toBeCloseTo(0, 12);
  });

  it("a bare 4 mm pane with 20 K across it would pass 4800 W per square metre", () => {
    expect(slabPower(0.96, 1, 20, 0.004)).toBeCloseTo(4800, 6);
    expect(slabPower(0.96, 1, 0, 0.004)).toBe(0);
    expect(() => slabPower(1, 1, 1, 0)).toThrow();
  });

  it("resistances in series add, and the drops share the difference in proportion", () => {
    const glass = slabResistance(0.004, 0.96);
    expect(glass).toBeCloseTo(0.0041667, 6);
    const rs = [SURFACE_RESISTANCE_INSIDE, glass, SURFACE_RESISTANCE_OUTSIDE];
    expect(seriesResistance(rs)).toBeCloseTo(0.174167, 6);
    const p = seriesProfile(rs, 20, 0);
    // U = 1/0.1742 = 5.74 W/(m²·K): the textbook value for single glazing (5.7).
    expect(p.power).toBeCloseTo(114.83, 2);
    expect(p.temperatures[1]).toBeCloseTo(5.07, 2); // inner glass surface
    expect(p.temperatures[2]).toBeCloseTo(4.59, 2);
    expect(p.temperatures[3]).toBe(0);
    // Each drop is power × resistance.
    expect(p.temperatures[0] - p.temperatures[1]).toBeCloseTo(p.power * 0.13, 9);
  });

  it("gives a flat profile and no flow for equal temperatures, and reverses with the sign", () => {
    expect(seriesProfile([0.13, 0.25, 0.04], 10, 10).power).toBe(0);
    expect(seriesProfile([0.13, 0.25, 0.04], 0, 20).power).toBeCloseTo(-47.619, 3);
  });

  it("100 mm of expanded polystyrene on a 200 mm brick wall cuts the flow about eightfold", () => {
    const bare = seriesProfile([0.13, 0.2 / 0.8, 0.04], 20, 0).power;
    const clad = seriesProfile([0.13, 0.2 / 0.8, 0.1 / 0.033, 0.04], 20, 0).power;
    expect(bare).toBeCloseTo(47.62, 2);
    expect(clad).toBeCloseTo(5.797, 3);
    expect(bare / clad).toBeCloseTo(8.2, 1);
  });
});

describe("effusivity and contact", () => {
  it("matches published effusivities", () => {
    // en.wikipedia.org/wiki/Thermal_effusivity: copper 36.9, aluminium 23.7, cork 0.1 (kW·s^½/(m²·K)).
    expect(effusivity(THERMAL_MATERIALS.copper) / 1000).toBeCloseTo(36.9, 0);
    expect(effusivity(THERMAL_MATERIALS.aluminium) / 1000).toBeCloseTo(23.7, 0);
    expect(effusivity(THERMAL_MATERIALS.cork) / 1000).toBeCloseTo(0.1, 1);
    const pine = effusivity(THERMAL_MATERIALS.wood) / 1000;
    expect(pine).toBeGreaterThan(0.36);
    expect(pine).toBeLessThan(0.66);
    expect(diffusivity(THERMAL_MATERIALS.copper)).toBeCloseTo(1.16e-4, 6);
  });

  it("steel at 20 °C pulls skin at 33 °C to 21 °C; wood leaves it near 29 °C", () => {
    const steel = contactTemperature(33, SKIN_EFFUSIVITY, 20, effusivity(THERMAL_MATERIALS.steel));
    const wood = contactTemperature(33, SKIN_EFFUSIVITY, 20, effusivity(THERMAL_MATERIALS.wood));
    expect(steel).toBeCloseTo(20.92, 2);
    expect(wood).toBeCloseTo(29.34, 2);
  });

  it("has the right limits", () => {
    expect(contactTemperature(33, 1000, 33, 13000)).toBeCloseTo(33, 12);
    expect(contactTemperature(33, 1000, 20, 1000)).toBeCloseTo(26.5, 12);
    expect(contactTemperature(33, 1000, 20, 1e12)).toBeCloseTo(20, 6);
    expect(contactTemperature(33, 1000, 20, 0)).toBeCloseTo(33, 12);
  });

  it("flux falls as 1/√t and the energy is its integral", () => {
    const e = effusivity(THERMAL_MATERIALS.steel);
    const q1 = contactFlux(33, SKIN_EFFUSIVITY, 20, e, 1);
    expect(q1).toBeCloseTo(6815, 0);
    expect(contactFlux(33, SKIN_EFFUSIVITY, 20, e, 4)).toBeCloseTo(q1 / 2, 6);
    expect(contactFlux(20, SKIN_EFFUSIVITY, 33, e, 1)).toBeCloseTo(-q1, 6);
    // ∫₀ᵗ q dt = 2 q(t) t
    expect(contactEnergy(33, SKIN_EFFUSIVITY, 20, e, 4)).toBeCloseTo(2 * (q1 / 2) * 4, 6);
    // The flux equals e_material (T_c − T_material)/√(πt): what the material takes in.
    const tc = contactTemperature(33, SKIN_EFFUSIVITY, 20, e);
    expect((e * (tc - 20)) / Math.sqrt(Math.PI)).toBeCloseTo(q1, 6);
  });

  it("erf and the temperature profile", () => {
    expect(erf(0)).toBeCloseTo(0, 7);
    expect(erf(0.5)).toBeCloseTo(0.5204999, 6);
    expect(erf(1)).toBeCloseTo(0.8427008, 6);
    expect(erf(-1)).toBeCloseTo(-0.8427008, 6);
    expect(contactProfile(20, 21, 1e-5, 0, 1)).toBeCloseTo(21, 6);
    expect(contactProfile(20, 21, 1e-5, 1, 1)).toBeCloseTo(20, 6);
    // At depth 2√(αt)·0.5 the change is erf(0.5) of the way back to the start.
    expect(contactProfile(20, 21, 1e-5, Math.sqrt(1e-5), 1)).toBeCloseTo(21 - 0.5205, 4);
    expect(contactProfile(20, 21, 1e-5, 0.01, 0)).toBe(20);
  });
});

describe("radiation", () => {
  it("a black square metre at 300 K radiates 459 W", () => {
    expect(STEFAN_BOLTZMANN).toBe(5.670374419e-8);
    expect(radiatedPower(1, 1, 300)).toBeCloseTo(459.3, 1);
  });

  it("net power vanishes at equal temperatures and changes sign below them", () => {
    expect(netRadiation(0.9, 2, 300, 300)).toBe(0);
    expect(netRadiation(0.9, 2, 280, 300)).toBeLessThan(0);
    // An unclothed person: 1.8 m², ε = 0.97, skin 33 °C, walls 20 °C.
    expect(netRadiation(0.97, 1.8, 306.15, 293.15)).toBeCloseTo(138.6, 1);
  });

  it("the linear coefficient is exact and tends to 4εσT³", () => {
    const h = radiationCoefficient(0.92, 353.15, 293.15);
    expect(h * 60).toBeCloseTo(netRadiation(0.92, 1, 353.15, 293.15), 9);
    expect(radiationCoefficient(1, 300, 300)).toBeCloseTo(4 * STEFAN_BOLTZMANN * 300 ** 3, 12);
    expect(radiationCoefficient(1, 300, 300)).toBeCloseTo(6.124, 3);
  });

  it("gives the Earth 255 K from the solar constant and an albedo of 0.3", () => {
    const absorbed = (1361 / 4) * 0.7;
    expect((absorbed / STEFAN_BOLTZMANN) ** 0.25).toBeCloseTo(254.6, 1);
  });
});

describe("convection", () => {
  it("Rayleigh number of a water layer, by hand", () => {
    // 9.80665 × 2.07e-4 × 1 × (0.005)³ / (1.0035e-6 × 1.43e-7) = 1768
    expect(waterLayerRayleigh(1, 0.005)).toBeCloseTo(1768.3, 0);
    expect(rayleighNumber(9.80665, 2.07e-4, 1, 0.005, 1.0035e-6, 1.43e-7)).toBeCloseTo(1768.3, 0);
    expect(waterLayerRayleigh(1, 0.005, 0)).toBe(0);
    expect(waterLayerRayleigh(0, 0.005)).toBe(0);
  });

  it("onset: about 1 K across 5 mm of water, and never without gravity", () => {
    expect(waterLayerOnsetDeltaT(0.005)).toBeCloseTo(0.966, 3);
    expect(waterLayerOnsetDeltaT(0.002)).toBeCloseTo(15.09, 2);
    expect(waterLayerOnsetDeltaT(0.005, 0)).toBe(Infinity);
    expect(waterLayerRayleigh(waterLayerOnsetDeltaT(0.004), 0.004)).toBeCloseTo(RAYLEIGH_CRITICAL, 6);
  });

  it("rolls stand still up to the threshold and then start from zero", () => {
    expect(rollAmplitude(0)).toBe(0);
    expect(rollAmplitude(RAYLEIGH_CRITICAL)).toBe(0);
    expect(rollAmplitude(2 * RAYLEIGH_CRITICAL)).toBeCloseTo(1, 12);
    expect(rollAmplitude(5 * RAYLEIGH_CRITICAL)).toBeCloseTo(2, 12);
  });

  it("roll flow stays between the plates, conserves volume and alternates", () => {
    expect(rollVelocity(0.3, 0).vz).toBeCloseTo(0, 12);
    expect(rollVelocity(0.3, 1).vz).toBeCloseTo(0, 12);
    // Rising at x = 1 (between rolls 1 and 2), sinking at x = 0 and x = 2.
    expect(rollVelocity(1, 0.5).vz).toBeGreaterThan(0);
    expect(rollVelocity(0, 0.5).vz).toBeLessThan(0);
    expect(rollVelocity(2, 0.5).vz).toBeLessThan(0);
    // Divergence is zero (central differences).
    const h = 1e-5;
    const div =
      (rollVelocity(0.37 + h, 0.42).vx - rollVelocity(0.37 - h, 0.42).vx) / (2 * h) +
      (rollVelocity(0.37, 0.42 + h).vz - rollVelocity(0.37, 0.42 - h).vz) / (2 * h);
    expect(div).toBeCloseTo(0, 6);
  });

  it("air on a 9 cm wall: about 7 W/(m²·K) in still air, about 19 at 2 m/s", () => {
    const natural = naturalConvectionAir(60, 0.09, 323.15);
    expect(natural).toBeCloseTo(6.82, 2);
    // h grows slowly with the difference: close to ΔT^¼.
    expect(naturalConvectionAir(5, 0.09, 295.65)).toBeLessThan(0.65 * natural);
    const forced = forcedConvectionAir(2, 0.09);
    // 0.664 × √(2 × 0.09 / 1.568e-5) × 0.707^⅓ × 0.02624 / 0.09 = 18.5
    expect(forced).toBeCloseTo(18.49, 1);
    expect(forcedConvectionAir(0, 0.09)).toBe(0);
    expect(forcedConvectionAir(8, 0.09)).toBeCloseTo(2 * forced, 6);
    expect(combinedConvection(natural, 0)).toBeCloseTo(natural, 9);
    expect(combinedConvection(natural, forced)).toBeCloseTo(18.71, 1);
    expect(AIR_300K.prandtl).toBe(0.707);
  });
});

describe("Newton's law of cooling and the cup", () => {
  it("exponential approach", () => {
    expect(newtonCooling(80, 20, 600, 0)).toBe(80);
    expect(newtonCooling(80, 20, 600, 600)).toBeCloseTo(20 + 60 / Math.E, 9);
    expect(newtonCooling(80, 20, 600, 1e6)).toBeCloseTo(20, 9);
    expect(newtonCooling(5, 20, 600, 600)).toBeCloseTo(20 - 15 / Math.E, 9);
    expect(coolingTimeConstant(0.25, 4186, 10, 0.025)).toBeCloseTo(4186, 6);
  });

  it("the cup's geometry", () => {
    expect(CUP_AIR_AREA).toBeCloseTo(0.025624, 5);
    expect(CUP_BASE_AREA).toBeCloseTo(0.0044179, 6);
    expect(CUP_HEAT_CAPACITY).toBeCloseTo(1046.5, 9);
  });

  it("at 80 °C in a 20 °C room radiation and convection are about equal", () => {
    const l = cupLosses(80, { roomC: 20, emissivity: 0.92, airSpeed: 0 });
    expect(l.conduction).toBeCloseTo(2.28, 2); // 0.043 × 0.004418 × 60 / 0.005
    expect(l.convection).toBeCloseTo(10.49, 1);
    expect(l.radiation).toBeCloseTo(10.92, 1);
    expect(l.total).toBeCloseTo(l.conduction + l.convection + l.radiation, 12);
  });

  it("no flow at room temperature, inward flow below it", () => {
    const cond = { roomC: 20, emissivity: 0.92, airSpeed: 0 };
    expect(cupLosses(20, cond).total).toBe(0);
    const cold = cupLosses(5, cond);
    expect(cold.conduction).toBeLessThan(0);
    expect(cold.convection).toBeLessThan(0);
    expect(cold.radiation).toBeLessThan(0);
  });

  it("a polished cup loses a tenth of the radiation; a fan nearly triples convection", () => {
    const base = { roomC: 20, emissivity: 0.92, airSpeed: 0 };
    const dull = cupLosses(80, base);
    const shiny = cupLosses(80, { ...base, emissivity: 0.07 });
    expect(shiny.radiation / dull.radiation).toBeCloseTo(0.07 / 0.92, 9);
    expect(shiny.convection).toBe(dull.convection);
    const fan = cupLosses(80, { ...base, airSpeed: 2 });
    expect(fan.convection / dull.convection).toBeCloseTo(2.74, 1);
    expect(fan.radiation).toBe(dull.radiation);
  });

  it("the run conserves energy and does not depend on the step", () => {
    const cond = { roomC: 20, emissivity: 0.92, airSpeed: 0 };
    const run = cupCoolingRun(80, cond, 5400);
    const end = run.tea.length - 1;
    const lost = run.conduction[end] + run.convection[end] + run.radiation[end];
    expect(lost).toBeCloseTo(CUP_HEAT_CAPACITY * (80 - run.tea[end]), 3);
    expect(cupCoolingRun(80, cond, 5400, 2000).tea[2000]).toBeCloseTo(run.tea[end], 6);
    expect(run.tea[end]).toBeCloseTo(30.59, 1);
    for (let i = 1; i <= end; i++) expect(run.tea[i]).toBeLessThan(run.tea[i - 1]);
    expect(sampleRun(run.tea, run.dt, 0)).toBe(80);
    expect(sampleRun(run.tea, run.dt, 1e9)).toBeCloseTo(run.tea[end], 9);
  });

  it("cools more slowly than the exponential with the same first slope", () => {
    const cond = { roomC: 20, emissivity: 0.92, airSpeed: 0 };
    const run = cupCoolingRun(80, cond, 5400);
    const tau = 1 / run.newtonRate;
    expect(tau / 60).toBeCloseTo(44.2, 1);
    const real60 = sampleRun(run.tea, run.dt, 3600);
    const newton60 = newtonCooling(80, 20, tau, 3600);
    expect(real60).toBeCloseTo(37.96, 1);
    expect(newton60).toBeCloseTo(35.43, 1);
    // First slope agrees.
    expect((80 - run.tea[1]) / run.dt).toBeCloseTo(60 * run.newtonRate, 3);
    // In a fan's draught the coefficient hardly changes, so the two stay closer.
    const fan = cupCoolingRun(80, { ...cond, airSpeed: 3 }, 5400);
    const gapFan = sampleRun(fan.tea, fan.dt, 1800) - newtonCooling(80, 20, 1 / fan.newtonRate, 1800);
    const gapStill = sampleRun(run.tea, run.dt, 1800) - newtonCooling(80, 20, tau, 1800);
    expect(gapFan).toBeGreaterThan(0);
    expect(gapFan).toBeLessThan(gapStill);
  });

  it("a cup at room temperature stays there", () => {
    const run = cupCoolingRun(20, { roomC: 20, emissivity: 0.92, airSpeed: 0 }, 600, 10);
    expect(run.tea[10]).toBe(20);
    expect(run.newtonRate).toBe(0);
  });
});
