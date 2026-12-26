// Classical mechanics · the-wave-equation, standing-waves-and-modes, dispersion-and-group-velocity
// and doppler-and-shock-waves — equations for the index.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation } from "../types";

const WAVE_EQUATION = "the-wave-equation";
const STANDING = "standing-waves-and-modes";
const DISPERSION = "dispersion-and-group-velocity";
const DOPPLER = "doppler-and-shock-waves";

const WAVE_SPEED = { key: "v", tex: "v", unit: "m/s" } as const;
const WAVENUMBER = { key: "k", tex: "k", unit: "rad/m" } as const;
const ANGULAR_FREQUENCY = { key: "omega", tex: "\\omega", unit: "rad/s" } as const;
const AMPLITUDE = { key: "A", tex: "A", unit: "m" } as const;
const MODE_NUMBER = { key: "n", tex: "n", unit: "1" } as const;
const LENGTH = { key: "L", tex: "L", unit: "m" } as const;
const SOUND_SPEED = { key: "c", tex: "c", unit: "m/s" } as const;
const F_OBS = { key: "f_obs", tex: "f_{\\text{obs}}", unit: "Hz" } as const;
const F_SRC = { key: "f_src", tex: "f_{\\text{src}}", unit: "Hz" } as const;
const BETA = { key: "beta", tex: "\\beta", unit: "1" } as const;

