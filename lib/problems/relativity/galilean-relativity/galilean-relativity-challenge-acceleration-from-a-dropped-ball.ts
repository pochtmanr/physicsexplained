import { cabinFallTime, cabinShipTravel } from "@/lib/physics/relativity/galilean";

/** Challenge: the acceleration of a train from the landing point of a dropped ball. */
export const inputs = {
  h: { value: 1.8, units: "m" },
  d: { value: 0.22, units: "m" },
  v: { value: 12, units: "m/s" },
  g: { value: 9.81, units: "m/s²" },
};

export function solve(): Record<string, number> {
  const { h, d, v, g } = inputs;
  const a = (g.value * d.value) / h.value;
  const drop = { height: h.value, speed: v.value, acceleration: a };
  const T = cabinFallTime(drop, g.value);
  return { T, a, s: cabinShipTravel(drop, T) };
}
