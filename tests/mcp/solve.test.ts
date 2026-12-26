import { describe, expect, it } from "vitest";
import { formatNumber, solveEquation, symbolDefault } from "@/lib/mcp/solve";
import { EPSILON_0 } from "@/lib/physics/constants";

describe("symbolDefault", () => {
  it("reads the value the page prints", () => {
    const unit = "x";
    expect(symbolDefault({ key: "g", tex: "g", unit, value: "9.80665" })).toBe(9.80665);
    expect(symbolDefault({ key: "c", tex: "c", unit, value: "299\\,792\\,458" })).toBe(299792458);
    expect(symbolDefault({ key: "k", tex: "k", unit, value: "8.9875518\\times 10^{9}" })).toBeCloseTo(8.9875518e9, 0);
    expect(symbolDefault({ key: "e", tex: "e", unit, value: "1.602176634 \\times 10^{-19}" })).toBeCloseTo(1.602176634e-19, 30);
    expect(symbolDefault({ key: "m", tex: "m", unit })).toBeUndefined();
  });
});

describe("solveEquation", () => {
  it("evaluates the formula itself, filling in g", () => {
    // R = v0² sin 2θ / g = 400 · sin(π/2) / 9.80665
    const result = solveEquation("projectile-range", undefined, { v0: 20, theta: Math.PI / 4 });
    expect(result).toMatchObject({ ok: true, solvedFor: "R", unit: "m" });
    if (!result.ok) return;
    expect(result.value).toBeCloseTo(40.7886, 3);
    expect(result.inputs.find((i) => i.key === "g")).toMatchObject({ value: 9.80665, from: "default" });
  });

  it("solves for another symbol", () => {
    // t = (v − v0)/a = (30 − 10)/4
    const result = solveEquation("velocity-time-relation", "t", { v: 30, v0: 10, a: 4 });
    expect(result).toMatchObject({ ok: true, value: 5, unit: "s" });
  });

  it("uses Coulomb's constant from the page", () => {
    // F = k q1 q2 / r² with 1 µC, 1 µC, 1 m
    const result = solveEquation("coulombs-law", "F", { q_1: 1e-6, q_2: 1e-6, r: 1 });
    expect(result.ok && result.value).toBeCloseTo(8.9875518e-3, 8);
  });

  it("lets a given value replace a constant", () => {
    const moon = solveEquation("weight-equation", "W", { m: 10, g: 1.62 });
    expect(moon.ok && moon.value).toBeCloseTo(16.2, 10);
  });

  it("says what is missing, with units", () => {
    const result = solveEquation("velocity-time-relation", "t", { v: 30 });
    expect(result).toMatchObject({ ok: false });
    if (result.ok) return;
    expect(result.reason).toContain("v0 (m/s)");
    expect(result.reason).toContain("a (m/s²)");
  });

  it("refuses a symbol the equation does not have, and a target it cannot give", () => {
    expect(solveEquation("weight-equation", "W", { m: 1, speed: 3 })).toMatchObject({ ok: false });
    const target = solveEquation("weight-equation", "q", { m: 1 });
    expect(!target.ok && target.reason).toContain("W, m, g");
  });

  it("reports inputs with no real answer", () => {
    // sin θ = gT/(2 v0) = 9.80665·10/2 > 1
    const result = solveEquation("projectile-time-of-flight", "theta", { T: 10, v0: 1 });
    expect(!result.ok && result.reason).toContain("No real value");
  });

  it("explains an equation that cannot be evaluated, and an unknown one", () => {
    const law = solveEquation("gauss-law", undefined, {});
    expect(!law.ok && law.reason).toContain("cannot be evaluated");
    expect(solveEquation("nope", undefined, {})).toMatchObject({ ok: false });
  });
});

describe("solveEquation, one relation", () => {
  it("states the relation an answer rearranges", () => {
    const result = solveEquation("velocity-time-relation", "t", { v: 30, v0: 10, a: 4 });
    expect(result).toMatchObject({ ok: true, expression: "(v - v0)/a", relation: "v = v0 + a*t", alternatives: [] });
    expect(result.ok && result.relationLabel).toBeUndefined();
  });

  it("evaluates the emission-theory relation, where k is a symbol and not fixed at 0", () => {
    // c' = c + k v = 299 792 458 + 1 · 30 000
    const result = solveEquation("light-speed-moving-source", "c_prime", { k: 1, v: 30000 });
    expect(result.ok && result.value).toBe(299822458);
  });
});

