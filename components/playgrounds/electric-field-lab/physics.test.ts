import { describe, expect, it } from "vitest";
import { EPSILON_0, K_COULOMB } from "@/lib/physics/constants";
import { electricFieldAtPoint } from "@/lib/physics/electric-field";
import { potentialAtPoint } from "@/lib/physics/electric-potential";
import { deflectElectron, electronAt } from "@/lib/physics/electron-deflection";
import { forceOnRealCharge } from "@/lib/physics/method-of-images";
import {
  PARTICLE,
  SCALE,
  WORLD,
  carry,
  cutBetween,
  field,
  inducedCharge,
  newtonError,
  potential,
  readProbe,
  readRing,
  runAt,
  runTrace,
  simulate,
  sourcesOf,
  speedFrom,
  type RunSetup,
} from "./physics";

const bench = SCALE.bench;
const nucleus = SCALE.nucleus;
const of = (charges: { x: number; y: number; q: number }[], plane = false, ball = bench.ball) => sourcesOf(charges, plane, ball);
const dipole = of([{ x: -3, y: 0, q: 3 }, { x: 3, y: 0, q: -3 }]);
const mixed = of([{ x: -3, y: 1, q: 3 }, { x: 2, y: -2, q: -1.5 }, { x: 4, y: 5, q: 4.5 }]);
/** Relative closeness. */
const near = (value: number, expected: number, share = 1e-9) => expect(Math.abs(value / expected - 1)).toBeLessThan(share);

describe("field and potential", () => {
  it("are Coulomb's for one charge: 3 nC at 3 cm gives 30.0 kV/m and 899 V", () => {
    const r = readProbe(of([{ x: 0, y: 0, q: 3 }]), bench, { x: 3, y: 0 }, 0.1)!;
    near(r.E, (K_COULOMB * 3e-9) / 0.03 ** 2);
    expect(r.E).toBeCloseTo(29958.5, 0);
    expect(r.V).toBeCloseTo(898.8, 1);
    expect(r.angle).toBe(0);
    near(r.F, 0.1e-9 * r.E);
  });

  it("agree with the shared functions in SI units", () => {
    const si = [{ x: -0.03, y: 0.01, q: 3e-9 }, { x: 0.02, y: -0.02, q: -1.5e-9 }, { x: 0.04, y: 0.05, q: 4.5e-9 }];
    const r = readProbe(mixed, bench, { x: 1.3, y: 2.1 }, 1)!;
    const e = electricFieldAtPoint(si, { x: 0.013, y: 0.021 });
    near(r.Ex, e.x);
    near(r.Ey, e.y);
    near(r.V, potentialAtPoint(si, { x: 0.013, y: 0.021 }));
  });

  it("of a dipole match the formulas on its axis and its bisector", () => {
    // Bisector: E = kqd/(y² + d²/4)^(3/2), along the axis. y = 4 cm, d = 6 cm: r = 5 cm.
    const up = readProbe(dipole, bench, { x: 0, y: 4 }, 1)!;
    near(up.E, (K_COULOMB * 3e-9 * 0.06) / 0.05 ** 3);
    expect(up.V).toBeCloseTo(0, 9);
    // Axis: E = kq (1/(x − d/2)² − 1/(x + d/2)²), towards the negative charge beyond it.
    const out = readProbe(dipole, bench, { x: 9, y: 0 }, 1)!;
    near(out.Ex, K_COULOMB * 3e-9 * (1 / 0.12 ** 2 - 1 / 0.06 ** 2));
  });

  it("obey E = −∇V", () => {
    const h = 1e-4;
    for (const [x, y] of [[0, 0], [1.7, 3.1], [-5, -2], [3, 4]]) {
      const e = field(mixed, x, y);
      expect(e.x).toBeCloseTo(-(potential(mixed, x + h, y) - potential(mixed, x - h, y)) / (2 * h), 6);
      expect(e.y).toBeCloseTo(-(potential(mixed, x, y + h) - potential(mixed, x, y - h)) / (2 * h), 6);
    }
  });

  it("turn the force round for a negative test charge, and read nothing on a charge", () => {
    const r = readProbe(dipole, bench, { x: 0, y: 0 }, -0.5)!;
    expect(r.angle).toBe(0);
    expect(r.forceAngle).toBe(180);
    expect(readProbe(dipole, bench, { x: -3, y: 0.1 }, 1)).toBeNull();
    expect(readProbe(of([]), bench, { x: 0, y: 0 }, 1)).toMatchObject({ E: 0, V: 0, angle: null, forceAngle: null });
  });

  it("leave out charges of zero", () => {
    expect(of([{ x: 0, y: 0, q: 0 }]).real).toBe(0);
  });
});

