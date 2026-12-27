"use client";

import { EngineCyclesScene } from "@/components/physics/engine-cycles/engine-cycles-scene";

/** Dictionary figure (Diesel cycle): FIG.10b, opened on the Diesel engine. */
export function DieselCycleScene() {
  return <EngineCyclesScene engine="diesel" />;
}
