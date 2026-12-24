import { describe, expect, it } from "vitest";
import {
  COORDINATION_1D,
  COORDINATION_2D,
  createLattice1D,
  createLattice2D,
  siteToXY,
  xyToSite,
} from "@/lib/physics/thermodynamics/lattice";
import {
  BETA_2D,
  TC_2D,
  acceptanceProbability,
  computeEnergy,
  computeMagnetization,
  createIsingState,
  flipEnergyDelta,
  ising1dEnergyPerSite,
  ising1dMagnetization,
  isingSweep,
  magnetizationPerSite,
  meanAbsMagnetization,
  onsagerMagnetization,
  type IsingParams,
} from "@/lib/physics/thermodynamics/ising";
import { createRng } from "@/lib/physics/thermodynamics/random";

describe("createLattice2D", () => {
  it("gives every site exactly four neighbours", () => {
    const l = createLattice2D(6, 5);
    expect(l.size).toBe(30);
    expect(l.neighbors.length).toBe(30 * COORDINATION_2D);
  });

  it("wraps at the edges — the lattice is a torus", () => {
    const l = createLattice2D(4, 4);
    // site 0 is the top-left corner; its left neighbour wraps to x = 3
    const o = 0;
    expect(l.neighbors[o + 1]).toBe(3); // left of (0,0) is (3,0)
    expect(l.neighbors[o + 3]).toBe(12); // up from (0,0) is (0,3)
  });

  it("makes the neighbour relation symmetric", () => {
    const l = createLattice2D(5, 7);
    for (let i = 0; i < l.size; i++) {
      for (let k = 0; k < COORDINATION_2D; k++) {
        const j = l.neighbors[i * COORDINATION_2D + k];
        // j must list i among its own neighbours
        const back = Array.from(
          l.neighbors.slice(j * COORDINATION_2D, (j + 1) * COORDINATION_2D),
        );
        expect(back).toContain(i);
      }
    }
  });

  it("never makes a site its own neighbour", () => {
    const l = createLattice2D(3, 3);
    for (let i = 0; i < l.size; i++) {
      for (let k = 0; k < COORDINATION_2D; k++) {
        expect(l.neighbors[i * COORDINATION_2D + k]).not.toBe(i);
      }
    }
  });

  it("round-trips coordinates and indices", () => {
    const l = createLattice2D(9, 4);
    for (const [x, y] of [[0, 0], [8, 3], [4, 2]]) {
      const i = xyToSite(l, x, y);
      expect(siteToXY(l, i)).toEqual({ x, y });
    }
    // and wraps out-of-range coordinates
    expect(xyToSite(l, 9, 0)).toBe(xyToSite(l, 0, 0));
    expect(xyToSite(l, -1, 0)).toBe(xyToSite(l, 8, 0));
  });

  it("rejects degenerate dimensions", () => {
    expect(() => createLattice2D(1, 5)).toThrow(RangeError);
    expect(() => createLattice2D(5, 1)).toThrow(RangeError);
    expect(() => createLattice2D(2.5, 5)).toThrow(RangeError);
  });
});

describe("createLattice1D", () => {
  it("builds a ring with two neighbours per site", () => {
    const c = createLattice1D(5);
    expect(c.neighbors.length).toBe(5 * COORDINATION_1D);
    expect(c.neighbors[0]).toBe(1); // right of 0
    expect(c.neighbors[1]).toBe(4); // left of 0 wraps
    expect(c.neighbors[4 * 2]).toBe(0); // right of 4 wraps
  });

  it("rejects a chain shorter than two sites", () => {
    expect(() => createLattice1D(1)).toThrow(RangeError);
  });
});

describe("exact results", () => {
  it("puts Onsager's T_c at 2.269 J/k_B", () => {
    expect(TC_2D).toBeCloseTo(2.269185, 5);
  });

  it("makes Onsager's magnetisation vanish exactly at and above T_c", () => {
    expect(onsagerMagnetization(TC_2D)).toBe(0);
    expect(onsagerMagnetization(TC_2D + 1e-9)).toBe(0);
    expect(onsagerMagnetization(3)).toBe(0);
    expect(onsagerMagnetization(TC_2D - 1e-6)).toBeGreaterThan(0);
  });

  it("saturates the magnetisation to 1 as T → 0", () => {
    expect(onsagerMagnetization(0.1)).toBeCloseTo(1, 6);
    expect(onsagerMagnetization(1)).toBeGreaterThan(0.99);
  });

  it("rises as (T_c − T)^{1/8} just below T_c", () => {
    // Measure the local log-log slope of m against (T_c − T).
    const d1 = 1e-6;
    const d2 = 1e-5;
    const m1 = onsagerMagnetization(TC_2D - d1);
    const m2 = onsagerMagnetization(TC_2D - d2);
    const slope = (Math.log(m2) - Math.log(m1)) / (Math.log(d2) - Math.log(d1));
    expect(slope).toBeCloseTo(BETA_2D, 2);
  });

  it("has an infinite slope at T_c — the onset is a wall, not a ramp", () => {
    // An eighth-root: 1% below T_c already reaches over half saturation.
    expect(onsagerMagnetization(TC_2D * 0.99)).toBeGreaterThan(0.5);
  });

  it("gives the 1D chain a smooth analytic energy and no magnetisation", () => {
    expect(ising1dEnergyPerSite(2)).toBeCloseTo(-Math.tanh(0.5), 10);
    // no kink anywhere: the second difference stays small across all T
    for (let T = 0.5; T < 5; T += 0.25) {
      const d2 =
        ising1dEnergyPerSite(T + 0.01) -
        2 * ising1dEnergyPerSite(T) +
        ising1dEnergyPerSite(T - 0.01);
      expect(Math.abs(d2)).toBeLessThan(0.01);
    }
    expect(ising1dMagnetization(0.01)).toBe(0);
    expect(ising1dMagnetization(10)).toBe(0);
  });

  it("rejects non-positive temperatures", () => {
    expect(() => onsagerMagnetization(0)).toThrow(RangeError);
    expect(() => ising1dEnergyPerSite(-1)).toThrow(RangeError);
    expect(() => ising1dMagnetization(0)).toThrow(RangeError);
  });
});