describe("solveEquation, several relations", () => {
  it("uses the relation whose other symbols are known", () => {
    // U = qV = 2e-6 · 12
    const atPotential = solveEquation("electric-potential-energy", "U", { q: 2e-6, V: 12 });
    expect(atPotential).toMatchObject({ ok: true, relation: "U = q*V", relationLabel: "charge at a potential", alternatives: [] });
    expect(atPotential.ok && atPotential.value).toBeCloseTo(2.4e-5, 15);
    // U = q1 q2 / (4π ε0 r), with the entry's own ε0 (the CODATA 2022 value)
    const pair = solveEquation("electric-potential-energy", "U", { q1: 1e-6, q2: 2e-6, r: 0.5 });
    expect(pair).toMatchObject({ ok: true, relation: "U = q1*q2/(4*pi*eps0*r)", relationLabel: "two point charges" });
    expect(pair.ok && pair.value).toBeCloseTo((1e-6 * 2e-6) / (4 * Math.PI * EPSILON_0 * 0.5), 12);
    expect(pair.ok && pair.inputs.find((i) => i.key === "eps0")?.from).toBe("default");
  });

  it("states the relation when a rearrangement of it is evaluated", () => {
    // v_t = sqrt(2mg/(ρ C_d A)) → C_d = 2mg/(ρ A v_t²) = 2·80·9.80665/(1.2·0.7·55²)
    const result = solveEquation("terminal-velocity", "C_d", { m: 80, rho: 1.2, A: 0.7, v_t: 55 });
    expect(result).toMatchObject({
      ok: true,
      expression: "2*m*g/(rho*A*v_t^2)",
      relation: "v_t = sqrt(2*m*g/(rho*C_d*A))",
      relationLabel: "quadratic drag",
    });
    expect(result.ok && result.value).toBeCloseTo((2 * 80 * 9.80665) / (1.2 * 0.7 * 55 * 55), 12);
  });

  it("takes the first listed relation when several qualify, and reports the others", () => {
    // v = v0 + at = 2 + 3·4 = 14; v² = v0² + 2a(x − x0) = 4 + 2·3·10 = 64
    const result = solveEquation("kinematic-equations", "v", { v0: 2, a: 3, t: 4, x: 10, x0: 0 });
    expect(result).toMatchObject({ ok: true, value: 14, relation: "v = v0 + a*t" });
    expect(result.ok && result.alternatives).toEqual([
      { relation: "v = sqrt(v0^2 + 2*a*(x - x0))", relationLabel: "velocity and position", expression: "sqrt(v0^2 + 2*a*(x - x0))", value: 8 },
    ]);
    // The order of the values given changes nothing.
    const again = solveEquation("kinematic-equations", "v", { x0: 0, x: 10, t: 4, a: 3, v0: 2 });
    expect(again).toEqual(result);
  });

  it("gives both roots of a quadratic", () => {
    // x² − 5x + 6 = 0
    const result = solveEquation("quadratic-formula", "x", { a: 1, b: -5, c: 6 });
    expect(result).toMatchObject({ ok: true, value: 3, relationLabel: "root with +" });
    expect(result.ok && result.alternatives.map((a) => a.value)).toEqual([2]);
    // A coefficient has the same expression under both roots: reported once.
    const c = solveEquation("quadratic-formula", "c", { a: 1, b: -5, x: 2 });
    expect(c).toMatchObject({ ok: true, value: 6, alternatives: [] });
  });

  it("gives the earlier and the later time at a height", () => {
    // y = 20 sin(π/2) t − g t²/2 = 10 at t = (20 ± sqrt(400 − 20 g))/g
    const result = solveEquation("projectile-position", "t", { y: 10, v0: 20, theta: Math.PI / 2 });
    const root = Math.sqrt(400 - 2 * 9.80665 * 10);
    expect(result.ok && result.value).toBeCloseTo((20 + root) / 9.80665, 10);
    expect(result.ok && result.alternatives[0].value).toBeCloseTo((20 - root) / 9.80665, 10);
  });

  it("passes over a relation that has no real value for these inputs", () => {
    // acos(vx/v0) and asin(vy/v0) have no value for |v| > v0; atan2 does.
    const result = solveEquation("velocity-decomposition", "theta", { vx: 3, vy: 3, v0: 1 });
    expect(result).toMatchObject({ ok: true, relation: "theta = atan2(vy, vx)" });
    expect(result.ok && result.value).toBeCloseTo(Math.PI / 4, 12);
    expect(solveEquation("velocity-decomposition", "theta", { vx: 3, v0: 1 })).toMatchObject({ ok: false });
  });

  it("needs solve_for", () => {
    const result = solveEquation("kinematic-equations", undefined, { v0: 2, a: 3, t: 4 });
    expect(!result.ok && result.reason).toContain("solve_for: v, v0, a, t, x, x0");
  });

  it("names what each relation is missing", () => {
    const result = solveEquation("terminal-velocity", "v_t", { m: 80 });
    expect(result).toMatchObject({ ok: false });
    if (result.ok) return;
    expect(result.reason).toContain("(1) v_t = m*g/b needs b (N·s/m)");
    expect(result.reason).toContain("(2) v_t = sqrt(2*m*g/(rho*C_d*A)) needs rho (kg/m³), C_d (1), A (m²)");
    expect(result.reason).not.toContain("can be found first");
  });

  it("does not chain relations, but points out the first step", () => {
    // v needs tau; tau = m/b is at hand.
    const result = solveEquation("fall-with-linear-drag", "v", { v_t: 50, t: 3, m: 80, b: 16 });
    expect(result).toMatchObject({ ok: false });
    if (result.ok) return;
    expect(result.reason).toContain("needs tau (s)");
    expect(result.reason).toContain('tau can be found first (solve_for "tau")');
    const tau = solveEquation("fall-with-linear-drag", "tau", { m: 80, b: 16 });
    expect(tau).toMatchObject({ ok: true, value: 5, relation: "tau = m/b" });
    // v = 50 (1 − e^(−3/5))
    const v = solveEquation("fall-with-linear-drag", "v", { v_t: 50, t: 3, tau: 5 });
    expect(v.ok && v.value).toBeCloseTo(50 * (1 - Math.exp(-0.6)), 12);
  });

  it("refuses a target no relation gives, and an unknown symbol", () => {
    const target = solveEquation("electric-potential-energy", "eps0", { q: 1, V: 1 });
    expect(!target.ok && target.reason).toContain("U, q, V, r, q1, q2");
    expect(solveEquation("electric-potential-energy", "U", { q: 1, V: 1, speed: 3 })).toMatchObject({ ok: false });
  });
});

