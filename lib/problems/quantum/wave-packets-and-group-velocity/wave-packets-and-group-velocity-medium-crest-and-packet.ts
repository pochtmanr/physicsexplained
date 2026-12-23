/**
 * MEDIUM — Crests drop behind the packet.
 *
 * Steps:
 *   1. k: 2π/λ
 *   2. v_g: ħk/m
 *   3. passed: (D − D/2)/λ, since a crest moves at half the packet's speed
 */

export const inputs: Record<string, { value: number; units: string }> = {
  lambda: { value: 0.5, units: "nm" },
  D: { value: 100, units: "nm" },
  hbar: { value: 1.055e-34, units: "J·s" },
  m: { value: 9.109e-31, units: "kg" },
};

export function solve(): Record<string, number> {
  const k = (2 * Math.PI) / inputs.lambda.value;
  const v_g = (inputs.hbar.value * k * 1e9) / inputs.m.value;
  const v_p = v_g / 2;
  const crestMoved = (inputs.D.value * v_p) / v_g;
  return { k, v_g: v_g / 1e6, passed: (inputs.D.value - crestMoved) / inputs.lambda.value };
}
