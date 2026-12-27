import { describe, expect, it } from "vitest";
import {
  BIN,
  BOX,
  DIVIDER,
  ENERGY_ZJ,
  GasBox,
  KB,
  LEAD,
  NUDGE,
  PRESSURE_MN,
  SPECIES,
  SPREAD,
  discCrowding,
  speedDensity,
  thermalSpeed,
  type BoxSetup,
} from "./gas-box";

const base: BoxSetup = {
  gas: "argon", count: 80, temperature: 300, start: "all", partition: "out",
  reversal: "never", walls: "insulated", volume: 1, pistonSpeed: 50,
};
const make = (change: Partial<BoxSetup> = {}, seed = 1) => new GasBox({ ...base, ...change }, seed);

/** Average of `read` over samples `step` ps apart. */
function average(box: GasBox, until: number, step: number, read: (box: GasBox) => number): number {
  let sum = 0;
  let count = 0;
  for (let t = box.now + step; t <= until; t += step) {
    box.advance(t);
    sum += read(box);
    count++;
  }
  return sum / count;
}

/** Every disc is inside its walls and off every other. */
function inOrder(box: GasBox): boolean {
  for (let i = 0; i < box.n; i++) {
    const a = box.disc(i);
    const r = box.radius(i) - 1e-9;
    if (a.x < r || a.x > box.length - r || a.y < r || a.y > BOX.height - r) return false;
    for (let j = 0; j < i; j++) {
      const b = box.disc(j);
      if (Math.hypot(a.x - b.x, a.y - b.y) < box.radius(i) + box.radius(j) - 1e-9) return false;
    }
  }
  return true;
}

describe("units", () => {
  it("give the energy, speed and pressure of a gas at 300 K", () => {
    // k_B T = 4.14 × 10⁻²¹ J; √(k_B T/m) = 250 m/s for argon, 789 m/s for helium.
    expect(KB * 300 * ENERGY_ZJ).toBeCloseTo(4.142, 3);
    expect(thermalSpeed(300, SPECIES[0].mass) * 1000).toBeCloseTo(249.9, 0);
    expect(thermalSpeed(300, SPECIES[1].mass) * 1000).toBeCloseTo(789.4, 0);
    // 80 × 4.142 × 10⁻²¹ J over 288 nm² = 1.151 mN/m.
    expect(make().expectedPressure().ideal * PRESSURE_MN).toBeCloseTo(1.1505, 3);
  });

  it("use a speed law of area one with its peak at √(kT/m)", () => {
    const m = SPECIES[0].mass;
    const peak = thermalSpeed(300, m);
    let area = 0;
    for (let v = 0.0005; v < 3; v += 0.001) area += speedDensity(v, 300, m) * 0.001;
    expect(area).toBeCloseTo(1, 5);
    expect(speedDensity(peak, 300, m)).toBeGreaterThan(speedDensity(peak * 1.02, 300, m));
    expect(speedDensity(peak, 300, m)).toBeGreaterThan(speedDensity(peak * 0.98, 300, m));
  });

  it("raise the pressure of crowded discs as Henderson's formula says", () => {
    expect(discCrowding(0)).toBe(1);
    expect(discCrowding(0.1)).toBeCloseTo(1.00125 / 0.81, 12);
  });
});