describe("energy bookkeeping", () => {
  const params: IsingParams = { j: 1, h: 0, temperature: 2.4 };

  it("computes a fully aligned lattice's energy as −2NJ", () => {
    // Each site has 4 neighbours, each bond counted once → 2N bonds, all +1.
    const l = createLattice2D(8, 8);
    const rng = createRng(1);
    const s = createIsingState(l, params, rng, "up");
    expect(s.energy).toBeCloseTo(-2 * s.size, 10);
    expect(s.magnetization).toBe(s.size);
    expect(magnetizationPerSite(s)).toBeCloseTo(1, 10);
  });

  it("adds the field term with the right sign", () => {
    const l = createLattice2D(6, 6);
    const withField: IsingParams = { j: 1, h: 0.5, temperature: 2 };
    const rng = createRng(2);
    const s = createIsingState(l, withField, rng, "up");
    // −2NJ from the bonds, −hN from the field
    expect(s.energy).toBeCloseTo(-2 * s.size - 0.5 * s.size, 10);
  });

  it("matches flipEnergyDelta against a full recompute", () => {
    const l = createLattice2D(7, 7);
    const rng = createRng(3);
    const p: IsingParams = { j: 1, h: 0.3, temperature: 2.2 };
    const s = createIsingState(l, p, rng, "random");
    for (const i of [0, 5, 17, 48]) {
      const predicted = flipEnergyDelta(s, i, p);
      const before = computeEnergy(s, p);
      s.spins[i] = -s.spins[i] as -1 | 1;
      const after = computeEnergy(s, p);
      s.spins[i] = -s.spins[i] as -1 | 1; // restore
      expect(after - before).toBeCloseTo(predicted, 10);
    }
  });

  it("keeps the incremental totals exact across thousands of flips", () => {
    // The whole simulator rests on this: energy and magnetisation are never
    // recomputed during a run, so any drift would be silent.
    const l = createLattice2D(16, 16);
    const rng = createRng(4);
    const p: IsingParams = { j: 1, h: 0.15, temperature: 2.5 };
    const s = createIsingState(l, p, rng, "random");
    for (let sweep = 0; sweep < 30; sweep++) isingSweep(s, p, rng);
    expect(s.energy).toBeCloseTo(computeEnergy(s, p), 8);
    expect(s.magnetization).toBe(computeMagnetization(s));
  });

  it("keeps magnetisation an integer within bounds", () => {
    const l = createLattice2D(10, 10);
    const rng = createRng(5);
    const p: IsingParams = { j: 1, h: 0, temperature: 3 };
    const s = createIsingState(l, p, rng, "random");
    for (let sweep = 0; sweep < 20; sweep++) {
      isingSweep(s, p, rng);
      expect(Number.isInteger(s.magnetization)).toBe(true);
      expect(Math.abs(s.magnetization)).toBeLessThanOrEqual(s.size);
    }
  });
});

describe("acceptanceProbability", () => {
  it("makes Glauber a smooth sigmoid, never 0 and never 1", () => {
    expect(acceptanceProbability(0, 2, "glauber")).toBeCloseTo(0.5, 10);
    expect(acceptanceProbability(-10, 2, "glauber")).toBeGreaterThan(0.99);
    expect(acceptanceProbability(10, 2, "glauber")).toBeLessThan(0.01);
    expect(acceptanceProbability(10, 2, "glauber")).toBeGreaterThan(0);
  });

  it("makes Metropolis accept every downhill move outright", () => {
    expect(acceptanceProbability(-1, 2, "metropolis")).toBe(1);
    expect(acceptanceProbability(0, 2, "metropolis")).toBe(1);
    expect(acceptanceProbability(2, 2, "metropolis")).toBeCloseTo(Math.exp(-1), 10);
  });

  it("accepts uphill moves more readily as temperature rises", () => {
    const cold = acceptanceProbability(2, 0.5, "glauber");
    const hot = acceptanceProbability(2, 10, "glauber");
    expect(hot).toBeGreaterThan(cold);
  });

  it("rejects a non-positive temperature", () => {
    expect(() => acceptanceProbability(1, 0)).toThrow(RangeError);
  });
});