export const equations: readonly Equation[] = [
  // ── The wave equation ─────────────────────────────────────────────────────
  {
    slug: "wave-equation-1d",
    latex: "\\frac{\\partial^2 y}{\\partial t^2} = v^2\\,\\frac{\\partial^2 y}{\\partial x^2}",
    relatedTopicSlugs: [WAVE_EQUATION, "oscillators-everywhere"],
    kind: "law",
    symbols: [
      { key: "y", tex: "y(x, t)", unit: "m" },
      { key: "x", tex: "x", unit: "m" },
      { key: "t", tex: "t", unit: "s" },
      WAVE_SPEED,
    ],
    forms: [],
    relatedEquations: ["dalembert-solution", "string-wave-speed", "travelling-sine-wave", "simple-harmonic-motion", "em-wave-equation-1d"],
    terms: ["wave-equation", "superposition-principle"],
  },
  {
    slug: "dalembert-solution",
    latex: "y(x, t) = f(x - v t) + g(x + v t)",
    relatedTopicSlugs: [WAVE_EQUATION],
    kind: "derived",
    symbols: [
      { key: "y", tex: "y(x, t)", unit: "m" },
      { key: "f", tex: "f", unit: "m" },
      { key: "g", tex: "g", unit: "m" },
      { key: "x", tex: "x", unit: "m" },
      { key: "t", tex: "t", unit: "s" },
      WAVE_SPEED,
    ],
    forms: [],
    relatedEquations: ["wave-equation-1d", "travelling-sine-wave", "string-standing-mode"],
    terms: ["wave-equation", "superposition-principle"],
  },
  {
    slug: "string-wave-speed",
    latex: "v = \\sqrt{\\frac{T}{\\mu}}",
    relatedTopicSlugs: [WAVE_EQUATION],
    kind: "derived",
    symbols: [WAVE_SPEED, { key: "T", tex: "T", unit: "N" }, { key: "mu", tex: "\\mu", unit: "kg/m" }],
    forms: [
      { solvesFor: "T", tex: "T = \\mu v^2" },
      { solvesFor: "mu", tex: "\\mu = \\frac{T}{v^2}" },
    ],
    relatedEquations: ["wave-equation-1d", "wave-speed-frequency-wavelength", "string-wave-energy-density", "open-pipe-harmonics"],
    terms: ["wave-equation", "phase-velocity"],
  },
  {
    slug: "travelling-sine-wave",
    latex: "y(x, t) = A\\sin(k x - \\omega t)",
    relatedTopicSlugs: [WAVE_EQUATION],
    kind: "derived",
    symbols: [
      { key: "y", tex: "y", unit: "m" },
      AMPLITUDE,
      WAVENUMBER,
      { key: "x", tex: "x", unit: "m" },
      ANGULAR_FREQUENCY,
      { key: "t", tex: "t", unit: "s" },
    ],
    forms: [{ solvesFor: "A", tex: "A = \\frac{y}{\\sin(k x - \\omega t)}" }],
    relatedEquations: ["wave-equation-1d", "wavelength-from-wavenumber", "wave-phase-velocity", "dalembert-solution", "shm-position"],
    terms: ["wavelength", "frequency", "phase-velocity"],
  },
  {
    slug: "wavelength-from-wavenumber",
    latex: "\\lambda = \\frac{2\\pi}{k}",
    relatedTopicSlugs: [WAVE_EQUATION],
    kind: "definition",
    symbols: [{ key: "lambda", tex: "\\lambda", unit: "m" }, WAVENUMBER],
    forms: [{ solvesFor: "k", tex: "k = \\frac{2\\pi}{\\lambda}" }],
    relatedEquations: ["travelling-sine-wave", "wave-phase-velocity", "wave-speed-frequency-wavelength", "angular-speed-from-period"],
    terms: ["wavelength"],
  },
  {
    slug: "wave-phase-velocity",
    latex: "v_p = \\frac{\\omega}{k}",
    relatedTopicSlugs: [WAVE_EQUATION, DISPERSION],
    kind: "definition",
    symbols: [{ key: "v_p", tex: "v_p", unit: "m/s" }, ANGULAR_FREQUENCY, WAVENUMBER],
    forms: [
      { solvesFor: "omega", tex: "\\omega = v_p\\,k" },
      { solvesFor: "k", tex: "k = \\frac{\\omega}{v_p}" },
    ],
    relatedEquations: ["wave-speed-frequency-wavelength", "wave-group-velocity", "group-phase-velocity-relation", "refractive-index-from-phase-velocity", "travelling-sine-wave"],
    terms: ["phase-velocity", "wavelength", "frequency"],
  },
  {
    slug: "wave-speed-frequency-wavelength",
    latex: "v = f\\,\\lambda",
    relatedTopicSlugs: [WAVE_EQUATION],
    kind: "derived",
    symbols: [WAVE_SPEED, { key: "f", tex: "f", unit: "Hz" }, { key: "lambda", tex: "\\lambda", unit: "m" }],
    forms: [
      { solvesFor: "f", tex: "f = \\frac{v}{\\lambda}" },
      { solvesFor: "lambda", tex: "\\lambda = \\frac{v}{f}" },
    ],
    relatedEquations: ["wave-phase-velocity", "wavelength-from-wavenumber", "frequency-from-period", "string-wave-speed"],
    terms: ["phase-velocity", "wavelength", "frequency"],
  },
  {
    slug: "string-wave-energy-density",
    latex: "\\langle u \\rangle = \\tfrac{1}{2}\\,\\mu A^2 \\omega^2",
    relatedTopicSlugs: [WAVE_EQUATION],
    kind: "derived",
    symbols: [{ key: "u", tex: "\\langle u \\rangle", unit: "J/m" }, { key: "mu", tex: "\\mu", unit: "kg/m" }, AMPLITUDE, ANGULAR_FREQUENCY],
    forms: [
      { solvesFor: "A", tex: "A = \\frac{1}{\\omega}\\sqrt{\\frac{2\\langle u \\rangle}{\\mu}}" },
      { solvesFor: "omega", tex: "\\omega = \\frac{1}{A}\\sqrt{\\frac{2\\langle u \\rangle}{\\mu}}" },
      { solvesFor: "mu", tex: "\\mu = \\frac{2\\langle u \\rangle}{A^2\\omega^2}" },
    ],
    relatedEquations: ["travelling-sine-wave", "string-wave-speed", "shm-energy"],
    terms: ["wave-equation", "frequency"],
  },

  // ── Standing waves ────────────────────────────────────────────────────────
  {
    slug: "standing-wave-condition",
    latex: "k L = n\\pi,\\qquad n = 1, 2, 3, \\dots",
    relatedTopicSlugs: [STANDING],
    kind: "derived",
    symbols: [WAVENUMBER, LENGTH, MODE_NUMBER],
    forms: [
      { solvesFor: "k", tex: "k = \\frac{n\\pi}{L}" },
      { solvesFor: "L", tex: "L = \\frac{n\\pi}{k}" },
      { solvesFor: "n", tex: "n = \\frac{k L}{\\pi}" },
    ],
    relatedEquations: ["string-standing-mode", "wavelength-from-wavenumber", "open-pipe-harmonics", "fourier-sine-series"],
    terms: ["standing-wave", "mode", "node"],
  },
  {
    slug: "string-standing-mode",
    latex: "y_n(x, t) = A\\sin\\left(\\frac{n\\pi x}{L}\\right)\\cos(\\omega_n t)",
    relatedTopicSlugs: [STANDING],
    kind: "derived",
    symbols: [
      { key: "y_n", tex: "y_n", unit: "m" },
      AMPLITUDE,
      MODE_NUMBER,
      { key: "x", tex: "x", unit: "m" },
      LENGTH,
      { key: "omega_n", tex: "\\omega_n", unit: "rad/s" },
      { key: "t", tex: "t", unit: "s" },
    ],
    forms: [{ solvesFor: "A", tex: "A = \\frac{y_n}{\\sin(n\\pi x/L)\\cos(\\omega_n t)}" }],
    relatedEquations: ["standing-wave-condition", "fourier-sine-series", "dalembert-solution", "coupled-normal-modes"],
    terms: ["standing-wave", "mode", "node", "antinode"],
  },
  {
    slug: "fourier-sine-series",
    latex: "f(x) = \\sum_{n} b_n \\sin\\left(\\frac{n\\pi x}{L}\\right)",
    relatedTopicSlugs: [STANDING],
    kind: "law",
    symbols: [
      { key: "f", tex: "f(x)", unit: "m" },
      { key: "b_n", tex: "b_n", unit: "m" },
      MODE_NUMBER,
      { key: "x", tex: "x", unit: "m" },
      LENGTH,
    ],
    forms: [],
    relatedEquations: ["string-standing-mode", "plucked-string-coefficients", "standing-wave-condition"],
    terms: ["fourier-series", "mode", "superposition-principle"],
  },
  {
    slug: "plucked-string-coefficients",
    latex: "b_n = \\frac{2\\sin(n\\pi p)}{n^2\\pi^2\\,p\\,(1 - p)}",
    relatedTopicSlugs: [STANDING],
    kind: "derived",
    symbols: [{ key: "b_n", tex: "b_n", unit: "1" }, MODE_NUMBER, { key: "p", tex: "p", unit: "1" }],
    forms: [],
    relatedEquations: ["fourier-sine-series", "string-standing-mode"],
    terms: ["fourier-series", "harmonic-series", "mode"],
  },
  {
    slug: "open-pipe-harmonics",
    latex: "f_n = \\frac{n\\,c}{2L},\\qquad n = 1, 2, 3, \\dots",
    relatedTopicSlugs: [STANDING],
    kind: "derived",
    symbols: [{ key: "f_n", tex: "f_n", unit: "Hz" }, MODE_NUMBER, SOUND_SPEED, LENGTH],
    forms: [
      { solvesFor: "L", tex: "L = \\frac{n\\,c}{2 f_n}" },
      { solvesFor: "c", tex: "c = \\frac{2 L f_n}{n}" },
      { solvesFor: "n", tex: "n = \\frac{2 L f_n}{c}" },
    ],
    relatedEquations: ["closed-pipe-harmonics", "standing-wave-condition", "wave-speed-frequency-wavelength"],
    terms: ["harmonic-series", "standing-wave", "node"],
  },
  {
    slug: "closed-pipe-harmonics",
    latex: "f_n = \\frac{(2n - 1)\\,c}{4L},\\qquad n = 1, 2, 3, \\dots",
    relatedTopicSlugs: [STANDING],
    kind: "derived",
    symbols: [{ key: "f_n", tex: "f_n", unit: "Hz" }, MODE_NUMBER, SOUND_SPEED, LENGTH],
    forms: [
      { solvesFor: "L", tex: "L = \\frac{(2n - 1)\\,c}{4 f_n}" },
      { solvesFor: "c", tex: "c = \\frac{4 L f_n}{2n - 1}" },
      { solvesFor: "n", tex: "n = \\frac{1}{2}\\left(\\frac{4 L f_n}{c} + 1\\right)" },
    ],
    relatedEquations: ["open-pipe-harmonics", "standing-wave-condition", "wave-speed-frequency-wavelength"],
    terms: ["harmonic-series", "standing-wave", "antinode"],
  },

  // ── Dispersion ────────────────────────────────────────────────────────────
  {
    slug: "wave-group-velocity",
    latex: "v_g = \\frac{d\\omega}{dk}",
    relatedTopicSlugs: [DISPERSION],
    kind: "definition",
    symbols: [{ key: "v_g", tex: "v_g", unit: "m/s" }, ANGULAR_FREQUENCY, WAVENUMBER],
    forms: [],
    relatedEquations: ["wave-phase-velocity", "group-phase-velocity-relation", "wave-packet-width-growth", "matter-group-velocity"],
    terms: ["group-velocity", "dispersion", "wave-packet"],
  },
  {
    slug: "group-phase-velocity-relation",
    latex: "v_g = v_p + k\\,\\frac{dv_p}{dk}",
    relatedTopicSlugs: [DISPERSION],
    kind: "derived",
    symbols: [
      { key: "v_g", tex: "v_g", unit: "m/s" },
      { key: "v_p", tex: "v_p", unit: "m/s" },
      WAVENUMBER,
      { key: "dvp_dk", tex: "\\frac{dv_p}{dk}", unit: "m²/(rad·s)" },
    ],
    forms: [
      { solvesFor: "v_p", tex: "v_p = v_g - k\\,\\frac{dv_p}{dk}" },
      { solvesFor: "dvp_dk", tex: "\\frac{dv_p}{dk} = \\frac{v_g - v_p}{k}" },
    ],
    relatedEquations: ["wave-group-velocity", "wave-phase-velocity"],
    terms: ["group-velocity", "phase-velocity", "dispersion"],
  },
  {
    slug: "wave-packet-width-growth",
    latex: "\\sigma(t) = \\sigma_0\\sqrt{1 + \\left(\\frac{\\beta t}{\\sigma_0^2}\\right)^2}",
    relatedTopicSlugs: [DISPERSION],
    kind: "derived",
    symbols: [
      { key: "sigma", tex: "\\sigma", unit: "m" },
      { key: "sigma0", tex: "\\sigma_0", unit: "m" },
      { key: "beta", tex: "\\beta", unit: "m²/s" },
      { key: "t", tex: "t", unit: "s" },
    ],
    forms: [
      { solvesFor: "t", tex: "t = \\frac{\\sigma_0^2}{\\beta}\\sqrt{\\left(\\frac{\\sigma}{\\sigma_0}\\right)^2 - 1}" },
      { solvesFor: "beta", tex: "\\beta = \\frac{\\sigma_0^2}{t}\\sqrt{\\left(\\frac{\\sigma}{\\sigma_0}\\right)^2 - 1}" },
    ],
    relatedEquations: ["wave-group-velocity", "packet-spreading"],
    terms: ["wave-packet", "dispersion", "group-velocity"],
  },
  {
    slug: "refractive-index-from-phase-velocity",
    latex: "n = \\frac{c}{v_p}",
    relatedTopicSlugs: [DISPERSION],
    kind: "definition",
    symbols: [
      { key: "n", tex: "n", unit: "1" },
      { key: "c", tex: "c", unit: "m/s", value: "299792458" },
      { key: "v_p", tex: "v_p", unit: "m/s" },
    ],
    forms: [{ solvesFor: "v_p", tex: "v_p = \\frac{c}{n}" }],
    relatedEquations: ["wave-phase-velocity", "cauchy-dispersion-formula", "snells-law-of-refraction"],
    terms: ["refractive-index", "phase-velocity", "dispersion"],
  },
  {
    slug: "cauchy-dispersion-formula",
    latex: "n(\\lambda) \\approx A + \\frac{B}{\\lambda^2}",
    relatedTopicSlugs: [DISPERSION],
    kind: "approximation",
    symbols: [
      { key: "n", tex: "n", unit: "1" },
      { key: "A", tex: "A", unit: "1" },
      { key: "B", tex: "B", unit: "m²" },
      { key: "lambda", tex: "\\lambda", unit: "m" },
    ],
    forms: [
      { solvesFor: "lambda", tex: "\\lambda \\approx \\sqrt{\\frac{B}{n - A}}" },
      { solvesFor: "B", tex: "B \\approx (n - A)\\,\\lambda^2" },
      { solvesFor: "A", tex: "A \\approx n - \\frac{B}{\\lambda^2}" },
    ],
    relatedEquations: ["refractive-index-from-phase-velocity", "rainbow-minimum-deviation"],
    terms: ["refractive-index", "dispersion", "wavelength"],
  },
  {
    slug: "raindrop-deviation-angle",
    latex: "D(\\theta_i) = 2\\theta_i - 4\\theta_r + \\pi",
    relatedTopicSlugs: [DISPERSION],
    kind: "derived",
    symbols: [
      { key: "D", tex: "D", unit: "rad" },
      { key: "theta_i", tex: "\\theta_i", unit: "rad" },
      { key: "theta_r", tex: "\\theta_r", unit: "rad" },
    ],
    forms: [
      { solvesFor: "theta_i", tex: "\\theta_i = \\frac{D + 4\\theta_r - \\pi}{2}" },
      { solvesFor: "theta_r", tex: "\\theta_r = \\frac{2\\theta_i + \\pi - D}{4}" },
    ],
    relatedEquations: ["rainbow-minimum-deviation", "snells-law-of-refraction", "cauchy-dispersion-formula"],
    terms: ["refractive-index", "dispersion"],
  },
  {
    slug: "rainbow-minimum-deviation",
    latex: "\\cos^2\\theta_i = \\frac{n^2 - 1}{3}",
    relatedTopicSlugs: [DISPERSION],
    kind: "derived",
    symbols: [
      { key: "theta_i", tex: "\\theta_i", unit: "rad" },
      { key: "n", tex: "n", unit: "1" },
    ],
    forms: [
      { solvesFor: "theta_i", tex: "\\theta_i = \\arccos\\sqrt{\\frac{n^2 - 1}{3}}" },
      { solvesFor: "n", tex: "n = \\sqrt{1 + 3\\cos^2\\theta_i}" },
    ],
    relatedEquations: ["raindrop-deviation-angle", "snells-law-of-refraction", "cauchy-dispersion-formula"],
    terms: ["refractive-index", "dispersion"],
  },

  // ── Doppler effect and shock waves ────────────────────────────────────────
  {
    slug: "doppler-moving-source",
    latex: "f_{\\text{obs}} = f_{\\text{src}}\\,\\frac{c}{c - v_s}",
    relatedTopicSlugs: [DOPPLER],
    kind: "derived",
    symbols: [F_OBS, F_SRC, SOUND_SPEED, { key: "v_s", tex: "v_s", unit: "m/s" }],
    forms: [
      { solvesFor: "v_s", tex: "v_s = c\\left(1 - \\frac{f_{\\text{src}}}{f_{\\text{obs}}}\\right)" },
      { solvesFor: "f_src", tex: "f_{\\text{src}} = f_{\\text{obs}}\\,\\frac{c - v_s}{c}" },
      { solvesFor: "c", tex: "c = \\frac{f_{\\text{obs}}\\,v_s}{f_{\\text{obs}} - f_{\\text{src}}}" },
    ],
    relatedEquations: ["doppler-moving-observer", "doppler-source-and-observer", "mach-cone-angle", "wave-speed-frequency-wavelength"],
    terms: ["doppler-effect", "frequency", "wavelength"],
  },
  {
    slug: "doppler-moving-observer",
    latex: "f_{\\text{obs}} = f_{\\text{src}}\\,\\frac{c + v_o}{c}",
    relatedTopicSlugs: [DOPPLER],
    kind: "derived",
    symbols: [F_OBS, F_SRC, SOUND_SPEED, { key: "v_o", tex: "v_o", unit: "m/s" }],
    forms: [
      { solvesFor: "v_o", tex: "v_o = c\\left(\\frac{f_{\\text{obs}}}{f_{\\text{src}}} - 1\\right)" },
      { solvesFor: "f_src", tex: "f_{\\text{src}} = f_{\\text{obs}}\\,\\frac{c}{c + v_o}" },
      { solvesFor: "c", tex: "c = \\frac{f_{\\text{src}}\\,v_o}{f_{\\text{obs}} - f_{\\text{src}}}" },
    ],
    relatedEquations: ["doppler-moving-source", "doppler-source-and-observer"],
    terms: ["doppler-effect", "frequency"],
  },
  {
    slug: "doppler-source-and-observer",
    latex: "f_{\\text{obs}} = f_{\\text{src}}\\,\\frac{c + v_o}{c - v_s}",
    relatedTopicSlugs: [DOPPLER],
    kind: "derived",
    symbols: [F_OBS, F_SRC, SOUND_SPEED, { key: "v_o", tex: "v_o", unit: "m/s" }, { key: "v_s", tex: "v_s", unit: "m/s" }],
    forms: [
      { solvesFor: "f_src", tex: "f_{\\text{src}} = f_{\\text{obs}}\\,\\frac{c - v_s}{c + v_o}" },
      { solvesFor: "v_s", tex: "v_s = c - \\frac{f_{\\text{src}}}{f_{\\text{obs}}}\\,(c + v_o)" },
      { solvesFor: "v_o", tex: "v_o = \\frac{f_{\\text{obs}}}{f_{\\text{src}}}\\,(c - v_s) - c" },
    ],
    relatedEquations: ["doppler-moving-source", "doppler-moving-observer", "longitudinal-doppler-shift"],
    terms: ["doppler-effect", "frequency"],
  },
  // The Doppler shift of light itself (EQ.04 of the article) is `longitudinal-doppler-shift`, in ../relativity/.
  {
    slug: "redshift-from-recession-speed",
    latex: "1 + z = \\sqrt{\\frac{1 + \\beta}{1 - \\beta}}",
    relatedTopicSlugs: [DOPPLER],
    kind: "derived",
    symbols: [{ key: "z", tex: "z", unit: "1" }, BETA],
    forms: [{ solvesFor: "beta", tex: "\\beta = \\frac{(1 + z)^2 - 1}{(1 + z)^2 + 1}" }],
    relatedEquations: ["longitudinal-doppler-shift"],
    terms: ["redshift", "blueshift", "doppler-effect"],
  },
  {
    slug: "mach-number-definition",
    latex: "M = \\frac{v}{c}",
    relatedTopicSlugs: [DOPPLER],
    kind: "definition",
    symbols: [{ key: "M", tex: "M", unit: "1" }, { key: "v", tex: "v", unit: "m/s" }, SOUND_SPEED],
    forms: [
      { solvesFor: "v", tex: "v = M c" },
      { solvesFor: "c", tex: "c = \\frac{v}{M}" },
    ],
    relatedEquations: ["mach-cone-angle", "doppler-moving-source"],
    terms: ["mach-number", "sonic-boom"],
  },
  {
    slug: "mach-cone-angle",
    latex: "\\sin\\theta = \\frac{1}{M}",
    relatedTopicSlugs: [DOPPLER],
    kind: "derived",
    symbols: [
      { key: "theta", tex: "\\theta", unit: "rad" },
      { key: "M", tex: "M", unit: "1" },
    ],
    forms: [
      { solvesFor: "theta", tex: "\\theta = \\arcsin\\frac{1}{M}" },
      { solvesFor: "M", tex: "M = \\frac{1}{\\sin\\theta}" },
    ],
    relatedEquations: ["mach-number-definition", "doppler-moving-source"],
    terms: ["mach-number", "sonic-boom", "doppler-effect"],
  },
];
