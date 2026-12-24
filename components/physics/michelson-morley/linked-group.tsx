"use client";

import type { ReactNode } from "react";
import { useFigureLinkTarget } from "@/components/physics/_shared";

/** Buttons that carry a key of the figure's guide, so that pointing at either marks the other. */
export function LinkedGroup({ guideKey, children }: { guideKey: string; children: ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}
