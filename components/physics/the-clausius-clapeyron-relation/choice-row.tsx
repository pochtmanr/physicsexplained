"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { useFigureLinkTarget } from "@/components/physics/_shared";

/** A row of buttons, one of them active, wired to a guide entry like a slider. */
export function ChoiceRow<T extends string>({
  guideKey,
  options,
  value,
  onChange,
}: {
  guideKey: string;
  options: readonly { id: T; label: ReactNode }[];
  value: T | null;
  onChange: (id: T) => void;
}) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {options.map((o) => (
        <Button key={o.id} active={o.id === value} aria-pressed={o.id === value} onClick={() => onChange(o.id)}>
          {o.label}
        </Button>
      ))}
    </div>
  );
}
