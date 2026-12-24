import { galileanWaveSpeeds } from "@/lib/physics/relativity/galilean";

/** Exam: an echo on a moving wagon, and the same path for light. */
export const inputs = {
  v: { value: 80, units: "m/s" },
  c_s: { value: 343, units: "m/s" },
  L: { value: 100, units: "m" },
  c: { value: 2.998e8, units: "m/s" },
};

export function solve(): Record<string, number> {
  const { v, c_s, L, c } = inputs;
  const { along, against } = galileanWaveSpeeds(c_s.value, v.value);
  const t_out = L.value / along;
  const t_total = t_out + L.value / against;
  const atRest = (2 * L.value) / c_s.value;
  return {
    s_along: along,
    t_out,
    t_total,
    excess_sound: 100 * (t_total / atRest - 1),
    excess_light: (v.value / c.value) ** 2 * 1e14,
  };
}
