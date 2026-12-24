import { elasticCollisionByFrame } from "@/lib/physics/relativity/galilean";

/** Hard: an elastic collision solved in the frame where the total momentum is zero. */
export const inputs = {
  m1: { value: 0.2, units: "kg" },
  m2: { value: 0.1, units: "kg" },
  u1: { value: 3, units: "m/s" },
};

export function solve(): Record<string, number> {
  const { m1, m2, u1 } = inputs;
  const hit = elasticCollisionByFrame(m1.value, m2.value, u1.value, 0);
  return { V: hit.frame, u1_boat: u1.value - hit.frame, w1: hit.v1, w2: hit.v2 };
}
