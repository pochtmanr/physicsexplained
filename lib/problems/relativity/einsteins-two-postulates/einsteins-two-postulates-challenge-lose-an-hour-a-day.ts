/** CHALLENGE — The speed at which a clock loses one hour in 24. */

export const inputs = {
  T: { value: 24, units: "h" },
  lost: { value: 1, units: "h" },
};

export function solve(): Record<string, number> {
  const { T, lost } = inputs;
  const gamma = T.value / (T.value - lost.value);
  return { gamma, beta: Math.sqrt(1 - 1 / gamma ** 2) };
}
