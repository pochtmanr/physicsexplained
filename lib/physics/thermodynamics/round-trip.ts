/**
 * Dictionary: reversible process — a gas expanded and then compressed at the
 * temperature of its surroundings, in N equal ratios each way, by a piston
 * that also rubs against its cylinder.
 *
 * Friction is given as a pressure f = (friction force)/(piston area). The
 * piston comes to rest when the outside pressure is f below the gas (on the
 * way out) or f above it (on the way back). The gas ends every step at T, and
 * the heat of friction goes to the surroundings, so after the round trip the
 * only trace is work paid and turned into heat at T.
 *
 * Lost work = N·nRT·(r − 2 + 1/r) + 2f·ΔV, with r = (V₂/V₁)^(1/N).
 * SI units. React-free.
 */
import { idealPressure, type PvPoint } from "@/lib/physics/thermodynamics/pv-plot";
import { stepVolumes, steppedWork } from "@/lib/physics/thermodynamics/pv-paths";

export interface RoundTrip {
  /** Work the outside receives on the way out, J. */
  got: number;
  /** Work the outside pays on the way back, J. */
  paid: number;
  /** paid − got, J. */
  lost: number;
  /** Entropy made, lost/T, J/K. */
  entropy: number;
}

export function roundTrip(n: number, T: number, V1: number, V2: number, N: number, friction: number): RoundTrip {
  if (V2 <= V1) throw new RangeError("V2 must be larger than V1");
  if (friction < 0 || friction >= idealPressure(n, T, V2)) throw new RangeError("friction must lie between 0 and the lowest pressure");
  const got = steppedWork(n, T, V1, V2, N) - friction * (V2 - V1);
  const paid = -steppedWork(n, T, V2, V1, N) + friction * (V2 - V1);
  return { got, paid, lost: paid - got, entropy: (paid - got) / T };
}

/** Outside pressure against volume along one way, as corners of a staircase. */
export function outsidePressure(n: number, T: number, Va: number, Vb: number, N: number, friction: number): PvPoint[] {
  const V = stepVolumes(Va, Vb, N);
  const f = Vb > Va ? -friction : friction;
  const out: PvPoint[] = [];
  for (let i = 1; i <= N; i++) {
    const P = idealPressure(n, T, V[i]) + f;
    out.push({ V: V[i - 1], P }, { V: V[i], P });
  }
  return out;
}