describe("formatNumber", () => {
  it("keeps six significant figures and drops trailing zeros", () => {
    expect(formatNumber(40.78864)).toBe("40.7886");
    expect(formatNumber(5)).toBe("5");
    expect(formatNumber(0)).toBe("0");
    expect(formatNumber(299792458)).toBe("2.99792e8");
    expect(formatNumber(8.9875518e-3)).toBe("0.00898755");
    expect(formatNumber(1.602176634e-19)).toBe("1.60218e-19");
  });
});

describe("solveEquation, the elliptic integral", () => {
  const T0 = 2 * Math.PI * Math.sqrt(1 / 9.80665);

  it("gives the exact large-angle period", () => {
    // Released from 90°, the period is 1.18034 times the small-angle one.
    const solved = solveEquation("large-angle-pendulum-period", "T", { L: 1, theta0: Math.PI / 2 });
    expect(solved.ok && solved.value / T0).toBeCloseTo(1.18034, 5);
    // And it tends to the small-angle period.
    const small = solveEquation("large-angle-pendulum-period", "T", { L: 1, theta0: 1e-4 });
    expect(small.ok && small.value / T0).toBeCloseTo(1, 8);
  });

  it("gives the length for a period, and K itself", () => {
    const length = solveEquation("large-angle-pendulum-period", "L", { T: 1.18034 * T0, theta0: Math.PI / 2 });
    expect(length.ok && length.value).toBeCloseTo(1, 4);
    const K = solveEquation("large-angle-pendulum-period", "K", { theta0: Math.PI / 2 });
    expect(K.ok && K.value).toBeCloseTo(1.8540746773, 9); // K(1/√2)
  });

  it("has no value at 180°, where the period diverges", () => {
    expect(solveEquation("large-angle-pendulum-period", "T", { L: 1, theta0: Math.PI }).ok).toBe(false);
  });

  it("says when an answer is too large for a number", () => {
    const solved = solveEquation("poincare-recurrence-time", "t_rec", { tau0: 1e-10, S: 100 });
    expect(solved.ok).toBe(false);
    expect(!solved.ok && solved.reason).toMatch(/too large/);
  });
});
