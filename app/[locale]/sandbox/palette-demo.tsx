import clsx from "clsx";
import * as icons from "@/components/ui/icons";
import type { AppIcon } from "@/components/ui/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { chipClass } from "@/components/layout/chip-bar";
import surface from "@/components/sections/surface.module.css";

// Kit page only: the colour, elevation and icon tokens, shown as they are in
// the current theme, plus a dark block inside the page.

const NEUTRALS = ["bg-0", "surface-1", "surface-2", "surface-3", "surface-raised", "fg-4", "fg-3", "fg-2", "fg-1", "fg-0"];
const ACCENTS = [
  "accent-fill",
  "accent-fill-hover",
  "accent-pressed",
  "accent-soft",
  "accent-soft-hover",
  "ink-fill",
  "ink-fill-hover",
  "info",
  "magenta",
  "amber",
  "mint",
  "red",
];
const SHADOWS = ["raised", "overlay", "modal"];

const TAG = "mb-4 ui-eyebrow text-xs text-[var(--color-fg-3)]";
const CARD = clsx(surface.card, "p-5 md:p-6");

function Swatches({ names }: { names: string[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {names.map((name) => (
        <div key={name}>
          <div
            className="h-14 rounded-[var(--radius-tile)] border border-[var(--color-fg-4)]"
            style={{ background: `var(--color-${name})` }}
          />
          <div className="mt-1.5 font-mono text-[11px] text-[var(--color-fg-2)]">{name}</div>
        </div>
      ))}
    </div>
  );
}

function Controls() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary">Primary</Button>
      <Button variant="ink">Ink</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="icon" size="icon" aria-label="Search">
        <icons.Search size={14} swap aria-hidden="true" />
      </Button>
      <button type="button" className={chipClass(false)}>
        Chip
      </button>
      <button type="button" aria-pressed="true" className={chipClass(true)}>
        Chip on
      </button>
      <Badge tone="info">Info</Badge>
      <a href="#palette" className="text-sm text-[var(--color-info)] underline-offset-4 hover:underline">
        Blue link
      </a>
    </div>
  );
}

export function PaletteDemo() {
  const all = Object.entries(icons).filter(([, v]) => typeof v === "function") as [string, AppIcon][];
  return (
    <div id="palette" className="grid gap-2 md:gap-4">
      <div className={CARD}>
        <div className={TAG}>Neutrals, lightest surface to strongest text</div>
        <Swatches names={NEUTRALS} />
      </div>
      <div className={CARD}>
        <div className={TAG}>Accent, ink, blue and status colours</div>
        <Swatches names={ACCENTS} />
      </div>
      <div className={CARD}>
        <div className={TAG}>Controls</div>
        <Controls />
      </div>
      <div data-theme="dark" className={clsx(CARD, "text-[var(--color-fg-0)]")}>
        <div className={TAG}>A dark block inside the page</div>
        <Controls />
      </div>
      <div className={CARD}>
        <div className={TAG}>Elevation</div>
        <div className="grid gap-6 p-4 sm:grid-cols-3">
          {SHADOWS.map((name) => (
            <div
              key={name}
              className="grid h-20 place-items-center rounded-[var(--radius-tile)] border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-surface-1)] font-mono text-xs text-[var(--color-fg-2)]"
              style={{ boxShadow: `var(--shadow-${name})` }}
            >
              {name}
            </div>
          ))}
        </div>
      </div>
      <div className={CARD}>
        <div className={TAG}>Icons: hover one to fill it</div>
        <div className="flex flex-wrap gap-1.5">
          {all.map(([name, Icon]) => (
            <button
              key={name}
              type="button"
              title={name}
              aria-label={name}
              className="grid size-9 place-items-center rounded-full text-[var(--color-fg-1)] hover:bg-[color-mix(in_srgb,var(--color-fg-4)_45%,transparent)]"
            >
              <Icon size={18} swap aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
