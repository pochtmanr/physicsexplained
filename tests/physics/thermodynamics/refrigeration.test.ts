import { describe, it, expect } from "vitest";
import {
  carnotEfficiency,
  carnotPVPath,
  type CarnotParams,
} from "@/lib/physics/thermodynamics/carnot";
import {
  fridgeCOPCarnot,
  heatPumpCOPCarnot,
  pumpCOPFromFridgeCOP,
  reverseCarnotHeats,
  reverseCarnotPVPath,
  reverseCarnotStates,
  workToLiftHeat,
  secondLawEfficiency,
  realisticCOP,
  refrigerantByKey,
  REFRIGERANT_CLASSES,
  VAPOUR_COMPRESSION_STAGES,
} from "@/lib/physics/thermodynamics/refrigeration";

// A domestic fridge: freezer at −18 °C, kitchen at 25 °C.
const T_FREEZER = 255.15;
const T_KITCHEN = 298.15;

const PARAMS: CarnotParams = {
  nMoles: 1,
  gamma: 5 / 3,
  tHot: T_KITCHEN,
  tCold: T_FREEZER,
  vStart: 1e-3,
  expansionRatio: 2,
};

describe("Carnot coefficients of performance", () => {
  it("COP_fridge = T_c/(T_h − T_c)", () => {
    expect(fridgeCOPCarnot(T_KITCHEN, T_FREEZER)).toBeCloseTo(
      T_FREEZER / (T_KITCHEN - T_FREEZER),
      9,
    );
  });

  it("COP_pump = T_h/(T_h − T_c)", () => {
    expect(heatPumpCOPCarnot(T_KITCHEN, T_FREEZER)).toBeCloseTo(
      T_KITCHEN / (T_KITCHEN - T_FREEZER),
      9,
    );
  });

  it("COP_pump = COP_fridge + 1 — the first law, read twice", () => {
    const fridge = fridgeCOPCarnot(T_KITCHEN, T_FREEZER);
    const pump = heatPumpCOPCarnot(T_KITCHEN, T_FREEZER);
    expect(pump).toBeCloseTo(fridge + 1, 9);
    expect(pumpCOPFromFridgeCOP(fridge)).toBeCloseTo(pump, 9);
  });

  it("a domestic heat pump beats resistive heating several times over", () => {
    // 20 °C indoors from 0 °C outdoors.
    const cop = heatPumpCOPCarnot(293.15, 273.15);
    expect(cop).toBeGreaterThan(14);
    // Even at half the Carnot ceiling it delivers >3 J per J of electricity,
    // against exactly 1 for a resistive heater.
    expect(realisticCOP(cop)).toBeGreaterThan(3);
  });

  it("the fridge ceiling collapses as the cold side approaches absolute zero", () => {
    expect(fridgeCOPCarnot(300, 100)).toBeGreaterThan(fridgeCOPCarnot(300, 10));
    expect(fridgeCOPCarnot(300, 1e-3)).toBeLessThan(1e-5);
  });

  it("the pump ceiling diverges as the gradient vanishes", () => {
    expect(heatPumpCOPCarnot(300, 299.999)).toBeGreaterThan(1e5);
  });

  it("rejects unphysical reservoirs", () => {
    expect(() => fridgeCOPCarnot(300, 300)).toThrow(RangeError);
    expect(() => fridgeCOPCarnot(300, 400)).toThrow(RangeError);
    expect(() => heatPumpCOPCarnot(-1, -2)).toThrow(RangeError);
    expect(() => heatPumpCOPCarnot(300, 0)).toThrow(RangeError);
  });
});

describe("the reverse Carnot cycle", () => {
  it("conserves energy: Q_h = Q_c + W", () => {
    const r = reverseCarnotHeats(PARAMS);
    expect(r.qHot).toBeCloseTo(r.qCold + r.workIn, 9);
  });

  it("every flow is positive — work in, heat lifted, heat dumped", () => {
    const r = reverseCarnotHeats(PARAMS);
    expect(r.qCold).toBeGreaterThan(0);
    expect(r.qHot).toBeGreaterThan(0);
    expect(r.workIn).toBeGreaterThan(0);
  });

  it("its COPs equal the temperature ceilings exactly", () => {
    const r = reverseCarnotHeats(PARAMS);
    expect(r.copFridge).toBeCloseTo(fridgeCOPCarnot(T_KITCHEN, T_FREEZER), 9);
    expect(r.copPump).toBeCloseTo(heatPumpCOPCarnot(T_KITCHEN, T_FREEZER), 9);
  });

  it("is the forward engine's efficiency turned upside down", () => {
    // η = W/Q_h for the engine; COP_pump = Q_h/W for the pump — reciprocals.
    const r = reverseCarnotHeats(PARAMS);
    const eta = carnotEfficiency(T_KITCHEN, T_FREEZER);
    expect(r.copPump).toBeCloseTo(1 / eta, 6);
  });

  it("traces the P–V loop counter-clockwise — the engine's path, reversed", () => {
    // Shoelace area over (V, P) with P plotted upward: positive for a
    // counter-clockwise traversal, negative for a clockwise one. The engine
    // runs clockwise (expanding hot, compressing cold); the fridge undoes it.
    const signedArea = (path: readonly { v: number; p: number }[]) => {
      let sum = 0;
      for (let i = 0; i < path.length; i++) {
        const a = path[i];
        const b = path[(i + 1) % path.length];
        sum += a.v * b.p - b.v * a.p;
      }
      return sum / 2;
    };

    const engine = signedArea(carnotPVPath(PARAMS));
    const fridge = signedArea(reverseCarnotPVPath(PARAMS));

    expect(engine).toBeLessThan(0); // clockwise
    expect(fridge).toBeGreaterThan(0); // counter-clockwise
    // Same loop, same enclosed area — only the direction of travel differs.
    expect(fridge).toBeCloseTo(-engine, 9);
  });

  it("visits the corners in refrigeration order: expand cold, compress hot", () => {
    const [s1, s2, s3, s4] = reverseCarnotStates(PARAMS);
    expect(s1.t).toBeCloseTo(T_KITCHEN, 6);
    expect(s2.t).toBeCloseTo(T_FREEZER, 6); // after adiabatic expansion
    expect(s3.t).toBeCloseTo(T_FREEZER, 6); // absorbing Q_c
    expect(s4.t).toBeCloseTo(T_KITCHEN, 6); // after adiabatic compression
    // The cold isotherm expands (volume grows) — that is where heat comes in.
    expect(s3.v).toBeGreaterThan(s2.v);
  });
});

