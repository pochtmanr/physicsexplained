/** MEDIUM. The swimmers' race: along the stream against across it. */

export const inputs: Record<string, { value: number; units: string }> = {
  L: { value: 80, units: "m" },
  s: { value: 2.0, units: "m/s" },
  v: { value: 1.2, units: "m/s" },
};

export function solve(): Record<string, number> {
  const [L, s, v] = [inputs.L.value, inputs.s.value, inputs.v.value];
  const along = L / (s - v) + L / (s + v);
  const across = (2 * L) / Math.sqrt(s * s - v * v);
  return { along, across, lead: along - across };
}
