/** Parts shared by the two figures of the Fluctuations and Dissipation page (FIG.23a, FIG.23b). */
import type { ReactNode } from "react";
import { useFigureLinkTarget } from "@/components/physics/_shared";

const UP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const raised = (n: number) => (n < 0 ? "⁻" : "") + [...String(Math.abs(n))].map((d) => UP[Number(d)]).join("");

/** 10ⁿ as text; 1 is written out. */
export const powerOf10 = (n: number) => (n === 0 ? "1" : `10${raised(n)}`);

/** "2.6 × 10⁻¹²" */
export function scientific(value: number, digits = 1): string {
  const [mantissa, exponent] = value.toExponential(digits).split("e");
  return `${mantissa} × ${powerOf10(Number(exponent))}`;
}

const PREFIXES = [
  [1e6, "M"],
  [1e3, "k"],
  [1, ""],
  [1e-3, "m"],
  [1e-6, "µ"],
  [1e-9, "n"],
] as const;

/** A number of significant figures with a prefix: "1.29 µV", "10.0 kΩ", "500 nV". */
export function withPrefix(value: number, unit: string, figures = 3): string {
  const shown = Number(value.toPrecision(figures));
  const [size, prefix] = PREFIXES.find(([s]) => Math.abs(shown) >= s * (1 - 1e-9)) ?? PREFIXES[PREFIXES.length - 1];
  const scaled = shown / size;
  const whole = scaled === 0 ? 1 : Math.floor(Math.log10(Math.abs(scaled)) + 1e-9) + 1;
  return `${scaled.toFixed(Math.max(0, figures - whole))} ${prefix}${unit}`;
}

/** A row of buttons tied to one entry of the guide. */
export function LinkedRow({ guideKey, children }: { guideKey: string; children: ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}