describe("GasBox", () => {
  it("starts at the temperature asked for, whatever the gas and the parts", () => {
    for (const gas of ["argon", "helium", "mixed"] as const)
      for (const start of ["all", "half", "apart"] as const)
        for (const count of [10, 11, 120]) {
          const box = make({ gas, start, count });
          expect(box.temperature()).toBeCloseTo(300, 8);
          expect(inOrder(box)).toBe(true);
        }
    expect(make({ gas: "mixed", start: "apart" }).inA()).toEqual([40, 0]);
    expect(make({ gas: "mixed", start: "half" }).inA()).toEqual([40, 40]);
  });

  it("keeps its energy, and its discs in order, through thousands of collisions", () => {
    const box = make({ gas: "mixed" });
    for (let t = 0; t < 1000; t += 50) {
      box.advance(t);
      expect(inOrder(box)).toBe(true);
    }
    expect(box.collisions).toBeGreaterThan(3000);
    expect(box.energy() / box.energyAtStart).toBeCloseTo(1, 11);
    expect([box.heat, box.work]).toEqual([0, 0]);
  });

  it("keeps momentum and energy in a single collision of unequal discs", () => {
    const box = make({ gas: "mixed", count: 40 });
    const sums = () => {
      const p = { x: 0, y: 0, e: 0 };
      for (let i = 0; i < box.n; i++) {
        const d = box.disc(i);
        p.x += box.mass(i) * d.vx;
        p.y += box.mass(i) * d.vy;
        p.e += 0.5 * box.mass(i) * (d.vx ** 2 + d.vy ** 2);
      }
      return p;
    };
    const velocities = () => Array.from({ length: box.n }, (_, i) => box.disc(i).vx);
    let seen = 0;
    for (let t = 0.002; seen < 5 && t < 50; t += 0.002) {
      const before = { ...sums(), v: velocities(), hits: box.collisions };
      box.advance(t);
      const v = velocities();
      const changed = v.filter((x, i) => x !== before.v[i]).length;
      // Exactly one collision between discs and nothing at a wall: two velocities changed.
      if (box.collisions !== before.hits + 1 || changed !== 2) continue;
      const after = sums();
      if (Math.abs(after.y - before.y) > 1e-9) continue; // a disc also met the floor
      expect(after.x).toBeCloseTo(before.x, 9);
      expect(after.e).toBeCloseTo(before.e, 9);
      seen++;
    }
    expect(seen).toBe(5);
  });

  it("does not depend on how often it is asked", () => {
    const once = make({ gas: "mixed", walls: "bath", volume: 0.5, pistonSpeed: 200 });
    const often = make({ gas: "mixed", walls: "bath", volume: 0.5, pistonSpeed: 200 });
    once.advance(120);
    for (let t = 0; t <= 120; t += 0.37) often.advance(t);
    often.advance(120);
    for (const i of [0, 17, 79]) expect(often.disc(i)).toEqual(once.disc(i));
  });

  it("presses on its walls as N k T/A, corrected for the size of the discs", () => {
    for (const [gas, count] of [["argon", 20], ["argon", 80], ["helium", 80], ["mixed", 120]] as const) {
      const box = make({ gas, count });
      box.advance(100);
      const measured = average(box, 8000, 40, (b) => b.wallPressure());
      const { ideal, discs } = box.expectedPressure();
      expect(Math.abs(measured / discs - 1)).toBeLessThan(0.03);
      // Few small discs are nearly an ideal gas.
      if (count === 20) expect(Math.abs(measured / ideal - 1)).toBeLessThan(0.07);
    }
  });

  it("shares energy equally between light and heavy discs", () => {
    const box = make({ gas: "mixed" });
    box.advance(100);
    const helium = average(box, 20000, 20, (b) => b.meanEnergy(1));
    expect(Math.abs(helium / (KB * 300) - 1)).toBeLessThan(0.05);
  });

  it("fills the two-dimensional speed law", () => {
    const box = make();
    const seen = new Array(BIN.count).fill(0);
    let samples = 0;
    for (let t = 100; t < 8000; t += 10, samples++) {
      box.advance(t);
      for (let i = 0; i < box.n; i++) {
        const { vx, vy } = box.disc(i);
        seen[Math.floor(Math.hypot(vx, vy) / box.binWidth[0])]++;
      }
    }
    const m = SPECIES[0].mass;
    for (const b of [1, 3, 4, 6, 9]) {
      const w = box.binWidth[0];
      const law = Math.exp((-m * (b * w) ** 2) / (2 * KB * 300)) - Math.exp((-m * ((b + 1) * w) ** 2) / (2 * KB * 300));
      expect(Math.abs(seen[b] / (samples * box.n) / law - 1)).toBeLessThan(0.06);
    }
  });

  it("is brought to the temperature of its bath, and accounts for the heat", () => {
    const box = make({ walls: "bath" });
    box.configure({ ...base, walls: "bath", temperature: 600 });
    box.advance(500);
    expect(Math.abs(average(box, 12000, 10, (b) => b.temperature()) / 600 - 1)).toBeLessThan(0.04);
    expect(box.energy() - box.energyAtStart).toBeCloseTo(box.heat - box.work, 6);
    expect(box.work).toBe(0);
  });
});