describe("the 2D simulation reproduces Onsager", () => {
  it("orders below T_c and disorders above it", () => {
    const l = createLattice2D(24, 24);
    const rng = createRng(7);

    const cold = createIsingState(l, { j: 1, h: 0, temperature: 1.4 }, rng, "random");
    const mCold = meanAbsMagnetization(
      cold,
      { j: 1, h: 0, temperature: 1.4 },
      rng,
      400,
    );

    const hot = createIsingState(l, { j: 1, h: 0, temperature: 4 }, rng, "random");
    const mHot = meanAbsMagnetization(hot, { j: 1, h: 0, temperature: 4 }, rng, 400);

    expect(mCold).toBeGreaterThan(0.8); // ordered: one domain wins
    expect(mHot).toBeLessThan(0.25); // disordered: salt-and-pepper
    expect(mCold).toBeGreaterThan(mHot);
  });

  it("tracks Onsager's curve deep in the ordered phase", () => {
    const l = createLattice2D(24, 24);
    const rng = createRng(8);
    const p: IsingParams = { j: 1, h: 0, temperature: 1.6 };
    const s = createIsingState(l, p, rng, "up");
    const m = meanAbsMagnetization(s, p, rng, 400);
    // Onsager gives ~0.987 at T = 1.6; a finite lattice sits slightly under.
    expect(m).toBeGreaterThan(onsagerMagnetization(1.6) - 0.06);
    expect(m).toBeLessThan(onsagerMagnetization(1.6) + 0.06);
  });

  it("passes through an intermediate ⟨|m|⟩ near T_c", () => {
    const l = createLattice2D(24, 24);
    const rng = createRng(9);
    const p: IsingParams = { j: 1, h: 0, temperature: TC_2D };
    const s = createIsingState(l, p, rng, "random");
    const m = meanAbsMagnetization(s, p, rng, 500);
    // Critical: neither saturated nor zero — the finite lattice straddles.
    expect(m).toBeGreaterThan(0.2);
    expect(m).toBeLessThan(0.9);
  });

  it("drives magnetisation along a strong field regardless of start", () => {
    const l = createLattice2D(16, 16);
    const rng = createRng(10);
    const p: IsingParams = { j: 1, h: 1.5, temperature: 3 };
    const s = createIsingState(l, p, rng, "down");
    meanAbsMagnetization(s, p, rng, 300);
    expect(magnetizationPerSite(s)).toBeGreaterThan(0.5);
  });
});

describe("the 1D simulation reproduces Ising's thesis", () => {
  it("matches the exact energy per site, −J tanh(J/T)", () => {
    const chain = createLattice1D(400);
    const rng = createRng(11);
    for (const T of [1, 2, 4]) {
      const p: IsingParams = { j: 1, h: 0, temperature: T };
      const s = createIsingState(chain, p, rng, "random");
      for (let i = 0; i < 300; i++) isingSweep(s, p, rng); // equilibrate

      let acc = 0;
      const samples = 400;
      for (let i = 0; i < samples; i++) {
        isingSweep(s, p, rng);
        acc += s.energy / s.size;
      }
      expect(acc / samples).toBeCloseTo(ising1dEnergyPerSite(T), 1);
    }
  });

  it("never develops spontaneous order, at any temperature above zero", () => {
    // Ising's disappointing result: even at T = 0.8, well below the 2D T_c,
    // a chain cannot hold a magnetisation.
    const chain = createLattice1D(400);
    const rng = createRng(12);
    const p: IsingParams = { j: 1, h: 0, temperature: 0.8 };
    const s = createIsingState(chain, p, rng, "random");
    const m = meanAbsMagnetization(s, p, rng, 600);
    // A 2D lattice at this temperature would be pinned near 1.
    expect(m).toBeLessThan(0.5);
    expect(onsagerMagnetization(0.8)).toBeGreaterThan(0.99); // the contrast
  });
});

describe("meanAbsMagnetization guards", () => {
  it("rejects a bad sweep count or measurement window", () => {
    const l = createLattice2D(4, 4);
    const rng = createRng(13);
    const p: IsingParams = { j: 1, h: 0, temperature: 2 };
    const s = createIsingState(l, p, rng, "random");
    expect(() => meanAbsMagnetization(s, p, rng, 0)).toThrow(RangeError);
    expect(() => meanAbsMagnetization(s, p, rng, 10, 0)).toThrow(RangeError);
    expect(() => meanAbsMagnetization(s, p, rng, 10, 1.5)).toThrow(RangeError);
  });
});
