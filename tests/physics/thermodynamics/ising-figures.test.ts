import { describe, expect, it } from "vitest";
import {
  COOLING,
  COOLING_TEMPERATURES,
  LOOP_BALANCE_TEMPERATURE,
  chainBalanceLength,
  chainCorrelationLength,
  chainRmsMagnetization,
  chainRelaxationSweeps,
  chainWallFreeEnergy,
  chainWallShare,
  countWalls,
  createCoolingRun,
  loopWallFreeEnergy,
  randomResidue,
  squareCorrelationLength,
  squareRegime,
  sweepAt,
} from "@/lib/physics/thermodynamics/ising-figures";
import {
  TC_2D,
  computeEnergy,
  computeMagnetization,
  createIsingState,
  onsagerMagnetization,
} from "@/lib/physics/thermodynamics/ising";
import { createLattice1D, createLattice2D } from "@/lib/physics/thermodynamics/lattice";
import { createRng } from "@/lib/physics/thermodynamics/random";

const at = (temperature: number) => ({ j: 1, h: 0, temperature });

describe("the chain", () => {
  it("has the correlation length and wall share of the page at T = 0.4", () => {
    expect(chainCorrelationLength(0.4)).toBeCloseTo(74.2, 1);
    expect(1 / chainWallShare(0.4)).toBeCloseTo(149.4, 1);
    // 2400 spins hold about 16 walls.
    expect(2400 * chainWallShare(0.4)).toBeCloseTo(16.06, 1);
  });

  it("ties the two together: neighbours agree on average by tanh(J/kT) = 1 − 2p", () => {
    for (const T of [0.4, 1, 3]) expect(1 - 2 * chainWallShare(T)).toBeCloseTo(Math.tanh(1 / T), 12);
  });

  it("simulates the exact wall share and magnetisation", () => {
    const T = 0.8;
    const rng = createRng(5);
    const s = createIsingState(createLattice1D(2400), at(T), rng);
    for (let i = 0; i < 1500; i++) sweepAt(s, T, rng);
    let walls = 0;
    let m2 = 0;
    const n = 6000;
    for (let i = 0; i < n; i++) {
      sweepAt(s, T, rng);
      walls += countWalls(s.spins) / 2400;
      m2 += (s.magnetization / 2400) ** 2;
    }
    expect(walls / n / chainWallShare(T)).toBeCloseTo(1, 1);
    expect(Math.sqrt(m2 / n) / chainRmsMagnetization(T, 2400)).toBeGreaterThan(0.85);
    expect(Math.sqrt(m2 / n) / chainRmsMagnetization(T, 2400)).toBeLessThan(1.15);
  });

  it("counts walls on a ring, always an even number", () => {
    expect(countWalls([1, 1, 1])).toBe(0);
    expect(countWalls([1, -1, -1, 1])).toBe(2);
  });

  it("forgets its magnetisation more slowly in the cold", () => {
    expect(chainRelaxationSweeps(0.4)).toBeCloseTo(11013.7, 0);
    expect(chainRelaxationSweeps(4)).toBeLessThan(2);
  });
});

describe("a wall", () => {
  it("costs free energy in a short chain and gains it in a long one", () => {
    expect(chainWallFreeEnergy(0.4, 120)).toBeCloseTo(0.085, 3);
    expect(chainWallFreeEnergy(0.4, 2400)).toBeLessThan(-1.1);
    expect(chainBalanceLength(0.4)).toBeCloseTo(148.4, 1);
    expect(chainWallFreeEnergy(0.4, chainBalanceLength(0.4))).toBeCloseTo(0, 12);
  });

  it("on the lattice wins or loses at every length together", () => {
    expect(LOOP_BALANCE_TEMPERATURE).toBeCloseTo(2.062, 3);
    for (const steps of [4, 40]) {
      expect(loopWallFreeEnergy(1.9, steps)).toBeGreaterThan(0);
      expect(loopWallFreeEnergy(2.2, steps)).toBeLessThan(0);
    }
    expect(LOOP_BALANCE_TEMPERATURE).toBeLessThan(TC_2D);
  });
});

describe("the square lattice", () => {
  it("has a correlation length that diverges at T_c, twice as long above as below", () => {
    expect(squareCorrelationLength(TC_2D)).toBeGreaterThan(1e9);
    expect(squareCorrelationLength(TC_2D + 1e-4) / squareCorrelationLength(TC_2D - 1e-4)).toBeCloseTo(2, 2);
    expect(squareCorrelationLength(4)).toBeCloseTo(1.103, 3);
  });

  it("calls only a narrow band critical", () => {
    expect(squareRegime(TC_2D, 96)).toBe("critical");
    expect(squareRegime(2.36, 96)).toBe("disordered");
    expect(squareRegime(2.23, 96)).toBe("ordered");
  });

  it("agrees with the self-dual point tanh K = e^{−2K}", () => {
    expect(Math.tanh(1 / TC_2D)).toBeCloseTo(Math.exp(-2 / TC_2D), 12);
  });

  it("keeps its running totals exact in the fast sweep", () => {
    const rng = createRng(3);
    const s = createIsingState(createLattice2D(20, 20), at(2.3), rng);
    for (let i = 0; i < 50; i++) sweepAt(s, 2.3, rng);
    expect(s.energy).toBe(computeEnergy(s, at(2.3)));
    expect(s.magnetization).toBe(computeMagnetization(s));
  });
});

describe("the cooling run", () => {
  const cool = (side: number) => {
    const run = createCoolingRun(side, 27);
    while (!run.isDone()) run.advance(997);
    return run.means;
  };
  const small = cool(16);
  const middle = cool(32);
  const near = (T: number) => COOLING_TEMPERATURES.findIndex((t) => Math.abs(t - T) < 0.041);

  it("does not depend on how the sweeps are grouped", () => {
    const run = createCoolingRun(16, 27);
    while (!run.isDone()) run.advance(13);
    expect(run.means).toEqual(small);
    expect(run.means).toHaveLength(COOLING.points);
  });

  it("follows Onsager below T_c", () => {
    for (const T of [0.8, 1.2, 1.6, 2]) {
      const i = near(T);
      expect(Math.abs(middle[i] - onsagerMagnetization(COOLING_TEMPERATURES[i]))).toBeLessThan(0.03);
    }
  });

  it("leaves a tail above T_c that is far more than chance and shrinks with size", () => {
    const i = near(2.56);
    expect(middle[i]).toBeGreaterThan(5 * randomResidue(1024));
    expect(small[i]).toBeGreaterThan(middle[i]);
    // At T = 4 the correlations are short and the tail is within three times the residue of pure chance.
    expect(middle[0]).toBeLessThan(3 * randomResidue(1024));
  });
});
