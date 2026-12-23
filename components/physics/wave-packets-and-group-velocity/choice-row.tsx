"use client";

import { Button } from "@/components/ui/button";
import { useFigureLinkTarget } from "@/components/physics/_shared";

/** A row of buttons of which one is on, wired to its guide entry like a slider. */
export function ChoiceRow<T extends string>({
  guideKey,
  value,
  options,
  onChange,
}: {
  guideKey: string;
  value: T;
  options: readonly { id: T; label: string }[];
  onChange: (id: T) => void;
}) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {options.map((o) => (
        <Button key={o.id} active={value === o.id} onClick={() => onChange(o.id)}>
          {o.label}
        </Button>
      ))}
    </div>
  );
}
