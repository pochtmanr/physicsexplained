import { z } from "zod";
import { encodeState } from "./encode-state";

/** The query that opens a simulation in `state`; fields left out take its defaults. */
export function stateQuery(state: Readonly<Record<string, unknown>>): string {
  return encodeState(state, z.any(), "blob").toString();
}
