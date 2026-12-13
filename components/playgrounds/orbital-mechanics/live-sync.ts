import type { Body } from "@/lib/physics/n-body";

/** Changes whenever the *set* of body ids changes. */
export function bodiesSignature(bodies: Body[]): string {
  return bodies.map((b) => b.id).sort().join("|");
}

/**
 * Whether a body list arriving from React should replace the running one.
 *
 * The canvas reports every merge and break-up, and that list comes back twice:
 * through React state, and later through the debounced URL. By then the live
 * simulation has moved on, so a list the canvas sent out itself is never
 * loaded back in; doing so would rewind a collision.
 */
export function shouldAdopt(
  incoming: string,
  live: string,
  reported: ReadonlySet<string>,
): boolean {
  return incoming !== live && !reported.has(incoming);
}
