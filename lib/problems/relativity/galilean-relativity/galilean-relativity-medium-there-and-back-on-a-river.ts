import { galileanVelocityAdd } from "@/lib/physics/relativity/galilean";

/** Medium: a boat goes down a river and back. */
export const inputs = {
  L: { value: 1600, units: "m" },
  w: { value: 5, units: "m/s" },
  v: { value: 3, units: "m/s" },
};

export function solve(): Record<string, number> {
  const { L, w, v } = inputs;
  const u_down = galileanVelocityAdd(w.value, v.value);
  const u_up = -galileanVelocityAdd(-w.value, v.value);
  return { u_down, u_up, t_total: L.value / u_down + L.value / u_up };
}
