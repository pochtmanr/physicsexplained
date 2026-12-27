/** Parts shared by the figures of wave 5, term set 1. */
import { createRng } from "@/lib/physics/thermodynamics/random";

/** Fixed places for the dots that stand for molecules, as fractions between 0 and 1. */
export function gasDots(count: number): readonly { x: number; y: number }[] {
  const rng = createRng(51);
  return Array.from({ length: count }, () => ({ x: rng(), y: rng() }));
}
