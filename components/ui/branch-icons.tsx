/**
 * One drawn icon per branch of physics. Same contract as the icons in
 * `./icons` (`size`, `className`, `filled`, `swap`), on a 24-unit grid with
 * round 1.5 strokes so they sit beside the Phosphor set.
 *
 * The filled form fills each icon's key shape (the bob, the charge, the cone…)
 * and keeps the rest as lines.
 */
import type { ReactNode } from "react";
import type { AppIcon, IconProps } from "./icons";

type Draw = (filled: boolean) => ReactNode;

const fillIf = (filled: boolean) => (filled ? "currentColor" : "none");

/** Classical mechanics: a pendulum mid-swing. */
const pendulum: Draw = (f) => (
  <>
    <path d="M6 3.5h12" />
    <path d="M12 3.5l4 11" />
    <circle cx="17" cy="17.3" r="3" fill={fillIf(f)} />
  </>
);

/** Electromagnetism: a point charge and the circular field rings around it. */
const charge: Draw = (f) => (
  <>
    <circle cx="12" cy="12" r="3.6" fill={fillIf(f)} fillOpacity={0.3} />
    <path d="M12 10.4v3.2M10.4 12h3.2" />
    <circle cx="12" cy="12" r="6.6" opacity="0.8" />
    <circle cx="12" cy="12" r="9.6" opacity="0.45" />
  </>
);

/** Relativity: a light cone, the past and future of an event in spacetime. */
const lightCone: Draw = (f) => (
  <>
    <ellipse cx="12" cy="5" rx="6" ry="2" fill={fillIf(f)} />
    <ellipse cx="12" cy="19" rx="6" ry="2" opacity="0.6" />
    <path d="M6 5l12 14M18 5L6 19" />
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
  <path
    d="M2.5 12H5c.8 0 1 1 1.6 1S7.6 9.4 8.3 9.4s1 6.6 1.8 6.6S11.2 5 12 5s1.1 11 1.9 11 1.1-6.6 1.8-6.6 1 3.6 1.7 3.6.8-1 1.6-1h2.5"
    strokeWidth={f ? 2 : 1.5}
  />
);

/** Modern physics: a nucleus of four nucleons and an electron on its orbit. */
const nucleus: Draw = (f) => (
  <>
    <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(-25 12 12)" opacity="0.6" />
    <circle cx="10.1" cy="10.1" r="1.9" fill={fillIf(f)} />
    <circle cx="13.9" cy="10.1" r="1.9" />
    <circle cx="10.1" cy="13.9" r="1.9" />
    <circle cx="13.9" cy="13.9" r="1.9" fill={fillIf(f)} />
    <circle cx="21.06" cy="7.77" r="1.1" fill="currentColor" stroke="none" />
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
export const ElectromagnetismIcon = /*#__PURE__*/ make(charge, "ElectromagnetismIcon");
export const RelativityIcon = /*#__PURE__*/ make(lightCone, "RelativityIcon");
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
