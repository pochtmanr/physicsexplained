/**
 * One drawn icon per branch of physics. Same contract as the icons in
 * `./icons` (`size`, `className`, `filled`, `swap`), on a 24-unit grid with
 * round 1.5 strokes so they sit beside the Phosphor set.
 *
 * The filled form fills each icon's key shape (the bob, the magnet, the mass…)
 * and keeps the rest as lines.
 */
import type { ReactNode } from "react";
import type { AppIcon, IconProps } from "./icons";

type Draw = (filled: boolean) => ReactNode;

const fillIf = (filled: boolean) => (filled ? "currentColor" : "none");

/** Classical mechanics: a pendulum mid-swing, its arc dashed. */
const pendulum: Draw = (f) => (
  <>
    <path d="M6 3h12" />
    <path d="M12 3l4.2 11.6" />
    <circle cx="17" cy="17" r="2.9" fill={fillIf(f)} />
    <path d="M5 16.1A14.9 14.9 0 0 0 12.4 17.9" strokeDasharray="1.4 2.2" opacity="0.6" />
  </>
);

/** Electromagnetism: a bar magnet, one pole filled, and its two field loops. */
const magnet: Draw = (f) => (
  <>
    <path d="M6 12C1.5 12 1.5 3.5 12 3.5S22.5 12 18 12" />
    <path d="M6 12C1.5 12 1.5 20.5 12 20.5S22.5 12 18 12" />
    <rect x="6" y="10.25" width="12" height="3.5" rx="1" />
    <path d="M7 10.25h5v3.5H7a1 1 0 0 1-1-1v-1.5a1 1 0 0 1 1-1Z" fill="currentColor" stroke="none" opacity={f ? 1 : 0.55} />
  </>
);

/** Relativity: a mass sitting in a curved sheet of spacetime. */
const spacetime: Draw = (f) => (
  <>
    <path d="M2 9c4.5 0 6.5 1 8 5.2.6 1.6 1.2 2.3 2 2.3s1.4-.7 2-2.3C15.5 10 17.5 9 22 9" />
    <path d="M4.5 13.5c2 .3 3.1 1.2 3.9 3" opacity="0.6" />
    <path d="M19.5 13.5c-2 .3-3.1 1.2-3.9 3" opacity="0.6" />
    <circle cx="12" cy="12.6" r="2" fill={fillIf(f)} />
    <circle cx="18.5" cy="5" r="1" fill="currentColor" stroke="none" />
  </>
);

/** Thermodynamics: a thermometer with its scale. */
const thermometer: Draw = (f) => (
  <>
    <path d="M10 14.3V5a2 2 0 1 1 4 0v9.3a4 4 0 1 1-4 0Z" />
    <circle cx="12" cy="17.5" r="1.7" fill="currentColor" stroke="none" />
    <path d="M12 16V9" strokeWidth={f ? 2.4 : 1.5} />
    <path d="M16.5 6H18M16.5 9H18M16.5 12H18" />
  </>
);

/** Quantum: a wave packet. */
const wavePacket: Draw = (f) => (
  <>
    <path
      d="M2.5 12H5c.8 0 1 1 1.6 1S7.6 9.4 8.3 9.4s1 6.6 1.8 6.6S11.2 5 12 5s1.1 11 1.9 11 1.1-6.6 1.8-6.6 1 3.6 1.7 3.6.8-1 1.6-1h2.5"
      strokeWidth={f ? 2 : 1.5}
    />
  </>
);

/** Modern physics: a nucleus with an orbiting particle track. */
const nucleus: Draw = (f) => (
  <>
    <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(-25 12 12)" opacity="0.6" />
    <circle cx="10.6" cy="11.2" r="2" fill={fillIf(f)} />
    <circle cx="13.4" cy="11.2" r="2" />
    <circle cx="12" cy="13.6" r="2" fill={fillIf(f)} />
    <circle cx="20.4" cy="7.6" r="1.1" fill="currentColor" stroke="none" />
  </>
);

function make(draw: Draw, name: string): AppIcon {
  const glyph = (size: number | string, filled: boolean, props: Omit<IconProps, "size" | "filled" | "swap">) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {draw(filled)}
    </svg>
  );

  function Icon({ size = 16, className, style, filled = false, swap, ...aria }: IconProps) {
    if (!swap) return glyph(size, filled, { className, style, ...aria });
    return (
      <span
        className={className ? `icon-swap ${className}` : "icon-swap"}
        style={{ width: size, height: size, ...style }}
        {...aria}
      >
        {glyph(size, false, { className: "icon-swap-line", "aria-hidden": "true" })}
        {glyph(size, true, { className: "icon-swap-fill", "aria-hidden": "true" })}
      </span>
    );
  }
  Icon.displayName = name;
  return Icon;
}

export const ClassicalMechanicsIcon = /*#__PURE__*/ make(pendulum, "ClassicalMechanicsIcon");
export const ElectromagnetismIcon = /*#__PURE__*/ make(magnet, "ElectromagnetismIcon");
export const RelativityIcon = /*#__PURE__*/ make(spacetime, "RelativityIcon");
export const ThermodynamicsIcon = /*#__PURE__*/ make(thermometer, "ThermodynamicsIcon");
export const QuantumIcon = /*#__PURE__*/ make(wavePacket, "QuantumIcon");
export const ModernPhysicsIcon = /*#__PURE__*/ make(nucleus, "ModernPhysicsIcon");

const BY_SLUG: Record<string, AppIcon> = {
  "classical-mechanics": ClassicalMechanicsIcon,
  electromagnetism: ElectromagnetismIcon,
  relativity: RelativityIcon,
  thermodynamics: ThermodynamicsIcon,
  quantum: QuantumIcon,
  "modern-physics": ModernPhysicsIcon,
};

/** The icon of a branch, by its slug; undefined for an unknown slug. */
export function branchIcon(slug: string): AppIcon | undefined {
  return BY_SLUG[slug];
}
