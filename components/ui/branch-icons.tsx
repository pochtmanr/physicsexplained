/**
 * One drawn icon per branch of physics. Same contract as the icons in
 * `./icons` (`size`, `className`, `filled`, `swap`), on a 24-unit grid with
 * round 1.8 strokes. The iOS app draws the same six (`PXBranchIcon`); change
 * both together.
 *
 * The filled form fills each icon's key shape (the bob, the charge, the cone…)
 * and keeps the rest as lines.
 */
import type { ReactNode } from "react";
import type { AppIcon, IconProps } from "./icons";

type Draw = (filled: boolean) => ReactNode;

const fillIf = (filled: boolean) => (filled ? "currentColor" : "none");

/** Classical mechanics: a pendulum mid-swing, with the arc it travels. */
const pendulum: Draw = (f) => (
  <>
    <path d="M3.9 3.35H17.1M10.5 3.35l5.05 10.37" />
    <circle cx="17.15" cy="17" r="3.65" fill={fillIf(f)} />
    <path d="M3.25 14.45a15.3 15.3 0 0 0 7.65 4.08" strokeWidth={1.6} />
  </>
);

/** Electromagnetism: a positive charge between two arcs of its field. */
const charge: Draw = (f) => (
  <>
    <path d="M5.2 5.2a9.62 9.62 0 0 0 0 13.6M18.8 5.2a9.62 9.62 0 0 1 0 13.6" />
    {f ? (
      <path
        d="M5.1 12a6.9 6.9 0 1 1 13.8 0a6.9 6.9 0 1 1-13.8 0ZM11.1 11.1V9.3a.9.9 0 0 1 1.8 0v1.8h1.8a.9.9 0 0 1 0 1.8h-1.8v1.8a.9.9 0 0 1-1.8 0v-1.8H9.3a.9.9 0 0 1 0-1.8Z"
        fill="currentColor"
        stroke="none"
        fillRule="evenodd"
      />
    ) : (
      <>
        <circle cx="12" cy="12" r="5.95" />
        <path d="M12 9.25v5.5M9.25 12h5.5" />
      </>
    )}
  </>
);

/** Relativity: a light cone, the past and future of an event in spacetime. */
const lightCone: Draw = (f) => (
  <>
    <path d="M5 5.2a7 2.45 0 1 0 14 0a7 2.45 0 1 0-14 0Z" />
    <path d="M5.2 5.8l13.6 12.4M18.8 5.8 5.2 18.2" />
    <path d="M5 18.8a7 2.45 0 1 0 14 0a7 2.45 0 1 0-14 0Z" fill={fillIf(f)} />
    {f ? <path d="M5 5.2Q12 12 19 5.2L12 12ZM5 18.8H19L12 12Z" fill="currentColor" /> : null}
  </>
);

const THERMOMETER_BODY = "M7.3 13.35V5.45a3.15 3.15 0 0 1 6.3 0v7.9a4.75 4.75 0 1 1-6.3 0Z";
const THERMOMETER_COLUMN = "M9.6 15.4V8.6a.85.85 0 0 1 1.7 0v6.8a1.95 1.95 0 1 1-1.7 0Z";

/** Thermodynamics: a thermometer with its scale. Filled, the column is cut out of a solid body. */
const thermometer: Draw = (f) => (
  <>
    <path d={THERMOMETER_BODY} />
    <path
      d={f ? `${THERMOMETER_BODY}${THERMOMETER_COLUMN}` : THERMOMETER_COLUMN}
      fill="currentColor"
      stroke="none"
      fillRule="evenodd"
    />
    <path d="M17 5.25h2.5M17 8.75h1.55M17 12.25h2.5" />
  </>
);

/** Quantum: a wave packet. */
const wavePacket: Draw = (f) => (
  <path
    d="M2 12h1.15C4.8 12 4.8 8.6 6 8.6S7.5 18 9 18 10.45 4.8 12 4.8 13.5 18 15 18 16.8 8.6 18 8.6 19.2 12 20.85 12H22"
    strokeWidth={f ? 2.65 : 1.9}
  />
);

/** Modern physics: a nucleus and an electron on its orbit. */
const nucleus: Draw = (f) => (
  <>
    <ellipse cx="12" cy="12" rx="10.65" ry="6.3" transform="rotate(-35 12 12)" />
    <circle cx="12" cy="12" r={f ? 3.05 : 2.55} fill={fillIf(f)} />
    <circle cx="20.72" cy="5.89" r="2.2" fill="currentColor" stroke="none" />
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
      strokeWidth={1.8}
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
