export type BranchSlug =
  | "classical-mechanics"
  | "electromagnetism"
  | "thermodynamics"
  | "relativity"
  | "quantum"
  | "modern-physics";

export type TopicStatus = "live" | "draft" | "coming-soon";
export type BranchStatus = "live" | "coming-soon";

export interface Module {
  slug: string;
  title: string;
  index: number;
}

export interface Topic {
  slug: string;
  title: string;
  eyebrow: string;
  subtitle: string;
  readingMinutes: number;
  status: TopicStatus;
  module: string;
}

export interface Branch {
  slug: BranchSlug;
  index: number;
  title: string;
  eyebrow: string;
  subtitle: string;
  description: string;
  modules: readonly Module[];
  topics: readonly Topic[];
  status: BranchStatus;
}

export interface TopicRef {
  branchSlug: BranchSlug;
  topicSlug: string;
}

export interface MajorWork {
  title: string;
  year: string;
  description: string;
}

export interface Physicist {
  slug: string;
  born: string;
  died: string;
  nationality: string;
  image?: string;
  relatedTopics: readonly TopicRef[];
}

export type GlossaryCategory =
  | "instrument"
  | "concept"
  | "unit"
  | "phenomenon";

export interface GlossaryImage {
  src: string;
}

export interface GlossaryTerm {
  slug: string;
  category: GlossaryCategory;
  visualization?: string;
  illustration?: string;
  images?: readonly GlossaryImage[];
  relatedPhysicists?: readonly string[];
  relatedTopics?: readonly TopicRef[];
}

// ────────────────────────────────────────────────────────────────────────────
// Problems + Equations (Priority 2)
// ────────────────────────────────────────────────────────────────────────────

export type ProblemDifficulty =
  | "easy"
  | "medium"
  | "hard"
  | "challenge"
  | "exam";

export type ChoiceId = "a" | "b" | "c" | "d";

/**
 * How a step collects its answer. Absent means numeric.
 *   numeric: a number (or an expression that evaluates to it) for the
 *            problem's stated inputs, accepted to `sigFigs` significant figures.
 *   formula: an expression in the step's `inputDomain` variables, compared
 *            with `canonicalExpr` at sampled points; a bare number fails.
 *   choice:  one of four options whose text lives in the problem's strings.
 */
export type StepAnswer =
  | { kind: "numeric"; sigFigs?: number }
  | { kind: "formula" }
  | { kind: "choice"; correct: ChoiceId };

export type StepAnswerKind = StepAnswer["kind"];

export interface ProblemStep {
  id: string;
  varName: string;
  canonicalExpr: string;
  units: string;
  inputDomain: Readonly<Record<string, readonly [number, number]>>;
  toleranceRel: number;
  answer?: StepAnswer;
}

export interface Problem {
  id: string;
  primaryTopicSlug: string;
  relatedTopicSlugs: readonly string[];
  difficulty: ProblemDifficulty;
  equationSlugs: readonly string[];
  inputs: Readonly<Record<string, { value: number; units: string }>>;
  steps: readonly ProblemStep[];
  finalAnswerStepId: string;
  solverPath: string;
}

/** What sort of statement a formula is. */
export type EquationKind = "definition" | "law" | "derived" | "approximation";

/** One symbol of a formula. Its meaning, in words, is in the equation's strings under the same key. */
export interface EquationSymbol {
  key: string;
  /** LaTeX. Not translated. */
  tex: string;
  /** SI unit as plain text, e.g. "m/s²"; "1" for a pure number. */
  unit: string;
  /** The value of a constant, as LaTeX without its unit, e.g. "9.80665". */
  value?: string;
}

/** The formula rearranged to give another of its symbols. */
export interface EquationForm {
  /** Key of the symbol it gives. */
  solvesFor: string;
  tex: string;
}

export interface Equation {
  slug: string;
  latex: string;
  relatedTopicSlugs: readonly string[];
  /** The fields below make the formula usable on its own, by a reader or the tutor. */
  kind?: EquationKind;
  symbols?: readonly EquationSymbol[];
  forms?: readonly EquationForm[];
  /** Slugs of equations it comes from or is used with. */
  relatedEquations?: readonly string[];
  /** Slugs of dictionary entries. */
  terms?: readonly string[];
}

// ────────────────────────────────────────────────────────────────────────────
// Library (the reading list)
// ────────────────────────────────────────────────────────────────────────────

/** Who a book is for: anyone, a physics student, or a graduate (and the classics). */
export type BookLevel = "popular" | "undergraduate" | "graduate";

export interface Book {
  slug: string;
  /** Year of the first edition. */
  year: number;
  level: BookLevel;
  /** Slug of the author's page on the site, when there is one. */
  physicist?: string;
}