describe("sizing a real device", () => {
  it("W = Q_c/COP", () => {
    expect(workToLiftHeat(1000, 4)).toBeCloseTo(250, 9);
  });

  it("a real fridge does about half of Carnot", () => {
    const ceiling = fridgeCOPCarnot(T_KITCHEN, T_FREEZER);
    const real = realisticCOP(ceiling);
    expect(secondLawEfficiency(real, ceiling)).toBeCloseTo(0.5, 9);
    expect(real).toBeLessThan(ceiling);
  });

  it("rejects impossible inputs", () => {
    expect(() => workToLiftHeat(100, 0)).toThrow(RangeError);
    expect(() => workToLiftHeat(-1, 4)).toThrow(RangeError);
    expect(() => secondLawEfficiency(2, 0)).toThrow(RangeError);
    expect(() => realisticCOP(5, 0)).toThrow(RangeError);
    expect(() => realisticCOP(5, 1.5)).toThrow(RangeError);
  });
});

describe("the vapour-compression loop", () => {
  it("is a closed cycle — each stage hands its phase to the next", () => {
    for (let i = 0; i < VAPOUR_COMPRESSION_STAGES.length; i++) {
      const here = VAPOUR_COMPRESSION_STAGES[i];
      const next =
        VAPOUR_COMPRESSION_STAGES[(i + 1) % VAPOUR_COMPRESSION_STAGES.length];
      expect(next.phaseIn, `${here.stage} → ${next.stage}`).toBe(here.phaseOut);
      expect(next.tInC, `${here.stage} → ${next.stage}`).toBeCloseTo(here.tOutC, 6);
    }
  });

  it("the two phase changes sit on opposite sides of the loop", () => {
    const condenser = VAPOUR_COMPRESSION_STAGES.find((s) => s.stage === "condenser")!;
    const evaporator = VAPOUR_COMPRESSION_STAGES.find((s) => s.stage === "evaporator")!;
    expect(condenser.phaseIn).toBe("vapour");
    expect(condenser.phaseOut).toBe("liquid");
    expect(evaporator.phaseOut).toBe("vapour");
    // Condensing happens hot (to dump heat), evaporating cold (to absorb it).
    expect(condenser.tInC).toBeGreaterThan(evaporator.tInC);
  });

  it("the compressor is the hot end and the throttle the cold end", () => {
    const compressor = VAPOUR_COMPRESSION_STAGES.find((s) => s.stage === "compressor")!;
    const throttle = VAPOUR_COMPRESSION_STAGES.find((s) => s.stage === "throttle")!;
    expect(compressor.tOutC).toBeGreaterThan(compressor.tInC); // work heats it
    expect(throttle.tOutC).toBeLessThan(throttle.tInC); // throttling cools it
  });
});

describe("refrigerant generations", () => {
  it("only CFCs deplete ozone", () => {
    for (const r of REFRIGERANT_CLASSES) {
      if (r.key === "cfc") expect(r.odp).toBeGreaterThan(0);
      else expect(r.odp).toBe(0);
    }
  });

  it("each generation lowers the warming potential of the last", () => {
    const [cfc, hfc, co2] = REFRIGERANT_CLASSES;
    expect(cfc.gwp).toBeGreaterThan(hfc.gwp);
    expect(hfc.gwp).toBeGreaterThan(co2.gwp);
    expect(co2.gwp).toBe(1); // CO₂ is the unit of the scale
  });

  it("looks up by key and rejects unknown ones", () => {
    expect(refrigerantByKey("hfc").example).toContain("R-134a");
    // @ts-expect-error — guarding the runtime path against a bad key
    expect(() => refrigerantByKey("r22")).toThrow(RangeError);
  });
});
