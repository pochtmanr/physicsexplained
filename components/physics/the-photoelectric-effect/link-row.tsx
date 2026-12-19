"use client";

import type { ReactNode } from "react";
import { useFigureLinkTarget } from "@/components/physics/_shared";

/** A row of preset buttons that carries a guide key, so the full-view hover link reaches it. */
export function LinkRow({ guideKey, children }: { guideKey: string; children: ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}