describe("grounded plane", () => {
  const over = of([{ x: 0, y: -1, q: 3 }, { x: 5, y: 2, q: -2 }], true);
  it("is at zero volts, with the field at right angles and none below", () => {
    for (const x of [-8, 0, 3.3, 9]) {
      expect(potential(over, x, WORLD.plane + 1e-9)).toBeCloseTo(0, 7);
      expect(field(over, x, WORLD.plane + 1e-9).x).toBeCloseTo(0, 7);
      expect(field(over, x, WORLD.plane - 1)).toEqual({ x: 0, y: 0 });
      expect(potential(over, x, WORLD.plane - 1)).toBe(0);
    }
  });
  it("has 2kq/d² under a charge and takes up the opposite charge", () => {
    const one = of([{ x: 0, y: -1, q: 3 }], true);
    near(readProbe(one, bench, { x: 0, y: WORLD.plane + 1e-6 }, 1)!.E, (2 * K_COULOMB * 3e-9) / 0.04 ** 2, 1e-5);
    near(inducedCharge(one, bench), -3e-9);
    near(inducedCharge(over, bench), -1e-9);
    // The 12.6 µN of the preset's story.
    expect(Math.abs(forceOnRealCharge(3e-9, 0.04)) * 1e6).toBeCloseTo(12.64, 2);
  });
});

describe("voltage and work", () => {
  it("are q(V_B − V_A), and the graph of the cut adds up to the voltage", () => {
    const [a, b] = [{ x: -1, y: 4 }, { x: 6, y: 1 }];
    const [ra, rb] = [readProbe(dipole, bench, a, 0.5)!, readProbe(dipole, bench, b, 0.5)!];
    const { voltage, work } = carry(ra, rb, bench, 0.5);
    near(voltage, ra.V - rb.V);
    near(work, -0.5e-9 * voltage);
    const cut = cutBetween(dipole, bench, a, b, 2000);
    let sum = 0;
    for (let i = 1; i < cut.length; i++) sum += ((cut[i].E + cut[i - 1].E) / 2) * (cut[i].s - cut[i - 1].s) * bench.length;
    near(sum, voltage, 1e-4);
    near(cut[0].V, ra.V);
  });
  it("breaks the curves on a charge, and has no cut of no length", () => {
    const cut = cutBetween(dipole, bench, { x: -6, y: 0 }, { x: 6, y: 0 });
    expect(cut.some((p) => Number.isNaN(p.V))).toBe(true);
    expect(cutBetween(dipole, bench, { x: 1, y: 1 }, { x: 1, y: 1 })).toEqual([]);
  });
});

