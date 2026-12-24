/** HARD — What the speed of a GPS satellite costs its clock in a day. */

export const inputs = {
  v: { value: 3874, units: "m/s" },
  day: { value: 86400, units: "s" },
  c: { value: 2.998e8, units: "m/s" },
};

export function solve(): Record<string, number> {
  const { v, day, c } = inputs;
  const excess = (v.value / c.value) ** 2 / 2;
  const loss = excess * day.value;
  return { excess: excess * 1e11, loss: loss * 1e6, range: (loss * c.value) / 1000 };
}
