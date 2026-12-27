import { z } from "zod";
import { wormholeSchema } from "@/components/playgrounds/wormhole/schema";
import { encodeState } from "./encode-state";

/** Simulations whose address lists only what was changed. */
const SHORT: Readonly<Record<string, z.ZodTypeAny>> = { wormhole: wormholeSchema };

/** The query that opens the simulation `slug` in `state`; fields left out take its defaults. */
export function stateQuery(slug: string, state: Readonly<Record<string, unknown>>): string {
  const schema = SHORT[slug];
  return (schema ? encodeState(state, schema, "short") : encodeState(state, z.any(), "blob")).toString();
}
