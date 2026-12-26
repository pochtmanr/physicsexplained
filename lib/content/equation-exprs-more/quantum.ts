import type { EquationRelation } from "../equation-exprs";

/**
 * Solver expressions for the quantum equations added after the first pass.
 * Same format and rules as `EQUATION_EXPRS` in ../equation-exprs.ts, which
 * spreads this in; the round-trip test covers these too.
 */
export const QUANTUM_MORE_EXPRS: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  "threshold-frequency": {
    nu0: "phi/h",
    phi: "nu0*h",
    h: "phi/nu0",
  },
  "momentum-wavenumber-relation": {
    p: "hbar*k",
    k: "p/hbar",
    hbar: "p/k",
  },
  "energy-angular-frequency-relation": {
    E: "hbar*omega",
    omega: "E/hbar",
    hbar: "E/omega",
  },
  "packet-velocity-spread": {
    Dv: "hbar/(2*m*sigma0)",
    sigma0: "hbar/(2*m*Dv)",
    m: "hbar/(2*sigma0*Dv)",
    hbar: "2*m*sigma0*Dv",
  },
  "packet-doubling-time": {
    t2: "2*sqrt(3)*m*sigma0^2/hbar",
    m: "t2*hbar/(2*sqrt(3)*sigma0^2)",
    sigma0: "sqrt(t2*hbar/(2*sqrt(3)*m))",
    hbar: "2*sqrt(3)*m*sigma0^2/t2",
  },
};

/**
 * Entries of this branch that state several relations at once. Same format and
 * rules as `EQUATION_RELATIONS` in ../equation-exprs.ts, which spreads this in.
 * A slug is here or in the table above, never both.
 */
export const QUANTUM_MORE_RELATIONS: Readonly<Record<string, readonly EquationRelation[]>> = {
  // v_p = ω/k = ħk/2m = v/2. The last two relations are what the chain
  // implies (ω/k = ħk/2m and ħk/2m = v/2), since the solver does not chain.
  "matter-phase-velocity-slow": [
    { label: "from frequency and wavenumber", exprs: { v_p: "omega/k", omega: "v_p*k", k: "omega/v_p" } },
    {
      label: "from wavenumber and mass",
      exprs: { v_p: "hbar*k/(2*m)", k: "2*m*v_p/hbar", m: "hbar*k/(2*v_p)", hbar: "2*m*v_p/k" },
    },
    { label: "from the particle's speed", exprs: { v_p: "v/2", v: "2*v_p" } },
    {
      label: "dispersion relation",
      exprs: {
        omega: "hbar*k^2/(2*m)",
        k: "sqrt(2*m*omega/hbar)",
        m: "hbar*k^2/(2*omega)",
        hbar: "2*m*omega/k^2",
      },
    },
    { label: "particle speed and wavenumber", exprs: { v: "hbar*k/m", k: "m*v/hbar", m: "hbar*k/v", hbar: "m*v/k" } },
  ],
};
