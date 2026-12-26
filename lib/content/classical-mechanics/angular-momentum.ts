// Classical mechanics · angular-momentum — equations added to the index after the first pass.
// The topic's older entries (angular-momentum-point, angular-momentum-rigid, …) are inline in ../equations.ts.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation } from "../types";

const TOPIC = "angular-momentum";

export const equations: readonly Equation[] = [
  {
    slug: "angular-momentum-vector",
    latex: "\\mathbf L = \\mathbf r \\times \\mathbf p = m\\,(\\mathbf r \\times \\mathbf v)",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "L", tex: "\\mathbf L", unit: "kg·m²/s" },
      { key: "r", tex: "\\mathbf r", unit: "m" },
      { key: "p", tex: "\\mathbf p", unit: "kg·m/s" },
      { key: "m", tex: "m", unit: "kg" },
      { key: "v", tex: "\\mathbf v", unit: "m/s" },
    ],
    forms: [],
    relatedEquations: ["angular-momentum-point", "angular-momentum-rigid", "torque-angular-momentum", "linear-momentum", "torque-cross-product"],
    terms: ["angular-momentum", "cross-product", "momentum"],
  },
];
