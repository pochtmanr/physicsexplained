"use client";

import { Button } from "@/components/ui/button";
import { useFigureLinkTarget } from "@/components/physics/_shared";

export interface ModeRowProps<T extends string | number> {
  /** Guide entry this row belongs to. */
  guideKey: string;
  label: string;
  value: T;
  options: readonly { value: T; label: string }[];
  onChange: (value: T) => void;
}

/** A labelled row of buttons, one of them pressed, for the capacitor figures. */
export function ModeRow<T extends string | number>({ guideKey, label, value, options, onChange }: ModeRowProps<T>) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      <span className="text-sm text-[var(--color-fg-2)]">{label}</span>
      {options.map((o) => (
        <Button key={o.value} active={value === o.value} aria-pressed={value === o.value} onClick={() => onChange(o.value)}>
          {o.label}
        </Button>
      ))}
    </div>
  );
}
