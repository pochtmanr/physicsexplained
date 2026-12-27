"use client";

import { Button } from "@/components/ui/button";
import { useFigureLinkTarget } from "@/components/physics/_shared";

/** A row of choice buttons (materials, on/off), wired to its guide entry like a slider. */
export function OptionRow<K extends string>({
  guideKey,
  label,
  options,
  value,
  onChange,
}: {
  guideKey: string;
  label: string;
  options: readonly { key: K; label: string }[];
  value: K;
  onChange: (key: K) => void;
}) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" role="group" aria-label={label} {...props}>
      <span className="font-mono text-xs text-[var(--color-fg-3)]">{label}</span>
      {options.map((o) => (
        <Button key={o.key} active={o.key === value} onClick={() => onChange(o.key)}>
          {o.label}
        </Button>
      ))}
    </div>
  );
}