describe("the piston", () => {
  const squeeze = (change: Partial<BoxSetup>) => {
    const box = make({ volume: 0.5, ...change });
    box.advance(LEAD + (0.5 * BOX.length * 1000) / (change.pistonSpeed ?? 50) + 1);
    return box;
  };

  it("stops where it is told and turns its work into heat motion", () => {
    const box = squeeze({ count: 20, pistonSpeed: 20 });
    expect(box.length).toBeCloseTo(12, 9);
    expect(box.pistonSpeed).toBe(0);
    expect(box.energy() - box.energyAtStart).toBeCloseTo(-box.work, 6);
    // γ = 2 for discs: half the area, twice the temperature, a little more for discs with a size.
    expect(box.temperature() / 600).toBeGreaterThan(0.93);
    expect(box.temperature() / 600).toBeLessThan(1.15);
  });

  it("heats the gas more when it moves fast", () => {
    expect(squeeze({ pistonSpeed: 1000 }).temperature()).toBeGreaterThan(1.5 * squeeze({ pistonSpeed: 50 }).temperature());
  });

  it("does the work of an isotherm when it is slow and the walls are a bath", () => {
    const box = squeeze({ count: 20, pistonSpeed: 20, walls: "bath" });
    // N k T ln 2 for points; the discs' own size adds a few per cent.
    const points = 20 * KB * 300 * Math.LN2;
    expect(-box.work / points).toBeGreaterThan(0.85);
    expect(-box.work / points).toBeLessThan(1.25);
  });

  it("gains nothing back when it is pulled away faster than the discs fly", () => {
    const box = make({ volume: 0.5, pistonSpeed: 100 });
    box.advance(200);
    const { work } = box;
    const t = box.temperature();
    box.configure({ ...base, volume: 1, pistonSpeed: 2000 });
    box.advance(210);
    expect(box.length).toBe(24);
    expect(Math.abs(box.work - work)).toBeLessThan(1e-9);
    expect(box.temperature()).toBeCloseTo(t, 8);
  });
});

describe("the partition", () => {
  it("holds the gas back until it is taken out, and then costs it no energy", () => {
    const box = make({ start: "half" });
    box.advance(LEAD - 0.01);
    expect(box.inA()).toEqual([80, 0]);
    expect(box.wallPressure(1)).toBe(0);
    box.advance(300);
    expect(box.inA()[0]).toBeGreaterThan(25);
    expect(box.inA()[0]).toBeLessThan(55);
    expect(box.temperature()).toBeCloseTo(300, 8);
  });

  it("can be put back during a run without trapping a disc", () => {
    const box = make({ start: "half" });
    box.advance(200);
    box.configure({ ...base, partition: "in" });
    box.advance(260);
    const held = box.inA()[0];
    for (let t = 260; t < 600; t += 20) {
      box.advance(t);
      expect(inOrder(box)).toBe(true);
      for (let i = 0; i < box.n; i++) expect(Math.abs(box.disc(i).x - DIVIDER)).toBeGreaterThan(box.radius(i) - 1e-9);
    }
    expect(box.inA()[0]).toBe(held);
  });

  it("lets a demon sort swift from slow, or herd all discs into B", () => {
    const sorted = make({ partition: "sort" });
    sorted.advance(200);
    expect(sorted.temperature("b")).toBeGreaterThan(2 * sorted.temperature("a"));
    expect(sorted.energy() / sorted.energyAtStart).toBeCloseTo(1, 11);
    expect(sorted.passed).toBeGreaterThan(0);
    const herded = make({ partition: "oneway" });
    herded.advance(400);
    expect(herded.inA()[0]).toBeLessThan(8);
  });
});

describe("Loschmidt's reversal", () => {
  const back = (change: Partial<BoxSetup>, seed = 1) => {
    const box = make({ start: "half", ...change }, seed);
    box.advance(LEAD + SPREAD);
    const spread = box.inA()[0];
    box.advance(LEAD + 2 * SPREAD);
    return { spread, returned: box.inA()[0] };
  };

  it("brings every disc back when it is exact", () => {
    for (const seed of [1, 2, 3]) {
      const { spread, returned } = back({ reversal: "exact" }, seed);
      expect(spread).toBeLessThan(55);
      expect(returned).toBe(80);
    }
  });

  it("loses the way after a small error", () => {
    expect(NUDGE).toBe(0.01);
    for (const seed of [1, 2, 3]) expect(back({ reversal: "nudged" }, seed).returned).toBeLessThan(72);
  });

  it("does not run back through a heat bath", () => {
    expect(back({ reversal: "exact", walls: "bath" }).returned).toBeLessThan(75);
  });
});