describe("Gaussian sphere", () => {
  it("has the flux that a sum over its whole surface in space gives", () => {
    const ring = { x: -1, y: 0.5, r: 4 };
    // Points spread evenly over the sphere; the third coordinate is out of the picture.
    const n = 200_000;
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const nz = 1 - (2 * i + 1) / n;
      const rho = Math.sqrt(1 - nz * nz);
      const turn = i * Math.PI * (3 - Math.sqrt(5));
      const [nx, ny] = [rho * Math.cos(turn), rho * Math.sin(turn)];
      for (let k = 0; k < mixed.data.length; k += 3) {
        const [dx, dy, dz] = [ring.x + ring.r * nx - mixed.data[k], ring.y + ring.r * ny - mixed.data[k + 1], ring.r * nz];
        sum += (mixed.data[k + 2] * (dx * nx + dy * ny + dz * nz)) / Math.hypot(dx, dy, dz) ** 3;
      }
    }
    const numeric = (sum / n) * 4 * Math.PI * ring.r ** 2 * bench.volts * bench.length;
    const { inside, flux } = readRing(mixed, bench, ring);
    near(inside, 1.5e-9);
    near(flux, 1.5e-9 / EPSILON_0);
    near(numeric, flux, 1e-3);
  });
  it("has none without charge inside, though the field on it is not zero", () => {
    const r = readRing(dipole, bench, { x: 0, y: 5, r: 2 });
    expect(r.flux).toBe(0);
    expect(r.range![0]).toBeGreaterThan(0);
    expect(readRing(dipole, bench, { x: -5, y: 0, r: 2 }).range).toBeNull();
    // Alone and centred, the field is the same all round.
    const even = readRing(of([{ x: 0, y: 0, q: 3 }]), bench, { x: 0, y: 0, r: 3 }).range!;
    near(even[0], even[1]);
  });
});

