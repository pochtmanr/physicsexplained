/** Easy: a stone dropped from the mast of a moving ship. */
export const inputs = {
  h: { value: 20, units: "m" },
  v: { value: 5, units: "m/s" },
  g: { value: 9.81, units: "m/s²" },
};

export function solve(): Record<string, number> {
  const { h, v, g } = inputs;
  const T = Math.sqrt((2 * h.value) / g.value);
  // Along the shore the stone keeps the speed of the ship.
  return { T, x: v.value * T };
}
