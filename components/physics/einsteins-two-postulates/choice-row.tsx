"use client";

import { Button } from "@/components/ui/button";
import { useFigureLinkTarget } from "@/components/physics/_shared";

/** A row of choices linked to its guide entry the way a slider is. */
export function ChoiceRow<T extends string>({ guideKey, label, options, value, onChange }: {
  guideKey: string;
  label: string;
  options: readonly { id: T; label: string }[];
  value: T | null;
  onChange: (id: T) => void;
}) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div role="group" aria-label={label} className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {options.map((o) => (
        <Button key={o.id} active={value === o.id} aria-pressed={value === o.id} onClick={() => onChange(o.id)}>
          {o.label}
        </Button>
      ))}
    </div>
  );
}