describe("test particle", () => {
  const go = (change: Partial<RunSetup> = {}, sources = dipole, scale = bench) =>
    simulate(sources, scale, { particle: "proton", start: { x: 0, y: 4 }, launch: 0, heading: 0, ...change });

  it("starts with the speed its voltage gives: an electron through 2229 V has 2.80 × 10⁷ m/s", () => {
    expect(speedFrom("electron", 2229) / 1e7).toBeCloseTo(2.8, 3);
    const run = go({ particle: "electron", launch: 2229, heading: 90 });
    const m = runAt(run, dipole, bench, 0);
    near(m.speed, speedFrom("electron", 2229));
    expect(m.vx / m.vy).toBeCloseTo(0, 9);
    near(m.Fx, -PARTICLE.electron.charge * -(K_COULOMB * 3e-9 * 0.06) / 0.05 ** 3);
  });

  it("keeps its energy through long and close passages", () => {
    const cases = [
      go(),
      go({ particle: "electron", start: { x: -5, y: 2 }, launch: 200, heading: 30 }),
      go({ particle: "alpha", start: { x: 1, y: 2.5 } }),
      go({ particle: "dust", start: { x: 3, y: 5 }, launch: 50, heading: -120 }),
    ];
    for (const run of cases) {
      const trace = runTrace(run, dipole, bench, 997);
      const top = Math.max(...trace.map((p) => p.moment.kinetic));
      for (const p of trace) expect(Math.abs(p.moment.total - trace[0].moment.total) / top).toBeLessThan(2e-6);
    }
  });

  it("falls to a charge from rest with K = −ΔU, and stops at its ball", () => {
    const one = of([{ x: 0, y: 0, q: -2 }]);
    const run = go({ start: { x: 5, y: 0 } }, one);
    expect(run.end).toBe("charge");
    const m = runAt(run, one, bench, run.duration);
    expect(Math.hypot(m.x, m.y)).toBeCloseTo(bench.ball, 6);
    near(m.kinetic, K_COULOMB * PARTICLE.proton.charge * 2e-9 * (1 / 0.0015 - 1 / 0.05), 1e-5);
  });

  it("bends an electron by the 5.3 mm of the deflection example on the electric field page", () => {
    // Plates 4 cm long and 2 cm apart at 300 V: 15 kV/m. Here two huge charges 20 m away on either side make that field.
    const D = 2000;
    const q = ((1.5e4 * bench.length) / bench.volts) * (D * D / 2);
    const even = of([{ x: 0, y: D, q }, { x: 0, y: -D, q: -q }]);
    const run = go({ particle: "electron", start: { x: -2, y: 0 }, launch: 1140 }, even);
    const page = deflectElectron({ accelVoltage: 1140, plateVoltage: 300, plateLength: 0.04, gap: 0.02, screenDistance: 0.1 });
    const time = 0.04 / speedFrom("electron", 1140);
    const m = runAt(run, even, bench, time);
    expect(m.x).toBeCloseTo(2, 4);
    near((m.y * bench.length) / electronAt(page, time).y, 1, 1e-4);
    expect(m.y * 10).toBeCloseTo(5.3, 1);
  });

  it("turns back at kq₁q₂/E when it runs straight at a nucleus", () => {
    const gold = of([{ x: 0, y: 0, q: 79 }], false, nucleus.ball);
    const run = go({ particle: "alpha", start: { x: -10, y: 0 }, launch: 2.71e6 }, gold, nucleus);
    const start = runAt(run, gold, nucleus, 0);
    near(run.closest!.distance, (K_COULOMB * PARTICLE.alpha.charge * 79 * PARTICLE.proton.charge) / start.total, 1e-5);
    expect(run.end).toBe("edge");
    expect(runAt(run, gold, nucleus, run.duration).x).toBeLessThan(-10);
  });

  it("is turned by Rutherford's angle, tan(θ/2) = (kq₁q₂/2K)/b, from far away", () => {
    // From 14 length units the pull of the far part of the way is still missing, so a fast particle and a weak charge.
    const light = of([{ x: 0, y: 0, q: 3 }], false, 0.01);
    const run = go({ particle: "alpha", start: { x: -10, y: 0.5 }, launch: 1e7 }, light, nucleus);
    const m = runAt(run, light, nucleus, run.duration);
    const expected = 2 * Math.atan((K_COULOMB * 3 * PARTICLE.proton.charge) / (2 * 1e7) / 0.5e-14);
    // The missing parts beyond ±10 and ±14 units are of the order (b/x)²/4.
    expect(Math.abs(Math.atan2(m.vy, m.vx) / expected - 1)).toBeLessThan(0.01);
  });

  it("follows one path for every positive particle brought through one voltage", () => {
    const [p, d] = [go({ launch: 300, heading: 60 }), go({ launch: 300, heading: 60, particle: "dust" })];
    expect(d.nodes.map((n) => [n.x, n.y])).toEqual(p.nodes.map((n) => [n.x, n.y]));
    near(d.duration / p.duration, Math.sqrt((PARTICLE.dust.mass / PARTICLE.dust.charge) / (PARTICLE.proton.mass / PARTICLE.proton.charge)));
  });

  it("stops at the plane, stays without a force, and refuses a start on a charge", () => {
    const over = of([{ x: 0, y: 3, q: 2 }], true);
    const run = go({ start: { x: 1, y: 0 } }, over);
    expect(run.end).toBe("plane");
    expect(runAt(run, over, bench, run.duration).y).toBeCloseTo(WORLD.plane, 6);
    expect(go({}, of([])).end).toBe("still");
    expect(go({ start: { x: 3, y: 0 } }).end).toBe("blocked");
    expect(go({}, of([])).closest).toBeNull();
    // Without charges a thrown particle goes straight to the edge.
    const free = go({ launch: 100, heading: 180 }, of([]));
    expect(free.end).toBe("edge");
    near(free.duration, 0.14 / speedFrom("proton", 100), 1e-6);
  });

  it("knows how far Newton's kinetic energy falls short", () => {
    // β = 0.6: γ = 1.25, true 0.25 mc², Newton 0.18 mc².
    expect(newtonError(0.6)).toBeCloseTo(1 - 0.18 / 0.25, 12);
    expect(newtonError(0.1)).toBeCloseTo(0.0075, 4);
    expect(newtonError(0)).toBe(0);
    expect(newtonError(1.2)).toBe(1);
  });

  it("weighs the dust grain at 1.3 × 10⁻¹² kg", () => {
    expect(PARTICLE.dust.mass * 1e12).toBeCloseTo(1.309, 3);
  });
});
