"use client";

import { PlayText } from "@/components/i18n/play-text";
import { OrbitalMechanicsPlayground } from "./index";

/** The playground as a figure outside /play, where its text is not on the page. */
export function OrbitalMechanicsFigure() {
  return (
    <PlayText>
      <OrbitalMechanicsPlayground />
    </PlayText>
  );
}
