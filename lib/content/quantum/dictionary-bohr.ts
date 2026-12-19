// Quantum § 05 · dictionary figures for the Bohr-atom terms (correspondence-principle).
// Wording lives in messages/<locale>/scenes.json. Standards: docs/quantum/charter.md.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  BohrCorrespondenceScene: {
    namespace: "bohrCorrespondence",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "jump" },
      { key: "orbit", color: "var(--color-cyan)" },
      { key: "photon", color: "var(--color-magenta)" },
      { key: "ratio", color: "var(--color-magenta)" },
      { key: "size" },
    ],
    controls: [{ key: "n" }, { key: "dn" }],
    formulas: [
      { key: "orbit", tex: "f_{\\text{orb}} = \\dfrac{v_n}{2\\pi r_n} = \\dfrac{2R_\\infty c}{n^3}" },
      { key: "photon", tex: "\\nu = R_\\infty c\\left(\\dfrac{1}{(n-\\Delta n)^2} - \\dfrac{1}{n^2}\\right)" },
      { key: "limit", tex: "\\nu \\to \\Delta n \\, f_{\\text{orb}} \\quad (n \\to \\infty)" },
    ],
    trySteps: 4,
    terms: ["correspondence-principle", "bohr-model", "quantum-number", "stationary-state"],
    physicists: ["niels-bohr"],
    equations: [],
    problems: [],
  },
};

export const equations: readonly Equation[] = [];
export const problems: readonly Problem[] = [];
