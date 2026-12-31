import { existsSync, readFileSync } from "node:fs";
import katex from "katex";
import { describe, expect, it } from "vitest";
import * as mechanics from "@/lib/content/classical-mechanics";
import * as electromagnetism from "@/lib/content/electromagnetism";
import * as relativity from "@/lib/content/relativity";
import * as thermodynamics from "@/lib/content/thermodynamics";
import { EQUATIONS } from "@/lib/content/equations";
import { GLOSSARY } from "@/lib/content/glossary";
import type { Equation } from "@/lib/content/types";

/** Topics whose formulas must stand on their own (charter.md §6 of docs/classical-mechanics, docs/electromagnetism and docs/relativity; §7 of docs/thermodynamics). */
const COMPLETE: readonly Equation[] = [
  mechanics.straightLine,
  mechanics.projectiles,
  mechanics.newtonsLaws,
  mechanics.circularMotion,
  mechanics.frictionAndDrag,
  mechanics.rotatingFrames,
  electromagnetism.coulombsLaw,
  electromagnetism.electricField,
  electromagnetism.gaussLaw,
  electromagnetism.electricPotential,
  electromagnetism.capacitance,
  electromagnetism.conductors,
  electromagnetism.methodOfImages,
  relativity.galileanRelativity,
  relativity.maxwellAndLight,
  relativity.michelsonMorley,
  relativity.twoPostulates,
  relativity.relativeSimultaneity,
  thermodynamics.whatIsTemperature,
  thermodynamics.heatAndCaloric,
  thermodynamics.heatCapacity,
  thermodynamics.howHeatTravels,
  thermodynamics.phaseChanges,
  thermodynamics.firstLaw,
  thermodynamics.workAndPv,
  thermodynamics.isothermalAdiabatic,
  thermodynamics.heatEngines,
  thermodynamics.engineCycles,
  thermodynamics.secondLaw,
  thermodynamics.entropy,
  thermodynamics.microstates,
  thermodynamics.boltzmannEntropy,
  thermodynamics.arrowOfTime,
  thermodynamics.idealGasLaw,
  thermodynamics.molecularCollisions,
  thermodynamics.maxwellBoltzmann,
  thermodynamics.equipartition,
  thermodynamics.brownianMotion,
  thermodynamics.partitionFunction,
  thermodynamics.freeEnergies,
  thermodynamics.fluctuations,
  thermodynamics.boseAndFermiStatistics,
  thermodynamics.clausiusClapeyron,
  thermodynamics.criticalPhenomena,
  thermodynamics.isingModel,
  thermodynamics.refrigerators,
  thermodynamics.absoluteZero,
  thermodynamics.thirdLaw,
  thermodynamics.boseEinsteinCondensation,
  thermodynamics.thermodynamicsOfTheUniverse,
  thermodynamics.thermodynamicsMeetsLife,
].flatMap((topic) => topic.equations);

const LOCALES = ["en", "he"] as const;
const slugs = new Set(EQUATIONS.map((e) => e.slug));
const terms = new Set(GLOSSARY.map((t) => t.slug));
const renders = (tex: string) => katex.renderToString(tex, { throwOnError: true, strict: "error" });

describe("equations", () => {
  it("have unique slugs", () => expect(slugs.size).toBe(EQUATIONS.length));
});

describe.each(COMPLETE.map((e) => [e.slug, e] as const))("%s", (slug, eq) => {
  it("has every structural field, with formulas that render and links that exist", () => {
    renders(eq.latex);
    expect(eq.kind).toBeDefined();
    expect(eq.symbols?.length).toBeGreaterThan(0);
    expect(eq.forms).toBeDefined();
    expect(eq.terms?.length).toBeGreaterThan(0);
    const keys = eq.symbols!.map((s) => s.key);
    expect(new Set(keys).size).toBe(keys.length);
    for (const s of eq.symbols!) {
      renders(s.value ? `${s.tex} = ${s.value}` : s.tex);
      expect(s.unit, s.key).not.toBe("");
    }
    for (const f of eq.forms!) {
      renders(f.tex);
      expect(keys).toContain(f.solvesFor);
    }
    for (const r of eq.relatedEquations ?? []) {
      expect(slugs, r).toContain(r);
      expect(r).not.toBe(slug);
    }
    for (const t of eq.terms!) expect(terms, t).toContain(t);
  });

  it.each(LOCALES)("explains each symbol and its limits (%s)", (locale) => {
    const file = `messages/${locale}/equations/${slug}.json`;
    expect(existsSync(file), file).toBe(true);
    const strings = JSON.parse(readFileSync(file, "utf8"));
    for (const key of ["name", "whatItSolves", "whenToUse", "whenNotTo", "commonMistakes", "validity"]) {
      expect(strings[key]?.length, key).toBeGreaterThan(3);
    }
    expect(Object.keys(strings.symbols ?? {}).sort()).toEqual(eq.symbols!.map((s) => s.key).sort());
  });
});
